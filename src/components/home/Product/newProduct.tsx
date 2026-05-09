import { useSelector } from "react-redux";
import type { RootState } from "../../../utils/redux/store";
import { useState } from "react";
import axiosInstance from "../../../utils/axios/axsionInstance";
import CountdownTimer from "../../common/counterDown/counterDown";
import { Link } from "react-router";
import { useTranslation } from "react-i18next";

export default function NewProduct() {
    const Token = useSelector((state: RootState) => state?.tokenSlice.token);
    const [isFavorite, setIsFavorite] = useState(false);
    const handleFavorite = async (id: number) => {
        await axiosInstance.post(`/${import.meta.env.VITE_API_APP_TYPE}/${import.meta.env.VITE_API_VERSION}/favorites`, {
            object_id: id,
            object_type: 'SupplierProduct'
        }).then(() => {
            setIsFavorite(!isFavorite)
        })
    }
    const { t, i18n } = useTranslation()
    return (
        <div className="flex felx-row items-center justify-center h-[625px] gap-[80px] w-full relative py-[58px] bg-main-color">
            <img src="/images/icons/mick.png" alt="mick" className="absolute bottom-0 right-0" />
            <div className="flex flex-col items-center justify-center relative z-[2] max-w-[759px] -ms-20 rounded-[50px] py-5">
                <span className="font-bold text-white text-[20px] px-2.5 flex items-center justify-center bg-white/15 rounded-[15px] h-[56px]">{t(`new_product_with_us`)}</span>
                <span className={`font-extrabold text-white -rotate-3 mt-1 text-center leading-[125%] ${i18n?.language === 'ar' ? ' text-[96px] ' : ' text-[76px] '}`}>{t(`new_hoodie_arrived`)}</span>
                <span className="max-w-[582px] text-[40px] font-bold mt-6 text-white text-center leading-[125%]">{t(`get_ready_winter`)}</span>
                <button className="h-[70px] relative px-[42px] mt-3 flex items-center justify-center text-[24px] font-bold text-main-color">
                    <img src="/images/backgrounds/buttonBg.png" alt="Background" className="absolute top-0 left-0 w-full h-full" />
                    <Link to={`/products/1`} className="z-3 relative">{t(`get_product_now`)}</Link>
                </button>
            </div>
            <div className="relative h-full w-fit flex items-center justify-center z-[2]">
                <img src="/images/backgrounds/newCards.png" alt="Background" className="absolute top-1/2 -translate-y-1/2 left-1/2 -translate-x-1/2 min-w-[567px]" />
                <div className="w-[390px] h-[444px] rounded-[14px] border-[1px] border-main-color relative flex flex-col items-start justify-end">
                    <img src="https://images.unsplash.com/photo-1542406775-ade58c52d2e4?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="product image" className="absolute rounded-[14px] top-0 left-0 w-full h-full object-cover" />
                    <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-t from-black/80 to-black/0 rounded-[14px]" />
                    <button
                        type="button"
                        title="Add to favorite"
                        className={` ${isFavorite ? "bg-[#D7443E]/[14%]" : "bg-[#fff]"} w-[48px] absolute top-[11px] z-10 end-[11px] h-[48px] rounded-full flex flex-col items-center justify-center`}
                        onClick={() => {
                            if (Token) {
                                handleFavorite(+(1))
                            }
                        }}
                    >
                        <svg className="w-[24px] h-[24px]" width="17" height="16" viewBox="0 0 17 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path className={`${isFavorite ? "text-[#D7443E] fill-[#D7443E]" : "text-[white] fill-[white]"}`} d="M8.14062 2.25879C6.50769 0.584258 3.86536 0.584258 2.23242 2.25879C0.592822 3.94034 0.592818 6.67099 2.23242 8.35254L8.5 14.7803L14.7676 8.35254C16.4072 6.67099 16.4072 3.94034 14.7676 2.25879C13.1346 0.584258 10.4923 0.584258 8.85938 2.25879L8.5 2.62695L8.14062 2.25879Z" stroke="#D00416" strokeWidth="1.00481" />
                        </svg>
                    </button>
                    <div className="w-[56px] h-[84px] absolute top-0 start-[11px] z-[3] flex flex-col items-center justify-center">
                        <img src="/images/icons/discount.png" alt="" className="absolute top-0 left-0 w-full h-full" />
                        <span className="text-[21px] font-bold text-white relative z-[2] -mt-4">25%</span>
                        <span className="text-[21px] font-bold text-white relative z-[2] -mt-2.5">{t(`discount`)}</span>
                    </div>
                    <div className="flex flex-col relative z-4 p-[25px]">
                        <CountdownTimer targetDate="2025-08-10T00:00:00" />
                        <span className="text-white font-bold text-[19px] mt-4">ساعة ذكية متطورة</span>
                        <div className="flex flex-row items-center gap-1.5 mt-1">
                            <svg width="19" height="19" viewBox="0 0 19 19" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M10.5404 1.17852C10.2411 0.257206 8.93765 0.257205 8.6383 1.17852L7.1197 5.85228C6.98583 6.2643 6.60187 6.54326 6.16864 6.54326H1.25436C0.285639 6.54326 -0.117138 7.78288 0.666576 8.35228L4.64232 11.2408C4.9928 11.4955 5.13946 11.9468 5.00559 12.3589L3.48699 17.0326C3.18764 17.9539 4.24212 18.7201 5.02583 18.1507L9.00157 15.2621C9.35206 15.0075 9.82665 15.0075 10.1771 15.2621L14.1529 18.1507C14.9366 18.7201 15.9911 17.9539 15.6917 17.0326L14.1731 12.3589C14.0393 11.9468 14.1859 11.4955 14.5364 11.2408L18.5121 8.35228C19.2958 7.78288 18.8931 6.54326 17.9243 6.54326H13.0101C12.5768 6.54326 12.1929 6.2643 12.059 5.85228L10.5404 1.17852Z" fill="#F1B826" />
                            </svg>
                            <span className="font-bold text-[19px] text-white">4.9</span>
                            <span className="font-normal text-[19px] text-white">(345)</span>
                        </div>
                        <div className="flex flex-row items-center">
                            <span className="font-bold text-[25px] text-white">$699.00</span>
                            <span className="font-bold text-[19px] text-[#C9C9C9] line-through leading-[140%] ms-3 mt-1">$730.00</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
