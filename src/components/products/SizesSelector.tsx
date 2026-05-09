import React, { useEffect } from 'react';
import type { AttributeOption } from '../../types';

interface SizeSelectorProps {
    selectSize: (size: string) => void;
    selectedSize: string | null;
    sizes: AttributeOption[];
    isSizes?: boolean;
    availableSizes: string[];
    disabled?: boolean; // Add disabled prop
}

const SizeSelector: React.FC<SizeSelectorProps> = ({
    selectSize,
    selectedSize,
    availableSizes,
    isSizes = false,
    sizes,
    disabled = false // Default to false
}) => {
    useEffect(() => {
        sizes.filter((size) => {
            if (size.is_selected && !disabled) { // Don't auto-select if disabled
                selectSize(size.value);
            }
        })
    }, [sizes, disabled])

    return (
        <div className={`flex flex-col gap-1 items-start ${disabled ? 'opacity-50' : ''}`}>
            <div className="flex flex-row gap-3">
                {sizes.map((size) => {
                    const isIndividuallyDisabled = !availableSizes.includes(size.value);
                    const isButtonDisabled = disabled || isIndividuallyDisabled;

                    return (
                        <div className="relative" key={size.label}>
                            <button
                                title={size?.description}
                                className={` h-[25px] 2xl:h-[52px] ${!isSizes ? "px-1 lg:px-[5px] 2xl:px-2 w-fit min-w-[52px]" : "w-[25px] 2xl:w-fit"} px-4 rounded-[12px] flex items-center justify-center font-bold text-[12px] 2xl:text-[14px]
                                transition border-2 relative
                                ${isButtonDisabled
                                        ? 'text-[#BBBBBB] bg-[#F5F5F5] !border-[0px] cursor-not-allowed'
                                        : selectedSize === size.value
                                            ? 'bg-main-color text-white'
                                            : 'bg-white text-[#1A202C] border-[#E5E7EB] hover:border-main-color'
                                    }`}
                                onClick={() => !isButtonDisabled && selectSize(size.value)}
                                disabled={isButtonDisabled}
                            >
                                {size.label}
                                {isButtonDisabled && (
                                    <div className="absolute bg-[#BBBBBB] h-[1px] w-[110%] rotate-[-15deg] bottom-1/2 -translate-y-1/2 z-[10] left-1/2 -translate-x-1/2 opacity-50" />
                                )}
                            </button>
                        </div>
                    )
                })}
            </div>
            {disabled && (
                <span className="text-xs text-[#9CA3AF] mt-1">
                    Please select a color first
                </span>
            )}
        </div>
    );
};

export default SizeSelector;