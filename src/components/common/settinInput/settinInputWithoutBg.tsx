import React, { useState } from 'react';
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
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    setData?: React.Dispatch<React.SetStateAction<any>>;
    type?: React.ComponentProps<'input'>['type'];
} & React.ComponentProps<'input'>;

export default function SettinInputWithoutBg({
    label,
    error,
    width = 'w-full',
    placeholder,
    icon,
    setData,
    see = false,
    type,
    normalChange = false,
    ...props
}: InputAndLabelProps) {
    const [visible, setVisible] = useState(true);
    const [typeInput, setTypeInput] = useState(type);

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
    return (
        <div
            className={`flex flex-col relative h-[45px] py-[7px] px-[9px] rounded-[5px] font-semibold  dark:text-white ${width}`}
        >
            <div className='flex flex-row'>
                <label
                    id={label}
                    htmlFor={label}
                    className={`text-[8px] font-extrabold mb-0.5 text-[#fff]`}
                >
                    {label}
                </label>
            </div>
            <div className={`relative w-[100%] overflow-hidden flex flex-row  justify-start`}>
                <input
                    title={label}
                    placeholder={placeholder}
                    id={label}
                    {...props}
                    onChange={!normalChange ? handleOnChange : props.onChange}
                    type={typeInput || type}
                    className={`${icon ? 'px-13' : ''}
                    text-[15px]
                    font-bold
                    placeholder:text-[15px]
                    text-[#fff]
                    outline-none
                    w-auto
                    min-w-0
                    bg-transparent
                    inline-block
                    `}
                />
                {icon && (
                    <div
                        className={`absolute  start-1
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
                        className={`absolute z-50 end-4 ${error ? 'top-[22px]' : 'top-1/2'
                            } -translate-y-1/2 text-2xl`}
                    >
                        {visible ? (
                            <FaEyeSlash className='text-[#84818A]' />
                        ) : (
                            <IoEyeSharp className='text-[#84818A]' />
                        )}
                    </button>
                )}
                {error && <span className='text-red-500 text-sm'>{error}</span>}


            </div>
        </div>
    );
}
