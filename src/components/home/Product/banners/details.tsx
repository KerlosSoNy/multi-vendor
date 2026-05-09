import { useTranslation } from 'react-i18next'

export default function ProductDetailsBannar(
    { description }: { description?: string }
) {
    const { t } = useTranslation("", { keyPrefix: "product_details" })
    return (
        <div className="flex flex-col items-center justify-center min-h-[250px] lg:min-h-[270px] 2xl:min-h-[327px] w-[calc(100%-45px)] mx-auto py-2 md:py-[50px]  mt-[50px] px-2 md:px-0 md:pe-[32px] relative">
            <img src="/images/backgrounds/descriptionBg.png" alt="" className="absolute top-0 end-0 w-[579px] 2xl:w-[780px] h-full rounded-[24px] overflow-hidden object-cover" />
            <div className="flex flex-col w-full h-full rounded-[24px] relative border border-[#EEEEEE] bg-white pe-[8.5px] ps-[31px] pb-4 lg:pb-[42px]  pt-4 lg:pt-[25px]">
                <img src="/images/backgrounds/descriptionBg2.png" alt="" className="absolute top-0 left-0 w-full opacity-5 h-full rounded-[24px] overflow-hidden" />
                <span className="font-bold text-main-color  text-[20px] 2xl:text-[24px]">{t(`product_description`)}</span>
                <span className="mt-[5px] text-[14px] 2xl:text-[17px] text-[#666666] leading-[35px]">{description}</span>
            </div>
        </div>
    )
}
