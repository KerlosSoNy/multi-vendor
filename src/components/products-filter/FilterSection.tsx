import React from "react";
import FilterButton from "./FilterButton";
import FilterDropdown from "./FilterDropdown";
import type { Filter } from "./constants/filters";

interface FilterSectionProps {
    t: any;
    displayedFilters: Filter[];
    filters: Filter[];
    visibleFiltersCount: number;
    showAllFilters: boolean;
    selected: string | null;
    selectedFilters: Record<string, number[]> | any;
    totalChildren: number;
    children: any[];
    onToggleShowFilters: () => void;
    onSelectFilter: (filterName: string | null | any) => void;
    onToggleFilter: (categoryName: string | any, value: any) => void;
    getSelectedCount: (categoryName: string) => number;
}

const FilterSection: React.FC<FilterSectionProps> = ({
    t,
    displayedFilters,
    filters,
    visibleFiltersCount,
    showAllFilters,
    selected,
    selectedFilters,
    totalChildren,
    children,
    onToggleShowFilters,
    onSelectFilter,
    onToggleFilter,
    getSelectedCount
}) => {
    const handleFilterClick = (filter: Filter) => {
        if (filter.options) {
            if (filter.name === selected) {
                onSelectFilter(null);
            } else {
                onSelectFilter(filter.name);
            }
        } else {
            onToggleFilter(filter.name, filter.value);
        }
    };
    return (
        <div className="flex flex-row flex-wrap items-center gap-2 md:gap-4 mt-[14px] pb-[18px] border-b-[1px] mb-2 relative z-2 border-[#DDDDDD]">
            {displayedFilters.map((filter, index) => {
                const selectedCount = getSelectedCount(filter.name);
                return (
                    <FilterButton
                        key={index}
                        filter={filter}
                        selected={selected}
                        selectedFilters={selectedFilters}
                        selectedCount={selectedCount}
                        onToggle={() => {
                            handleFilterClick(filter)
                        }}
                    />
                );
            })}

            {filters.length > visibleFiltersCount && (
                <button
                    onClick={onToggleShowFilters}
                    className="flex flex-row items-center justify-center hover:cursor-pointer h-[24px] md:h-[32px] rounded-full bg-white w-fit border border-white px-[6px] md:px-[10px] gap-[3px]"
                >
                    <span className="text-[10px] md:text-[14px] text-[#06A3A4]">
                        {showAllFilters ? t('show_less') : t('show_more')}
                    </span>
                </button>
            )}

            {selected && (
                <FilterDropdown
                    t={t}
                    selected={selected}
                    totalChildren={totalChildren}
                    children={children}
                    selectedFilters={selectedFilters}
                    onToggleChild={(value) => {
                        onToggleFilter(selected, value)
                    }}
                />
            )}
        </div>
    );
};

export default FilterSection;