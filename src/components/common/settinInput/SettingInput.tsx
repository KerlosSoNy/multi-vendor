import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { FaEyeSlash } from 'react-icons/fa';
import { IoEyeSharp } from 'react-icons/io5';

type InputAndLabelProps = {
    label?: string;
    error?: string;
    width?: string;
    placeholder?: string;
    icon?: React.ReactNode;
    see?: boolean;
    normalChange?: boolean;
    isLogin?: boolean;
    notAllowed?: boolean;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    setData?: React.Dispatch<React.SetStateAction<any>>;
    type?: React.ComponentProps<'input'>['type'];
} & React.ComponentProps<'input'>;

export default function SettingInput({
    label,
    error,
    notAllowed = false,
    width = 'w-full',
    placeholder,
    icon,
    isLogin,
    setData,
    see = false,
    type,
    normalChange = false,
    ...props
}: InputAndLabelProps) {
    const [visible, setVisible] = useState(true);
    const [typeInput, setTypeInput] = useState(type);
    const { t } = useTranslation()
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
        <div className='flex flex-col relative'>
            <div
                className={`flex flex-col relative h-[60px] py-[7px] px-[9px] rounded-[5px] font-semibold bg-white/10 border-[1px] ${error ? 'border-red-500' : notAllowed ? 'border-black/20 !bg-second-color' : isLogin ? 'border-[#1f1f1f]' : isFocused ? 'border-main-color' : ' border-[#fff]/10'} dark:text-white ${width}`}
            >
                <div className='flex flex-row'>
                    <label
                        id={label}
                        htmlFor={label}
                        className={`text-[11px] font-extrabold mb-0.5 ${notAllowed ? 'text-[#fff]/70' : 'text-[#fff] '}`}
                    >
                        {label}
                    </label>
                </div>
                <div className={`relative w-[100%] overflow-hidden `}>
                    <input
                        title={label}
                        placeholder={placeholder}
                        id={label}
                        {...props}
                        onFocus={() => setIsFocused(true)}
                        onBlur={() => setIsFocused(false)}
                        onChange={!normalChange ? handleOnChange : props.onChange}
                        type={typeInput || type}
                        className={`${icon ? 'px-13' : ''
                            }
                        text-[16px]
                        font-bold
                        placeholder:text-[15px]
                        ${notAllowed ? 'text-[#fff]/70' : 'text-[#fff] '} outline-none  w-full `}
                    />
                    {icon && (
                        <div
                            className={`absolute  start-1
                            } top-1/2 text-[#D6D6D6] transform mx-3 -translate-y-1/2 text-2xl`}
                        >
                            {icon}
                        </div>
                    )}
                </div>
                {see && (
                    <button
                        title='See Password'
                        type='button'
                        aria-label={`see ${label}`}
                        onClick={handleVisible}
                        className={`absolute z-50 end-4 ${error ? 'top-[30px]' : 'top-1/2'
                            } -translate-y-1/2 text-xl`}
                    >
                        {visible ? (
                            <FaEyeSlash className='text-[#fff]' />
                        ) : (
                            <IoEyeSharp className='text-[#fff]' />
                        )}
                    </button>
                )}
                {notAllowed &&
                    <div
                        className={`absolute z-50 end-4 bottom-[11px]  text-xl`}
                    >
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path fillRule="evenodd" clipRule="evenodd" d="M7.99935 14.6668C4.31735 14.6668 1.33268 11.6822 1.33268 8.00016C1.33268 4.31816 4.31735 1.3335 7.99935 1.3335C11.6813 1.3335 14.666 4.31816 14.666 8.00016C14.666 11.6822 11.6813 14.6668 7.99935 14.6668ZM11.27 12.2135L3.78602 4.7295C2.98833 5.75561 2.59279 7.03769 2.67371 8.33487C2.75463 9.63204 3.30643 10.855 4.22546 11.7741C5.14448 12.6931 6.36747 13.2449 7.66464 13.3258C8.96182 13.4067 10.2439 13.0112 11.27 12.2135ZM12.2127 11.2708C13.0104 10.2447 13.4059 8.96263 13.325 7.66546C13.2441 6.36828 12.6923 5.1453 11.7732 4.22627C10.8542 3.30725 9.63123 2.75544 8.33405 2.67452C7.03688 2.5936 5.7548 2.98914 4.72868 3.78683L12.2127 11.2708Z" fill="white" fillOpacity="0.71" />
                        </svg>

                    </div>
                }
            </div>
            {error && <span className='text-[#FF0000] text-[11px] mt-[15px] bg-[#FFD4D4] py-2 px-4 w-full rounded-[10px] border-s-[3px] border-[#FF0000] start-0'>{t(`${error}`)}</span>}
        </div>
    );
}
