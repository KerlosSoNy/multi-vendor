import { useTranslation } from "react-i18next";
import NotificationsCard from "../../components/navbar/components/notificationsCard";
import MainLayout from "../../layouts/mainLayout";
import { useEffect, useState } from "react";
import type { RootState } from "../../utils/redux/store";
import { useSelector } from "react-redux";
// import { useEchoChannel } from "../../utils/typeScriptReverb/hook/useEchoHook";
import { HttpMethod, useApi } from "../../utils/hooks/useApi";
import { Commet } from "react-loading-indicators";
import { selectLastEventByChannel } from "../../utils/typeScriptReverb/redux/echoSelectors";

export default function NotificationsPage() {
    const [notfications, setNotifications] = useState<any>([]);
    const Token = useSelector((state: RootState) => state.tokenSlice.token);

    const { payLoad, loading, fetchData } = useApi({
        endPoint: 'notifications',
        method: HttpMethod.GET,
        withOutToast: true,
    })
    const userId = localStorage.getItem('user') ? JSON.parse(localStorage.getItem('user') as string).id : null
    const channelName = `platform-customers.${import.meta.env.VITE_TENTPREFIX}.${userId}`;
    const lastEvent = useSelector(selectLastEventByChannel(channelName));

    useEffect(() => {
        if (!lastEvent) return;
        if (lastEvent) {
            setNotifications([lastEvent?.data, ...notfications])
        }
    }, [lastEvent]);


    useEffect(() => {
        if (payLoad) {
            setNotifications(payLoad)
        }
    }, [payLoad])
    useEffect(() => {
        if (Token && Token !== 'null' && Token != null) {
            fetchData();
        }
    }, [Token])
    const { t } = useTranslation();
    return (
        <MainLayout>
            <div className='flex flex-col px-[10px] 2md:px-[38px] py-[14px] md:py-[28px]'>
                <div className='flex flex-col items-center justify-center w-full h-[160px] md:h-[182px] relative'>
                    <img src="/images/backgrounds/notification.png" alt="Background" className="absolute top-0 object-cover left-0 w-full h-full" />
                    <div className='flex flex-col items-center justify-end h-[128px] relative z-2'>
                        <img src="/images/icons/notification.svg" alt="Icon" className="absolute top-0 left-1/2 -translate-x-1/2 h-[67px] w-[67px]" />
                        <span className='px-[27.5px] h-[50px] md:h-[70px] flex items-center justify-center mb-5 md:mb-0 relative text-[30px] md:text-[45px] font-bold text-white rounded-full bg-main-color'>
                            <span className='z-3'>{t(`notifications`)}</span>
                            <div className='w-full h-full bg-main-color absolute rounded-full z-2' />
                            <div className='w-full h-full bg-white absolute z-1 rounded-full -rotate-3' />
                        </span>
                    </div>
                </div>
                <div className='w-full flex flex-row items-center justify-between py-4 mt-2.5 border-b-[1px] border-[#DDDDDD]'>
                    <span className='text-[14px] md:text-[20px] font-bold text-main-color'>{t(`notifications`)} ({notfications.length})</span>
                    <div className='h-[28px] md:h-[37px] w-[180px] md:w-[220px] rounded-full border border-[#E2E2E2] flex items-center flex-row p-1'>
                        <input type="text" placeholder={t(`search_notifications`)} title='Search' className='w-full h-full bg-transparent outline-none px-2.5 text-[12px]' />
                        <button title='Search' type='button' className='w-[20px] md:w-[28px] shrink-0 h-[20px] md:h-[28px] bg-main-color rounded-full flex items-center justify-center'>
                            <svg className='md:w-[17px] md:h-[17px] w-[12px] h-[12px]' width="17" height="17" viewBox="0 0 17 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M7.79167 14.1667C11.3125 14.1667 14.1667 11.3125 14.1667 7.79169C14.1667 4.27087 11.3125 1.41669 7.79167 1.41669C4.27085 1.41669 1.41667 4.27087 1.41667 7.79169C1.41667 11.3125 4.27085 14.1667 7.79167 14.1667Z" stroke="white" strokeWidth="1.04717" strokeLinecap="round" strokeLinejoin="round" />
                                <path d="M13.4087 14.6553C13.7841 15.7886 14.6412 15.902 15.2999 14.9103C15.902 14.0036 15.5054 13.2599 14.4145 13.2599C13.607 13.2528 13.1537 13.8832 13.4087 14.6553Z" stroke="white" strokeWidth="1.04717" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </button>
                    </div>
                </div>
                <div className={`flex flex-col mt-4 gap-4 `}>
                    {!loading ? notfications?.length > 0 ?
                        notfications.map((notification: any, index: any) => (
                            <NotificationsCard url={notification?.action_url} key={index} name={notification.title} description={notification.message} type={notification.type} created_at_date={notification.created_at_date} created_at_time={notification.created_at_time} />
                        ))
                        : (
                            <div className='flex items-center col-span-3 flex-col justify-center min-h-full'>
                                <span className='font-medium text-[25px] text-[#222222] mt-3 '>{t('no_notifications')}</span>
                                <span className='text-[14px] text-[#222222] max-w-[307px] text-center mt-1'>{t('no_notifications_description')}</span>
                            </div>
                        ) :
                        <div className="relative col-span-1 w-full z-[50]">
                            <div className="flex flex-col items-center justify-center relative z-[10] min-h-[50vh] w-full text-center p-6">
                                <Commet color="#D89CB6" size="medium" text="" textColor="" />
                            </div>
                        </div>
                    }
                </div>
            </div>
        </MainLayout>
    )
}
