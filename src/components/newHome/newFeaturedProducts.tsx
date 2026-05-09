import { motion } from "framer-motion";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "../../utils/redux/store";
import { useEffect, useState } from "react";
import type { AttributeOption } from "../../types";
import { Link } from "react-router";
import { showToast } from "../../utils/redux/slices/toast";

export default function NewFeaturedProducts({ card, handleFavorite, i18n, t }: any) {
    const Token = useSelector((state: RootState) => state?.tokenSlice.token);
    const dispatch = useDispatch<AppDispatch>();
    const handleFavoriteClick = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        if (Token) {
            handleFavorite(+(card?.supplier_product_id))
        } else {
            dispatch(showToast(t(`product_details.login_first`), 'error'));
        }
    };

    // Define The Options
    const [sizes, setSizes] = useState<AttributeOption[]>([]);
    const [colors, setColors] = useState<AttributeOption[]>([]);

    useEffect(() => {
        setSizes(card?.product_variant?.variant_attributes?.filter((attr: any) => attr?.attribute.slug === 'size') || []);
        setColors(card?.product_variant?.variant_attributes?.filter((attr: any) => attr?.attribute.slug === 'color') || []);
    }, [card]);
    return (
        <motion.div
            layout
            className={` overflow-hidden border border-[#DDDDDD]/70 h-[418px] flex-col w-full items-center justify-center relative cursor-pointer group flex`}
            whileTap={{ scale: 0.98 }}
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.7 }}
            transition={{
                duration: 0.3,
                layout: { type: "spring", stiffness: 300, damping: 30 }
            }}
        >
            <Link to={`/products/${card?.id}`} className="w-full max-w-full">
                <img src={card?.product_variant?.featured_thumb_image_url} alt="Product Image" className="w-full h-[308px] object-cover" />
                {card?.price?.discount_price &&
                    <div className="absolute w-[99px] h-[99px] -top-6 -end-6">
                        <div className="relative z-2 w-full h-full">
                            <img src="/images/new/icons/discountSmall.png" alt="Discount Icon" className={`absolute top-0 end-0 ${i18n.language === "en" && "rotate-y-180"}`} />
                            <div className={`flex flex-col items-center justify-center absolute bottom-7.5 -rotate-24 start-7.5 ${i18n.language === "en" && "!rotate-24"}`}>
                                <span className="font-bold italic text-[12px] text-white">30%</span>
                                <span className="font-light text-[10px] text-white -mt-2 truncate">{t(`backToSchool.discount`)}</span>
                            </div>
                        </div>
                    </div>
                }

                <div className="h-[calc(100%-308px)] flex max-w-full flex-col ps-[10px] pt-[8px] pe-[10px] pb-[16px] bg-white">
                    <div className="flex flex-row items-center w-full justify-between">
                        <span className="text-[12px] md:text-[14px] font-bold text-[#222222] max-w-[80%] leading-[32px] truncate">{card?.product?.name}</span>
                        <button
                            type="button"
                            title="Add to favorite"
                            className={`bg-[#EFF0F4] w-[24px] h-[24px]  rounded-full flex flex-col items-center justify-center`}
                            onClick={handleFavoriteClick}
                        >
                            <svg width="13" height="11" viewBox="0 0 13 11" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path className={`${card?.product?.is_favorite ? "stroke-[#D7443E] fill-[#D7443E]" : "text-[white] fill-[white]"}`} d="M3.53613 0.5H3.54004C4.04118 0.495961 4.53636 0.622732 4.97949 0.869141C5.42249 1.11555 5.79997 1.47446 6.07617 1.91406L6.49707 2.58398L6.92188 1.91602C7.20055 1.47762 7.58001 1.11962 8.02344 0.873047C8.46651 0.62675 8.96083 0.498884 9.46191 0.5C11.0695 0.508327 12.4059 1.81626 12.4951 3.49414L12.5 3.65723C12.4993 4.43428 12.1545 5.25249 11.5762 6.07031C11.0002 6.88467 10.2217 7.65744 9.42676 8.33008C8.63432 9.00056 7.8393 9.56024 7.24121 9.95312C6.9428 10.1491 6.69442 10.303 6.52148 10.4072C6.51475 10.4113 6.50748 10.415 6.50098 10.4189C6.49461 10.4151 6.48804 10.4113 6.48145 10.4072C6.30838 10.3016 6.05951 10.1456 5.76074 9.94727C5.16235 9.55007 4.36715 8.98473 3.57422 8.31055C2.77898 7.63437 2.00012 6.86018 1.42383 6.04785C0.844049 5.23049 0.50014 4.41816 0.5 3.65527C0.5 1.89731 1.87481 0.5 3.53613 0.5Z" stroke="black" />
                            </svg>
                        </button>
                    </div>
                    <div className="flex flex-row items-center w-full justify-between mt-1">
                        <div className="flex flex-row items-center gap-1 px-1 h-[22px] bg-[#FFF7DB] rounded-[6px]">
                            <span className="text-[10px] text-[#222222] font-sans">({card?.product?.reviews_count}) <span className="font-bold">{card?.product?.reviews_avg_rating}</span></span>
                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M5.91788 3.49667C6.73684 2.02754 7.14632 1.29297 7.75852 1.29297C8.37071 1.29297 8.78019 2.02754 9.59915 3.49667L9.81103 3.87675C10.0437 4.29423 10.1601 4.50297 10.3415 4.6407C10.523 4.77843 10.7489 4.82956 11.2008 4.93181L11.6123 5.0249C13.2026 5.38473 13.9978 5.56464 14.1869 6.17299C14.3761 6.78134 13.834 7.41524 12.7499 8.68304L12.4694 9.01104C12.1613 9.37131 12.0072 9.55144 11.9379 9.77429C11.8686 9.99714 11.8919 10.2375 11.9385 10.7182L11.9809 11.1558C12.1448 12.8473 12.2268 13.693 11.7315 14.069C11.2362 14.445 10.4917 14.1022 9.0027 13.4166L8.61747 13.2393C8.19434 13.0444 7.98278 12.947 7.75852 12.947C7.53426 12.947 7.32269 13.0444 6.89956 13.2393L6.51433 13.4166C5.02532 14.1022 4.28081 14.445 3.78553 14.069C3.29025 13.693 3.37221 12.8473 3.53612 11.1558L3.57853 10.7182C3.62511 10.2375 3.6484 9.99714 3.5791 9.77429C3.5098 9.55144 3.35575 9.37131 3.04767 9.01104L2.76718 8.68304C1.683 7.41524 1.14091 6.78134 1.33009 6.17299C1.51927 5.56464 2.31443 5.38473 3.90475 5.0249L4.31619 4.93181C4.7681 4.82956 4.99406 4.77843 5.17549 4.6407C5.35692 4.50297 5.47328 4.29423 5.70601 3.87675L5.91788 3.49667Z" fill="#FFC700" />
                            </svg>
                        </div>
                        {sizes?.length > 0 &&
                            <div className="flex flex-row gap-1 items-center">
                                {sizes?.length > 0 && (
                                    sizes?.map((size: any, index: number) => (
                                        <div key={index} className="flex flex-row justify-center items-center min-w-[20px] h-[20px] gap-1 p-1 bg-[#EFF0F4] rounded-[4px]">
                                            <span className="text-[14px] text-[#222222] font-medium !font-sans">{size?.attribute_option?.label}</span>
                                        </div>
                                    ))
                                )}
                            </div>
                        }
                        {colors?.length > 0 &&
                            <div className="flex flex-row gap-1 items-center">
                                {colors?.length > 0 && (
                                    colors?.map((color: any, index: number) => (
                                        <div key={index} className="flex flex-row justify-center items-center w-[14px] h-[14px] rounded-full bg-[#EFF0F4]">
                                            <div style={{ backgroundColor: color?.aattribute_option?.label }} className="w-2 h-2 rounded-full" />
                                        </div>
                                    ))
                                )}
                            </div>
                        }
                    </div>

                    <div className="flex flex-row items-center justify-between w-full mt-2.5">
                        <div className="flex flex-row items-center gap-2.5">
                            <div className="flex flex-row items-center gap-0.5">
                                <span className="text-[#FF743C] text-[16px] font-bold">{card?.price?.current_price}{card?.price?.currency_symbol}</span>
                            </div>
                            {card?.price?.discount_price && <div className=" line-through decoration-[#FF743C]/70 flex flex-row items-center">
                                <span className="text-[12px] text-[#FF743C]/70">{card?.price}{card?.price?.currency_symbol}</span>
                            </div>}
                        </div>
                        <div className="flex flex-row items-center gap-2">
                            {
                                card?.other_variants > 0 && <span className="font-bold text-[14px] px-2 rounded-[6px] bg-main-color text-white">{card?.other_variants}+</span>
                            }
                            {
                                card?.market?.logo_thumb && <img src={card?.market?.logo_thumb} alt="Logo" className="w-[35px] h-[15px] " />
                            }
                        </div>
                    </div>
                </div>
            </Link>
        </motion.div>
    )
}
