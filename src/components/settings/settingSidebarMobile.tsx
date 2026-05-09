import { useTranslation } from 'react-i18next';
import { useDispatch } from 'react-redux';
import { setDeleteAccount, setIsLogOut } from '../../utils/redux/slices/addressDialog';
import SidebarItem from './sidebarItem';
import NotificationsButton from './notificationsButton';
import { useEffect } from 'react';
import { AnimatePresence, motion } from "framer-motion";

export default function SettingSidebarMobile({ isOpen, setIsOpen }: { isOpen: any, setIsOpen: any }) {
    const { t, i18n } = useTranslation('', { keyPrefix: 'sidebar' });
    const dispatch = useDispatch();
    useEffect(() => {
        setIsOpen(false);
    }, [location.pathname]);

    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
    }, [isOpen])
    if (!isOpen) return <></>
    return (
        <div className="fixed inset-0 hidden md:flex items-center max-w-screen my-container justify-center bg-black/30 backdrop-blur-sm z-[10000000]">
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ x: i18n?.language === 'ar' ? "100%" : "-100%", opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        exit={{ x: i18n?.language === 'ar' ? "100%" : "-100%", opacity: 0 }}
                        transition={{ duration: 0.5, ease: "easeInOut" }}
                        className="setting-menu absolute h-full md:block 2md:hidden hidden top-0 start-0 z-[500000000] rounded-e-[16px] bg-[#F3F4F8] w-screen md:w-fit"
                    >
                        <div className='pt-[50px] px-[16px] xl:px-[24px] pb-[20px] flex flex-col relative w-full h-full max-h-[100vh] overflow-y-auto'>
                            <button
                                type='button'
                                title='close'
                                className='absolute end-5 top-4'
                                onClick={() => setIsOpen(false)}>
                                <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <circle cx="11" cy="11" r="11" fill="#E5E5E6" />
                                    <line x1="7.52359" y1="7.33203" x2="15.8872" y2="15.6956" stroke="#7A7A7A" strokeWidth="2" strokeLinecap="round" />
                                    <line x1="1" y1="-1" x2="12.8279" y2="-1" transform="matrix(-0.707111 0.707103 0.707111 0.707103 16.9746 7.33203)" stroke="#7A7A7A" strokeWidth="2" strokeLinecap="round" />
                                </svg>
                            </button>
                            <div className="rounded-[20px] bg-[#F3F4F8]/[85%] py-[15px] px-[10px] flex flex-col w-[336px]">
                                <div className="rounded-[20px] px-[13px] flex flex-col pt-5 pb-[14px] bg-white">
                                    <span className="font-bold text-[18px] text-[#404553]">{t(`greeting`)}</span>
                                    <span className="font-bold text-[14px] text-[#404553] mt-1">{t(`welcome_message`)}</span>
                                    <div className="flex flex-row bg-main-color justify-center relative overflow-hidden w-full h-[93px] rounded-[13px] mt-5 px-[10px]">
                                        <div className="w-[802px] h-[553px] bg-main-color absolute circleSettingProfile -top-34 -end-112 z-10" />
                                        <div className="w-[802px] h-[553px] bg-[#fff]/10 absolute circleSettingProfile2 -top-32 -end-86 z-5 rotate-[30deg]" />

                                        <div className="flex flex-row items-center justify-center w-full h-full relative z-[11]">
                                            <div className="flex flex-col items-center justify-center">
                                                <span className="font-bold text-[9px] text-center text-white">{t(`total_orders`)}</span>
                                                <div className="flex flex-row items-center justify-center">
                                                    <img src="/images/icons/bag-tick.png" alt="Icon" className="w-[20px] h-[20px]" />
                                                    <span className="font-semibold text-[17px] text-white">102</span>
                                                </div>
                                            </div>
                                            <div className="w-[1px] h-[47px] mx-5 bg-white rounded-full" />
                                            <div className="flex flex-col items-center justify-center">
                                                <span className="font-bold text-[9px] text-center text-white">{t(`completed_orders`)}</span>
                                                <div className="flex flex-row items-center justify-center">
                                                    <img src="/images/icons/bag-happy.png" alt="Icon" className="w-[20px] h-[20px]" />
                                                    <span className="font-semibold text-[17px] text-white">100</span>
                                                </div>
                                            </div>
                                            <div className="w-[1px] h-[47px] mx-5 bg-white rounded-full" />
                                            <div className="flex flex-col items-center justify-center">
                                                <span className="font-bold text-[9px] text-center text-white">{t(`canceled_orders`)}</span>
                                                <div className="flex flex-row items-center justify-center">
                                                    <img src="/images/icons/bag-cross.png" alt="Icon" className="w-[20px] h-[20px]" />
                                                    <span className="font-semibold text-[17px] text-white">2</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="flex flex-col mt-[12px]">
                                    <span className="text-[12px] text-[#6A6A6A] font-bold ms-4 mb-2.5">{t(`general_settings`)}</span>
                                    <div className="bg-white rounded-[20px] p-2 grid grid-cols-1 gap-1">
                                        <SidebarItem to="/settings" icon={
                                            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <path className='stroke-main-color' fillRule="evenodd" clipRule="evenodd" d="M10.0123 12.6476C13.0742 12.6476 15.689 13.1105 15.689 14.9645C15.689 16.8185 13.0908 17.2981 10.0123 17.2981C6.95047 17.2981 4.33646 16.8344 4.33646 14.9811C4.33646 13.1279 6.93388 12.6476 10.0123 12.6476Z" stroke="#F15A29" strokeWidth="0.95" strokeLinecap="round" strokeLinejoin="round" />
                                                <path className='stroke-main-color' opacity="0.4" fillRule="evenodd" clipRule="evenodd" d="M10.0122 10.0029C8.00288 10.0029 6.37431 8.37354 6.37431 6.36422C6.37431 4.35489 8.00288 2.72632 10.0122 2.72632C12.0215 2.72632 13.6509 4.35489 13.6509 6.36422C13.6576 8.36676 12.0396 9.99608 10.0378 10.0029H10.0122Z" stroke="#F15A29" strokeWidth="0.95" strokeLinecap="round" strokeLinejoin="round" />
                                            </svg>
                                        } label={t(`personal_info`)} />
                                        <SidebarItem to="/settings/orders" icon={
                                            <svg width="19" height="19" viewBox="0 0 19 19" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <path className='fill-main-color' opacity="0.4" d="M16.6571 5.69212L9.50042 9.83254L2.34375 5.69212C2.66042 5.10629 3.11958 4.59171 3.63417 4.30671L7.86167 1.96337C8.76417 1.45671 10.2367 1.45671 11.1392 1.96337L15.3667 4.30671C15.8813 4.59171 16.3404 5.10629 16.6571 5.69212Z" fill="white" />
                                                <path className='fill-main-color' opacity="0.6" d="M9.50049 9.83207V17.4162C8.90674 17.4162 8.31299 17.2896 7.86174 17.0362L3.63424 14.6929C2.67633 14.1625 1.89258 12.8325 1.89258 11.74V7.25915C1.89258 6.75248 2.06674 6.19832 2.34383 5.69165L9.50049 9.83207Z" fill="white" />
                                                <path className='fill-main-color' d="M17.1084 7.25915V11.74C17.1084 12.8325 16.3247 14.1625 15.3667 14.6929L11.1392 17.0362C10.688 17.2896 10.0942 17.4162 9.50049 17.4162V9.83207L16.6572 5.69165C16.9342 6.19832 17.1084 6.75248 17.1084 7.25915Z" fill="white" />
                                            </svg>
                                        } label={t(`my_orders`)} />
                                        <SidebarItem to="/settings/offers" icon={
                                            <svg width="19" height="19" viewBox="0 0 19 19" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <path className='stroke-main-color' d="M3.15788 11.6061L1.95455 10.4028C1.46372 9.91195 1.46372 9.10445 1.95455 8.61361L3.15788 7.41026C3.36371 7.20443 3.52996 6.80068 3.52996 6.51568V4.81357C3.52996 4.11691 4.09996 3.54693 4.79663 3.54693H6.49871C6.78371 3.54693 7.18746 3.3807 7.3933 3.17487L8.59662 1.97152C9.08746 1.48069 9.89496 1.48069 10.3858 1.97152L11.5891 3.17487C11.795 3.3807 12.1987 3.54693 12.4837 3.54693H14.1858C14.8825 3.54693 15.4525 4.11691 15.4525 4.81357V6.51568C15.4525 6.80068 15.6187 7.20443 15.8245 7.41026L17.0279 8.61361C17.5187 9.10445 17.5187 9.91195 17.0279 10.4028L15.8245 11.6061C15.6187 11.812 15.4525 12.2157 15.4525 12.5007V14.2027C15.4525 14.8994 14.8825 15.4695 14.1858 15.4695H12.4837C12.1987 15.4695 11.795 15.6357 11.5891 15.8415L10.3858 17.0449C9.89496 17.5357 9.08746 17.5357 8.59662 17.0449L7.3933 15.8415C7.18746 15.6357 6.78371 15.4695 6.49871 15.4695H4.79663C4.09996 15.4695 3.52996 14.8994 3.52996 14.2027V12.5007C3.52996 12.2078 3.36371 11.8041 3.15788 11.6061Z" stroke="#F15A29" strokeWidth="1.1875" strokeLinecap="round" strokeLinejoin="round" />
                                                <path className='stroke-main-color' d="M7.125 11.875L11.875 7.125" stroke="#F15A29" strokeWidth="1.1875" strokeLinecap="round" strokeLinejoin="round" />
                                                <path className='stroke-main-color' d="M11.475 11.4792H11.4821" stroke="#F15A29" strokeWidth="1.58333" strokeLinecap="round" strokeLinejoin="round" />
                                                <path className='stroke-main-color' d="M7.51648 7.52083H7.5236" stroke="#F15A29" strokeWidth="1.58333" strokeLinecap="round" strokeLinejoin="round" />
                                            </svg>
                                        } label={t(`offers`)} />
                                        <SidebarItem to="/settings/addresses" icon={
                                            <svg width="19" height="19" viewBox="0 0 19 19" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <path className='fill-main-color' opacity="0.4" d="M1.6626 17.4167V4.77378C1.6626 3.18253 2.4543 2.38293 4.02972 2.38293H8.96179C10.5372 2.38293 11.3209 3.18253 11.3209 4.77378V17.4167" fill="#F15A29" />
                                                <path className='fill-main-color' d="M8.51007 7.125H4.59131C4.26673 7.125 3.99756 6.85583 3.99756 6.53125C3.99756 6.20667 4.26673 5.9375 4.59131 5.9375H8.51007C8.83465 5.9375 9.10382 6.20667 9.10382 6.53125C9.10382 6.85583 8.83465 7.125 8.51007 7.125Z" fill="#F15A29" />
                                                <path className='fill-main-color' d="M8.51007 10.0938H4.59131C4.26673 10.0938 3.99756 9.82458 3.99756 9.5C3.99756 9.17542 4.26673 8.90625 4.59131 8.90625H8.51007C8.83465 8.90625 9.10382 9.17542 9.10382 9.5C9.10382 9.82458 8.83465 10.0938 8.51007 10.0938Z" fill="#F15A29" />
                                                <path className='fill-main-color' d="M6.53125 18.0104C6.20667 18.0104 5.9375 17.7412 5.9375 17.4166V14.4479C5.9375 14.1233 6.20667 13.8541 6.53125 13.8541C6.85583 13.8541 7.125 14.1233 7.125 14.4479V17.4166C7.125 17.7412 6.85583 18.0104 6.53125 18.0104Z" fill="#F15A29" />
                                                <path className='fill-main-color' d="M18.2082 16.823H16.4111V14.448C17.1632 14.2026 17.7094 13.498 17.7094 12.6667V11.0834C17.7094 10.0463 16.8623 9.19922 15.8252 9.19922C14.7882 9.19922 13.9411 10.0463 13.9411 11.0834V12.6667C13.9411 13.4901 14.4794 14.1867 15.2156 14.44V16.823H0.791504C0.466921 16.823 0.197754 17.0921 0.197754 17.4167C0.197754 17.7413 0.466921 18.0105 0.791504 18.0105H15.7778C15.7936 18.0105 15.8015 18.0184 15.8173 18.0184C15.8332 18.0184 15.8411 18.0105 15.8569 18.0105H18.2082C18.5328 18.0105 18.8019 17.7413 18.8019 17.4167C18.8019 17.0921 18.5328 16.823 18.2082 16.823Z" fill="#F15A29" />
                                            </svg>
                                        } label={t(`addresses`)} />
                                        <SidebarItem to="/settings/fav-store" icon={
                                            <svg width="19" height="19" viewBox="0 0 19 19" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <path className='fill-main-color' d="M18.0106 17.4166C18.0106 17.7412 17.7414 18.0104 17.4168 18.0104H1.5835C1.25891 18.0104 0.989746 17.7412 0.989746 17.4166C0.989746 17.0841 1.25891 16.8229 1.5835 16.8229H17.4168C17.7414 16.8229 18.0106 17.0841 18.0106 17.4166Z" fill="#F15A29" />
                                                <path className='fill-main-color' opacity="0.4" d="M16.625 7.90079V16.8229H2.33545L2.37503 7.89286C2.37503 7.40995 2.5967 6.95082 2.98462 6.64999L8.52628 2.34332C9.09628 1.89207 9.90379 1.89207 10.4738 2.34332L16.0155 6.64999C16.4034 6.95082 16.625 7.40995 16.625 7.90079Z" fill="#F15A29" />
                                                <path className='fill-main-color' d="M10.6875 6.53125H8.3125C7.98792 6.53125 7.71875 6.26208 7.71875 5.9375C7.71875 5.61292 7.98792 5.34375 8.3125 5.34375H10.6875C11.0121 5.34375 11.2812 5.61292 11.2812 5.9375C11.2812 6.26208 11.0121 6.53125 10.6875 6.53125Z" fill="#F15A29" />
                                                <path className='fill-main-color' d="M12.2707 8.70837H6.729C6.07192 8.70837 5.5415 9.23879 5.5415 9.89587V17.4167H13.4582V9.89587C13.4582 9.23879 12.9278 8.70837 12.2707 8.70837ZM8.51025 14.0521C8.51025 14.3767 8.24109 14.6459 7.9165 14.6459C7.59192 14.6459 7.32275 14.3767 7.32275 14.0521V12.8646C7.32275 12.54 7.59192 12.2709 7.9165 12.2709C8.24109 12.2709 8.51025 12.54 8.51025 12.8646V14.0521Z" fill="#F15A29" />
                                            </svg>
                                        } label={t(`fav_storse`)} />
                                    </div>
                                </div>
                                <div className="flex flex-col mt-[12px]">
                                    <span className="text-[12px] text-[#6A6A6A] font-bold ms-4 mb-2.5">{t(`security_and_privacy`)}</span>
                                    <div className="bg-white rounded-[20px] p-2 grid grid-cols-1 gap-1">
                                        <div className="flex flex-row items-center justify-between p-2 gap-2">
                                            <div className="flex flex-row items-center justify-start gap-2">
                                                <div className="w-[32px] h-[32px] flex items-center justify-center rounded-full bg-[#ffe2d9]">
                                                    <svg width="19" height="19" viewBox="0 0 19 19" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                        <g id="Iconly/Two-tone/Notification">
                                                            <g id="Notification">
                                                                <path className='stroke-main-color' id="Stroke 1" fillRule="evenodd" clipRule="evenodd" d="M9.50032 14.1295C5.03593 14.1295 2.97062 13.5568 2.77116 11.2581C2.77116 8.96088 4.21108 9.1086 4.21108 6.29004C4.21108 4.08844 6.29785 1.5835 9.50032 1.5835C12.7028 1.5835 14.7896 4.08844 14.7896 6.29004C14.7896 9.1086 16.2295 8.96088 16.2295 11.2581C16.0292 13.5655 13.9639 14.1295 9.50032 14.1295Z" stroke="#F15A29" strokeWidth="0.95" strokeLinecap="round" strokeLinejoin="round" />
                                                                <path className='stroke-main-color' id="Stroke 3" opacity="0.4" d="M7.60898 16.5126C8.68892 17.7117 10.3736 17.7259 11.4639 16.5126" stroke="#F15A29" strokeWidth="0.95" strokeLinecap="round" strokeLinejoin="round" />
                                                            </g>
                                                        </g>
                                                    </svg>

                                                </div>
                                                <span className="text-[16px] font-[400] text-[#404553]">{t(`notifications`)}</span>
                                            </div>
                                            <NotificationsButton />
                                        </div>
                                        <SidebarItem to="/settings/change-password" icon={
                                            <svg width="19" height="19" viewBox="0 0 19 19" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <path className='fill-main-color' opacity="0.4" d="M8.3047 1.76561L4.35429 3.24603C3.44387 3.58645 2.69971 4.66311 2.69971 5.63686V11.5189C2.69971 12.4531 3.31722 13.6802 4.0693 14.2423L7.47346 16.7835C8.58971 17.6227 10.4264 17.6227 11.5426 16.7835L14.9468 14.2423C15.6989 13.6802 16.3164 12.4531 16.3164 11.5189V5.63686C16.3164 4.66311 15.5722 3.58645 14.6618 3.24603L10.7114 1.76561C10.0385 1.52019 8.96178 1.52019 8.3047 1.76561Z" fill="#F15A29" />
                                                <path className='fill-main-color' d="M9.42052 8.94561C9.43635 8.94561 9.45218 8.94561 9.46802 8.94561H9.48386H9.49969C10.4101 8.91394 11.1226 8.17769 11.1305 7.25935C11.1305 6.32519 10.3705 5.56519 9.43637 5.56519C8.5022 5.56519 7.74219 6.32519 7.74219 7.25935C7.75802 8.16977 8.47052 8.91394 9.42052 8.94561Z" fill="#F15A29" />
                                                <path className='fill-main-color' d="M11.2337 10.6155C10.2758 9.98217 8.72412 9.98217 7.75828 10.6155C7.31495 10.9163 7.05371 11.3438 7.05371 11.7872C7.05371 12.2384 7.30703 12.6501 7.75828 12.9509C8.2412 13.2676 8.86662 13.4338 9.49203 13.4338C10.1175 13.4338 10.7508 13.2755 11.2258 12.9509C11.6691 12.6501 11.9304 12.2226 11.9304 11.7793C11.9383 11.328 11.685 10.9163 11.2337 10.6155Z" fill="#F15A29" />
                                            </svg>
                                        } label={t(`password_and_security`)} />
                                        {/* <SidebarItem to="/settings/privacy" icon={
                                            <svg width="19" height="19" viewBox="0 0 19 19" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <path className='fill-main-color' opacity="0.4" d="M8.6768 1.66998L4.32263 3.30081C3.49138 3.61748 2.81055 4.59915 2.81055 5.49373V11.9062C2.81055 12.5475 3.23013 13.3946 3.74471 13.7746L8.09888 17.0283C8.8668 17.6062 10.1255 17.6062 10.8935 17.0283L15.2476 13.7746C15.7622 13.3866 16.1818 12.5475 16.1818 11.9062V5.49373C16.1818 4.60706 15.501 3.61748 14.6697 3.30873L10.3155 1.6779C9.87221 1.50373 9.12805 1.50373 8.6768 1.66998Z" fill="#F15A29" />
                                                <path className='fill-main-color' d="M11.4793 8.31254C11.4793 7.22004 10.5927 6.33337 9.50016 6.33337C8.40766 6.33337 7.521 7.22004 7.521 8.31254C7.521 9.19921 8.10683 9.93546 8.90641 10.1888V12.2709C8.90641 12.5955 9.17558 12.8646 9.50016 12.8646C9.82475 12.8646 10.0939 12.5955 10.0939 12.2709V10.1888C10.8935 9.93546 11.4793 9.19921 11.4793 8.31254Z" fill="#F15A29" />
                                            </svg>
                                        } label={t(`privacy_policy`)} /> */}
                                    </div>
                                </div>
                                <div className="flex flex-col mt-[12px]">
                                    <span className="text-[12px] text-[#6A6A6A] font-bold ms-4 mb-2.5">{t(`account`)}</span>
                                    <div className="bg-white rounded-[20px] p-2 grid grid-cols-1 gap-1">
                                        <button onClick={() => {
                                            setIsOpen(false)
                                            dispatch(setDeleteAccount(true))
                                        }} type='button' title="Tab" className="flex flex-row hover:cursor-pointer items-center justify-start p-2 gap-2">
                                            <div className="w-[32px] h-[32px] flex items-center justify-center rounded-full bg-[#ffe2d9]">
                                                <svg width="19" height="19" viewBox="0 0 19 19" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                    <path className='fill-main-color' d="M9.50016 1.58337C7.426 1.58337 5.73975 3.26962 5.73975 5.34379C5.73975 7.37837 7.331 9.02504 9.40516 9.09629C9.4685 9.08837 9.53183 9.08837 9.57933 9.09629C9.59516 9.09629 9.60308 9.09629 9.61891 9.09629C9.62683 9.09629 9.62683 9.09629 9.63475 9.09629C11.6614 9.02504 13.2527 7.37837 13.2606 5.34379C13.2606 3.26962 11.5743 1.58337 9.50016 1.58337Z" fill="#F15A29" />
                                                    <path className='fill-main-color' opacity="0.4" d="M13.5218 11.2028C11.313 9.73026 7.71092 9.73026 5.48634 11.2028C4.48092 11.8757 3.92676 12.7861 3.92676 13.7598C3.92676 14.7336 4.48092 15.6361 5.47842 16.3011C6.58676 17.0453 8.04342 17.4173 9.50009 17.4173C10.9568 17.4173 12.4134 17.0453 13.5218 16.3011C14.5193 15.6282 15.0734 14.7257 15.0734 13.744C15.0655 12.7703 14.5193 11.8678 13.5218 11.2028Z" fill="#F15A29" />
                                                    <path className='fill-main-color' d="M10.3392 13.7593L11.0358 13.0626C11.2654 12.833 11.2654 12.453 11.0358 12.2235C10.8063 11.9939 10.4263 11.9939 10.1967 12.2235L9.50001 12.9201L8.80335 12.2235C8.57376 11.9939 8.19376 11.9939 7.96418 12.2235C7.7346 12.453 7.7346 12.833 7.96418 13.0626L8.66085 13.7593L7.96418 14.456C7.7346 14.6855 7.7346 15.0655 7.96418 15.2951C8.08293 15.4139 8.23335 15.4693 8.38376 15.4693C8.53418 15.4693 8.6846 15.4139 8.80335 15.2951L9.50001 14.5985L10.1967 15.2951C10.3154 15.4139 10.4658 15.4693 10.6163 15.4693C10.7667 15.4693 10.9171 15.4139 11.0358 15.2951C11.2654 15.0655 11.2654 14.6855 11.0358 14.456L10.3392 13.7593Z" fill="#F15A29" />
                                                </svg>
                                            </div>
                                            <span className="text-[16px] font-[400] text-[#404553]">{t(`delete_account`)}</span>
                                        </button>
                                        <button onClick={() => {
                                            setIsOpen(false)
                                            dispatch(setIsLogOut(true))
                                        }} type='button' title="Tab" className="flex flex-row items-center justify-start p-2 gap-2">
                                            <div className="w-[32px] h-[32px] flex items-center justify-center rounded-full bg-[#ffe2d9]">
                                                <svg width="19" height="19" viewBox="0 0 19 19" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                    <path className='stroke-main-color' opacity="0.4" d="M7.1125 5.85074V5.11212C7.1125 3.50107 8.41875 2.19482 10.0298 2.19482H13.8892C15.4994 2.19482 16.8057 3.50107 16.8057 5.11212V13.9234C16.8057 15.5344 15.4994 16.8407 13.8892 16.8407H10.0219C8.41558 16.8407 7.1125 15.5384 7.1125 13.9321V13.1855" stroke="#F15A29" strokeWidth="0.95" strokeLinecap="round" strokeLinejoin="round" />
                                                    <path className='stroke-main-color' d="M1.73414 9.51705H11.2666" stroke="#F15A29" strokeWidth="0.95" strokeLinecap="round" strokeLinejoin="round" />
                                                    <path className='stroke-main-color' d="M4.05273 7.21008L1.73473 9.51779L4.05273 11.8263" stroke="#F15A29" strokeWidth="0.95" strokeLinecap="round" strokeLinejoin="round" />
                                                </svg>
                                            </div>
                                            <span className="text-[16px] font-[400] text-[#404553]">{t(`logout`)}</span>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>)}
            </AnimatePresence>
        </div>
    )
}
