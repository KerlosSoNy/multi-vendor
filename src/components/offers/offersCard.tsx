import { useTranslation } from "react-i18next"
import useCopyToClipboard from "../../utils/hooks/useCopyToClipboard"

export default function OffersCard({ item }: { item: any }) {
    const copyToClipboard = useCopyToClipboard()
    const { t, i18n } = useTranslation()
    function formatDateArabic(dateStr: string) {
        const date = new Date(dateStr);
        const options = {
            // weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: '2-digit',
        };
        // @ts-expect-error Type Missing
        if (i18n.language === "en") return new Intl.DateTimeFormat('en', options).format(date);
        // @ts-expect-error Type Missing
        return new Intl.DateTimeFormat('ar', options).format(date);
    }
    return (
        <div className="h-[334px] rounded-[17px] w-full flex flex-col items-center justify-center bg-gradient-to-br from-[#42A5F5] to-[#06A3A4] relative p-5">
            <div className="w-[27px] h-[27px] bg-white/10 rounded-full absolute bottom-[55px] start-[45px]" />
            <div className="w-[54px] h-[54px] bg-white/10 rounded-full absolute bottom-[73px] end-[15px]" />
            <div className="w-[41px] h-[41px] bg-white/10 rounded-full absolute top-[36px] end-[31px]" />

            <span className="font-bold text-[11px] text-white px-[12px] h-[28px] flex items-center justify-center rounded-full bg-gradient-to-br from-[#1BA39C] to-[#22B8B0]"><span className="me-1">{t('discount')}</span> <span dir="ltr">{item?.type === 'fixed' ? ` ${item?.discount_value} ${item?.country_currency}` : `${item?.discount_value}%`}</span> </span>
            <span className="font-extrabold text-[19px] text-white my-0.5" title={item?.name}>{item?.name}</span>
            <span className="max-w-[180px] font-[400] text-[10px] text-white/90 text-center line-clamp-2" dangerouslySetInnerHTML={{ __html: item?.description }}></span>
            <div className="flex flex-col items-center justify-center border-[2px] border-dashed border-[#2DD4BF] bg-white/90 rounded-[14px] relative overflow-hidden w-full h-[156px] mt-3">
                <img src="/images/settings/bgOffersCard.png" alt="Bg" className="w-full h-full absolute top-0 left-0 opacity-5" />
                <span className="font-bold text-[10px] text-[#00BBA4]">{t("offersCard.discountCode")} </span>
                <span className=" tracking-widest font-extrabold text-[22px] mt-1.5 summer-gradient">{item?.code}</span>
                <span className="text-[10px] font-bold text-[#00BBA4] mt-1.5">{t("offersCard.valid")}</span>
                <span onClick={() => copyToClipboard(item?.code)} className="w-[90px] h-[33px] hover:cursor-pointer z-3 rounded-full bg-[#12BCCB] text-[11px] font-bold text-white flex items-center justify-center mt-1.5 shadow-[0px_0px_8.553658485412598px_0px_rgba(18,188,203,0.47)]">{t("offersCard.copyCode")}</span>
            </div>
            <div className="flex flex-row items-center justify-between w-full mt-3">
                {item?.start_date && <div className="flex flex-col items-center gap-[3px]">
                    <span className="font-[400] text-white text-[8px]">{t("offersCard.startDate")}</span>
                    <span className="font-bold text-white text-[11px]">{formatDateArabic(item?.start_date)}</span>
                </div>}
                {item?.end_date && <div className="flex flex-col items-center gap-[3px]">
                    <span className="font-[400] text-white text-[8px]">{t("offersCard.endDate")}</span>
                    <span className="font-bold text-white text-[11px]">{formatDateArabic(item?.end_date)}</span>
                </div>}
            </div>
        </div>
    )
}
