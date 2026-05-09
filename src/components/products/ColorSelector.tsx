import React from 'react';

interface Color {
    value: string;
    discount?: boolean;
}

interface ColorSelectorProps {
    selectedColor: string | null;
    colors: Color[];
    onColorSelect: (color: string) => void;
    availableColors: string[];
    disabled?: boolean; // Add disabled prop
}

const ColorSelector: React.FC<ColorSelectorProps> = ({
    selectedColor,
    colors,
    availableColors,
    onColorSelect,
    disabled = false // Default to false
}) => {
    return (
        <div className={`flex flex-col gap-1 items-start ${disabled ? 'opacity-50' : ''}`}>
            <div className="flex flex-row gap-4 items-center">
                {colors.map((color) => {
                    const isIndividuallyDisabled = !availableColors.includes(color.value);
                    const isButtonDisabled = disabled || isIndividuallyDisabled;

                    return (
                        <div className="relative overflow-hidden" key={color.value}>
                            <button
                                className={`relative rounded-full border-2 duration-500 transition-all noShrink flex items-center justify-center 
                                    ${isButtonDisabled
                                        ? 'text-[#BBBBBB] bg-[#F5F5F5] !border-[0px] cursor-not-allowed'
                                        : selectedColor === color.value
                                            ? 'border-second-color w-[50px] h-[50px] hover:scale-105'
                                            : 'border-gray-300 w-[44px] h-[44px] hover:border-second-color hover:scale-105'
                                    } ${color.value === 'white' && !isButtonDisabled ? 'bg-transparent' : ''}`}
                                style={{
                                    backgroundColor: color.value !== 'white' && !isButtonDisabled ? color.value : ''
                                }}
                                onClick={() => !isButtonDisabled && onColorSelect(color.value)}
                                disabled={isButtonDisabled}
                            >
                                {color.value === 'white' && !isButtonDisabled && (
                                    <span className="absolute inset-0 rounded-full bg-white border pointer-events-none"></span>
                                )}
                                {isButtonDisabled && (
                                    <div className="absolute bg-[#BBBBBB] h-[1px] w-[110%] rotate-[-15deg] bottom-1/2 -translate-y-1/2 z-[10] left-1/2 -translate-x-1/2 opacity-50" />
                                )}
                            </button>
                            {color.discount && !disabled && (
                                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full px-[4px]">
                                    %
                                </span>
                            )}
                        </div>
                    )
                })}
            </div>
            {disabled && (
                <span className="text-xs text-[#9CA3AF] mt-1">
                    Please select a size first
                </span>
            )}
        </div>
    );
};

export default ColorSelector;