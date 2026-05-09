// hooks/useProductsFilter.ts
import { useEffect, useState, useCallback, useMemo } from "react";
import { useParams, useSearchParams, useNavigate, useLocation } from "react-router";
import { useTranslation } from "react-i18next";
import { HttpMethod, useApi } from "../../../utils/hooks/useApi";

export interface SelectedFilter {
    value: string;
    name: string;
    parentName?: string;
}

export interface FilterChild {
    id: number;
    name: string;
    value: string;
    [key: string]: any;
}

export interface Filter {
    id: number;
    name: string;
    value?: string;
    children?: FilterChild[];
    [key: string]: any;
}

export type SortOption =
    | 'lowest_price'
    | 'highest_price'
    | 'newest'
    | 'oldest'
    | 'best_selling'
    | null;

// Helper function to parse URL params into API format
const parseFiltersFromParams = (searchParams: URLSearchParams) => {
    const result: Record<string, string[]> = {};
    const trueKeys: string[] = [];

    searchParams.forEach((value, key) => {
        // Skip pagination and sorting keys
        if (key === "page" || key === "sort") return;

        if (value === "true") {
            trueKeys.push(key);
        } else if (value !== "false" && typeof value === "string") {
            result[key] = value.split(",").map(v => v.trim()).filter(v => v.length > 0);
        }
    });

    return { result, trueKeys };
};

export const useProductsFilter = () => {
    const { t, i18n } = useTranslation();
    const { id } = useParams();
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const location = useLocation();

    const [page, setPage] = useState(1);
    const [showAllFilters, setShowAllFilters] = useState(false);
    const [selected, setSelected] = useState<null | string>(null);
    const [selectedFilters, setSelectedFilters] = useState<Record<string, string[]>>({});
    const [sortOption, setSortOption] = useState<SortOption>(null);
    const [totalChildren, setTotalChildren] = useState(0);
    const [children, setChildren] = useState<FilterChild[]>([]);
    const [isInitialized, setIsInitialized] = useState(false);
    const visibleFiltersCount = 6;
    const mainFilters = [
        {
            id: 12,
            value: "true",
            apiKey: "with_discounts",
            label: 'Discount',
            nameAr: "خصم",
            name: t('discount_value'),
            icon: <svg width="27" height="26" viewBox="0 0 27 26" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M10.8511 3.32061C10.6775 3.47643 10.4958 3.62293 10.3066 3.75951C9.97881 3.9795 9.6103 4.1313 9.22309 4.2083C9.05479 4.2413 8.87878 4.2556 8.52787 4.2831C7.64675 4.3535 7.20564 4.3887 6.83823 4.51849C6.41802 4.6666 6.03634 4.90702 5.72129 5.22206C5.40623 5.53711 5.1658 5.91876 5.01769 6.33896C4.88788 6.70636 4.85268 7.14745 4.78228 8.02854C4.76965 8.26143 4.74468 8.49348 4.70748 8.72373C4.63048 9.11092 4.47867 9.47941 4.25867 9.80721C4.16297 9.9502 4.04856 10.0844 3.81976 10.3517C3.24664 11.0249 2.95954 11.3615 2.79123 11.7135C2.40292 12.5275 2.40292 13.4734 2.79123 14.2874C2.95954 14.6394 3.24664 14.976 3.81976 15.6492C4.04856 15.9165 4.16297 16.0507 4.25867 16.1937C4.47867 16.5215 4.63048 16.89 4.70748 17.2772C4.74048 17.4455 4.75478 17.6215 4.78228 17.9724C4.85268 18.8535 4.88788 19.2946 5.01769 19.6619C5.1658 20.0821 5.40623 20.4638 5.72129 20.7788C6.03634 21.0939 6.41802 21.3343 6.83823 21.4824C7.20564 21.6122 7.64675 21.6474 8.52787 21.7178C8.87878 21.7453 9.05479 21.7596 9.22309 21.7926C9.6103 21.8696 9.97881 22.0225 10.3066 22.2414C10.4496 22.3371 10.5838 22.4515 10.8511 22.6803C11.5244 23.2534 11.861 23.5405 12.213 23.7088C13.027 24.0971 13.973 24.0971 14.787 23.7088C15.139 23.5405 15.4756 23.2534 16.1489 22.6803C16.4162 22.4515 16.5504 22.3371 16.6934 22.2414C17.0212 22.0214 17.3897 21.8696 17.7769 21.7926C17.9452 21.7596 18.1212 21.7453 18.4721 21.7178C19.3532 21.6474 19.7944 21.6122 20.1618 21.4824C20.582 21.3343 20.9637 21.0939 21.2787 20.7788C21.5938 20.4638 21.8342 20.0821 21.9823 19.6619C22.1121 19.2946 22.1473 18.8535 22.2177 17.9724C22.2452 17.6215 22.2595 17.4455 22.2925 17.2772C22.3695 16.89 22.5224 16.5215 22.7413 16.1937C22.837 16.0507 22.9514 15.9165 23.1802 15.6492C23.7534 14.976 24.0405 14.6394 24.2088 14.2874C24.5971 13.4734 24.5971 12.5275 24.2088 11.7135C24.0405 11.3615 23.7534 11.0249 23.1802 10.3517C23.0244 10.1781 22.8779 9.99633 22.7413 9.80721C22.5212 9.47947 22.3686 9.11113 22.2925 8.72373C22.2553 8.49348 22.2303 8.26143 22.2177 8.02854C22.1473 7.14745 22.1121 6.70636 21.9823 6.33896C21.8342 5.91876 21.5938 5.53711 21.2787 5.22206C20.9637 4.90702 20.582 4.6666 20.1618 4.51849C19.7944 4.3887 19.3532 4.3535 18.4721 4.2831C18.2392 4.27047 18.0072 4.2455 17.7769 4.2083C17.3895 4.1322 17.0211 3.97963 16.6934 3.75951C16.5042 3.62293 16.3225 3.47643 16.1489 3.32061C15.4756 2.74752 15.139 2.46043 14.787 2.29213C14.3852 2.09982 13.9454 2 13.5 2C13.0546 2 12.6148 2.09982 12.213 2.29213C11.861 2.46043 11.5244 2.74752 10.8511 3.32061Z"
                    fill="#06A3A4"
                />
            </svg>,
        },
        {
            id: 13,
            value: "true",
            label: 'Featured',
            nameAr: "مميز",
            apiKey: "featured",
            name: t('Featured'),
            icon: <img src="/images/icons/stars-2.svg" alt="Icon" />,
        },
        {
            id: 14,
            value: "true",
            label: 'New',
            nameAr: "جديد",
            apiKey: "new",
            name: t('new'),
            icon:
                <svg width="30" height="13" viewBox="0 0 30 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path
                        d="M29.3816 11.7731L26.0625 6.39438L29.3477 1.235C29.4257 1.11205 29.4683 0.971428 29.4711 0.827513C29.4739 0.683598 29.4367 0.541559 29.3635 0.415929C29.2903 0.290298 29.1836 0.185587 29.0544 0.112506C28.9252 0.039425 28.778 0.000598931 28.628 0H2.19344C1.74431 0 1.31358 0.171205 0.995997 0.475952C0.678415 0.780698 0.5 1.19402 0.5 1.625L0.5 11.375C0.5 11.806 0.678415 12.2193 0.995997 12.524C1.31358 12.8288 1.74431 13 2.19344 13H28.6534C28.8029 13 28.9497 12.962 29.0789 12.8899C29.2081 12.8178 29.3151 12.7142 29.389 12.5896C29.463 12.465 29.5013 12.3238 29.5 12.1804C29.4987 12.037 29.4578 11.8965 29.3816 11.7731Z"
                        fill="#E0AE4A"
                    />
                </svg>,
        },
    ]

    const filterKeyToApiKey: Record<string, string> = mainFilters.reduce((acc, filter) => {
        acc[filter.name] = filter.apiKey;
        acc[filter.nameAr] = filter.apiKey;
        return acc;
    }, {} as Record<string, string>);
    // Parse current filters for API call
    const { result: apiFilters, trueKeys } = useMemo(() => {
        return parseFiltersFromParams(searchParams);
    }, [searchParams]);
    const resultEnhanced = Object.values(apiFilters).flat();
    // Build API payload
    const apiPayload = useMemo(() => {
        return {
            sort_by: sortOption,
            filters: trueKeys.map(key => filterKeyToApiKey[key] || key.toLowerCase()),
            attribute_options: resultEnhanced
            // Include other filters as separate fields if needed
            // ...apiFilters
        };
    }, [sortOption, apiFilters, trueKeys]);

    const { fetchData, loading, payLoad } = useApi({
        endPoint: `categories/${id}/products?page=${page}`,
        method: HttpMethod.POST,
        withOutToast: true,
        payload: apiPayload // Pass the payload here
    });

    const newAttributes = payLoad?.attributes.map((attribute: any) => ({
        ...attribute,
        options: attribute.options.map((option: any) => ({
            ...option,
            id: option.value,
            value: option.id,
        })),
    }));

    const [filters, setFilters] = useState<Filter[]>([]);

    useEffect(() => {
        setFilters(
            [...mainFilters, ...(newAttributes || []), {
                id: Math.random(),
                slug: 'brands',
                label: 'Brands',
                name: t('brands'),
                options: [...(payLoad?.brands.map((b: any) => ({ name: b.name, value: b.id })) || [])]
            }]
        )
    }, [payLoad, i18n?.language])

    // Get filter names for URL param keys
    useEffect(() => {
        if (isInitialized) return;

        const filtersFromUrl: Record<string, string[]> = {};

        // Parse ALL URL params, not just known filter names
        searchParams.forEach((value, key) => {
            // Skip pagination and sorting keys
            if (key === "page" || key === "sort") return;

            if (value === "true") {
                filtersFromUrl[key] = ["true"];
            } else if (value && value.length > 0) {
                // Split by comma and filter out empty strings
                // Handle URL encoded commas (%2C)
                const values = decodeURIComponent(value)
                    .split(',')
                    .map(v => v.trim())
                    .filter(v => v.length > 0);

                if (values.length > 0) {
                    filtersFromUrl[key] = values;
                }
            }
        });
        // Handle sort parameter separately
        const sortParam = searchParams.get('sort') as SortOption;
        if (sortParam) {
            setSortOption(sortParam);
        }
        // Handle page parameter
        const pageParam = searchParams.get('page');
        if (pageParam) {
            const pageNumber = parseInt(pageParam, 10);
            if (!isNaN(pageNumber) && pageNumber > 0) {
                setPage(pageNumber);
            }
        }

        setSelectedFilters(filtersFromUrl);
        setIsInitialized(true);
    }, [searchParams, isInitialized]);


    const updateUrlParams = useCallback((
        newFilters: Record<string, string[]>,
        newSort?: SortOption,
        newPage?: number
    ) => {
        const params = new URLSearchParams();

        // Set page first
        const currentPage = newPage !== undefined ? newPage : page;
        if (currentPage > 0) {
            params.set('page', currentPage.toString());
        }

        // Add filter params
        for (const [categoryName, filterValues] of Object.entries(newFilters)) {
            if (filterValues.length > 0) {
                // Check if it's a boolean filter (single "true" value)
                if (filterValues.length === 1 && filterValues[0] === "true") {
                    params.set(categoryName, "true");
                } else {
                    params.set(categoryName, filterValues.join(','));
                }
            }
        }

        // Handle sort in URL
        const currentSort = newSort !== undefined ? newSort : sortOption;
        if (currentSort) {
            params.set('sort', currentSort);
        }

        navigate(`${location.pathname}?${params.toString()}`, { replace: true });
    }, [navigate, location.pathname, page, sortOption]);

    // Function to update sort
    const updateSort = useCallback((sort: SortOption) => {
        setSortOption(sort);
        updateUrlParams(selectedFilters, sort);
    }, [selectedFilters, updateUrlParams]);

    // Function to update page
    const updatePage = useCallback((newPage: number) => {
        setPage(newPage);
        updateUrlParams(selectedFilters, sortOption, newPage);
    }, [selectedFilters, sortOption, updateUrlParams]);

    // Fetch data when filters, sort, page, or language changes
    useEffect(() => {
        if (isInitialized) {
            fetchData();
        }
    }, [id, page, sortOption, i18n?.language, isInitialized, apiPayload]);

    useEffect(() => {
        if (selected) {
            const selectedFilter = filters.find(filter => filter.name === selected);
            setTotalChildren(selectedFilter?.options?.length || 0);
            setChildren(selectedFilter?.options || []);
        }
    }, [selected, filters]);

    const toggleShowFilters = () => {
        setShowAllFilters(!showAllFilters);
    };

    const toggleSelectedFilters = useCallback((categoryName: string, filterValue: string) => {
        setSelectedFilters(prev => {
            const currentCategory = prev[categoryName] || [];
            let newFilters: Record<string, string[]>;

            if (currentCategory.includes(filterValue)) {
                // Remove the value
                const updatedCategory = currentCategory.filter(val => val !== filterValue);

                if (updatedCategory.length === 0) {
                    // Remove the key entirely if empty
                    // eslint-disable-next-line @typescript-eslint/no-unused-vars
                    const { [categoryName]: _, ...rest } = prev;
                    newFilters = rest;
                } else {
                    newFilters = {
                        ...prev,
                        [categoryName]: updatedCategory
                    };
                }
            } else {
                // Add the value
                newFilters = {
                    ...prev,
                    [categoryName]: [...currentCategory, filterValue]
                };
            }

            // Update URL params (this won't cause re-render loop)
            setTimeout(() => updateUrlParams(newFilters), 0);

            return newFilters;
        });
    }, [updateUrlParams]);

    const isFilterSelected = useCallback((categoryName: string, filterValue: string): boolean => {
        return selectedFilters[categoryName]?.includes(filterValue) || false;
    }, [selectedFilters]);

    const getSelectedCount = useCallback((categoryName: string): number => {
        return selectedFilters[categoryName]?.length || 0;
    }, [selectedFilters]);

    const handleResetFilters = useCallback(() => {
        setSelectedFilters({});
        setSelected(null);
        setSortOption(null);
        setPage(1);

        // Clear all params and just set page=1
        const params = new URLSearchParams();
        params.set('page', '1');
        navigate(`${location.pathname}?${params.toString()}`, { replace: true });
    }, [navigate, location.pathname]);

    // Reset only filters, keep sort
    const handleResetFiltersOnly = useCallback(() => {
        setSelectedFilters({});
        setSelected(null);
        setPage(1);

        const params = new URLSearchParams();
        params.set('page', '1');
        if (sortOption) {
            params.set('sort', sortOption);
        }
        navigate(`${location.pathname}?${params.toString()}`, { replace: true });
    }, [navigate, location.pathname, sortOption]);

    // Reset only sort, keep filters
    const handleResetSort = useCallback(() => {
        setSortOption(null);
        updateUrlParams(selectedFilters, null);
    }, [selectedFilters, updateUrlParams]);

    const getAllSelectedFilters = useCallback((): SelectedFilter[] => {
        const result: SelectedFilter[] = [];

        // If filters not loaded yet, return empty
        if (!filters || filters.length === 0) {
            return result;
        }

        for (const [categoryName, filterValues] of Object.entries(selectedFilters)) {
            if (!filterValues || filterValues.length === 0) continue;

            // Find parent filter by name
            const parentFilter = filters.find(f => f.name === categoryName);
            if (parentFilter) {
                const childrenArray = parentFilter.options || parentFilter.children;

                if (childrenArray && Array.isArray(childrenArray) && childrenArray.length > 0) {
                    filterValues.forEach(filterValue => {
                        // Find matching child - compare as strings
                        const matchingChild = childrenArray.find(child => {
                            const childValue = String(child.value ?? '');
                            const childId = String(child.id ?? '');
                            const filterVal = String(filterValue);

                            return childValue === filterVal || childId === filterVal;
                        });
                        if (matchingChild) {
                            result.push({
                                value: String(filterValue),
                                name: matchingChild.name || matchingChild.label,
                                parentName: categoryName
                            });
                        } else {
                            result.push({
                                value: String(filterValue),
                                name: filterValue,
                                parentName: categoryName
                            });
                        }
                    });
                } else {
                    filterValues.forEach(val => {
                        result.push({
                            value: val,
                            name: categoryName
                        });
                    });
                }
            } else {
                filterValues.forEach(val => {
                    if (val === "true") {
                        result.push({
                            value: "true",
                            name: categoryName
                        });
                    } else {
                        result.push({
                            value: val,
                            name: val,
                            parentName: categoryName
                        });
                    }
                });
            }
        }
        return result;
    }, [selectedFilters, filters]);

    // Remove a single filter by value
    const removeFilter = useCallback((categoryName: string, filterValue: string) => {
        toggleSelectedFilters(categoryName, filterValue);
    }, [toggleSelectedFilters]);

    // Get selected values for a specific category
    const getSelectedValues = useCallback((categoryName: string): string[] => {
        return selectedFilters[categoryName] || [];
    }, [selectedFilters]);

    // Check if any filters are selected
    const hasActiveFilters = useMemo((): boolean => {
        return Object.keys(selectedFilters).length > 0;
    }, [selectedFilters]);

    // Check if sort is active
    const hasActiveSort = useMemo((): boolean => {
        return sortOption !== null;
    }, [sortOption]);

    // Check if any filters or sort are active
    const hasActiveFiltersOrSort = useMemo((): boolean => {
        return hasActiveFilters || hasActiveSort;
    }, [hasActiveFilters, hasActiveSort]);

    // Get total count of all selected filters
    const totalSelectedCount = useMemo((): number => {
        return Object.values(selectedFilters).reduce((acc, values) => acc + values.length, 0);
    }, [selectedFilters]);

    const displayedFilters = useMemo(() =>
        showAllFilters ? filters : filters.slice(0, visibleFiltersCount),
        [showAllFilters, filters, visibleFiltersCount]
    );

    const allSelectedFilters = useMemo(() =>
        getAllSelectedFilters(),
        [getAllSelectedFilters]
    );

    // Get sort display name
    const getSortDisplayName = useCallback((sort: SortOption): string => {
        const sortNames: Record<string, string> = {
            'lowest_price': t('sort.lowestPrice', 'Lowest Price'),
            'highest_price': t('sort.highestPrice', 'Highest Price'),
            'newest': t('sort.newest', 'Newest'),
            'oldest': t('sort.oldest', 'Oldest'),
            'best_selling': t('sort.bestSelling', 'Best Selling'),
        };
        return sort ? sortNames[sort] || sort : '';
    }, [t]);

    return {
        // Translation
        t,
        i18n,

        // Pagination
        page,
        setPage,
        updatePage,

        // Loading & Data
        loading,
        payLoad,

        // Filters
        filters,
        displayedFilters,
        showAllFilters,
        toggleShowFilters,
        visibleFiltersCount,

        // Selected state
        selected,
        setSelected,
        selectedFilters,

        // Filter actions
        toggleSelectedFilters,
        isFilterSelected,
        getSelectedCount,
        getSelectedValues,

        // Children
        totalChildren,
        children,

        // Reset actions
        handleResetFilters,
        handleResetFiltersOnly,
        handleResetSort,

        // All selected
        allSelectedFilters,
        removeFilter,

        // URL params
        searchParams,

        // Status checks
        hasActiveFilters,
        hasActiveSort,
        hasActiveFiltersOrSort,
        totalSelectedCount,

        // Sort
        sortOption,
        setSortOption,
        updateSort,
        getSortDisplayName,

        // API payload (for debugging or external use)
        apiPayload,
        apiFilters,
        trueKeys,
    };
};