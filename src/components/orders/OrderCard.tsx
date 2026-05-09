import { useTranslation } from "react-i18next";
import { Link } from "react-router";

export default function OrderCard({ order }: { order: any }) {
    const { t, i18n } = useTranslation('', { keyPrefix: 'orders' });
    function formatDateArabic(dateStr: string) {
        const date = new Date(dateStr);
        const options = {
            weekday: 'long',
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
        <div className="w-full h-[305px] rounded-[22px] bg-gradient-to-br from-[#42A5F5] to-[#42A5F5] px-[26.5px] py-[32px] relative overflow-hidden flex flex-col">
            <div className="w-[1602px] h-[853px] bg-[#fff]/30  absolute circleSettingProfile -top-52 -left-[800px] z-2 rotate-[30deg]" />
            <div className="w-[892px] h-[1253px] bg-[#fff]/10 absolute circleSettingProfile2 -top-102 -left-[430px] z-1 -rotate-[75deg]" />
            <div className="w-[110.5px] h-[221px] bg-[#fff]/10 absolute -top-[92px] -right-[70px] rounded-full" />


            <div className="flex flex-row items-center justify-between w-full relative z-[3]">
                <span className="px-[17px] py-[10px] bg-white/25 text-white rounded-full text-[14px] font-[400]">{order?.order_status_value?.name}</span>
                <span className="text-[13px] font-[400] text-white">{formatDateArabic(order?.created_at)}</span>
            </div>
            <span className="text-[14px] text-white font-[400] relative z-[3] mt-3">{order?.order_number}</span>

            <div className="flex flex-row items-start justify-between mt-10">
                <div className="flex flex-col justify-center items-center">
                    <span className="text-[13px] font-[400] text-white gap-1">{t(`total_amount`)}</span>
                    <span className="text-[20px] font-bold text-white">{order?.total}{order?.currency_code}</span>
                </div>
                <div className="flex flex-col justify-center items-center gap-1">
                    <span className="text-[13px] font-[400] text-white">{t(`price_before_discount`)}</span>
                    <div className="flex flex-row items-center justify-center gap-[10px]">
                        <span className="text-[18px] font-bold text-white">{order?.subtotal}{order?.currency_code}</span>
                        {+(order?.discount_amount) > 0 && <span className="text-[10px] font-bold text-white px-[9px] py-[4px] rounded-full bg-main-color">{t(`discount`)} {+(order?.discount_amount)}{order?.currency_code}</span>}
                    </div>
                </div>
                <div className="flex flex-col justify-center gap-1 items-center">
                    <span className="text-[13px] font-[400] text-white">{t(`product_count`)}</span>
                    <span className="text-[20px] font-bold text-white">{order?.items_count}</span>
                </div>
            </div>

            <div className="w-full grid grid-cols-2 h-[50px] gap-3 mt-[27px] relative z-[3]">
                <Link to={`/orders/${order?.id}/details`} className="h-full w-full rounded-[13px] bg-white/25 flex items-center justify-center text-[15px] font-bold text-white">
                    {t(`view_order`)}
                </Link>
                <div className="h-full w-full rounded-[13px] bg-white flex items-center justify-center text-[15px] font-bold text-main-color">
                    {t(`view_invoice`)}
                </div>
            </div>
        </div>
    )
}
