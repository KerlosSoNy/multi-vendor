import React from "react";
import type { Filter } from "./constants/filters";

interface FilterButtonProps {
    filter: Filter;
    selected: string | null;
    selectedFilters: Record<string, number[]> | any;
    selectedCount: number;
    onToggle: () => void;
}

const FilterButton: React.FC<FilterButtonProps> = ({
    filter,
    selected,
    selectedFilters,
    selectedCount,
    onToggle
}) => {
    const isSelected = selected === filter.name || selectedFilters[filter.name]?.includes(filter.value);
    const hasSelectedChildren = selectedCount > 0 && filter.options;
    const getButtonClasses = () => {
        if (filter.isNew && (selectedFilters[filter.name]?.includes(filter.value))) {
            return "bg-gradient-to-br from-[#6BFF6B] to-[#019806]";
        }
        if (!filter.isNew && isSelected) {
            return "bg-white";
        }
        if (hasSelectedChildren) {
            return "bg-[#42A5F5]";
        }
        return "";
    };

    const getTextClasses = () => {
        if (filter.isNew && selectedFilters[filter.name]?.includes(filter.value)) {
            return "text-white";
        }
        if (isSelected) {
            return "!text-second-color";
        }
        return "text-[#fff]";
    };

    return (
        <div
            onClick={onToggle}
            className={`flex flex-row hover:cursor-pointer items-center justify-center h-[24px] md:h-[32px] rounded-full w-fit border border-white px-[6px] md:px-[10px] gap-[3px] ${getButtonClasses()}`}
        >
            {filter.icon && filter.icon}
            <span className={`text-[10px] md:text-[14px] ${getTextClasses()}`}>
                {filter.name}
                {hasSelectedChildren && ` (${selectedCount})`}
            </span>
            {!filter.icon && (
                <svg
                    className={`${selected === filter.name && 'rotate-180 fill-second-color'} duration-500 transition-all`}
                    width="17"
                    height="16"
                    viewBox="0 0 17 16"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                >

                    <g clipPath="url(#clip0_774_36179)">
                        <path
                            className={`${selected === filter.name && 'fill-second-color'} duration-500 transition-all`}
                            fillRule="evenodd"
                            clipRule="evenodd"
                            d="M9.24797 10.6959C9.05123 10.8906 8.78454 11 8.50648 11C8.22843 11 7.96174 10.8906 7.765 10.6959L3.80717 6.77507C3.61043 6.58 3.49993 6.31547 3.5 6.03967C3.50007 5.76387 3.61068 5.49939 3.80752 5.30441C4.00436 5.10943 4.2713 4.99994 4.5496 5C4.82791 5.00007 5.09479 5.10969 5.29153 5.30476L8.50648 8.49078L11.7214 5.30476C11.9192 5.11525 12.1842 5.01032 12.4594 5.01256C12.7345 5.0148 12.9977 5.12403 13.1923 5.31673C13.387 5.50943 13.4974 5.77018 13.5 6.04282C13.5025 6.31546 13.3968 6.57817 13.2058 6.77438L9.24867 10.6966L9.24797 10.6959Z"
                            fill="white"
                        />
                    </g>
                    <defs>
                        <clipPath id="clip0_774_36179">
                            <rect
                                className={`${selected === filter.name && 'fill-second-color'} duration-500 transition-all`}
                                width="16"
                                height="16"
                                fill="white"
                                transform="translate(0.5)"
                            />
                        </clipPath>
                    </defs>
                </svg>
            )}
        </div>
    );
};

export default FilterButton;