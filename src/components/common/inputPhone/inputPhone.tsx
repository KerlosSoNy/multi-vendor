/* eslint-disable @typescript-eslint/no-unused-vars */
import { PhoneInput } from 'react-international-phone';

import 'react-international-phone/style.css';
import './style.css';
import { useTranslation } from 'react-i18next';
import { HttpMethod, useApi } from '../../../utils/hooks/useApi';
import { useEffect, useState } from 'react';
import { convertToAllowedCountries } from '../inputPhoneTwo/inputPhoneAddress';

export default function InputPhone({
    width,
    error,
    inWidth,
    label,
    is_fully_rounded,
    isContact,
    placeholder,
    inContact = false,
    isAutoFocus = false,
    ...props
}: {
    width: string;
    inWidth: string;
    placeholder?: string;
    label: string;
    error: string;
    is_fully_rounded?: boolean
    inContact?: boolean
    isContact?: boolean
    isAutoFocus?: boolean
} & React.ComponentProps<any>) {
    const { i18n, t } = useTranslation()
    const { fetchData, payLoad } = useApi({
        endPoint: 'auth/registrable',
        method: HttpMethod.GET,
        withOutToast: true
    })

    const [newAllowedCountries, setNewAllowedCountries] = useState<string[][] | null>(null);

    useEffect(() => {
        if (payLoad) {
            setNewAllowedCountries(convertToAllowedCountries(payLoad))
            localStorage.setItem('registrable', JSON.stringify(convertToAllowedCountries(payLoad)))
        }
    }, [payLoad])

    const [defaultCountry, setDefaultCountry] = useState<string | null>(null);
    useEffect(() => {
        if (newAllowedCountries && newAllowedCountries?.length > 0) {
            setDefaultCountry(newAllowedCountries[0][1])
        }
    }, [newAllowedCountries])

    useEffect(() => {
        if (JSON.parse(localStorage.getItem('registrable') || '[]').length === 0) {
            fetchData()
        } else {
            const newArrays = JSON.parse(localStorage.getItem('registrable') || '[]');
            setNewAllowedCountries(newArrays)
            if (JSON.parse(localStorage.getItem('registrable') || '[]') !== newAllowedCountries) {
                fetchData()
            }
        }
    }, [])
    return (
        <>
            <div className={`flex ${width} h-fit flex-col relative font-normal xl:font-medium`}>
                <div className='mb-1 flex flex-row w-fit'>
                    <label
                        htmlFor='phone'
                        className={` text-[#000000] font-[400] text-[14px] mb-1.5 inputLabel `}
                    >
                        {label}
                    </label>
                </div>
                <div className='relative'>
                    <PhoneInput
                        className={`
                        ${error ? 'border-[#D5533B] border-[2px] !bg-[#FF000019]' : 'bg-[#F4F4F5]'}
                        dark:text-white
                        ps-1 text-[13px] font-light
                        mt-0.5        
                        ${is_fully_rounded ? "rounded-full" : "rounded-[8px]"}             
                        h-11 input-phone-number
                        w-[100%] align-middle items-center
                        `}

                        placeholder={placeholder}
                        countrySelectorStyleProps={{
                            required: true,
                            className: 'dark:!text-white',
                        }}

                        autoFocus={isAutoFocus}
                        dialCodePreviewStyleProps={{
                            required: true,
                            className: '!bg-#0D0D0D',
                        }}
                        inputProps={{
                            required: true,
                            className:
                                `bg-opacity-50 text-gray-950 block border-transparent border-gray-700 h-[48px] w-[100%] ${i18n.language === 'ar' ? "ps-3" : ""} shadow-sm !bg-transparent`,
                        }}
                        defaultCountry={defaultCountry === null ? 'ps' : defaultCountry}
                        countries={defaultCountry === null ? [['Palestine', 'ps', '970']] : newAllowedCountries}
                        {...props}
                    />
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
        </>
    );
}