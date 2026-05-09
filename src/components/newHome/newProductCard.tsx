import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "../../utils/redux/store";
import { showToast } from "../../utils/redux/slices/toast";
import { Link } from "react-router";

export default function NewProductCard({ product, index, isActive, activeIndex, products, handleFavorite, isSmallScreen }: any) {
    const { t } = useTranslation()
    const Token = useSelector((state: RootState) => state?.tokenSlice.token);
    const dispatch = useDispatch<AppDispatch>();
    const handleFavoriteClick = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        if (Token) {
            handleFavorite(+(product?.supplier_product_id))
        } else {
            dispatch(showToast(t(`product_details.login_first`), 'error'));
        }
    };

    return (
        <motion.div
            transition={{ duration: 0.3 }}
            initial="inactive"
            animate={isActive ? "active" : "inactive"}
            className={`${isSmallScreen ? "!w-full h-[300px]" : (activeIndex + 1) % products.length === index ? "max-w-[260px] !z-[2] md:max-w-[330px] xl:!max-w-[380px] w-[260px] md:!w-[330px] xl:!w-[380px] !h-[300px] md:!h-[350px] xl:!h-[420px]  shrink-0 " : "!max-w-[160px] md:!max-w-[200px] xl:!max-w-[270px] !w-[160px] md:!w-[200px] xl:!w-[270px] h-[150px] md:h-[180px] xl:h-[250px]"} bg-white relative rounded-[16px] flex flex-row items-center`}
        >
            <Link to={`/products/${product?.id}`} className="flex flex-col items-center justify-center w-full h-full relative">
                <img src={product.product_variant?.featured_thumb_image_url} alt="Image" className="absolute w-full h-full top-0 left-0 object-cover " />
                {!isActive && (
                    <motion.div
                        className="flex flex-col items-center justify-center w-full h-full bg-black/40 relative z-3"
                    >
                        <span className="text-white text-[12px] md:text-[14px] font-bold text-center px-3">{product?.product?.name}</span>
                    </motion.div>
                )}
                {isActive && (
                    <motion.div
                        className="flex flex-col items-start justify-start p-[16px] w-full h-full bg-gradient-to-b from-black/60 via-[30%] via-black/40 to-[70%] to-black/0 relative z-3 "
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.4 }}
                    >
                        <motion.div
                            className="flex flex-row items-center shrink-0 gap-2"
                            initial={{ x: -20, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            transition={{ delay: 0.1, duration: 0.3 }}
                        >
                            <span className="text-white text-[14px] font-bold">{product?.product?.name}</span>
                            <div className="flex flex-row items-center shrink-0 gap-1 h-[22px] rounded-[6px] bg-[#FFF7DB]/30 backdrop-blur-[34px] px-1">
                                <span className="text-[10px] text-white font-medium"> ({product?.product?.reviews_count}) <span className="font-bold">{product?.product?.reviews_avg_rating}</span></span>
                                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M5.91788 3.49691C6.73684 2.02778 7.14632 1.29321 7.75852 1.29321C8.37071 1.29321 8.78019 2.02778 9.59915 3.49691L9.81103 3.877C10.0437 4.29448 10.1601 4.50322 10.3415 4.64095C10.523 4.77868 10.7489 4.8298 11.2008 4.93205L11.6123 5.02515C13.2026 5.38497 13.9978 5.56488 14.1869 6.17323C14.3761 6.78159 13.834 7.41549 12.7499 8.68328L12.4694 9.01128C12.1613 9.37155 12.0072 9.55168 11.9379 9.77453C11.8686 9.99739 11.8919 10.2377 11.9385 10.7184L11.9809 11.156C12.1448 12.8475 12.2268 13.6933 11.7315 14.0693C11.2362 14.4453 10.4917 14.1025 9.0027 13.4169L8.61747 13.2395C8.19434 13.0447 7.98278 12.9473 7.75852 12.9473C7.53426 12.9473 7.32269 13.0447 6.89956 13.2395L6.51433 13.4169C5.02532 14.1025 4.28081 14.4453 3.78553 14.0693C3.29025 13.6933 3.37221 12.8475 3.53612 11.156L3.57853 10.7184C3.62511 10.2377 3.6484 9.99739 3.5791 9.77453C3.5098 9.55168 3.35575 9.37155 3.04767 9.01128L2.76718 8.68329C1.683 7.41549 1.14091 6.78159 1.33009 6.17323C1.51927 5.56488 2.31443 5.38497 3.90475 5.02515L4.31619 4.93205C4.7681 4.8298 4.99406 4.77868 5.17549 4.64095C5.35692 4.50322 5.47328 4.29448 5.70601 3.877L5.91788 3.49691Z" fill="#FFC700" />
                                </svg>
                            </div>
                        </motion.div>
                        <motion.div
                            className="flex flex-row items-center justify-center mt-1"
                            initial={{ x: -20, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            transition={{ delay: 0.2, duration: 0.3 }}
                        >
                            <span className="text-[16px] font-bold text-white">{product?.product?.likes_count}</span>
                            <motion.button
                                type="button"
                                title="Add to favorite"
                                className={`bg-[#EFF0F4] w-[24px] ms-2 z-[3] h-[24px] rounded-full flex flex-col items-center justify-center`}
                                onClick={handleFavoriteClick}
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                <svg width="13" height="11" viewBox="0 0 13 11" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path className={`${product?.product?.is_favorite ? "stroke-[#D7443E] fill-[#D7443E]" : "text-[white] fill-[white]"}`} d="M3.53613 0.5H3.54004C4.04118 0.495961 4.53636 0.622732 4.97949 0.869141C5.42249 1.11555 5.79997 1.47446 6.07617 1.91406L6.49707 2.58398L6.92188 1.91602C7.20055 1.47762 7.58001 1.11962 8.02344 0.873047C8.46651 0.62675 8.96083 0.498884 9.46191 0.5C11.0695 0.508327 12.4059 1.81626 12.4951 3.49414L12.5 3.65723C12.4993 4.43428 12.1545 5.25249 11.5762 6.07031C11.0002 6.88467 10.2217 7.65744 9.42676 8.33008C8.63432 9.00056 7.8393 9.56024 7.24121 9.95312C6.9428 10.1491 6.69442 10.303 6.52148 10.4072C6.51475 10.4113 6.50748 10.415 6.50098 10.4189C6.49461 10.4151 6.48804 10.4113 6.48145 10.4072C6.30838 10.3016 6.05951 10.1456 5.76074 9.94727C5.16235 9.55007 4.36715 8.98473 3.57422 8.31055C2.77898 7.63437 2.00012 6.86018 1.42383 6.04785C0.844049 5.23049 0.50014 4.41816 0.5 3.65527C0.5 1.89731 1.87481 0.5 3.53613 0.5Z" stroke="black" />
                                </svg>
                            </motion.button>
                        </motion.div>
                    </motion.div>
                )}
            </Link>
        </motion.div>
    )
}
