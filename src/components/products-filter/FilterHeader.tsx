// FilterHeader.tsx
import React from "react";
import { FilterSelect, type SortOption } from "./dropDown";

interface FilterHeaderProps {
    t: any;
    productsCount?: number;
    sortOption: string | null;
    updateSort: (sort: string | null | any) => void;
}

const FilterHeader: React.FC<FilterHeaderProps> = ({
    t,
    productsCount = 261,
    sortOption,
    updateSort
}) => {
    const sortOptions: SortOption[] = [
        { value: 'lowest_price', label: t('price_low_to_high') },
        { value: 'highest_price', label: t('price_high_to_low') },
        // { value: 'newest', label: 'Newest First' },
        // { value: 'popular', label: 'Most Popular' },
    ];

    const handleSortChange = (value: string | null): void => {
        updateSort(value);
    };

    return (
        <div className="flex flex-row items-center justify-between w-full border-b-[1px] border-[#DDDDDD]/[88%] relative z-20000 py-3">
            <span className="font-bold text-[14px] md:text-[20px] text-white">
                {t('products_found')}
                <span className="text-[14px]">({productsCount})</span>
            </span>

            <div className="flex flex-row items-center">
                <span className="font-bold text-[12px] md:text-[14px] text-white">{t('sort_by')}</span>
                <FilterSelect
                    options={sortOptions}
                    placeholder={t('choose_sort_type')}
                    onChange={handleSortChange}
                    value={sortOption}
                />
            </div>
        </div>
    );
};

export default FilterHeader;