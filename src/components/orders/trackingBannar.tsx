import { useTranslation } from 'react-i18next';
import { useDispatch } from 'react-redux';
import { Link, useLocation, useParams } from 'react-router'
import { type AppDispatch } from '../../utils/redux/store';
import { showToast } from '../../utils/redux/slices/toast';

export default function TrackingBannar({ activeTab, setActiveTab, maxStep }: any) {
    const { t, i18n } = useTranslation('', { keyPrefix: 'orders' });
    const location = useLocation();
    const dispatch = useDispatch<AppDispatch>()
    const { id } = useParams()
    return (
        <div className="flex flex-col w-full">
            <div className="flex flex-col h-[352px] items-center justify-center w-full rounded-[25px] overflow-hidden relative bg-gradient-to-r from-main-color to-third-color">
                <div className="w-[1602px] h-[853px] bg-main-color  absolute circleSettingProfile -top-52 -end-[800px] z-2 rotate-[30deg]" />
                <div className="w-[892px] h-[1253px] bg-[#fff]/10 absolute circleSettingProfile2 -top-96 -end-[450px] z-1 -rotate-[75deg]" />

                <span className="font-bold text-[33px] text-white">{t('order_details')}</span>

                <div className="grid grid-cols-2 mt-7 bg-white relative z-[3] w-full max-w-[629px] h-[68px] rounded-[18px] p-[9px]">
                    <Link to={`/orders/${id}/details`} className={`text-[17px] flex items-center justify-center font-[400] rounded-[13px] ${location.pathname.includes("/details") ? "text-white bg-gradient-to-br from-main-color to-third-color" : "text-[#64748B]"}`}>
                        {t('order_log')}
                    </Link>
                    <Link to={`/orders/${id}/tracking`} className={`text-[17px] flex items-center justify-center font-[400] rounded-[13px] ${location.pathname.includes("/tracking") ? "text-white bg-gradient-to-br from-main-color to-third-color" : "text-[#64748B]"}`}>
                        {t('track_order')}
                    </Link>
                </div>
                <div className="flex flex-col relative z-[2] w-[calc(100%-72px)] mx-auto  px-[45px] mt-[28px]">
                    {activeTab < maxStep && <button
                        onClick={() => {
                            if (activeTab < maxStep) {
                                setActiveTab(activeTab + 1)
                            } else {
                                dispatch(showToast('You have reached the last step', 'error'))
                            }
                        }}
                        title="Next" className={`absolute top-1/2 -translate-y-1/2 -end-1 z-[2] ${i18n.language === 'en' && 'rotate-180'}`}>
                        <svg width="16" height="28" viewBox="0 0 16 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path fillRule="evenodd" clipRule="evenodd" d="M0.586291 12.5864C0.211349 12.9614 0.000718117 13.47 0.000718117 14.0004C0.000718117 14.5307 0.211349 15.0393 0.586291 15.4144L11.9003 26.7284C12.0848 26.9194 12.3055 27.0717 12.5495 27.1766C12.7935 27.2814 13.0559 27.3366 13.3215 27.3389C13.587 27.3412 13.8504 27.2906 14.0962 27.19C14.342 27.0894 14.5653 26.9409 14.7531 26.7531C14.9409 26.5654 15.0894 26.3421 15.1899 26.0963C15.2905 25.8505 15.3411 25.5871 15.3388 25.3216C15.3365 25.056 15.2813 24.7936 15.1765 24.5496C15.0717 24.3055 14.9193 24.0849 14.7283 23.9004L4.82829 14.0004L14.7283 4.10036C15.0926 3.72316 15.2942 3.21795 15.2896 2.69356C15.2851 2.16916 15.0747 1.66754 14.7039 1.29672C14.3331 0.925907 13.8315 0.71557 13.3071 0.711013C12.7827 0.706456 12.2775 0.908045 11.9003 1.27236L0.586291 12.5864Z" fill="white" />
                        </svg>
                    </button>}
                    {activeTab !== 1 &&
                        <button
                            onClick={() => setActiveTab(activeTab - 1)}
                            title="Prev" className={`absolute top-1/2 -translate-y-1/2 -start-1 z-[2] ${i18n.language === 'en' && 'rotate-180'}`}>
                            <svg className="rotate-y-180" width="16" height="28" viewBox="0 0 16 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path fillRule="evenodd" clipRule="evenodd" d="M0.586291 12.5864C0.211349 12.9614 0.000718117 13.47 0.000718117 14.0004C0.000718117 14.5307 0.211349 15.0393 0.586291 15.4144L11.9003 26.7284C12.0848 26.9194 12.3055 27.0717 12.5495 27.1766C12.7935 27.2814 13.0559 27.3366 13.3215 27.3389C13.587 27.3412 13.8504 27.2906 14.0962 27.19C14.342 27.0894 14.5653 26.9409 14.7531 26.7531C14.9409 26.5654 15.0894 26.3421 15.1899 26.0963C15.2905 25.8505 15.3411 25.5871 15.3388 25.3216C15.3365 25.056 15.2813 24.7936 15.1765 24.5496C15.0717 24.3055 14.9193 24.0849 14.7283 23.9004L4.82829 14.0004L14.7283 4.10036C15.0926 3.72316 15.2942 3.21795 15.2896 2.69356C15.2851 2.16916 15.0747 1.66754 14.7039 1.29672C14.3331 0.925907 13.8315 0.71557 13.3071 0.711013C12.7827 0.706456 12.2775 0.908045 11.9003 1.27236L0.586291 12.5864Z" fill="white" />
                            </svg>
                        </button>
                    }
                    <div className="flex flex-row items-center px-2">
                        <span className={`w-[65px] h-[65px] shrink-0 flex items-center justify-center rounded-full ${activeTab >= 1 ? "bg-gradient-to-br from-[#20B2AA] to-[#1E90FF] shadow-[0px_5.948276042938232px_17.84482765197754px_0px_rgba(32,178,170,0.30)]" : "bg-[#E0E0E0]"}`}>
                            <svg width="27" height="21" viewBox="0 0 27 21" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M9.28516 20.0938L0.855469 11.6641C0.347656 11.1562 0.347656 10.293 0.855469 9.78516L2.68359 7.95703C3.19141 7.44922 4.00391 7.44922 4.51172 7.95703L10.25 13.6445L22.4375 1.45703C22.9453 0.949219 23.7578 0.949219 24.2656 1.45703L26.0938 3.28516C26.6016 3.79297 26.6016 4.65625 26.0938 5.16406L11.1641 20.0938C10.6562 20.6016 9.79297 20.6016 9.28516 20.0938Z" fill="white" />
                            </svg>
                        </span>
                        <div className={`w-full h-[4px] ${activeTab >= 3 ? "bg-gradient-to-br from-[#20B2AA] to-[#1E90FF]" : "bg-[#E0E0E0]"}`} />
                        <span className={`w-[65px] h-[65px] shrink-0 flex items-center justify-center rounded-full ${activeTab >= 2 ? "bg-gradient-to-br from-[#20B2AA] to-[#1E90FF] shadow-[0px_5.948276042938232px_17.84482765197754px_0px_rgba(32,178,170,0.30)]" : "bg-[#E0E0E0]"}`}>
                            <svg width="33" height="27" viewBox="0 0 33 27" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M31.6875 18.625C32.0938 18.625 32.5 19.0312 32.5 19.4375V21.0625C32.5 21.5195 32.0938 21.875 31.6875 21.875H29.25C29.25 24.5664 27.0664 26.75 24.375 26.75C21.6836 26.75 19.5 24.5664 19.5 21.875H13C13 24.5664 10.8164 26.75 8.125 26.75C5.43359 26.75 3.25 24.5664 3.25 21.875H2.4375C1.06641 21.875 0 20.8086 0 19.4375V3.1875C0 1.86719 1.06641 0.75 2.4375 0.75H18.6875C20.0078 0.75 21.125 1.86719 21.125 3.1875V5.625H23.3594C23.9688 5.625 24.6289 5.92969 25.0859 6.38672L30.1133 11.4141C30.5703 11.8711 30.875 12.5312 30.875 13.1406V18.625H31.6875ZM8.125 24.3125C9.44531 24.3125 10.5625 23.2461 10.5625 21.875C10.5625 20.5547 9.44531 19.4375 8.125 19.4375C6.75391 19.4375 5.6875 20.5547 5.6875 21.875C5.6875 23.2461 6.75391 24.3125 8.125 24.3125ZM24.375 24.3125C25.6953 24.3125 26.8125 23.2461 26.8125 21.875C26.8125 20.5547 25.6953 19.4375 24.375 19.4375C23.0039 19.4375 21.9375 20.5547 21.9375 21.875C21.9375 23.2461 23.0039 24.3125 24.375 24.3125ZM28.4375 13.75V13.1406L23.3594 8.0625H21.125V13.75H28.4375Z" fill="white" />
                            </svg>
                        </span>
                        <div className={`w-full h-[4px] ${activeTab == 3 ? "bg-gradient-to-br from-[#20B2AA] to-[#1E90FF]" : "bg-[#E0E0E0]"}`} />
                        <span className={`w-[65px] h-[65px] shrink-0 flex items-center justify-center rounded-full ${activeTab == 3 ? "bg-gradient-to-br from-[#20B2AA] to-[#1E90FF] shadow-[0px_5.948276042938232px_17.84482765197754px_0px_rgba(32,178,170,0.30)]" : "bg-[#E0E0E0]"}`}>
                            <svg width="30" height="24" viewBox="0 0 30 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M14.4688 6.31641C14.5703 6.21484 14.7227 6.16406 14.875 6.16406C14.9766 6.16406 15.1289 6.21484 15.2305 6.31641L24.625 13.9844V22.3125C24.625 22.7695 24.2188 23.125 23.8125 23.125H18.0742C17.668 23.125 17.2617 22.7695 17.2617 22.3125V17.4375C17.2617 17.0312 16.9062 16.625 16.4492 16.625H13.1992C12.793 16.625 12.3867 17.0312 12.3867 17.4375V22.3125C12.3867 22.7695 12.0312 23.125 11.625 23.125H5.9375C5.48047 23.125 5.125 22.7695 5.125 22.3125V14.0352L14.4688 6.31641ZM29.2461 11.5469C29.3984 11.6484 29.5 11.8516 29.5 12.0039C29.5 12.1562 29.4492 12.3086 29.3477 12.4102L28.0273 13.9844C27.9258 14.1367 27.7734 14.1875 27.5703 14.1875C27.418 14.1875 27.2656 14.1367 27.1641 14.0352L15.2305 4.23438C15.1289 4.13281 14.9766 4.08203 14.875 4.08203C14.7227 4.08203 14.5703 4.13281 14.4688 4.23438L2.53516 14.0352C2.43359 14.1367 2.28125 14.1875 2.12891 14.1875C1.92578 14.1875 1.77344 14.1367 1.67188 13.9844L0.351562 12.4102C0.300781 12.3086 0.199219 12.1562 0.199219 12.0039C0.199219 11.8516 0.300781 11.6484 0.453125 11.5469L13.3008 0.933594C13.707 0.628906 14.2656 0.425781 14.875 0.425781C15.4336 0.425781 15.9922 0.628906 16.3984 0.933594L20.9688 4.69141V1.03516C20.9688 0.679688 21.2227 0.425781 21.5781 0.425781H24.4219C24.7266 0.425781 25.0312 0.679688 25.0312 1.03516V8.04297L29.2461 11.5469Z" fill="white" />
                            </svg>
                        </span>
                    </div>
                    <div className="flex flex-row items-center justify-between">
                        <span className={`text-[17px] font-bold text-white mt-[20px] ${i18n.language === "en" ? "-ms-[20px]" : "-ms-[00px]"}`}>{t(`confirm_order`)}</span>
                        <span className={`text-[17px] font-bold text-white mt-[20px] ${i18n.language === "en" ? "-ms-[10px]" : "-ms-2"}`}>{t(`on_the_way`)}</span>
                        <span className="text-[17px] font-bold text-white mt-[20px] ms-1">{t(`delivered`)}</span>
                    </div>
                </div>
            </div>
        </div>
    )
}
