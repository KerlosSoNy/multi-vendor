import { useTranslation } from "react-i18next"
import type { Brand } from "../../../../types"

export default function ProductBrand({ brand }: { brand: Brand }) {
    const { t } = useTranslation("", { keyPrefix: "product_details" })
    return (
        <div className="flex flex-col items-center justify-center min-h-[270px] 2xl:min-h-[314px] w-[calc(100%-45px)] mx-auto pt-[50px] 2xl:pt-[86px]  mt-[50px] px-2 md:px-[62px] relative">
            <img src="/images/backgrounds/brandBg.png" alt="" className="absolute top-0 start-0 w-full h-[150px] 2xl:h-[220px] rounded-[24px] overflow-hidden object-cover" />
            <div className="flex flex-col w-full h-full rounded-[24px] relative border border-[#EEEEEE] bg-white py-[16px] px-[31px] items-center justify-center">
                <img src="/images/backgrounds/descriptionBg2.png" alt="" className="absolute top-0 left-0 w-full opacity-5 min-h-full rounded-[24px] overflow-hidden object-cover" />
                <span className="font-bold text-main-color text-[20px] md:text-[24px]">{t(`brand`)}</span>
                <div className="mt-2.5 flex flex-row items-center justify-center gap-2">
                    {/* <svg width="60" height="24" viewBox="0 0 60 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <g clipPath="url(#clip0_958_7550)">
                            <path d="M17.1341 0H0.5L14.8659 24H31.5L17.1341 0Z" fill="#FF7A00" />
                            <path d="M33.3857 0H21.5L35.6143 24H47.5L33.3857 0Z" fill="#FF9736" />
                            <path d="M45.4032 0H36.5L50.5968 24H59.5L45.4032 0Z" fill="#FFBC7D" />
                        </g>
                        <defs>
                            <clipPath id="clip0_958_7550">
                                <rect width="59" height="24" fill="white" transform="matrix(-1 0 0 1 59.5 0)" />
                            </clipPath>
                        </defs>
                    </svg> */}
                    <img src={brand?.logo_thumb || "/images/showStore/zaraLogo.png"} alt="Zara" className="w-[50px] h-[24px] me-2" />
                    <span className="font-bold text-[#18181B] text-[22px] md:text-[28px] ">{brand?.name}</span>
                </div>
                <span className="text-[13px] md:text-[16px] font-normal text-[#666666] leading-[180%] md:leading-[35px] mt-2.5  text-center">
                    {brand?.description}
                </span>
            </div>
        </div>
    )
}
