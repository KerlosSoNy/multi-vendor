import { motion } from "framer-motion";
import { useState } from "react";
import StarRating from "./StarRatimg";
import ChooiceChip from "./ChooiceChip";
import { useTranslation } from "react-i18next";

interface Chip {
    label: string;
    id: number;
}

export default function TrackOrderTabThree() {
    const { t, i18n } = useTranslation('', { keyPrefix: 'orders' });
    const [, setSelectedRate] = useState(0);
    const chips: Chip[] = [
        { label: 'خدمة رائعة ⭐', id: 1 },
        { label: 'سعر مناسب 💰', id: 2 },
        { label: 'تغليف ممتاز 📦', id: 3 },
        { label: 'مندوب محترم 👍', id: 4 },
    ];
    const handleRate = (rating: number) => {
        setSelectedRate(rating);
    };
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="w-full min-h-[554px] rounded-[24px] overflow-hidden relative mt-[36px] flex flex-row justify-between">
            <img src="/images/backgrounds/bgForSuccessfullyDelivered.png" alt="BackGround" className="absolute top-0 left-0 w-full h-full" />
            <img src="/images/backgrounds/rate.png" alt="BackGround" className={`relative z-[3] w-[700px] ${i18n.language === "en" && "rotate-y-180"}`} />
            <div className="flex flex-col relative z-[3] me-[33px] py-[63px] max-w-[584px] shrink-0">
                <span className="font-extrabold text-[55px] text-main-color">{t(`shipment_delivered_successfully`)}</span>
                <span className="text-[20px] font-[400] text-[#A1A1A1] mt-[17px]">{t(`thank_you_message`)}</span>
                <span className="text-[16px] font-bold text-[#B0B0B0] mt-[29px] mb-[20px]">{t(`experience_question`)}</span>
                <StarRating onRate={handleRate} />
                <ChooiceChip chips={chips} />
                <textarea
                    className="w-full mt-4 p-2 border-[1px] border-[#B3B3B3]/50 min-h-[82px] mb-[20px] rounded-[10px]"
                    placeholder={t(`share_feedback_placeholder`)}
                />

                {/* Action Buttons */}
                <div className="flex space-x-3">
                    <button className="shadow-[0px_4.1026787757873535px_12.308035850524902px_0px_rgba(0,0,0,0.10)] bg-gradient-to-br from-[#1CBBB4] to-[#20D3CC]  text-white font-bold text-[14px] px-[24px] py-[14px] w-fit rounded-full">{t(`reorder`)}</button>
                    <button className="shadow-[0px_4.1026787757873535px_12.308035850524902px_0px_rgba(0,0,0,0.10)] bg-gradient-to-br from-[#42A5F5] via-60% vie-[#6CBBFB] to-[#88CAFF] text-white font-bold text-[14px] px-[24px] py-[14px] w-fit rounded-full">{t(`order_stages_report`)}</button>
                    <button className="shadow-[0px_4.1026787757873535px_12.308035850524902px_0px_rgba(0,0,0,0.10)] border-[1px] border-main-color text-main-color font-bold text-[14px] px-[24px] py-[14px] w-fit rounded-full">{t(`download_invoice`)}</button>
                </div>
            </div>
        </motion.div>
    )
}
