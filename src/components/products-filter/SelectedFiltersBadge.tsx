import React from "react";
import type { SelectedFilter } from "./hooks/useProductsFilter";

interface SelectedFiltersBadgeProps {
    t: any;
    allSelectedFilters: SelectedFilter[];
    onRemoveFilter: (parentName: string, value: any) => void;
}

const SelectedFiltersBadge: React.FC<SelectedFiltersBadgeProps> = ({
    t,
    allSelectedFilters,
    onRemoveFilter
}) => {
    return (
        <div className="h-fit flex flex-row gap-1 md:gap-4 flex-wrap">
            <span className="h-[26px] flex items-center rounded-full bg-white/10 border border-white/10 px-[10px] text-[11px] text-white">
                {t('product_list')}
            </span>
            {allSelectedFilters.map((filter, index) => {
                return (
                    <div
                        key={index}
                        className="h-[24px] md:h-[26px] flex items-center rounded-full bg-white/10 border border-white/10 px-[10px] gap-1"
                    >
                        <span className="text-[10px] md:text-[11px] text-white">
                            {filter.parentName ? `${filter.parentName}: ${filter.name}` : filter.name}
                        </span>
                        <button
                            type="button"
                            title={t('delete')}
                            onClick={() => onRemoveFilter(filter.parentName || filter.name, filter?.value === "true" ? "true" : +(filter.value))}
                            className="text-[10px] text-white hover:text-red-300"
                        >
                            <svg width="11" height="10" viewBox="0 0 11 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <rect x="0.5" width="10" height="10" rx="5" fill="white" fillOpacity="0.55" />
                                <rect x="0.623658" y="0.123658" width="9.75268" height="9.75268" rx="4.87634" stroke="white" strokeOpacity="0.03" strokeWidth="0.247317" />
                                <path d="M6.13634 5L7.36821 3.76814C7.54393 3.59241 7.54393 3.30752 7.36821 3.13179C7.19248 2.95607 6.9076 2.95607 6.73186 3.13179L5.5 4.36366L4.26814 3.13179C4.09241 2.95607 3.80752 2.95607 3.63179 3.13179C3.45607 3.30752 3.45607 3.59241 3.63179 3.76814L4.86366 5L3.63179 6.23186C3.45607 6.40759 3.45607 6.69248 3.63179 6.86821C3.71965 6.95606 3.83481 7 3.94996 7C4.06511 7 4.18028 6.95607 4.26813 6.86821L5.5 5.63634L6.73186 6.86821C6.81972 6.95606 6.93488 7 7.05003 7C7.16518 7 7.28034 6.95607 7.3682 6.86821C7.54392 6.69248 7.54392 6.40759 7.3682 6.23186L6.13634 5Z" fill="white" />
                            </svg>
                        </button>
                    </div>
                )
            })}
        </div>
    );
};

export default SelectedFiltersBadge;