import { AnimatePresence } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { useDispatch } from "react-redux";
import type { AppDispatch } from "../utils/redux/store";
import { decreaseCount, increaseCount, removeFromCart } from "../utils/redux/slices/cart";
import { useTranslation } from "react-i18next";
import { Link } from "react-router";

export default function PopupCart({ setIsOpen, isOpen, singleCart }: { setIsOpen: any, isOpen: any, singleCart: any }) {
    const [, setTotalCount] = useState(1);
    const popUpRef = useRef<HTMLDivElement>(null);
    const [totalPrice, setTotalPrice] = useState(0);
    const { t } = useTranslation('', { keyPrefix: "small_cart_popUp" });
    useEffect(() => {
        if (singleCart?.length > 0) {
            setTotalCount(singleCart.reduce((total: number, item: any) => total + item.quantity, 0));
            setTotalPrice(singleCart.reduce((total: number, item: any) => total + item.price * item.quantity, 0));
        } else {
            setTotalCount(0);
            setTotalPrice(0);
            setIsOpen(false);
        }
    }, [singleCart])
    const dispatch = useDispatch<AppDispatch>();

    const handleClickOutside = useCallback(
        (event: MouseEvent) => {
            if (popUpRef.current && !popUpRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        },
        [setIsOpen]
    );
    useEffect(() => {
        if (isOpen) {
            document.addEventListener("mousedown", handleClickOutside);
        }
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [isOpen, handleClickOutside]);

    useEffect(() => {
        if (isOpen) {
            document.body.classList.add("overflow-hidden");
        } else {
            document.body.classList.remove("overflow-hidden");
        }
    }, [isOpen])
    return (
        <AnimatePresence>
            {isOpen && (
                <div
                    className="fixed inset-0 bg-black/50 backdrop-blur-[2px] flex items-center justify-center z-[1000000000000000]"
                    aria-modal="true"
                    role="dialog"
                >
                    <div
                        className="max-h-[92vh] 2xl:max-h-[90vh] overflow-y-auto rounded-[10px] md:rounded-[20px]">
                        <div
                            ref={popUpRef}
                            className="w-[96vw] md:w-[506px] h-fit md:min-h-[300px] bg-white rounded-[10px] overflow-x-hidden md:rounded-[20px] md:mx-auto flex flex-col "
                        >
                            <div className="flex items-center flex-row justify-between px-3 md:px-[26px] bg-main-color h-[54px]">
                                <span className="font-bold text-[20px] md:text-[24px] text-white">{t(`title`)}</span>
                                <svg onClick={() => setIsOpen(false)} width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M16 8L8 16" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                    <path d="M8 8L16 16" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                            </div>
                            <span className="w-[calc(100%-8px)] md:w-[calc(100%-48px)] border-b-[2px]  border-main-color leading-[38px] font-bold text-[17px] md:text-[24px] text-[#1E293B] py-1 mx-1 md:mx-[24px]">{t(`addedProducts`)}</span>
                            <div className="flex flex-col pb-[12px]">
                                <div className="max-h-[449px] overflow-y-auto orangeScroll flex flex-col gap-[14px] pt-[14px] md:px-[20px] mx-[4px]">
                                    {
                                        singleCart?.map((item: any, index: number) => {
                                            const total = item.price * item.quantity
                                            return (
                                                <div key={index} className="h-[151px] w-full flex flex-row relative items-center p-4 rounded-[20px] shadow-[0px_3.4167449474334717px_29.04233169555664px_0px_rgba(0,0,0,0.08)]">
                                                    <img src={item?.image} alt="product image" className="w-[135px] shrink-0 h-[118px] rounded-[10px] border-[3px] border-main-color object-cover" />
                                                    <div className="flex flex-col ms-2 w-full">
                                                        <span className="text-[18px] line-clamp-2 text-[#1F1F1F]">{item?.name}</span>
                                                        <div className='flex flex-row items-center gap-1  mt-[6px]'>
                                                            <svg className="w-[16px] h-[16px]" width="32" height="33" viewBox="0 0 32 33" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                                <path opacity="0.4" d="M29.3334 13.5C28.7867 13.5 28.3334 13.0467 28.3334 12.5V9.83335C28.3334 6.39335 26.1067 4.16669 22.6667 4.16669H9.33335C5.89335 4.16669 3.66669 6.39335 3.66669 9.83335V12.5C3.66669 13.0467 3.21335 13.5 2.66669 13.5C2.12002 13.5 1.66669 13.0467 1.66669 12.5V9.83335C1.66669 5.24669 4.74669 2.16669 9.33335 2.16669H22.6667C27.2534 2.16669 30.3334 5.24669 30.3334 9.83335V12.5C30.3334 13.0467 29.88 13.5 29.3334 13.5Z" fill="#339964" />
                                                                <path opacity="0.4" d="M22.6667 30.8333H9.33335C4.74669 30.8333 1.66669 27.7533 1.66669 23.1667V20.5C1.66669 19.9533 2.12002 19.5 2.66669 19.5C3.21335 19.5 3.66669 19.9533 3.66669 20.5V23.1667C3.66669 26.6067 5.89335 28.8333 9.33335 28.8333H22.6667C26.1067 28.8333 28.3334 26.6067 28.3334 23.1667V20.5C28.3334 19.9533 28.7867 19.5 29.3334 19.5C29.88 19.5 30.3334 19.9533 30.3334 20.5V23.1667C30.3334 27.7533 27.2534 30.8333 22.6667 30.8333Z" fill="#339964" />
                                                                <path d="M21.8667 11.4467L16.8533 8.74003C16.32 8.46003 15.6933 8.46003 15.16 8.74003L10.1467 11.4467C9.78667 11.6467 9.56 12.0333 9.56 12.4733C9.56 12.9133 9.78667 13.3 10.1467 13.5L15.16 16.2067C15.4267 16.3534 15.72 16.42 16.0133 16.42C16.3067 16.42 16.6 16.3534 16.8667 16.2067L21.88 13.5C22.24 13.3 22.4667 12.9133 22.4667 12.4733C22.4533 12.0333 22.2267 11.6467 21.8667 11.4467Z" fill="#339964" />
                                                                <path d="M14.32 17.1266L9.6533 14.7933C9.2933 14.6199 8.87995 14.6333 8.53328 14.8467C8.18662 15.06 7.98663 15.42 7.98663 15.82V20.2333C7.98663 20.9933 8.4133 21.6867 9.0933 22.02L13.76 24.3533C13.92 24.4333 14.0933 24.4733 14.28 24.4733C14.4933 24.4733 14.6933 24.42 14.88 24.3C15.2266 24.0866 15.4266 23.7266 15.4266 23.3266V18.9133C15.4266 18.1533 15.0133 17.4733 14.32 17.1266Z" fill="#339964" />
                                                                <path d="M23.4533 14.8467C23.1067 14.6333 22.6933 14.6199 22.3333 14.7933L17.6667 17.1266C16.9867 17.4733 16.56 18.1533 16.56 18.9133V23.3266C16.56 23.7266 16.76 24.0866 17.1067 24.3C17.2933 24.42 17.4933 24.4733 17.7067 24.4733C17.88 24.4733 18.0533 24.4333 18.2267 24.3533L22.8933 22.02C23.5733 21.6733 24 20.9933 24 20.2333V15.82C24 15.42 23.8 15.06 23.4533 14.8467Z" fill="#339964" />
                                                            </svg>
                                                            <span className='text-dark-text text-[10px]'>{item?.category}</span>
                                                        </div>
                                                        <div className="flex flex-row gap-1.5 items-center mt-3">
                                                            <div className="w-5 h-5 rounded-[5px] bg-main-color flex items-center justify-center">
                                                                <svg width="11" height="8" viewBox="0 0 11 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                                    <path d="M2.93333 2.25318V2C2.93333 0.86 4.66721 0 6.96667 0C9.26612 0 11 0.86 11 2V3.81818C11 4.76773 9.79688 5.52227 8.06667 5.74818V6C8.06667 7.14 6.33279 8 4.03333 8C1.73388 8 0 7.14 0 6V4.18182C0 3.24091 1.16508 2.48545 2.93333 2.25318ZM8.8 4.85773C9.69788 4.60909 10.2667 4.19955 10.2667 3.81818V3.17864C9.89267 3.44136 9.39171 3.65318 8.8 3.79545V4.85773ZM5.13333 3.79545C4.54163 3.65318 4.04067 3.44136 3.66667 3.17864V3.81818C3.66667 4.19955 4.23546 4.60909 5.13333 4.85773V3.79545ZM5.86667 7.03955C6.76454 6.79091 7.33333 6.38136 7.33333 6V5.81045C7.21279 5.815 7.09087 5.81818 6.96667 5.81818C6.78883 5.81818 6.61512 5.81227 6.44462 5.80227C6.25521 5.86951 6.06228 5.92657 5.86667 5.97318V7.03955ZM5.86667 5.01136C6.23086 5.06472 6.59852 5.09131 6.96667 5.09091C7.33481 5.09131 7.70248 5.06472 8.06667 5.01136V3.93C7.70193 3.9771 7.33448 4.00048 6.96667 4C6.59885 4.00048 6.2314 3.9771 5.86667 3.93V5.01136ZM2.93333 7.19318C3.66277 7.29921 4.4039 7.29921 5.13333 7.19318V6.10909C4.76872 6.1577 4.40123 6.18199 4.03333 6.18182C3.66552 6.1823 3.29807 6.15892 2.93333 6.11182V7.19318ZM0.733334 6C0.733334 6.38136 1.30212 6.79091 2.2 7.03955V5.97727C1.60829 5.835 1.10733 5.62318 0.733334 5.36045V6Z" fill="white" />
                                                                </svg>
                                                            </div>
                                                            <span className="font-bold text-[17px] text-main-color -mb-1" dir="ltr">{item?.currency}{(+(item?.price))?.toFixed(2) || 0}</span>
                                                            {item?.discount && <span className="font-normal text-[#999999] line-through  text-[11px] mt-1.5">{item?.currency}{item?.discount}</span>}
                                                        </div>
                                                        <span className="text-[11px] font-bold text-black mt-3">{t(`totalLabel`)} : <span dir="ltr">{total?.toFixed(2) || 0}{item?.currency}</span></span>
                                                    </div>
                                                    <div className="h-[calc(100%-24px)] absolute top-[10px] end-[19px] flex flex-col items-end justify-between">
                                                        {/* Delete */}
                                                        <button onClick={() => {
                                                            dispatch(removeFromCart(
                                                                {
                                                                    main_id: item?.id || 1,
                                                                    id: item?.id || 1,
                                                                    availability: item?.availability || 0,
                                                                    quantity: item?.quantity,
                                                                    currency: item?.currency || '$',
                                                                    category: item?.name,
                                                                    price: item?.price,
                                                                    name: item?.name,
                                                                    image: item?.image || '',
                                                                    color: item?.color,
                                                                    size: item?.size,
                                                                    fit: item?.fit,
                                                                    discount: item?.discount ? item?.discount : null,
                                                                    isNew: false,
                                                                    isSpecial: false,
                                                                    market_name: item?.market_name || '',
                                                                    market_logo: item?.market_logo || '',
                                                                }
                                                            ));
                                                        }} type="button" title="Delete" className="flex items-center justify-center w-[21px] h-[21px] rounded-full bg-gradient-to-b outline-[2px] outline-main-color/15 from-second-color to-[#F7931E]">
                                                            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                                <g clipPath="url(#clip0_1138_4435)">
                                                                    <path fillRule="evenodd" clipRule="evenodd" d="M7.64 1C7.84988 1.00005 8.05442 1.06614 8.22465 1.1889C8.39489 1.31166 8.52218 1.48488 8.5885 1.684L8.86 2.5H10.5C10.6326 2.5 10.7598 2.55268 10.8536 2.64645C10.9473 2.74021 11 2.86739 11 3C11 3.13261 10.9473 3.25979 10.8536 3.35355C10.7598 3.44732 10.6326 3.5 10.5 3.5L10.4985 3.5355L10.065 9.607C10.0379 9.98531 9.86859 10.3393 9.59102 10.5978C9.31345 10.8562 8.94827 11 8.569 11H4.431C4.05173 11 3.68655 10.8562 3.40898 10.5978C3.13141 10.3393 2.96205 9.98531 2.935 9.607L2.5015 3.535L2.5 3.5C2.36739 3.5 2.24021 3.44732 2.14645 3.35355C2.05268 3.25979 2 3.13261 2 3C2 2.86739 2.05268 2.74021 2.14645 2.64645C2.24021 2.55268 2.36739 2.5 2.5 2.5H4.14L4.4115 1.684C4.47785 1.48479 4.60522 1.31153 4.77555 1.18876C4.94588 1.06599 5.15054 0.999949 5.3605 1H7.64ZM5 5C4.87753 5.00002 4.75933 5.04498 4.66781 5.12636C4.5763 5.20774 4.51783 5.31987 4.5035 5.4415L4.5 5.5V8.5C4.50014 8.62744 4.54894 8.75002 4.63642 8.84268C4.72391 8.93535 4.84348 8.99112 4.9707 8.99859C5.09792 9.00605 5.22319 8.96466 5.32092 8.88287C5.41864 8.80107 5.48145 8.68505 5.4965 8.5585L5.5 8.5V5.5C5.5 5.36739 5.44732 5.24021 5.35355 5.14645C5.25979 5.05268 5.13261 5 5 5ZM8 5C7.86739 5 7.74021 5.05268 7.64645 5.14645C7.55268 5.24021 7.5 5.36739 7.5 5.5V8.5C7.5 8.63261 7.55268 8.75979 7.64645 8.85355C7.74021 8.94732 7.86739 9 8 9C8.13261 9 8.25979 8.94732 8.35355 8.85355C8.44732 8.75979 8.5 8.63261 8.5 8.5V5.5C8.5 5.36739 8.44732 5.24021 8.35355 5.14645C8.25979 5.05268 8.13261 5 8 5ZM7.64 2H5.36L5.1935 2.5H7.8065L7.64 2Z" fill="white" />
                                                                </g>
                                                                <defs>
                                                                    <clipPath id="clip0_1138_4435">
                                                                        <rect width="12" height="12" fill="white" />
                                                                    </clipPath>
                                                                </defs>
                                                            </svg>
                                                        </button>
                                                        <div className="flex flex-col items-end gap-2">
                                                            <div className="flex flex-row items-center gap-1">
                                                                {Object.entries(item?.attributes || {})
                                                                    .filter(([, value]) => value !== null && value !== undefined)
                                                                    .map(([slug, value], index, arr) => {
                                                                        const isColor = slug.toLowerCase().includes('color') ||
                                                                            (value as string).startsWith('#');
                                                                        const isLast = index === arr.length - 1;

                                                                        return (
                                                                            <div key={slug}>
                                                                                {isColor ? (
                                                                                    // Color circle
                                                                                    <div
                                                                                        className="w-[20px] h-[20px] rounded-full border border-gray-200"
                                                                                        style={{ backgroundColor: value as string }}
                                                                                    />
                                                                                ) : (
                                                                                    // Text box
                                                                                    <div className="flex items-center justify-center border border-[#DFDEDE] rounded-sm min-w-[20px] h-[20px] px-2">
                                                                                        <span className="text-[9px] text-[#292526] font-medium">
                                                                                            {(value as string).length <= 3
                                                                                                ? (value as string).toUpperCase()
                                                                                                : (value as string).charAt(0).toUpperCase() + (value as string).slice(1)
                                                                                            }
                                                                                        </span>
                                                                                    </div>
                                                                                )}

                                                                                {/* Separator */}
                                                                                {!isLast && (
                                                                                    <div className="w-[2px] rounded-full h-[15px] bg-[#E0E0E0]" />
                                                                                )}
                                                                            </div>
                                                                        );
                                                                    })
                                                                }
                                                            </div>

                                                            <div className="bg-main-color min-w-[80px] rounded-full p-[2px] flex flex-row items-center justify-between">
                                                                <button onClick={() => {
                                                                    if (item?.availability > item?.quantity) {
                                                                        dispatch(increaseCount(
                                                                            {
                                                                                main_id: item?.id || 1,
                                                                                id: item?.id || 1,
                                                                                quantity: item,
                                                                                availability: item?.availability || 0,
                                                                                currency: item?.currency || '$',
                                                                                category: item?.name,
                                                                                price: item?.price?.current_price,
                                                                                name: item?.name,
                                                                                image: item?.product_variant?.featured_thumb_image_url || '',
                                                                                color: item?.color,
                                                                                size: item?.size,
                                                                                fit: item?.fit,
                                                                                discount: item?.price?.has_discount ? item?.price?.price : null,
                                                                                isNew: false,
                                                                                isSpecial: false,
                                                                                market_name: item?.market_name || '',
                                                                                market_logo: item?.market_logo || '',
                                                                            }))
                                                                    }
                                                                }} className="w-[20px] h-[20px] flex items-center justify-center bg-white rounded-full text-[11px] font-bold">
                                                                    +
                                                                </button>
                                                                <span className="text-[9px] font-bold text-white">{item?.quantity}</span>
                                                                <button onClick={() => {
                                                                    if (item?.quantity > 1) {
                                                                        dispatch(decreaseCount(
                                                                            {
                                                                                main_id: item?.id || 1,
                                                                                id: item?.id || 1,
                                                                                quantity: item,
                                                                                availability: item?.availability || 0,
                                                                                currency: item?.currency || '$',
                                                                                price: item?.price?.current_price,
                                                                                name: item?.name,
                                                                                category: item?.name,
                                                                                image: item?.product_variant?.featured_thumb_image_url || '',
                                                                                color: item?.color,
                                                                                size: item?.size,
                                                                                fit: item?.fit,
                                                                                discount: item?.price?.has_discount ? item?.price?.price : null,
                                                                                isNew: false,
                                                                                isSpecial: false,
                                                                                market_name: item?.market_name || '',
                                                                                market_logo: item?.market_logo || '',
                                                                            }))
                                                                    }
                                                                }} className="w-[20px] h-[20px] flex items-center justify-center bg-white rounded-full text-[11px] font-bold">
                                                                    -
                                                                </button>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            )
                                        })
                                    }
                                </div>
                            </div>
                            <div className="flex items-center justify-between relative overflow-hidden flex-row h-[39px] bg-main-color px-[15px]">
                                <span className="font-bold text-[18px] text-white relative z-10">{t(`total`)}</span>
                                <span className="font-bold text-[16px] text-white relative z-10">({singleCart?.length}) {t(`items`)}</span>
                                <div className="w-[802px] h-[553px] bg-main-color absolute circleSettingProfile -top-34 -end-116 z-9" />
                                <div className="w-[802px] h-[553px] bg-[#fff]/10 absolute circleSettingProfile2 -top-32 -end-88 z-5 rotate-[30deg]" />
                            </div>
                            <div className="flex flex-col items-center justify-center bg-gradient-to-br from-[#17A2B8] to-[#20C997]  h-[132px] w-full">
                                <span className="text-[32px] font-bold text-white">{totalPrice.toFixed(2)}</span>
                                <Link to="/cart" className="w-[365px] h-[48px] rounded-[15px] border-[2px] mt-[8px] border-white bg-main-color flex flex-row items-center justify-center font-bold ">
                                    <svg width="24" height="25" viewBox="0 0 24 25" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M5 12.3276H19M19 12.3276L12 5.32758M19 12.3276L12 19.3276" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                    <span className="text-[16px] font-bold text-white ms-1.5 ">{t(`goToCart`)}</span>
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            )
            }
        </AnimatePresence >
    );
}
