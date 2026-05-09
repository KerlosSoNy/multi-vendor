import { useTranslation } from "react-i18next"
import NewProductBannerBg from "./newProductBannerBg"
import { Link } from "react-router"

export default function NewProductBannar({ banner }: any) {
    const { i18n } = useTranslation()
    return (
        <div dir="rtl" className="w-full h-[544px] relative rounded-[20px]  shadow-[0px_20px_40px_0px_rgba(0,0,0,0.10)] overflow-hidden  flex flex-row items-start py-[37px] justify-center bg-gradient-to-r ps-10 from-white to-[#fadbcb]">
            <NewProductBannerBg />
            <div className="relative z-[10] flex flex-col justify-center h-full min-w-[522px] max-w-[552px] overflow-hidden ">
                <div className="flex flex-row items-center justify-center gap-[9.4px] rounded-full bg-main-color w-fit px-4 h-[48px] shadow-[0px_5.878739833831787px_17.636219024658203px_0px_rgba(0,0,0,0.10)]">
                    <img src="/images/icons/discount-shape.png" alt="Discount Icon" className="w-[28px] h-[28px]" />
                    <span className="text-white font-bold text-[16px]">{banner?.details?.subject}</span>
                </div>
                <span className={`font-extrabold  text-dark-text ${i18n.language === 'ar' ? ' text-[42px] ' : ' text-[32.5px]  mt-3 '}`}>{banner?.details?.title}</span>
                <span className="font-extrabold w-fit relative text-[42px] text-main-color">{banner?.details?.sub_title}

                    <div className="w-full h-[8px] absolute -bottom-2.5 bg-[#E85C2C]/20" />
                </span>
                <span className="font-bold max-w-[408px] text-[24px] text-dark-text mt-[18px]" dangerouslySetInnerHTML={{ __html: banner?.details?.description }}></span>
                <span className="font-[400] text-[16px] text-[#555] max-w-[485px] mt-3.5" dangerouslySetInnerHTML={{ __html: banner?.details?.sub_description }}>
                </span>
                {banner?.action !== "link" && <span className="text-[38px] font-extrabold text-[#E85C2C] mt-3">1,499 <span className="text-[26px]">ج.م</span></span>}
                {/* object_type */}
                <Link
                    target="_blank"
                    to={banner?.action !== "link" ? banner?.object_type === 'WarehouseStock' && `/products/${banner?.object_id}` : banner?.redirect_link}
                    style={{ backgroundColor: banner?.details?.button?.color }}
                    className="w-full h-[50px] rounded-[12px] font-bold flex items-center justify-center text-white text-[18px] max-w-[248px]  mt-4"
                >
                    {banner?.details?.button?.title}
                </Link>
            </div>
            <div className="w-[722px] h-[492px] relative flex items-center justify-center -mt-2">
                <div className="w-[469px]  z-[5] h-[393px] relative rounded-[32px] overflow-hidden">
                    <img src={banner?.image_url} alt={banner?.details?.title} className="w-full h-full object-center" />
                    <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-black/0 via-black/30 to-black/100" />
                </div>
                <div className="w-[469px] absolute h-[393px] rotate-[8deg] bg-white/25 rounded-[32px] right-[40%] translate-x-[40%]  shadow-[0px_26.486459732055664px_52.97291946411133px_0px_rgba(0,0,0,0.15)] overflow-hidden">
                    <div className="w-52 h-14 left-[317.32px] top-[37.44px] absolute"></div>
                </div>
                <div className="w-[469px] absolute h-[393px] rotate-[-8deg] bg-white/60 rounded-[32px] left-[40%] -translate-x-[40%] shadow-[0px_26.486459732055664px_52.97291946411133px_0px_rgba(0,0,0,0.15)] overflow-hidden">
                </div>
            </div>

        </div>
    )
}
