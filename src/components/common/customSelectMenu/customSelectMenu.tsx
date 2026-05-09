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

const CustomSelectMenu: FC<CustomSelectMenuProps> = ({
    options = [],
    name,
    isMultiChoices = false,
    label,
    isDisabled,
    placeholder,
    onChange,
    customstyle,
    defaultData,
    loading,
    error,
    fullyRounded,
}) => {
    const { t } = useTranslation();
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
            color: "#fff",
            backgroundColor: "transparent",
            height: fullyRounded ? "27px" : '52px',
            borderRadius: fullyRounded ? "4px" : "12px",
            borderColor: '',
            borderWidth: '',
            boxShadow: state.isFocused ? "" : "0 0 0 0px rgba(156, 107, 50, 0.4)",
            "&:hover": {
                borderColor: error ? "red" : "#CDA63D6B",
            },
        }),
        singleValue: (provided) => ({
            ...provided,
            color: "#fff", // ✅ Change this to your desired color
        }),
        menu: (provided) => ({
            ...provided,
            color: "#333",
            zIndex: 1000,
            boxShadow: "0 4px 12px rgba(0, 0, 0, 0.15)", // ✅ shadow here
            borderRadius: "8px", // optional: make the menu rounded
            backgroundColor: "#fff",
        }),
        dropdownIndicator: (provided) => ({
            ...provided,
            color: "#fff", // Arrow color
            "&:hover": {
                color: "#fff",
            },
        }),
        container: (provided) => ({
            ...provided,
            borderRadius: "80px",
            color: "#fff",
            ...customstyle,
        }),
        menuPortal: (provided) => ({
            ...provided,
            color: "#fff",
            zIndex: 1000,
            border: '0px'
        }),
    };
    return (
        <div className="bg-white/10 py-[4px] px-[8px] rounded-[5px] border-[1px] border-white/10 h-[60px]">
            {label ? (
                <h1 className="text-[8px] font-extrabold mt-1 text-[#fff] "
                >
                    {label}
                </h1>
            ) : null}

            <Select
                placeholder={<div className="text-white -ms-2">{placeholder || label && t(`select`, { label: `${label}` }) || t(`selectFromMenu`)}</div>}
                isDisabled={!!isDisabled}
                isSearchable={true}
                isClearable={false}
                isLoading={loading}
                isMulti={isMultiChoices}
                defaultValue={selectedValue}
                name={name}
                className="text-nowrap !text-white"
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
            {error && (
                <div className="ps-2 text-red-500">{t(`${error}`)}</div>
            )}
        </div>
    );
};

export default CustomSelectMenu;