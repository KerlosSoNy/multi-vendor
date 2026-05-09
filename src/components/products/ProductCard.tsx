import { useState } from "react";
import { useTranslation } from "react-i18next";

export default function ProductCard() {
    const { t } = useTranslation("", { keyPrefix: "product_details" })
    const [isFavorited, setFavorite] = useState(false);
    return (
        <div className='flex flex-col relative z-[3] h-[437px] min-w-[320px] w-full'>
            <div className="relative w-full h-[320px] rounded-[15px] overflow-hidden">
                <button onClick={() => setFavorite(!isFavorited)} type="button" title="Favorite" className={`w-[34px] h-[34px] absolute top-[9px] start-[14px] flex items-center justify-center rounded-full ${isFavorited ? "bg-[#FF0000]/60" : "bg-white"}`}>
                    <svg className={`${isFavorited ? "stroke-white" : "stroke-black"}`} width="19" height="20" viewBox="0 0 19 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path fillRule="evenodd" clipRule="evenodd" d="M10 5.89019C9.46411 5.23531 8.537 4.5 7.12533 4.5C4.65589 4.5 3 6.92125 3 9.17594C3 13.8893 8.61711 17.5 10 17.5C11.3829 17.5 17 13.8893 17 9.17594C17 6.92125 15.3441 4.5 12.8747 4.5C11.463 4.5 10.5359 5.23531 10 5.89019Z" strokeWidth="1.35376" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                </button>
                <span className="absolute top-[14px] end-[18px] bg-second-color text-white rounded-full flex items-center justify-center h-[24px] px-[10px] text-[12px]">منتج مميز</span>
                <img src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=2574&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="Product Image" className="w-full h-full object-cover" />
            </div>
            <div className="flex flex-col mt-[14px]">
                <span className="font-bold text-[17px] text-black">هودي شتوي فاخر خفيف مريح</span>
                <div className="flex flex-row items-cetner gap-[5.5px] mt-1.5">
                    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M9.9928 0.968799C9.69345 0.0474882 8.39004 0.047488 8.09069 0.968799L6.68435 5.29707C6.55048 5.70909 6.16652 5.98805 5.73329 5.98805H1.18228C0.213558 5.98805 -0.189217 7.22767 0.594496 7.79707L4.27634 10.4721C4.62683 10.7267 4.77349 11.1781 4.63961 11.5901L3.23327 15.9184C2.93392 16.8397 3.9884 17.6058 4.77212 17.0364L8.45396 14.3614C8.80445 14.1068 9.27905 14.1068 9.62953 14.3614L13.3114 17.0364C14.0951 17.6058 15.1496 16.8397 14.8502 15.9184L13.4439 11.5901C13.31 11.1781 13.4567 10.7267 13.8072 10.4721L17.489 7.79707C18.2727 7.22767 17.8699 5.98805 16.9012 5.98805H12.3502C11.917 5.98805 11.533 5.70909 11.3991 5.29707L9.9928 0.968799Z" fill="#F1B826" />
                    </svg>
                    <span className="text-[17px] font-bold text-black">4.9</span>
                    <span className="text-[17px] font-[400] text-[#A8A8A8]">(345)</span>
                </div>
                <div className="flex flex-row items-center gap-[8px] mt-[6px]">
                    <span className="font-bold text-[23px] text-[#000]">699.00 ج.م</span>
                    <span className="text-[#DC2626] text-[16px] font-[400] line-through"> 999.00 ج.م</span>
                    <span className="text-[9px] font-bold text-white px-[13px] rounded-full bg-[#DC2626] h-[22px] flex items-center justify-center">{t(`discount`, { percentage: 30 })}</span>
                </div>
            </div>
        </div>
    )
}
