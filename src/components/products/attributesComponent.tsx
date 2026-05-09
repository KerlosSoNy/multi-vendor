import React from 'react';

interface AttributeOption {
    value: string;
    label?: string;
    name?: string;
    discount?: boolean;
}

interface ProductAttribute {
    id: number;
    slug: string;
    name: string;
    display_name: string;
    options: AttributeOption[];
    is_required: boolean;
    type: string;
}

interface DynamicAttributeSelectorProps {
    attributes: ProductAttribute[];
    selectedAttributes: { [slug: string]: string | null };
    availableOptions: { [slug: string]: string[] };
    onAttributeSelect: (slug: string, value: string) => void;
    primaryAttribute?: string | null;
}

// Helper to determine if a color is light (for text contrast)
const isLightColor = (color: string): boolean => {
    const lightColors = ['white', 'yellow', 'lightyellow', 'lightgray', 'lightgrey', 'beige', 'ivory', 'cream', 'snow', 'mintcream'];
    if (lightColors.includes(color.toLowerCase())) return true;

    if (color.startsWith('#')) {
        const hex = color.replace('#', '');
        const r = parseInt(hex.substr(0, 2), 16);
        const g = parseInt(hex.substr(2, 2), 16);
        const b = parseInt(hex.substr(4, 2), 16);
        const brightness = (r * 299 + g * 587 + b * 114) / 1000;
        return brightness > 155;
    }

    return false;
};

// Helper to check if slug is color type
const isColorAttribute = (slug: string): boolean => {
    const lowerSlug = slug.toLowerCase();
    return lowerSlug === 'color' ||
        lowerSlug.includes('color') ||
        lowerSlug.includes('colour');
};


const DynamicAttributeSelector: React.FC<DynamicAttributeSelectorProps> = ({
    attributes,
    selectedAttributes,
    availableOptions,
    onAttributeSelect,
    primaryAttribute
}) => {
    if (!attributes || attributes.length === 0) {
        return null;
    }

    // Check if primary attribute is selected (for showing "select X first" message)
    const isPrimarySelected = primaryAttribute ? !!selectedAttributes[primaryAttribute] : true;

    return (
        <div className="flex flex-col gap-4">
            {attributes.map((attr) => {
                const isColor = isColorAttribute(attr.slug);
                const isPrimary = attr.slug === primaryAttribute;
                const isDisabled = !isPrimary && !isPrimarySelected;
                const selectedValue = selectedAttributes[attr.slug];
                const available = availableOptions[attr.slug] || [];

                return (
                    <div
                        className={`flex flex-col mt-2.5 shrink-0 ${isDisabled ? 'opacity-50' : ''}`}
                        key={attr.slug}
                    >
                        {/* Attribute Label */}
                        <h4 className="font-bold text-[16px] text-[#374151] mb-3">
                            {attr.name}
                            {/* {attr.is_required && <span className="text-red-500 ml-1">*</span>} */}
                            {/* {selectedValue && !isColor && (
                                <span className="font-normal text-[14px] text-[#6B7280] ml-2">
                                    : {selectedValue}
                                </span>
                            )} */}
                        </h4>

                        {/* Attribute Options */}
                        <div className="flex flex-row gap-4 items-center flex-wrap">
                            {attr.options.map((option) => {
                                const isIndividuallyDisabled = !available.includes(option.value);
                                const isButtonDisabled = isDisabled || isIndividuallyDisabled;
                                const isSelected = selectedValue === option.value;

                                // Render Color Button
                                if (isColor) {
                                    return (
                                        <div className="relative overflow-hidden" key={option.value}>
                                            <button
                                                type="button"
                                                className={`relative rounded-full duration-500 transition-all noShrink flex items-center justify-center 
                                                    ${isButtonDisabled
                                                        ? 'text-[#BBBBBB] bg-gray-600 !border-[0px] cursor-not-allowed w-[44px] h-[44px]'
                                                        : isSelected
                                                            ? 'w-[50px] h-[50px] hover:scale-105'
                                                            : 'border-gray-300 w-[44px] h-[44px] hover:border-second-color hover:scale-105'
                                                    } ${option.value === 'white' && !isButtonDisabled ? 'bg-transparent' : ''}`}
                                                style={{
                                                    backgroundColor: option.value !== 'white' && !isButtonDisabled ? option.value : ''
                                                }}
                                                onClick={() => !isButtonDisabled && onAttributeSelect(attr.slug, option.value)}
                                                disabled={isButtonDisabled}
                                                aria-label={option.label || option.name || option.value}
                                            >
                                                {/* White color inner border */}
                                                {option.value === 'white' && !isButtonDisabled && (
                                                    <span className="absolute inset-0 rounded-full bg-white border pointer-events-none"></span>
                                                )}

                                                {/* Checkmark for selected */}
                                                {isSelected && !isButtonDisabled && (
                                                    <span className={`z-10 text-sm font-bold ${isLightColor(option.value) ? 'text-gray-800' : 'text-white'}`}>
                                                        ✓
                                                    </span>
                                                )}

                                                {/* Disabled strikethrough line */}
                                                {isButtonDisabled && (
                                                    <div className="absolute bg-[#BBBBBB] h-[1px] w-[110%] rotate-[-15deg] bottom-1/2 -translate-y-1/2 z-[10] left-1/2 -translate-x-1/2 opacity-50" />
                                                )}
                                            </button>

                                            {/* Discount badge */}
                                            {option.discount && !isButtonDisabled && (
                                                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full px-[4px]">
                                                    %
                                                </span>
                                            )}
                                        </div>
                                    );
                                }

                                // Render Size/Text Button
                                return (
                                    <div className="relative" key={option.value}>
                                        <button
                                            type="button"
                                            className={`relative rounded-[8px] border-2 duration-500 transition-all noShrink flex items-center justify-center px-4 py-2 min-w-[50px] min-h-[44px]
                                                ${isButtonDisabled
                                                    ? 'text-[#BBBBBB] bg-[#F5F5F5] border-transparent cursor-not-allowed'
                                                    : isSelected
                                                        ? 'border-second-color bg-second-color/10 text-second-color font-semibold hover:scale-105'
                                                        : 'border-gray-300 bg-white text-[#374151] hover:border-second-color hover:scale-105'
                                                }`}
                                            onClick={() => !isButtonDisabled && onAttributeSelect(attr.slug, option.value)}
                                            disabled={isButtonDisabled}
                                        >
                                            {option.label || option.name || option.value}

                                            {/* Disabled strikethrough line */}
                                            {isButtonDisabled && (
                                                <div className="absolute bg-[#BBBBBB] h-[1px] w-[80%] rotate-[-15deg] z-[10] opacity-70" />
                                            )}
                                        </button>

                                        {/* Discount badge for size */}
                                        {option.discount && !isButtonDisabled && (
                                            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full px-[4px]">
                                                %
                                            </span>
                                        )}
                                    </div>
                                );
                            })}
                        </div>

                        {/* "Select X first" message */}
                        {isDisabled && primaryAttribute && (
                            <span className="text-xs text-[#9CA3AF] mt-2">
                                {`Please select ${attributes.find(a => a.slug === primaryAttribute)?.display_name?.toLowerCase() || 'an option'} first`}
                            </span>
                        )}
                    </div>
                );
            })}
        </div>
    );
};

export default DynamicAttributeSelector;