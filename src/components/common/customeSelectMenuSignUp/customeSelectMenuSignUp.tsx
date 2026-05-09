import { useState, useEffect } from "react";
import type { FC } from "react"
import Select from "react-select";
import type { SingleValue, MultiValue, StylesConfig } from "react-select";
import { useTranslation } from "react-i18next";

interface OptionType {
    id: number;
    name: string;
}

interface CustomSelectMenuProps {
    options?: OptionType[];
    selected?: boolean;
    isCart?: boolean;
    name?: string;
    sx?: object;
    isMultiChoices?: boolean;
    label?: string;
    isDisabled?: boolean;
    placeholder?: string;
    onChange?: (
        value: SingleValue<OptionType> | MultiValue<OptionType>,
        name?: string
    ) => void;
    defaultData?: number | undefined | null;
    customstyle?: object;
    loading?: boolean;
    helperText?: string;
    fullWidth?: boolean;
    fullyRounded?: boolean;
    error?: string;
    width?: string;
    higth?: string;
    isFormed?: boolean;
}

const CustomSelectMenuSignUp: FC<CustomSelectMenuProps> = ({
    options = [],
    name,
    isMultiChoices = false,
    label,
    isDisabled,
    placeholder,
    onChange,
    customstyle,
    defaultData,
    isCart,
    loading,
    error,
}) => {
    const { t, i18n } = useTranslation();
    const [selectedValue, setSelectedValue] = useState<any>(null);

    useEffect(() => {
        if (defaultData !== undefined) {
            const updatedSelectedObject =
                options.length > 0 &&
                options?.find((option) => option.id === defaultData);
            setSelectedValue(updatedSelectedObject || null);
        } else {
            setSelectedValue(null)
        }
    }, [defaultData, options]);

    const handleOnChange = (
        selectedOption: SingleValue<OptionType> | MultiValue<OptionType>
    ) => {
        setSelectedValue(selectedOption);
        if (onChange) onChange(selectedOption, name);
    };

    const customStyles: StylesConfig<OptionType, boolean> = {
        control: (provided, state) => ({
            ...provided,
            color: "#333",
            padding: i18n.language === "en" ? '0px 5px 0px 15px' : '0px 15px 0px 5px',
            backgroundColor: isCart ? "#F4F4F5" : error ? "#FF000019" : "#F6F6F6",
            height: isCart ? "51px" : '44px',
            borderRadius: isCart ? "11px" : "6px",
            borderColor: error ? 'red' : state.isFocused ? "" : '#00000019',
            borderWidth: isCart ? '0px' : '2px',
            boxShadow: state.isFocused ? "" : "0 0 0 0px rgba(156, 107, 50, 0.4)",
            "&:hover": {
                borderColor: error ? "red" : state.isFocused ? "#00000019" : "#00000019",
            },
        }),
        singleValue: (provided) => ({
            ...provided,
            color: "#333", // ✅ Change this to your desired color
        }),
        menu: (provided) => ({
            ...provided,
            color: "#333",
            zIndex: 1000,
            boxShadow: "0 4px 12px rgba(0, 0, 0, 0.15)", // ✅ shadow here
            borderRadius: "8px", // optional: make the menu rounded
        }),
        dropdownIndicator: (provided) => ({
            ...provided,
            color: "#333", // Arrow color
            "&:hover": {
                color: "#333",
            },
        }),
        container: (provided) => ({
            ...provided,
            borderRadius: "80px",
            color: "#333",
            ...customstyle,
        }),
        menuPortal: (provided) => ({
            ...provided,
            color: "#333",
            zIndex: 1000,
            border: '0px'
        }),
    };
    return (
        <div className="bg-white/10 rounded-[5px] border-[1px] border-white/10 h-fit">
            {label ? (
                <h1
                    className={` text-[#000000] font-[400] text-[14px] mb-1.5 inputLabel `}
                >
                    {label}
                </h1>
            ) : null
            }

            <Select
                placeholder={<div className="text-[##333] -ms-2">{placeholder || label && t(`select`, { label: `${label}` }) || t(`selectFromMenu`)}</div>}
                isDisabled={!!isDisabled}
                isSearchable={true}
                isClearable={false}
                isLoading={loading}
                isMulti={isMultiChoices}
                formatOptionLabel={(option) => (
                    <div className="flex items-center">
                        {option.icon && (
                            <img
                                src={option.icon}
                                alt={option.label}
                                className="w-[24px] h-[24px] object-cover rounded-[2px] me-6"
                            />
                        )}
                        <span>{option.name}</span>
                    </div>
                )}
                defaultValue={selectedValue}
                name={name}
                className="text-nowrap !text-[#333]"
                value={selectedValue}
                onChange={handleOnChange}
                getOptionLabel={(option) => option.name}
                getOptionValue={(option) => option.id.toString()}
                options={
                    options?.length > 0
                        ? options?.map((item) => ({ ...item, name: t(item.name) }))
                        : []
                }
                styles={customStyles}
            />
            {<div className='min-h-[15px] 2xl:min-h-[24px] '>
                {error && <div className='text-red-500 text-sm min-h-[15px] 2xl:min-h-[24px] flex flex-row items-center gap-2 mt-1.5'>
                    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <circle cx="9" cy="9" r="9" fill="url(#paint0_linear_67_13075)" />
                        <path d="M8.79539 11.0463C9.00974 11.0473 9.21671 10.9681 9.37567 10.8243C9.53462 10.6805 9.63407 10.4825 9.65448 10.2691L10.1372 5.4418C10.1544 5.27097 10.1355 5.09843 10.0818 4.93535C10.0281 4.77227 9.94084 4.62226 9.82556 4.49503C9.71028 4.36779 9.56959 4.26616 9.41257 4.19671C9.25556 4.12725 9.08572 4.09151 8.91402 4.0918H8.67675C8.50523 4.0918 8.33562 4.12775 8.17885 4.19733C8.02208 4.26691 7.88163 4.36858 7.76657 4.49579C7.65151 4.62299 7.56439 4.77289 7.51083 4.93584C7.45727 5.09878 7.43846 5.27114 7.45561 5.4418L7.93834 10.2691C7.95872 10.4821 8.05788 10.6799 8.2164 10.8236C8.37492 10.9674 8.58139 11.0468 8.79539 11.0463Z" fill="url(#paint1_linear_67_13075)" />
                        <path d="M8.7951 14.3163C9.58587 14.3163 10.2269 13.6752 10.2269 12.8845C10.2269 12.0937 9.58587 11.4526 8.7951 11.4526C8.00433 11.4526 7.36328 12.0937 7.36328 12.8845C7.36328 13.6752 8.00433 14.3163 8.7951 14.3163Z" fill="url(#paint2_linear_67_13075)" />
                        <path d="M8.79539 11.0463C9.00974 11.0473 9.21671 10.9681 9.37567 10.8243C9.53462 10.6805 9.63407 10.4825 9.65448 10.2691L10.1372 5.4418C10.1544 5.27097 10.1355 5.09843 10.0818 4.93535C10.0281 4.77227 9.94084 4.62226 9.82556 4.49503C9.71028 4.36779 9.56959 4.26616 9.41257 4.19671C9.25556 4.12725 9.08572 4.09151 8.91402 4.0918H8.67675C8.50523 4.0918 8.33562 4.12775 8.17885 4.19733C8.02208 4.26691 7.88163 4.36858 7.76657 4.49579C7.65151 4.62299 7.56439 4.77289 7.51083 4.93584C7.45727 5.09878 7.43846 5.27114 7.45561 5.4418L7.93834 10.2691C7.95872 10.4821 8.05788 10.6799 8.2164 10.8236C8.37492 10.9674 8.58139 11.0468 8.79539 11.0463Z" fill="url(#paint3_linear_67_13075)" />
                        <path d="M8.7951 14.3163C9.58587 14.3163 10.2269 13.6752 10.2269 12.8845C10.2269 12.0937 9.58587 11.4526 8.7951 11.4526C8.00433 11.4526 7.36328 12.0937 7.36328 12.8845C7.36328 13.6752 8.00433 14.3163 8.7951 14.3163Z" fill="url(#paint4_linear_67_13075)" />
                        <defs>
                            <linearGradient id="paint0_linear_67_13075" x1="9" y1="0" x2="9" y2="18" gradientUnits="userSpaceOnUse">
                                <stop stopColor="#FF0000" />
                                <stop offset="1" stopColor="#CD0000" />
                            </linearGradient>
                            <linearGradient id="paint1_linear_67_13075" x1="7.28911" y1="5.15053" x2="10.2477" y2="9.45703" gradientUnits="userSpaceOnUse">
                                <stop stopColor="white" />
                                <stop offset="1" stopColor="#E1E1E1" />
                            </linearGradient>
                            <linearGradient id="paint2_linear_67_13075" x1="7.88651" y1="11.9759" x2="9.64437" y2="13.7337" gradientUnits="userSpaceOnUse">
                                <stop stopColor="white" />
                                <stop offset="1" stopColor="#E1E1E1" />
                            </linearGradient>
                            <linearGradient id="paint3_linear_67_13075" x1="7.28911" y1="5.15053" x2="10.2477" y2="9.45703" gradientUnits="userSpaceOnUse">
                                <stop stopColor="white" />
                                <stop offset="1" stopColor="#C3C3C3" />
                            </linearGradient>
                            <linearGradient id="paint4_linear_67_13075" x1="7.88651" y1="11.9759" x2="9.64437" y2="13.7337" gradientUnits="userSpaceOnUse">
                                <stop stopColor="white" />
                                <stop offset="1" stopColor="#C3C3C3" />
                            </linearGradient>
                        </defs>
                    </svg>
                    <span> {t(`${error}`)}</span>
                </div>}
            </div>}
        </div >
    );
};

export default CustomSelectMenuSignUp;