import React from "react";

interface FilterDropdownProps {
    t: any;
    selected: string;
    totalChildren: number;
    children: any[];
    selectedFilters: Record<string, number[]>;
    onToggleChild: (value: any) => void;
}

const FilterDropdown: React.FC<FilterDropdownProps> = ({
    t,
    selected,
    totalChildren,
    children,
    selectedFilters,
    onToggleChild
}) => {
    return (
        <div className="flex flex-col w-full bg-[#F8FAFC]/20 border border-[#E2E8F0]/30 px-4 py-2.5 rounded-[20px]">
            <div className='w-full flex flex-row items-center justify-between pb-2.5 border-b-[1px] border-[#DDDDDD]'>
                <span className='text-[14px] md:text-[20px] font-bold text-white'>
                    {t('filter_sort')} {selected} ({totalChildren})
                </span>
                <div className='h-[28px] md:h-[37px] w-[140px] md:w-[220px] rounded-full bg-white/20 flex items-center flex-row p-1'>
                    <input
                        type="text"
                        placeholder={t('search_placeholder')}
                        title='Search'
                        className='w-full h-full bg-transparent outline-none px-2.5 text-[10px] md:text-[12px] text-black'
                    />
                    <button
                        title='Search'
                        type='button'
                        className='w-[20px] md:w-[28px] shrink-0 h-[20px] md:h-[28px] bg-main-color rounded-full flex items-center justify-center'
                    >
                        <svg className="w-[17px] h-[12px] md:h-[17px]" width="17" height="17" viewBox="0 0 17 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M7.79167 14.1667C11.3125 14.1667 14.1667 11.3125 14.1667 7.79169C14.1667 4.27087 11.3125 1.41669 7.79167 1.41669C4.27085 1.41669 1.41667 4.27087 1.41667 7.79169C1.41667 11.3125 4.27085 14.1667 7.79167 14.1667Z" stroke="white" strokeWidth="1.04717" strokeLinecap="round" strokeLinejoin="round" />
                            <path d="M13.4087 14.6553C13.7841 15.7886 14.6412 15.902 15.2999 14.9103C15.902 14.0036 15.5054 13.2599 14.4145 13.2599C13.607 13.2528 13.1537 13.8832 13.4087 14.6553Z" stroke="white" strokeWidth="1.04717" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </button>
                </div>
            </div>
            <div className="flex flex-row flex-wrap mt-[15px] items-center gap-1 md:gap-[6px] max-h-[176px] overflow-y-auto">
                {totalChildren > 0 ? (
                    children?.map((child: any, index: number) => (
                        <div
                            key={index}
                            onClick={() => onToggleChild(child.value)}
                            className="h-[30px] md:h-[40px] rounded-[9px] bg-white/[27%] border border-white flex  items-center flex-row px-[8px] md:px-3 gap-[6px] hover:cursor-pointer"
                        >
                            <div className={`w-[10px] md:w-[15px] h-[10px] md:h-[15px] border-[2px] border-white rounded-[3px] flex items-center justify-center ${selectedFilters[selected]?.includes(child.value || child.value?.toString() || "") && 'bg-white'
                                }`}>
                                {selectedFilters[selected]?.includes(child.value || child.value?.toString() || "") && (
                                    <svg width="10" height="7" viewBox="0 0 10 7" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M3.41997 5.47216L8.90063 0.187083C9.02997 0.0623609 9.18086 0 9.35331 0C9.52576 0 9.67666 0.0623609 9.80599 0.187083C9.93533 0.311804 10 0.460015 10 0.631715C10 0.803415 9.93533 0.951418 9.80599 1.07572L3.87265 6.81292C3.74332 6.93764 3.59242 7 3.41997 7C3.24752 7 3.09663 6.93764 2.96729 6.81292L0.186544 4.1314C0.0572069 4.00668 -0.00487502 3.85868 0.00029847 3.68739C0.00547196 3.51611 0.0729427 3.3679 0.202711 3.24276C0.332479 3.11762 0.486175 3.05526 0.663798 3.05568C0.841421 3.05609 0.994901 3.11846 1.12424 3.24276L3.41997 5.47216Z" fill="#F15A29" />
                                    </svg>
                                )}
                            </div>
                            <span className="text-[10px] md:text-[11px] text-white">{child?.name || child?.label}</span>
                        </div>
                    ))
                ) : (
                    <div className="w-full h-[100px] flex items-center justify-center">
                        <span className='text-[11px] text-white text-center'>{t('no_categories')}</span>
                    </div>
                )}
            </div>
        </div>
    );
};

export default FilterDropdown;