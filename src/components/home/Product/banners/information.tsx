import { useTranslation } from "react-i18next"

export default function ProductInformation() {
    const { t } = useTranslation("", { keyPrefix: "product_details" })
    return (
        <div className="flex flex-col items-center justify-center h-[327px] w-[calc(100%-45px)] mx-auto py-[50px]  mt-[50px] pe-[32px] relative">
            <img src="/images/backgrounds/descriptionBg.png" alt="" className="absolute top-0 start-0 w-[780px] h-full rounded-[24px] overflow-hidden" />
            <div className="flex flex-col w-full h-full rounded-[24px] relative border border-[#EEEEEE] bg-white pe-[8.5px] ps-[31px] pb-[42px] pt-[25px]">
                <img src="/images/backgrounds/descriptionBg2.png" alt="" className="absolute top-0 left-0 w-full opacity-5 h-full rounded-[24px] overflow-hidden" />
                <span className="font-bold text-main-color text-[24px]">{t(`product_details`)}</span>
                <span className="mt-[5px] text-[17px] text-[#666666] leading-[35px]">ارتقي بخزانة ملابسك الشتوية مع هذا الفستان الفاخر المذهل من متجر فيرو للأزياء. مصنوع من مواد عالية الجودة، يجمع هذا الفستان بين التصميم الأنيق والراحة الاستثنائية. مثالي للمناسبات الرسمية
                    والعادية على حد سواء. يتميز بقصة مناسبة وخامة عالية الجودة واهتمام دقيق بالتفاصيل. تم تصميم الفستان ليوفر الأناقة والراحة معاً، مما يجعله إضافة أساسية لأي خزانة ملابس عصرية.
                    ارتقي بخزانة ملابسك الشتوية مع هذا الفستان الفاخر المذهل من متجر فيرو للأزياء. مصنوع من مواد عالية الجودة، يجمع هذا الفستان بين التصميم الأنيق والراحة الاستثنائية. مثالي للمناسبات الرسمية
                    والعادية على حد سواء. يتميز بقصة مناسبة وخامة عالية الجودة واهتمام دقيق بالتفاصيل. تم تصميم الفستان ليوفر الأناقة والراحة معاً، مما يجعله إضافة أساسية لأي خزانة ملابس عصرية.</span>
            </div>
        </div>
    )
}
