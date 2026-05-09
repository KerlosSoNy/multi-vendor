import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "../../../../utils/redux/store";
import { Link } from "react-router";
import { useTranslation } from "react-i18next";
import { showToast } from "../../../../utils/redux/slices/toast";

export default function ProductCard({ handleFavorite, product }: { handleFavorite: (number: number) => void, product?: any }) {
    const Token = useSelector((state: RootState) => state?.tokenSlice.token);
    const dispatch = useDispatch<AppDispatch>();
    const handleFavoriteClick = (e: React.MouseEvent) => {
        e.preventDefault(); // Prevent default action
        e.stopPropagation(); // Stop event bubbling
        if (Token) {
            handleFavorite(product?.supplier_product_id)
        } else {
            dispatch(showToast(t(`product_details.login_first`), 'error'));
        }
    };
    const { t } = useTranslation()
    return (
        <Link to={`/products/${product?.id}`} className="h-[332px] flex flex-col w-[264px] group">
            <div className="flex flex-col h-[303px] w-full rounded-[10px] border-[2.47px] border-main-color relative">
                <button
                    type="button"
                    title="Add to favorite"
                    className={` ${product?.product?.is_favorite ? "bg-[#D7443E]/[14%]" : "bg-[#fff]"} w-[33px] absolute top-[11px] z-[3] end-[11px] h-[33px] rounded-full flex flex-col items-center justify-center`}
                    onClick={handleFavoriteClick}
                >
                    <svg width="17" height="16" viewBox="0 0 17 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path className={`${product?.product?.is_favorite ? "text-[#D7443E] fill-[#D7443E]" : "text-[white] fill-[white]"}`} d="M8.14062 2.25879C6.50769 0.584258 3.86536 0.584258 2.23242 2.25879C0.592822 3.94034 0.592818 6.67099 2.23242 8.35254L8.5 14.7803L14.7676 8.35254C16.4072 6.67099 16.4072 3.94034 14.7676 2.25879C13.1346 0.584258 10.4923 0.584258 8.85938 2.25879L8.5 2.62695L8.14062 2.25879Z" stroke="#D00416" strokeWidth="1.00481" />
                    </svg>
                </button>
                {product?.price?.has_discount && <div className="w-[40px] h-[58px] absolute top-0 start-[11px] z-[3] flex flex-col items-center justify-center">
                    <img src="/images/icons/discount.png" alt="" className="absolute top-0 left-0 w-full h-full" />
                    <span className="text-[14px] font-bold text-white relative z-[2] -mt-2">{product?.price?.discount_price}%</span>
                    <span className="text-[14px] font-bold text-white relative z-[2] -mt-2">{t('discount')}</span>
                </div>}
                <img src={product?.product_variant?.featured_thumb_image_url} alt="" className="w-full h-full rounded-[10px] absolute object-cover top-0 left-0" />
            </div>
            <div className="-mt-[55px] bg-white shadow-[0px_3.2972991466522217px_13.601358413696289px_0px_rgba(0,0,0,0.17)] group-hover:bg-main-color duration-500 transition-all w-[calc(100%-40px)] mx-auto h-[84px] relative z-[2] rounded-[4px] px-[14px] py-[11px] flex flex-row items-center justify-between">
                <div className="flex flex-col">
                    <span title="Smart hour" className="font-bold text-[12px] text-[#000000] group-hover:text-white duration-500 line-clamp-1">{product?.product?.name}</span>
                    <div className="flex flex-row items-center gap-1 mt-[2.5px]">
                        <svg width="11" height="9" viewBox="0 0 11 9" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M6.38611 0.862108C6.08676 -0.0592029 4.78335 -0.0592022 4.484 0.862108L4.08797 2.08096C3.9541 2.49298 3.57014 2.77194 3.13692 2.77194H1.85534C0.886621 2.77194 0.483846 4.01155 1.26756 4.58096L2.30437 5.33425C2.65486 5.58889 2.80152 6.04026 2.66765 6.45228L2.27162 7.67113C1.97227 8.59244 3.02675 9.35856 3.81046 8.78916L4.84727 8.03587C5.19776 7.78123 5.67236 7.78123 6.02284 8.03587L7.05966 8.78916C7.84337 9.35856 8.89785 8.59244 8.5985 7.67113L8.20247 6.45228C8.0686 6.04026 8.21526 5.58889 8.56574 5.33425L9.60256 4.58096C10.3863 4.01155 9.9835 2.77194 9.01477 2.77194H7.7332C7.29997 2.77194 6.91602 2.49298 6.78214 2.08096L6.38611 0.862108Z" fill="#F1B826" />
                        </svg>
                        <span className="font-bold text-[12px] text-[#000000] group-hover:text-white duration-500">{product?.product?.reviews_avg_rating}</span>
                        <span className="text-[12px] text-[#A8A8A8] group-hover:text-white duration-500">({product?.product?.reviews_count})</span>
                    </div>
                    <div className="flex flex-row items-center gap-2.5 mt-[5px]">
                        <span className="font-bold text-[16px] text-[#000000] group-hover:text-white duration-500" dir="ltr">{product?.price?.current_price}{product?.price?.currency_symbol}</span>
                        {product?.price?.has_discount && <span className="text-[12px] font-bold text-[#F61515] group-hover:text-white duration-500" dir="ltr">{product?.price?.price}{product?.price?.currency_symbol}</span>}
                    </div>
                </div>
                <button
                    title="See Smart hour" type="button" className="w-[25px] ltr:rotate-y-180 h-[25px] rounded-full flex items-center justify-center bg-main-color group-hover:bg-white duration-500 shadow-[0px_6.198482513427734px_37.190895080566406px_0px_rgba(165,165,165,0.25)]">
                    <svg width="11" height="9" viewBox="0 0 11 9" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path className="fill-white group-hover:fill-main-color" d="M0.175821 4.07968L4.14831 0.172739C4.26171 0.0612149 4.41284 0 4.574 0C4.73533 0 4.88638 0.0613029 4.99977 0.172739L5.36045 0.527539C5.47375 0.638887 5.53618 0.787614 5.53618 0.946193C5.53618 1.10468 5.47375 1.25842 5.36045 1.36977L3.04295 3.65399H10.4057C10.7377 3.65399 11 3.90958 11 4.23614V4.73774C11 5.0643 10.7377 5.34566 10.4057 5.34566H3.01666L5.36036 7.64263C5.47366 7.75415 5.53609 7.89884 5.53609 8.05741C5.53609 8.21582 5.47366 8.36261 5.36036 8.47404L4.99968 8.8277C4.88629 8.93923 4.73524 9 4.57391 9C4.41275 9 4.26162 8.93843 4.14822 8.82691L0.175732 4.92006C0.062066 4.80819 -0.000445396 4.65884 1.75447e-06 4.50009C-0.000355966 4.34081 0.0620659 4.19138 0.175821 4.07968Z" />
                    </svg>
                </button>
            </div>
        </Link >
    )
}
