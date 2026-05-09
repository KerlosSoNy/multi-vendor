import { useTranslation } from "react-i18next"

export default function MainOrderCard({ discount, color, product, currency, index }: { discount?: number, color: number, product: any, currency?: string, index?: number }) {
    const { i18n, t } = useTranslation('', { keyPrefix: 'orders' });
    return (
        <div key={index} className="flex flex-row !min-w-[343px] w-full rounded-[15px] border-[1px] border-main-color bg-[#fff] h-[203px] relative">

            <div className={`absolute w-full h-full top-0 left-0 rounded-[15px] ${i18n.language === 'en' && 'rotate-y-180'}`}>
                {color % 3 === 0 ?
                    <div className="relative w-full h-full overflow-hidden rounded-[15px]">
                        <div className={`cloudClipPathYAxis absolute w-[849px] h-[400px] bg-second-color/40 -top-[135px] ${i18n.language === 'en' ? '-left-[307px]' : '-left-[307px]'} rotate-[180]`} />
                        <div className={`cloudClipPathYAxis absolute w-[650px] h-[214px] bg-[#FFFFFF]/50 top-[64px] ${i18n.language === 'en' && '-left-[100px]'} `} />
                        <div className="cloudClipPathYAxis absolute w-[481px] h-[152px] bg-[#fff]/40 top-[120px] -left-[85px]" />
                    </div> :
                    color % 3 === 1 ?
                        <div className="relative w-full h-full overflow-hidden rounded-[15px]">
                            <div className="cloudClipPathYAxis absolute w-[849px] h-[400px] bg-main-color/40 -top-[135px] -left-[307px] rotate-[180]" />
                            <div className={`cloudClipPathYAxis absolute w-[650px] h-[214px] bg-[#FFFFFF]/50 top-[64px] ${i18n.language === 'en' && '-left-[100px]'} `} />
                            <div className="cloudClipPathYAxis absolute w-[481px] h-[152px] bg-[#fff]/40 top-[120px] -left-[85px]" />
                        </div> : <div className="relative w-full h-full overflow-hidden rounded-[15px]">
                            <div className="cloudClipPathYAxis absolute w-[849px] h-[400px] bg-[#42A5F5]/50 -top-[135px] -left-[307px] rotate-[180]" />
                            <div className={`cloudClipPathYAxis absolute w-[650px] h-[214px] bg-[#FFFFFF]/50 top-[64px] ${i18n.language === 'en' && '-left-[100px]'} `} />
                            <div className="cloudClipPathYAxis absolute w-[481px] h-[152px] bg-[#fff]/40 top-[120px] -left-[85px]" />
                        </div>
                }
            </div>
            <img src={product?.variant?.featured_thumb_image_url || 'https://img.freepik.com/premium-photo/free-seamless-pattern-abstract-texture-geometric-vector-illustration-design-wallpaper-background_1226483-21619.jpg?w=360'} alt="Product example" className="rounded-s-[14px] w-[100px] h-full object-cover relative z-[3]" />
            <div className="px-[11px] pt-[21px] pb-[16px] flex flex-col w-full h-full  relative z-[3]">
                <div className="flex flex-row items-start justify-between">
                    <span className="text-[17px] text-[#2D3748] font-bold max-w-[85%] truncate">{product?.product?.name}</span>
                    <svg width="26" height="27" viewBox="0 0 26 27" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <g filter="url(#filter0_d_352_9438)">
                            <rect x="2" y="2" width="22" height="23" rx="11" fill="white" shapeRendering="crispEdges" />
                            <path d="M6 7.5C6 6.94771 6.44772 6.5 7 6.5H19C19.5523 6.5 20 6.94772 20 7.5V17.0294C20 17.5817 19.5523 18.0294 19 18.0294H15.6832C15.401 18.0294 15.1319 18.1487 14.9423 18.3577L13.7408 19.6829C13.3439 20.1207 12.6561 20.1207 12.2592 19.6829L11.0577 18.3577C10.8681 18.1487 10.599 18.0294 10.3168 18.0294H7C6.44772 18.0294 6 17.5817 6 17.0294V7.5Z" fill="#FFDB43" />
                            <path d="M15.4838 9.55237L15.4576 10.9736C15.4538 11.1686 15.5776 11.4274 15.7351 11.5436L16.6651 12.2486C17.2614 12.6986 17.1638 13.2499 16.4513 13.4749L15.2401 13.8536C15.0376 13.9174 14.8239 14.1386 14.7714 14.3449L14.4826 15.4474C14.2538 16.3174 13.6838 16.4036 13.2113 15.6386L12.5513 14.5699C12.4313 14.3749 12.1463 14.2286 11.9213 14.2399L10.6689 14.3036C9.7726 14.3486 9.5176 13.8311 10.1026 13.1486L10.8451 12.2861C10.9838 12.1249 11.0476 11.8249 10.9838 11.6224L10.6051 10.4111C10.3839 9.69862 10.7814 9.30487 11.4901 9.53737L12.5964 9.90112C12.7839 9.96112 13.0651 9.91987 13.2226 9.80362L14.3776 8.97112C15.0001 8.52112 15.4988 8.78362 15.4838 9.55237Z" fill="white" />
                            <path opacity="0.4" d="M17.0401 15.6763L15.9039 14.5401C15.7951 14.4313 15.6151 14.4313 15.5064 14.5401C15.3976 14.6488 15.3976 14.8288 15.5064 14.9376L16.6426 16.0738C16.6989 16.1301 16.7701 16.1563 16.8414 16.1563C16.9126 16.1563 16.9839 16.1301 17.0401 16.0738C17.1489 15.9651 17.1489 15.7851 17.0401 15.6763Z" fill="white" />
                        </g>
                        <defs>
                            <filter id="filter0_d_352_9438" x="0.938634" y="0.938634" width="24.1227" height="25.1227" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
                                <feFlood floodOpacity="0" result="BackgroundImageFix" />
                                <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
                                <feOffset />
                                <feGaussianBlur stdDeviation="0.530683" />
                                <feComposite in2="hardAlpha" operator="out" />
                                <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0" />
                                <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_352_9438" />
                                <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_352_9438" result="shape" />
                            </filter>
                        </defs>
                    </svg>
                </div>
                <span className="text-[13px] font-[400] text-[#718096]">{product?.category?.name}</span>
                <div className={`grid ${product?.discount_price ? "grid-cols-3 gap-[8px]" : "grid-cols-2 gap-[32px]"} mt-[11px] h-[52px]`}>
                    <div className={`flex flex-col items-center justify-center w-full h-full bg-[#F8F9FA] border-[1px] border-[#E9ECEF] rounded-[8px]`}>
                        <span className="text-[10px] text-[#6C757D]">
                            {t(`unit_price`)}
                        </span>
                        <span className={`text-[13px] font-bold ${product?.discount_price ? "text-[#DC3545] line-through" : "text-[#2C3E50]"}`}>{product?.selling_price}{currency}</span>
                    </div>
                    {product?.discount_price && <div className={`flex flex-col items-center justify-center w-full h-full bg-[#F8F9FA] border-[1px] border-[#E9ECEF] rounded-[8px]`}>
                        <span className="text-[10px] text-[#6C757D]">
                            {t(`unit_price`)}
                        </span>
                        <span className={`text-[13px] font-bold ${discount ? "text-[#28A745]" : "text-[#2C3E50]"}`}>{product?.discount_amount}{currency}</span>
                    </div>}
                    <div className={`flex flex-col items-center justify-center w-full h-full bg-[#F8F9FA] border-[1px] border-[#E9ECEF] rounded-[8px]`}>
                        <span className="text-[10px] text-[#6C757D]">
                            {t(`total`)}
                        </span>
                        <span className={`text-[13px] font-bold text-[#2C3E50]`}>{product?.total}{currency}</span>
                    </div>
                </div>
                {
                    product?.discount_price && (
                        <div className="flex flex-row items-center gap-[4px] mt-2 rounded-[6px] bg-[#D4EDDA] border-[1px] border-[#C3E6CB] px-[9px] py-[6.5px]">
                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <g clipPath="url(#clip0_348_7801)">
                                    <rect x="4" y="4.66675" width="8" height="8" fill="white" />
                                    <path d="M12.4332 1.89996L12.8399 4.47329L15.1799 5.66663L13.9999 7.99996L15.1866 10.3333L12.8266 11.5266L12.4199 14.1L9.82656 13.6933L7.9799 15.5333L6.12656 13.6666L3.55323 14.0933L3.1399 11.5L0.813232 10.3133L1.9999 7.97996L0.819899 5.66663L3.1599 4.45996L3.56657 1.90663L6.14657 2.33329L7.9999 0.459961L9.84657 2.30663L12.4332 1.89996ZM6.33323 4.66663C6.06802 4.66663 5.81366 4.77198 5.62612 4.95952C5.43859 5.14706 5.33323 5.40141 5.33323 5.66663C5.33323 5.93184 5.43859 6.1862 5.62612 6.37373C5.81366 6.56127 6.06802 6.66663 6.33323 6.66663C6.59845 6.66663 6.8528 6.56127 7.04034 6.37373C7.22788 6.1862 7.33323 5.93184 7.33323 5.66663C7.33323 5.40141 7.22788 5.14706 7.04034 4.95952C6.8528 4.77198 6.59845 4.66663 6.33323 4.66663ZM9.66656 9.33329C9.40135 9.33329 9.14699 9.43865 8.95946 9.62619C8.77192 9.81372 8.66656 10.0681 8.66656 10.3333C8.66656 10.5985 8.77192 10.8529 8.95946 11.0404C9.14699 11.2279 9.40135 11.3333 9.66656 11.3333C9.93178 11.3333 10.1861 11.2279 10.3737 11.0404C10.5612 10.8529 10.6666 10.5985 10.6666 10.3333C10.6666 10.0681 10.5612 9.81372 10.3737 9.62619C10.1861 9.43865 9.93178 9.33329 9.66656 9.33329ZM5.60656 11.3333L11.3332 5.60663L10.3932 4.66663L4.66657 10.3933L5.60656 11.3333Z" fill="#FF6B35" />
                                </g>
                                <defs>
                                    <clipPath id="clip0_348_7801">
                                        <rect width="16" height="16" fill="white" />
                                    </clipPath>
                                </defs>
                            </svg>
                            <span className="text-[#155724] text-[11px]">وفرت <span className="font-bold text-[#000000]">200 ج.م</span> (خصم  100 ج.م/قطعة)</span>
                        </div>
                    )
                }
                {
                    product?.discount_price && <span className="absolute -top-[12.5px] h-[25px] rounded-full bg-second-color px-[10px] text-[11px] font-bold text-white end-[17px] flex items-center justify-center">{product?.discount_amount}</span>
                }

                <div className="flex flex-row items-center  gap-[9px] mt-[11px]">
                    {/* <div className="w-[24px] h-[24px] rounded-full bg-[#673AB7] flex items-center justify-center border-[2px] border-white" /> */}

                    {
                        product?.variant?.variant_attributes?.length > 0 &&
                        product?.variant?.variant_attributes?.map((item: any, index: number) => (
                            <>
                                <span key={index} className="text-[12px] font-bold text-dark-text px-[12px] h-[22px] rounded-[3px] bg-white items-center flex">
                                    {item?.label}
                                </span>
                                <div className="w-[1px] h-[24px] bg-[#DFDFDF]" />
                            </>
                        ))
                    }
                    <span className="text-[12px] font-bold text-dark-text px-[12px] h-[22px] rounded-[3px] bg-white items-center flex">
                        {t('quantity')}: <span className="text-main-color font-bold ms-1">{product?.quantity}</span>
                    </span>
                </div>
            </div>
        </div>
    )
}
