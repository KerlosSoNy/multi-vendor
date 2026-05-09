import { useState } from 'react'
import NotificationsCard from './notificationsCard';
import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';

export default function Notifications() {
    const [isOpen, setIsOpen] = useState(false);
    const notifications = [
        {
            name: "تحديث في سياسة الخصوصية",
            description: "تم تحديث سياسة الخصوصية الخاصة بنا، يرجى مراجعة التغييرات الجديدة",
            type: "policy"
        },
        {
            name: "كوبون خصم 50%",
            description: "احصل على خصم 50% على جميع المنتجات باستخدام الكوبون: SAVE30",
            type: "discount"
        },
        {
            name: "منتج جديد متاح",
            description: "تم إضافة آيفون 15 برو ماكس الجديد إلى متجرنا",
            type: "new_product"
        },
        {
            name: "متجر جديد انضم لنا",
            description: "متجر \"تقنية العرب\" انضم إلى منصتنا مع مجموعة مميزة من المنتجات",
            type: "new_store"
        }
    ];
    const { t } = useTranslation()
    return (
        <div className="relative">
            <button onClick={() => setIsOpen(!isOpen)} title="Notification" className="rounded-full border-[1px] border-main-color w-[44px] h-[44px] flex items-center justify-center">
                <svg width="27" height="27" viewBox="0 0 27 27" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <g id="Iconly/Two-tone/Notification">
                        <g id="Notification">
                            <path id="Stroke 1" fillRule="evenodd" clipRule="evenodd" d="M13.6875 21.25C7.75801 21.25 5.01492 20.434 4.75 17.1589C4.75 13.8859 6.66246 14.0964 6.66246 10.0807C6.66246 6.94392 9.43406 3.375 13.6875 3.375C17.9409 3.375 20.7125 6.94392 20.7125 10.0807C20.7125 14.0964 22.625 13.8859 22.625 17.1589C22.359 20.4464 19.6159 21.25 13.6875 21.25Z" stroke="#F15A29" strokeWidth="1.30625" strokeLinecap="round" strokeLinejoin="round" />
                            <path id="Stroke 3" opacity="0.4" d="M10.25 24C11.7908 25.8225 14.1944 25.8441 15.75 24" stroke="#F15A29" strokeWidth="1.30625" strokeLinecap="round" strokeLinejoin="round" />
                        </g>
                    </g>
                </svg>
            </button>
            <div className={`${isOpen ? "w-[380px] h-[500px] border" : "w-0 h-0 border-0"} flex flex-col shadow-[0px_20px_60px_0px_rgba(0,0,0,0.15)] overflow-hidden duration-300 transition-all bg-white absolute top-13  border-[#DCDCDC] right-0 rounded-[14px] z-[100]`}>
                <div className={`${isOpen ? "" : "hidden"} flex flex-row items-center justify-between border-b-[1px] border-[#E9ECEF] h-[60px] rounded-t-[14px] px-6 bg-[#F8F9FA]`}>
                    <span className="text-dark-text text-[18px] font-bold">{t(`notifications`)} (4)</span>
                    <span className="text-[14px] text-main-color">{t(`mark_all_read`)}</span>
                </div>
                <div className={`flex flex-col overflow-y-auto h-[calc(100%-100px)] scroll-container max-h-full ${isOpen ? "" : "hidden"}`}>
                    {
                        notifications.map((notification, index) => (
                            <NotificationsCard key={index} name={notification.name} description={notification.description} type={notification.type} />
                        ))
                    }
                </div>
                <div className='h-[40px] w-full flex items-center justify-center bg-[#F8F9FA] border-t-[1px] border-[#E9ECEF]'>
                    <Link to="/notifications" className='text-[14px] text-main-color'>{t(`view_all_notifications`)}</Link>
                </div>
            </div>
        </div>
    )
}
