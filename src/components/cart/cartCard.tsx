import { useDispatch } from "react-redux";
import type { Product } from "../../types";
import type { AppDispatch } from "../../utils/redux/store";
import { decreaseCount, increaseCount, removeFromCart } from "../../utils/redux/slices/cart";
import { useState } from "react";
import { useTranslation } from "react-i18next";


export default function CartCard({ item }: { item: Product }) {
    const { t } = useTranslation('', { keyPrefix: 'cartCard' })
    const [count, setCount] = useState(item?.quantity || 1);
    const totalPrice = item?.price * item?.quantity || 0;
    const dispatch = useDispatch<AppDispatch>();
    const handleDecrement = () => {
        if (count > 1) {
            setCount(count - 1);
            dispatch(decreaseCount({
                main_id: item?.id || 1,
                id: item?.id || 1,
                quantity: item?.quantity,
                availability: item?.availability,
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
            }));
        }
    };
    const handleIncrement = () => {
        if (count < item?.availability) {
            dispatch(increaseCount({
                main_id: item?.id || 1,
                id: item?.id || 1,
                quantity: item?.quantity,
                currency: item?.currency || '$',
                category: item?.name,
                price: item?.price,
                availability: item?.availability,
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
            }));
            setCount(count + 1);
        }
    };
    return (
        <div className="h-[195px] md:h-fit lg:h-[195px] 2xl:h-[207px] w-full overflow-hidden rounded-[20px] relative shadow-[0px_0px_4px_0px_rgba(0,0,0,0.25)] flex flex-row md:flex-col gap-[10px] lg:gap-0 lg:flex-row px-[10px] 2xl:px-[18px] py-[14px]">
            <img src={item?.image} alt="Product Image" className="w-[135px] md:w-full lg:w-[135px] h-full md:h-[300px] lg:h-full lg:border-[2px] border-main-color object-cover rounded-[10px]" />
            <div className="flex flex-col md:pt-2 lg:pt-0 lg:ms-2 w-[calc(100%-135px)] md:w-full lg:w-[calc(100%-135px)]">
                <span className="max-w-[85%] text-[14px] 2xl:text-[18px] truncate text-[#1F1F1F] shrink-0" title={item?.name}>{item?.name}</span>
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
                <div className="flex flex-row items-center gap-1 mt-[11px]">
                    <img src={item?.market_logo} alt="Market Logo" className="w-[22px] h-[22px] rounded-full object-cover" />
                    <span className="text-[12px] text-[#525252]">{item?.market_name}</span>
                </div>
                <div className={`grid ${item?.discount ? 'grid-cols-3' : 'grid-cols-2'} items-center mt-[10px] gap-[7px] h-[30px] 2xl:h-[42px] shrink-0`}>
                    {item?.discount && (
                        <div className="flex flex-col items-center justify-center border border-[#F7EFEF] rounded-[7px]  h-[42px]">
                            <span className="text-[8px] text-[#6C757D]">{t(`unitPrice`)}</span>
                            <span className="text-[11px] font-bold line-through text-[#DC3545]">{item?.discount} {item?.currency}</span>
                        </div>
                    )}
                    <div className="flex flex-col items-center justify-center border border-[#F7EFEF] rounded-[7px]  h-[42px]">
                        {
                            item?.discount ? (
                                <span className="text-[8px] text-[#6C757D]">{t(`afterDiscount`)}</span>
                            ) : (
                                <span className="text-[8px] text-[#6C757D]">{t(`unitPrice`)}</span>
                            )
                        }
                        <span className={`${item?.discount ? 'text-[#28A745]' : 'text-[#2C3E50]'} text-[11px] font-bold`} dir="ltr">{item?.price}{item?.currency}</span>
                    </div>
                    <div className="flex flex-col items-center justify-center border border-[#F7EFEF] rounded-[7px]  h-[42px]">
                        <span className="text-[8px] text-[#6C757D]">{t(`total`)}</span>
                        <span className="text-[11px] font-bold text-[#2C3E50]" dir="ltr">{totalPrice.toFixed(2)}{item?.currency}</span>
                    </div>
                </div>
                {/* Delete */}
                <div className="h-[calc(100%-24px)] absolute top-2.5 md:top-[20px] lg:top-[14px] end-2.5 md:end-[20px] lg:end-[8px] flex flex-col items-end justify-between">
                    {/* Delete */}
                    <button onClick={() => {
                        dispatch(removeFromCart(
                            {
                                main_id: item?.id || 1,
                                id: item?.id || 1,
                                quantity: item?.quantity,
                                currency: item?.currency || '$',
                                category: item?.name,
                                price: item?.price,
                                availability: item?.availability,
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
                </div>

                <div className="flex flex-row items-center w-full justify-between mt-[18px]">
                    <div className="flex flex-row items-center gap-1">
                        {Object.entries(item?.attributes || {})
                            .filter(([, value]) => value !== null && value !== undefined)
                            .map(([slug, value], index, arr) => {
                                const isColor = slug.toLowerCase().includes('color') ||
                                    (value as any).startsWith('#');
                                const isLast = index === arr.length - 1;

                                return (
                                    <div key={slug}>
                                        {isColor ? (
                                            // Color circle
                                            <div
                                                className="w-[20px] h-[20px] rounded-full border border-gray-200"
                                                style={{ backgroundColor: value as any }}
                                            />
                                        ) : (
                                            // Text box
                                            <div className="flex items-center justify-center border border-[#DFDEDE] rounded-sm min-w-[20px] h-[20px] px-2">
                                                <span className="text-[9px] text-[#292526] font-medium">
                                                    {(value as any).length <= 3
                                                        ? (value as any).toUpperCase()
                                                        : (value as any).charAt(0).toUpperCase() + (value as any).slice(1)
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
                    <div className="bg-main-color md:min-w-[106px] rounded-full h-[32px] p-[2px] flex flex-row items-center justify-between">
                        <button onClick={handleIncrement} className="w-[27px] h-[27px] flex items-center justify-center bg-white rounded-full text-[11px] font-bold">
                            +
                        </button>
                        <span className="text-[12px] mx-2 font-bold text-white">{item?.quantity}</span>
                        <button onClick={handleDecrement} className="w-[27px] h-[27px] flex items-center justify-center bg-white rounded-full text-[11px] font-bold relative z-2">
                            -
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}
