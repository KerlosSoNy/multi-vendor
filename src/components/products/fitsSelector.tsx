import React from 'react';
import type { AttributeOption } from '../../types';



interface SizeSelectorProps {
    selectSize: (size: string) => void;
    selectedSize: string;
    sizes: AttributeOption[];
}

const FitSelector: React.FC<SizeSelectorProps> = ({ selectSize, selectedSize, sizes }) => {
    return (
        <div className="flex flex-col gap-1 items-start">
            <div className="flex flex-row gap-3">
                {sizes.map((size) => (
                    <div className="relative" key={size.label}>
                        <button
                            title={size?.description}
                            className={`w-fit min-w-[52px] h-[25px] 2xl:h-[52px] px-1 lg:px-[5px] 2xl:px-2 rounded-[12px] flex items-center justify-center font-bold text-[14px]
                            transition border-2 relative
                            ${selectedSize === size.value
                                    ? 'bg-[#FF7043] text-white '
                                    : 'bg-white text-[#1A202C] border-[#E5E7EB]'
                                }`}
                            onClick={() => selectSize(size.value)}
                        // disabled={size.disabled}
                        >
                            {size.label}
                            {/* {size.disabled && (
                                <div className="absolute bg-[#BBBBBB] h-[1px] w-[110%] rotate-[-15deg] bottom-1/2 -translate-y-1/2 z-[10] left-1/2 -translate-x-1/2 opacity-50" />
                            )} */}
                        </button>
                        {/* {
                            size.discount && (
                                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full px-[4px]">
                                    %
                                </span>
                            )
                        } */}
                    </div>
                ))}
            </div>
        </div >
    );
};

export default FitSelector;


// size.disabled
// ? 'text-[#BBBBBB] bg-[#F5F5F5] !border-[0px]'