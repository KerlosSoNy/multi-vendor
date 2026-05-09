import React, { useState } from 'react';
import { Star } from 'lucide-react';
import { useTranslation } from 'react-i18next';

interface Tab {
    id: string;
    label: string;
    icon?: React.ReactNode;
    isActive?: boolean;
}

interface ReviewComponentProps {
    tabs: Tab[];
    onTabChange?: (tabId: string) => void;
    onSubmit?: () => void;
    onDownloadBill?: () => void;
}

export const ReviewComponent: React.FC<ReviewComponentProps> = ({
    tabs,
    onTabChange,
    onSubmit,
    onDownloadBill
}) => {
    const { t } = useTranslation()
    const [activeTab, setActiveTab] = useState('');
    const [rating, setRating] = useState(0);
    const handleTabClick = (tabId: string) => {
        setActiveTab(tabId);
        onTabChange?.(tabId);
    };

    const handleStarClick = (value: number) => {
        setRating(value);
    };

    return (
        <div className="w-full  bg-white rounded-[16px]  md:px-[34px] pb-[18px] md:pt-[32px]">
            {/* Header */}
            <div className="flex justify-start gap-2 mb-5">
                {[1, 2, 3, 4, 5].map((value) => (
                    <button
                        title={'Star'}
                        type="button"
                        key={value}
                        onClick={() => handleStarClick(value)}
                        className="transition-all duration-200"
                    >
                        <Star
                            size={38}
                            className={value <= rating ? 'fill-yellow-400 text-yellow-400' : 'fill-gray-300 text-gray-300'}
                        />
                    </button>
                ))}
            </div>

            {/* Tabs */}
            <div className="flex justify-start gap-3 mb-5 flex-wrap">
                {tabs.map((tab) => (
                    <button
                        key={tab.id}
                        onClick={() => handleTabClick(tab.id)}
                        className={`
                        h-[34px] px-[14px] rounded-full border-2 transition-all duration-200
                        flex items-center gap-2 text-sm font-medium
                        ${activeTab === tab.id
                                ? 'bg-[#FF743C] border-[#FF743C] text-white'
                                : 'bg-[#FF743C]/10 border-[#FF743C]/12 text-[#222222]/70'
                            }
                        `}
                    >
                        {tab.icon}
                        <span>{tab.label}</span>
                    </button>
                ))}
            </div>

            {/* Feedback text */}
            <textarea name="message" id="message" className='bg-[#F4F4F5] w-full h-[94px] resize-none rounded-[6px] p-[14px] text-[#222222]/50 text-[12px] mb-4' placeholder={t(`review.share_feedback`)}></textarea>

            {/* Action Buttons */}
            <div className="flex justify-start gap-4">
                <button
                    onClick={onSubmit}
                    className="text-[12px] mdtext-[14px] font-bold text-[#FFFFFF] flex items-center rounded-full px-3 md:px-[24px] h-[36px] bg-second-color"
                >
                    {t(`review.rate_experience`)}
                </button>
                <button
                    onClick={onDownloadBill}
                    className="text-[12px] mdtext-[14px] font-bold text-second-color flex items-center rounded-full px-3 md:px-[24px] h-[36px] border border-second-color/20 bg-second-color/20"
                >
                    {t(`review.order_report`)}
                </button>
                <button
                    onClick={onDownloadBill}
                    className="text-[12px] md:text-[14px] font-bold text-second-color flex items-center rounded-full px-3 md:px-[24px] h-[36px] border border-second-color "
                >
                    {t(`review.download_invoice`)}
                </button>
            </div>
        </div>
    );
};