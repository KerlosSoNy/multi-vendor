import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { FaEyeSlash } from 'react-icons/fa';
import { IoEyeSharp } from 'react-icons/io5';

type InputAndLabelProps = {
    label?: string;
    isWhite?: boolean;
    error?: string | any;
    width?: string;
    placeholder?: string;
    icon?: React.ReactNode;
    see?: boolean;
    normalChange?: boolean;
    isLogin?: boolean;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    setData?: React.Dispatch<React.SetStateAction<any>>;
    type?: React.ComponentProps<'input'>['type'];
} & React.ComponentProps<'input'>;

export default function InputAndLabel({
    label,
    error,
    width = 'w-full',
    placeholder,
    icon,
    isWhite,
    isLogin,
    setData,
    see = false,
    type,
    normalChange = false,
    ...props
}: InputAndLabelProps) {
    const [visible, setVisible] = useState(true);
    const [typeInput, setTypeInput] = useState(type);
    const { t } = useTranslation();
    const handleVisible = () => {
        setTypeInput(typeInput === 'password' ? 'text' : 'password');
        setVisible(!visible);
    };

    const handleOnChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (setData) {
            setData((prevData: any) => ({
                ...prevData,
                [e.target.name]: e.target.value,
            }));
        }
    }
    const [isFocused, setIsFocused] = useState(false);
    return (
        <div
            className={`flex flex-col relative dark:text-white ${width}`}
        >
            <div className='flex flex-row'>
                <label
                    id={label}
                    htmlFor={label}
                    className={`text-[14px] font-[400] mb-2.5 text-[#333333]`}
                >
                    {label}
                    {props.required && <span className='text-red-500 ms-1 font-bold'>*</span>}
                </label>
            </div>
            <div className={`relative w-[100%] overflow-hidden rounded-[8px] bg-[#F4F4F5] h-[44px] ${error ? 'border-red-500 border-[2px] !bg-[#FF0000]/10' : isLogin ? 'border-[#1f1f1f]' : isFocused || (props.value !== '' && props.value) ? 'border-main-color' : isWhite ? 'border-[#818181]/20' : ' border-[#000000]/10'} `}>
                <input
                    title={label}
                    placeholder={placeholder}
                    id={label}
                    {...props}
                    onFocus={() => setIsFocused(true)}
                    onBlur={() => setIsFocused(false)}
                    onChange={!normalChange ? handleOnChange : props.onChange}
                    type={typeInput || type}
                    autoComplete='off'
                    className={`${icon ? 'px-3' : ''
                        }
                        font-normal
                        text-[12px]
                        bg-transparent
                        ${error ? 'text-[#1F1F1F]' : ' text-[#1F1F1F]/50'} outline-none  w-full h-[44px] px-2`}
                />
                {icon && (
                    <div
                        className={`absolute hidden start-1
                            } top-1/2 text-[#D6D6D6] transform mx-3 -translate-y-1/2 text-2xl`}
                    >
                        {icon}
                    </div>
                )}
                {see && (
                    <button
                        title='See Password'
                        type='button'
                        aria-label={`see ${label}`}
                        onClick={handleVisible}
                        className={`absolute z-50 end-4 pb-2 md:pb-0 ${error ? 'top-1/2' : 'top-1/2'
                            } -translate-y-1/2 text-2xl`}
                    >
                        {visible ? (
                            <FaEyeSlash className='text-[#84818A]' />
                        ) : (
                            <IoEyeSharp className='text-[#84818A]' />
                        )}
                    </button>
                )}
            </div>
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
        </div>
    );
}
