// FilterSelect.tsx
import React, { useState, useEffect, useRef, useCallback } from 'react';

// Types
export interface SortOption {
    value: string;
    label: string;
}

export interface FilterSelectProps {
    options: SortOption[];
    placeholder?: string;
    onChange?: (value: string | null) => void;
    className?: string;
    value?: string | null; // ✅ Add controlled value prop
}

// Chevron Icon Component
const ChevronDownIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
    >
        <g clipPath="url(#clip0_774_36124)">
            <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M13.0472 16.5438C12.7717 16.8359 12.3984 17 12.0091 17C11.6198 17 11.2464 16.8359 10.971 16.5438L5.43004 10.6626C5.1546 10.37 4.99991 9.9732 5 9.5595C5.00009 9.1458 5.15496 8.74908 5.43053 8.45662C5.70611 8.16415 6.07981 7.9999 6.46944 8C6.85907 8.0001 7.2327 8.16453 7.50815 8.45714L12.0091 13.2362L16.51 8.45714C16.7869 8.17287 17.1579 8.01547 17.5431 8.01883C17.9283 8.02219 18.2968 8.18604 18.5693 8.4751C18.8417 8.76415 18.9964 9.15528 18.9999 9.56423C19.0035 9.97319 18.8556 10.3673 18.5881 10.6616L13.0481 16.5449L13.0472 16.5438Z"
                fill="white"
            />
        </g>
        <defs>
            <clipPath id="clip0_774_36124">
                <rect width="24" height="24" fill="white" />
            </clipPath>
        </defs>
    </svg>
);

// Radio Button Component
interface RadioButtonProps {
    isSelected: boolean;
    onClick: () => void;
}

const RadioButton: React.FC<RadioButtonProps> = ({ isSelected, onClick }) => (
    <div
        onClick={(e) => {
            e.stopPropagation();
            onClick();
        }}
        className={`w-4 h-4 duration-300 transition-all flex items-center justify-center rounded-full cursor-pointer ${isSelected ? 'bg-[#D98E5D]' : 'bg-[#EAEBEE]'
            }`}
    >
        <div
            className={`w-2 h-2 rounded-full ${isSelected ? 'bg-[#D98E5D]' : 'bg-[#EAEBEE]'
                } border-2 border-white`}
        />
    </div>
);

// Custom Hook for Click Outside
const useClickOutside = (
    ref: React.RefObject<HTMLElement | null>,
    callback: () => void,
    isActive: boolean
): void => {
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent): void => {
            if (ref.current && !ref.current.contains(event.target as Node)) {
                callback();
            }
        };

        if (isActive) {
            document.addEventListener('mousedown', handleClickOutside);
        }

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [ref, callback, isActive]);
};

// Main Component
export const FilterSelect: React.FC<FilterSelectProps> = ({
    options,
    placeholder = 'Choose sort type',
    onChange,
    className = '',
    value = null, // ✅ Controlled value
}) => {
    const [isOpen, setIsOpen] = useState<boolean>(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

    // Close on click outside
    useClickOutside(dropdownRef, () => setIsOpen(false), isOpen);

    const getDisplayText = useCallback((): string => {
        if (!value) return placeholder;

        const selectedOption = options.find((option) => option.value === value);
        return selectedOption ? selectedOption.label : placeholder;
    }, [value, options, placeholder]);

    const handleSelect = useCallback(
        (optionValue: string): void => {
            // Toggle: if same value selected, deselect it
            const newValue = value === optionValue ? null : optionValue;
            setIsOpen(false);
            onChange?.(newValue); // ✅ Let parent handle the state and URL
        },
        [value, onChange]
    );

    const toggleDropdown = useCallback((): void => {
        setIsOpen((prev) => !prev);
    }, []);

    return (
        <div className={`relative ${className} z-[1000]`} ref={dropdownRef}>
            {/* Trigger */}
            <div
                onClick={toggleDropdown}
                role="button"
                tabIndex={0}
                aria-haspopup="listbox"
                onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        toggleDropdown();
                    }
                    if (e.key === 'Escape') {
                        setIsOpen(false);
                    }
                }}
                className="h-[36px] w-[120px] md:w-[216px] rounded-full bg-white/20 border border-white/20 ms-1.5 flex flex-row items-center justify-between ps-[16px] pe-[8px] cursor-pointer"
            >
                <span className="text-[10px] md:text-[14px] text-white truncate">
                    {getDisplayText()}
                </span>
                <ChevronDownIcon
                    className={`flex-shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''
                        }`}
                />
            </div>

            {/* Dropdown */}
            <div
                role="listbox"
                aria-label={placeholder}
                className={`absolute left-1/2 -translate-x-1/2 mt-2 top-full flex flex-col transition-all duration-300 ${isOpen
                    ? 'w-[200px] md:w-[250px] bg-white shadow-[0px_10px_44px_0px_rgba(0,0,0,0.20)] z-50 rounded-[10px] pt-3 px-[22px] pb-3 opacity-100'
                    : 'w-0 h-0 opacity-0 overflow-hidden pointer-events-none'
                    }`}
            >
                {isOpen && (
                    <>
                        <span className="text-[10px] font-light text-gray-500 mb-2">
                            {placeholder}
                        </span>

                        {options.map((option, index) => (
                            <div
                                key={option.value}
                                onClick={() => handleSelect(option.value)}
                                role="option"
                                tabIndex={0}
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter' || e.key === ' ') {
                                        e.preventDefault();
                                        handleSelect(option.value);
                                    }
                                }}
                                className={`flex flex-row items-center gap-2 cursor-pointer hover:opacity-80 transition-opacity ${index > 0 ? 'mt-3' : ''
                                    }`}
                            >
                                <RadioButton
                                    isSelected={value === option.value}
                                    onClick={() => handleSelect(option.value)}
                                />
                                <span className="text-[12px] text-gray-800">
                                    {option.label}
                                </span>
                            </div>
                        ))}
                    </>
                )}
            </div>
        </div>
    );
};

export default FilterSelect;