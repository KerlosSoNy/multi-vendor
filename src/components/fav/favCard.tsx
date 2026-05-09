import { useState } from "react";
import New from "../home/Stores/components/New"
import Stars from "../home/Stores/components/Stars"
import type { RootState } from "../../utils/redux/store";
import { useSelector } from "react-redux";
import axiosInstance from "../../utils/axios/axsionInstance";
import { Link } from "react-router";
import { useTranslation } from "react-i18next";

export default function FavCard({ item }: any) {
    const { t } = useTranslation()
    const Token = useSelector((state: RootState) => state?.tokenSlice.token);
    const handleFavorite = async (id: number) => {
        await axiosInstance.post(`/${import.meta.env.VITE_API_APP_TYPE}/${import.meta.env.VITE_API_VERSION}/favorites`, {
            object_id: id,
            object_type: 'SupplierProduct'
        }).then(() => {
            setIsFavorite(!isFavorite)
        })
    }
    const [isFavorite, setIsFavorite] = useState(false);
    const handleFavoriteClick = (e: React.MouseEvent) => {
        e.preventDefault(); // Prevent default action
        e.stopPropagation(); // Stop event bubbling
        if (Token) {
            handleFavorite(+(item?.supplier_product_id))
        }
    };
    return (
        <Link to={`/products/${item.id}`} className="relative w-full h-[320px] md:h-[389px] 3xl:h-[450px] rounded-[18px] overflow-hidden border-[3px] border-main-color z-2 flex flex-col justify-end">
            <button
                type="button"
                title="Add to favorite"
                className={` ${item?.product?.is_favorite ? "bg-[#D7443E]/[14%]" : "bg-[#fff]"} w-[33px] absolute top-[11px] z-[3] end-[11px] h-[33px] rounded-full flex flex-col items-center justify-center`}
                onClick={handleFavoriteClick}
            >
                <svg width="17" height="16" viewBox="0 0 17 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path className={`${item?.product?.is_favorite ? "text-[#D7443E] fill-[#D7443E]" : "text-[white] fill-[white]"}`} d="M8.14062 2.25879C6.50769 0.584258 3.86536 0.584258 2.23242 2.25879C0.592822 3.94034 0.592818 6.67099 2.23242 8.35254L8.5 14.7803L14.7676 8.35254C16.4072 6.67099 16.4072 3.94034 14.7676 2.25879C13.1346 0.584258 10.4923 0.584258 8.85938 2.25879L8.5 2.62695L8.14062 2.25879Z" stroke="#D00416" strokeWidth="1.00481" />
                </svg>
            </button>
            <div className="absolute top-0 start-5 flex flex-row items-center gap-1 z-4">
                {item?.price?.has_discount && <div className="w-[34px] h-[51px] relative z-2 flex flex-col items-center justify-center">
                    <img src="/images/icons/discount.png" alt="Discount Flag" className="w-full h-full object-cover absolute top-0 left-0" />
                    <span className="relative z-2 font-bold text-[12px] text-white -mt-1.5">{item?.price?.discount_price}</span>
                    <span className="relative z-2 font-bold text-white text-[11px] -mt-1">خصم</span>
                </div>}
                <div className="flex flex-row gap-1.5 py-4">
                    {item?.product?.is_featured && <Stars />}
                    {item?.product?.is_new && <New />}
                </div>
            </div>
            <img src={item?.product_variant?.featured_thumb_image_url} alt="Background" className="absolute top-0 left-0 w-full h-full object-cover" />
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-t from-black/80 to-black/20 z-[2] " />
            <div className="flex flex-col relative z-5 w-full h-fit rounded-t-[18px] bg-white/5 backdrop-blur-[15px] py-[10px] px-[13px]">
                <span className={`text-[14px] md:text-[18px] font-bold text-white line-clamp-1`}>{item?.product?.name}</span>
                <span className={` mt-1 text-[10px] md:text-[11px] text-white/90 line-clamp-2`}>{item?.product?.description}</span>
                <div className="flex flex-row items-center mt-1">
                    <span className={`font-bold text-white text-[14px] md:text-[24px] `}>{item?.price?.current_price}{item?.price?.currency_symbol}</span>
                    {item?.price?.has_discount && <span className={`font-bold text-[#F61515] text-[10px] md:text-[18px] line-through mt-1 `}>{item?.price?.price}{item?.price?.currency_symbol}</span>}
                </div>
                <div className="flex flex-row items-center justify-between mt-1">
                    <div className="flex flex-row items-cetner gap-[4.5px]">
                        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M9.9928 0.968799C9.69345 0.0474882 8.39004 0.047488 8.09069 0.968799L6.68435 5.29707C6.55048 5.70909 6.16652 5.98805 5.73329 5.98805H1.18228C0.213558 5.98805 -0.189217 7.22767 0.594496 7.79707L4.27634 10.4721C4.62683 10.7267 4.77349 11.1781 4.63961 11.5901L3.23327 15.9184C2.93392 16.8397 3.9884 17.6058 4.77212 17.0364L8.45396 14.3614C8.80445 14.1068 9.27905 14.1068 9.62953 14.3614L13.3114 17.0364C14.0951 17.6058 15.1496 16.8397 14.8502 15.9184L13.4439 11.5901C13.31 11.1781 13.4567 10.7267 13.8072 10.4721L17.489 7.79707C18.2727 7.22767 17.8699 5.98805 16.9012 5.98805H12.3502C11.917 5.98805 11.533 5.70909 11.3991 5.29707L9.9928 0.968799Z" fill="#F1B826" />
                        </svg>
                        <span className={`text-[13px] mt-0.5 font-bold text-white`}>{item?.product?.reviews_avg_rating}</span>
                        <span className={`text-[13px] font-[400] text-white mt-[2px]`}>({item?.product?.reviews_count})</span>

                        <svg className="mt-[2px]" width="18" height="17" viewBox="0 0 18 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path fillRule="evenodd" clipRule="evenodd" d="M9.93405 2.66139C11.5699 2.66139 12.896 3.92854 12.896 5.49167C12.896 7.05481 11.5699 8.32192 9.93405 8.32192C8.2982 8.32192 6.97208 7.05481 6.97208 5.49167C6.97208 3.92854 8.2982 2.66139 9.93405 2.66139ZM10.2027 10.6886V16L15.6858 13.9629V10.6414L11.3985 12.2343C11.2738 12.2804 11.135 12.2311 11.0702 12.1239L10.2027 10.6886ZM9.66539 16V10.6886L8.79814 12.124C8.7651 12.1785 8.71218 12.2194 8.64952 12.239C8.58685 12.2586 8.51883 12.2555 8.45845 12.2301L4.18236 10.6414V13.9628L9.66539 16ZM15.8371 7.81314L10.3223 9.86208L11.4192 11.6775L16.9341 9.62853L15.8371 7.81314ZM9.5458 9.86208L4.03096 7.81314L2.93408 9.62853L8.44895 11.6775L9.5458 9.86208ZM9.93405 8.83535C8.46302 8.83535 7.204 7.96804 6.68649 6.73937L4.65261 7.49501L9.93405 9.45727L15.2155 7.49501L13.1816 6.73937C12.6641 7.96804 11.4051 8.83535 9.93405 8.83535ZM15.3419 5.30251C15.4132 5.30251 15.4815 5.32955 15.5319 5.3777C15.5823 5.42584 15.6106 5.49114 15.6106 5.55922C15.6106 5.62731 15.5823 5.6926 15.5319 5.74075C15.4815 5.78889 15.4132 5.81594 15.3419 5.81594H14.0836C14.0124 5.81594 13.944 5.78889 13.8936 5.74075C13.8433 5.6926 13.8149 5.62731 13.8149 5.55922C13.8149 5.49114 13.8433 5.42584 13.8936 5.3777C13.944 5.32955 14.0124 5.30251 14.0836 5.30251H15.3419ZM9.66539 0.256683C9.66539 0.188603 9.6937 0.123315 9.74409 0.0751787C9.79447 0.0270423 9.8628 -5.3187e-10 9.93405 0C10.0053 -5.31871e-10 10.0736 0.0270423 10.124 0.0751787C10.1744 0.123315 10.2027 0.188603 10.2027 0.256683V1.45907C10.2027 1.52716 10.1744 1.59245 10.124 1.64059C10.0736 1.68874 10.0053 1.71578 9.93405 1.71578C9.86279 1.71578 9.79446 1.68874 9.74408 1.64059C9.69369 1.59245 9.66539 1.52716 9.66539 1.45907V0.256683ZM6.95331 1.05166C6.93545 1.02254 6.92381 0.990335 6.91905 0.956893C6.91429 0.923452 6.91651 0.889441 6.92557 0.856823C6.93464 0.824205 6.95038 0.793625 6.97188 0.766848C6.99338 0.740072 7.02021 0.717628 7.05083 0.700812C7.08146 0.683996 7.11526 0.673141 7.1503 0.668873C7.18534 0.664605 7.22091 0.667009 7.25497 0.675946C7.28903 0.684883 7.3209 0.700175 7.34874 0.720942C7.37658 0.741708 7.39984 0.767537 7.41719 0.796939L8.04633 1.83821C8.06383 1.86731 8.07517 1.89942 8.07969 1.93271C8.0842 1.966 8.08181 1.99982 8.07265 2.03222C8.06349 2.06463 8.04773 2.09499 8.02629 2.12158C8.00484 2.14817 7.97812 2.17046 7.94766 2.18718C7.88614 2.22095 7.81311 2.22999 7.74462 2.21231C7.67613 2.19463 7.6178 2.15167 7.58245 2.0929L6.95331 1.05166ZM5.01981 3.03732C4.98934 3.02047 4.96265 2.99805 4.94126 2.97134C4.91986 2.94464 4.90419 2.91416 4.89512 2.88166C4.88606 2.84916 4.88379 2.81527 4.88844 2.78193C4.89309 2.74859 4.90456 2.71645 4.92222 2.68735C4.93986 2.65825 4.96332 2.63275 4.99127 2.61231C5.01923 2.59187 5.05112 2.5769 5.08513 2.56824C5.11914 2.55958 5.1546 2.55741 5.18949 2.56184C5.22438 2.56628 5.25802 2.57724 5.28847 2.5941L6.37813 3.19526C6.43908 3.22958 6.48336 3.28552 6.50132 3.3509C6.51928 3.41628 6.50946 3.48579 6.47401 3.54428C6.43855 3.60277 6.38034 3.64549 6.31205 3.66314C6.24376 3.68079 6.17095 3.67192 6.10947 3.63848L5.01981 3.03732ZM4.38476 5.68084C4.3135 5.68084 4.24517 5.65379 4.19479 5.60565C4.1444 5.55751 4.1161 5.49221 4.1161 5.42412C4.1161 5.35604 4.1444 5.29074 4.19479 5.2426C4.24517 5.19446 4.3135 5.16741 4.38476 5.16741H5.64307C5.71433 5.16741 5.78266 5.19446 5.83305 5.2426C5.88343 5.29074 5.91174 5.35604 5.91174 5.42412C5.91174 5.49221 5.88343 5.55751 5.83305 5.60565C5.78266 5.65379 5.71433 5.68084 5.64307 5.68084H4.38476ZM12.4319 0.864487C12.5056 0.74213 12.6691 0.699901 12.7971 0.770208C12.8276 0.786924 12.8543 0.809212 12.8758 0.8358C12.8972 0.862387 12.913 0.892752 12.9221 0.92516C12.9313 0.957568 12.9337 0.991383 12.9292 1.02467C12.9246 1.05796 12.9133 1.09008 12.8958 1.11918L12.2667 2.16045C12.2492 2.18955 12.2259 2.21508 12.1981 2.23557C12.1702 2.25605 12.1385 2.27111 12.1045 2.27986C12.0706 2.28861 12.0352 2.2909 12.0004 2.28659C11.9656 2.28228 11.932 2.27145 11.9015 2.25473C11.871 2.238 11.8443 2.21571 11.8229 2.18912C11.8014 2.16253 11.7857 2.13217 11.7765 2.09977C11.7674 2.06736 11.765 2.03355 11.7695 2.00026C11.774 1.96697 11.7853 1.93486 11.8028 1.90575L12.4319 0.864487ZM14.509 2.71107C14.5705 2.67703 14.6437 2.66773 14.7124 2.68522C14.781 2.70271 14.8396 2.74556 14.8753 2.80434C14.9109 2.86311 14.9206 2.93301 14.9023 2.99864C14.884 3.06428 14.8392 3.12028 14.7777 3.15432L13.6879 3.75548C13.6265 3.78839 13.554 3.79687 13.486 3.77908C13.4181 3.76129 13.3602 3.71867 13.3249 3.66042C13.2896 3.60218 13.2797 3.53299 13.2974 3.46783C13.315 3.40268 13.3588 3.34678 13.4193 3.31223L14.509 2.71107ZM11.0556 4.20094L9.30098 5.87755L8.70227 5.15753C8.55494 4.98049 8.28537 4.95106 8.10006 5.09181C7.91475 5.23258 7.88392 5.49016 8.03125 5.66723L8.91239 6.72679C9.06482 6.93534 9.37856 6.96387 9.56843 6.7824L11.6628 4.78121C11.8304 4.62099 11.8304 4.3612 11.6628 4.20098C11.4951 4.04075 11.2233 4.04075 11.0556 4.20094Z" fill="#F15A29" />
                        </svg>
                        <span className={`text-[13px] text-white mt-[2px] `}>{item?.quantity_sold}</span>
                        <span className={`text-[12px] text-white mt-[2px]`}>{t(`sold`)}</span>
                    </div>
                </div>
                <div className="flex flex-row items-center justify-between mt-1">
                    <div className="flex flex-row items-center gap-1">
                        <img src={item?.market?.logo_thumb} alt="storebg" className="w-[22px] h-[22px] rounded-full object-cover" />
                        <span className="text-[10px] md:text-[12px] text-white">{item?.market?.name}</span>
                    </div>
                    <div className="flex flex-row px-[3px] gap-[1px] h-[18px] items-center rounded-[5px] bg-main-color w-fit">
                        <svg width="10" height="11" viewBox="0 0 10 11" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M2.125 5H2.875C3.625 5 4 4.625 4 3.875V3.125C4 2.375 3.625 2 2.875 2H2.125C1.375 2 1 2.375 1 3.125V3.875C1 4.625 1.375 5 2.125 5Z" stroke="white" strokeWidth="0.625" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
                            <path d="M7.93435 4.31781L8.46787 3.79068C9.00139 3.26356 9.00139 2.73644 8.46787 2.20932L7.93435 1.68219C7.40083 1.15507 6.86731 1.15507 6.3338 1.68219L5.80028 2.20932C5.26676 2.73644 5.26676 3.26356 5.80028 3.79068L6.3338 4.31781C6.86731 4.84493 7.40083 4.84493 7.93435 4.31781Z" stroke="white" strokeWidth="0.625" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
                            <path d="M7.125 10H7.875C8.625 10 9 9.625 9 8.875V8.125C9 7.375 8.625 7 7.875 7H7.125C6.375 7 6 7.375 6 8.125V8.875C6 9.625 6.375 10 7.125 10Z" stroke="white" strokeWidth="0.625" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
                            <path d="M2.125 10H2.875C3.625 10 4 9.625 4 8.875V8.125C4 7.375 3.625 7 2.875 7H2.125C1.375 7 1 7.375 1 8.125V8.875C1 9.625 1.375 10 2.125 10Z" stroke="white" strokeWidth="0.625" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        <span className="text-[10px] md:text-[13px] font-bold text-white" dir="ltr">{item?.product_variant?.variant_attributes?.length || 0}+</span>
                    </div>
                </div>
            </div>
        </Link>
    )
}
