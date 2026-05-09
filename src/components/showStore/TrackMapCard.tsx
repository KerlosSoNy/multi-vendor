import { useTranslation } from "react-i18next";

export default function TrackMapCard({ isDelivered = false, number, isWaiting }: { isWaiting?: boolean, isDelivered?: boolean, number?: number }) {
    const { t } = useTranslation('', { keyPrefix: 'orders' });

    return (
        <div className={`flex flex-col overflow-hidden h-[260px] w-[398px] rounded-[20px] relative ${isDelivered && number !== 4 ? "bg-gradient-to-br from-[#10B981] to-[#059669]" : isWaiting ? "bg-[white] border-[1px] border-main-color" : isDelivered && number === 4 ? "bg-gradient-to-br from-[#FF8A65] to-main-color" : "bg-gradient-to-br from-[#64B5F6] to-[#0574CE]"}  p-[24px]`}>

            {isWaiting ?
                <>
                    <span className="number-delieveryCard-waiting text-[230px] absolute end-5 -top-21 z-[4] !font-boogaloo">{number || 0}</span>
                    <img src="/images/backgrounds/bgWaitingCard.png" alt="Background" className="absolute top-0 left-0 w-full h-full z-1" />
                    <div className="z-[3] flex items-center justify-center absolute top-1/2 -translate-y-1/2 left-1/2 w-[70px] h-[70px] -translate-x-1/2 border-[1px] border-main-color/30 bg-main-color/20 rounded-[20px] ">
                        <img src="/images/icons/brifecase-timer.png" alt="" />
                    </div>
                </> :
                <>
                    {number === 4 && <>
                        <img src="/images/icons/gift-box.png" alt="icon" className="absolute top-0 right-0 z-2" />
                        <img src="/images/icons/gift-box2.png" alt="icon" className="absolute bottom-0 left-0 z-2" />
                        <div className="w-[600px] h-[600px] rounded-full circleSettingProfile2 bg-main-color absolute bottom-[-300px] left-[-250px] -rotate-45 z-1" />
                        <div className="w-[600px] h-[600px] rounded-full circleSettingProfile2 bg-[white]/10 absolute bottom-[-280px] left-[-240px] -rotate-45 z-1" />
                    </>}
                    <span className="  z-[4] number-delieveryCard text-[230px] absolute end-5 -top-21 !font-boogaloo">{number || 0}</span>
                    <span className="relative z-[3] text-[18px] font-bold text-white">{t(`package_receipt`)}</span>
                    <div className=" relative z-[3] flex flex-row items-center px-[10px] py-[6px] rounded-full bg-white/70 w-fit mt-2.5">
                        {
                            isDelivered && number !== 4 ? (
                                <>
                                    <img src="/images/icons/truck-tick.png" alt="Delivered Icon" className="w-[24px] h-[24px]" />
                                    <span className="text-[12px] font-semibold text-[#008D1A] ms-[8px]">{t(`delivered`)}</span>
                                </>
                            ) : isDelivered && number === 4 ? (
                                <>
                                    <img src="/images/icons/box4.png" alt="Delivered Icon" className="w-[24px] h-[24px]" />
                                    <span className="text-[12px] font-semibold text-main-color ms-[8px]">{t(`shipment_receipt`)}</span>
                                </>
                            ) : (
                                <>
                                    <img src="/images/icons/truck-time.png" alt="Track Icon" className="w-[24px] h-[24px]" />
                                    <span className="text-[12px] font-semibold text-[#0D7DD8] ms-[8px]">{t(`transport`)}</span>
                                </>
                            )
                        }
                    </div>
                    <span className="text-[14px] relative z-[3] text-[white] ms-0.5 mt-4 mb-3">
                        {t(`recipient`)} :
                        <span className="font-bold text-[white] text-[14px] ms-2">شركه دي اتش ان</span>
                    </span>
                    <span className="text-[14px] relative z-[3] text-white ms-0.5">
                        {t(`pickup_location`)}:
                        <span className="font-bold text-white text-[14px] ms-2">شارع اللاسلكي بالمعادي</span>
                    </span>
                    <div className=" flex flex-row relative z-[3] items-center pt-[17px] border-t-[1px] border-white/10 mt-[20px] justify-between">
                        <div className="flex flex-row items-center">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M8.5 14C8.83152 14 9.14946 13.8683 9.38388 13.6339C9.6183 13.3995 9.75 13.0815 9.75 12.75C9.75 12.4185 9.6183 12.1005 9.38388 11.8661C9.14946 11.6317 8.83152 11.5 8.5 11.5C8.16848 11.5 7.85054 11.6317 7.61612 11.8661C7.3817 12.1005 7.25 12.4185 7.25 12.75C7.25 13.0815 7.3817 13.3995 7.61612 13.6339C7.85054 13.8683 8.16848 14 8.5 14ZM8.5 17.5C8.83152 17.5 9.14946 17.3683 9.38388 17.1339C9.6183 16.8995 9.75 16.5815 9.75 16.25C9.75 15.9185 9.6183 15.6005 9.38388 15.3661C9.14946 15.1317 8.83152 15 8.5 15C8.16848 15 7.85054 15.1317 7.61612 15.3661C7.3817 15.6005 7.25 15.9185 7.25 16.25C7.25 16.5815 7.3817 16.8995 7.61612 17.1339C7.85054 17.3683 8.16848 17.5 8.5 17.5ZM13.25 12.75C13.25 13.0815 13.1183 13.3995 12.8839 13.6339C12.6495 13.8683 12.3315 14 12 14C11.6685 14 11.3505 13.8683 11.1161 13.6339C10.8817 13.3995 10.75 13.0815 10.75 12.75C10.75 12.4185 10.8817 12.1005 11.1161 11.8661C11.3505 11.6317 11.6685 11.5 12 11.5C12.3315 11.5 12.6495 11.6317 12.8839 11.8661C13.1183 12.1005 13.25 12.4185 13.25 12.75ZM12 17.5C12.3315 17.5 12.6495 17.3683 12.8839 17.1339C13.1183 16.8995 13.25 16.5815 13.25 16.25C13.25 15.9185 13.1183 15.6005 12.8839 15.3661C12.6495 15.1317 12.3315 15 12 15C11.6685 15 11.3505 15.1317 11.1161 15.3661C10.8817 15.6005 10.75 15.9185 10.75 16.25C10.75 16.5815 10.8817 16.8995 11.1161 17.1339C11.3505 17.3683 11.6685 17.5 12 17.5ZM16.75 12.75C16.75 13.0815 16.6183 13.3995 16.3839 13.6339C16.1495 13.8683 15.8315 14 15.5 14C15.1685 14 14.8505 13.8683 14.6161 13.6339C14.3817 13.3995 14.25 13.0815 14.25 12.75C14.25 12.4185 14.3817 12.1005 14.6161 11.8661C14.8505 11.6317 15.1685 11.5 15.5 11.5C15.8315 11.5 16.1495 11.6317 16.3839 11.8661C16.6183 12.1005 16.75 12.4185 16.75 12.75Z" fill="white" />
                                <path fillRule="evenodd" clipRule="evenodd" d="M8 3.25C8.19891 3.25 8.38968 3.32902 8.53033 3.46967C8.67098 3.61032 8.75 3.80109 8.75 4V4.75H15.25V4C15.25 3.80109 15.329 3.61032 15.4697 3.46967C15.6103 3.32902 15.8011 3.25 16 3.25C16.1989 3.25 16.3897 3.32902 16.5303 3.46967C16.671 3.61032 16.75 3.80109 16.75 4V4.758C16.902 4.762 17.0437 4.76933 17.175 4.78C17.555 4.81 17.911 4.878 18.248 5.05C18.7656 5.31367 19.1863 5.73445 19.45 6.252C19.622 6.589 19.69 6.945 19.72 7.325C19.75 7.69 19.75 8.135 19.75 8.67V16.33C19.75 16.865 19.75 17.31 19.72 17.675C19.69 18.055 19.622 18.411 19.45 18.748C19.1866 19.2654 18.7662 19.6862 18.249 19.95C17.911 20.122 17.555 20.19 17.175 20.22C16.81 20.25 16.365 20.25 15.831 20.25H8.17C7.635 20.25 7.19 20.25 6.825 20.22C6.445 20.19 6.089 20.122 5.752 19.95C5.23475 19.6869 4.81401 19.2668 4.55 18.75C4.378 18.412 4.31 18.056 4.28 17.676C4.25 17.311 4.25 16.866 4.25 16.332V8.67C4.25 8.135 4.25 7.69 4.28 7.325C4.31 6.945 4.378 6.589 4.55 6.252C4.81367 5.73445 5.23445 5.31367 5.752 5.05C6.089 4.878 6.445 4.81 6.825 4.78C6.95633 4.76933 7.098 4.762 7.25 4.758V4C7.25 3.90151 7.2694 3.80398 7.30709 3.71299C7.34478 3.62199 7.40003 3.53931 7.46967 3.46967C7.53931 3.40003 7.62199 3.34478 7.71299 3.30709C7.80398 3.2694 7.90151 3.25 8 3.25ZM18.25 10.25H5.75V16.3C5.75 16.872 5.75 17.257 5.775 17.552C5.798 17.84 5.84 17.977 5.886 18.067C6.006 18.303 6.197 18.494 6.433 18.614C6.523 18.66 6.66 18.702 6.947 18.725C7.243 18.749 7.627 18.75 8.2 18.75H15.8C16.372 18.75 16.757 18.75 17.052 18.725C17.34 18.702 17.477 18.66 17.567 18.614C17.8026 18.4941 17.9941 18.3026 18.114 18.067C18.16 17.977 18.202 17.84 18.225 17.552C18.249 17.257 18.25 16.872 18.25 16.3V10.25ZM10.5 7C10.3011 7 10.1103 7.07902 9.96967 7.21967C9.82902 7.36032 9.75 7.55109 9.75 7.75C9.75 7.94891 9.82902 8.13968 9.96967 8.28033C10.1103 8.42098 10.3011 8.5 10.5 8.5H13.5C13.6989 8.5 13.8897 8.42098 14.0303 8.28033C14.171 8.13968 14.25 7.94891 14.25 7.75C14.25 7.55109 14.171 7.36032 14.0303 7.21967C13.8897 7.07902 13.6989 7 13.5 7H10.5Z" fill="white" />
                            </svg>
                            {/* <span className="font-[400] text-[13px] text-white ms-[5px]">التاريخ</span>
                            <span className="font-bold text-[16px] text-white mx-[4px]">.</span> */}
                            <span className="font-bold text-[13px] text-white text-nowrap ms-[5px]"> {t(`june_8_2025`)}</span>
                        </div>
                        <div className="flex flex-row items-center ">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M12 2C6.486 2 2 6.486 2 12C2 17.514 6.486 22 12 22C17.514 22 22 17.514 22 12C22 6.486 17.514 2 12 2ZM12 20C7.589 20 4 16.411 4 12C4 7.589 7.589 4 12 4C16.411 4 20 7.589 20 12C20 16.411 16.411 20 12 20Z" fill="white" />
                                <path d="M13 7H11V13H17V11H13V7Z" fill="white" />
                            </svg>
                            <span className="font-[400] text-[13px] text-white ms-[5px]">{t(`time`)}</span>
                            <span className="font-bold text-[16px] text-white mx-[4px]">.</span>
                            <span className="font-bold text-[13px] text-white text-nowrap">{t(`two_fifteen_am`)}</span>
                        </div>
                    </div>
                </>
            }
        </div>
    )
}
