import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router';
import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import type { AppDispatch, RootState } from '../../utils/redux/store';
import { setIsLogOut } from '../../utils/redux/slices/addressDialog';

export default function MobileMenu({ isMobileMenuOpen, setIsMobileMenuOpen }: { isMobileMenuOpen: boolean, setIsMobileMenuOpen: React.Dispatch<React.SetStateAction<boolean>> }) {
    const Token = useSelector((state: RootState) => state?.tokenSlice.token);
    const [show, setShow] = useState(false);
    const [shouldRender, setShouldRender] = useState(false);
    const totalLength = useSelector((state: RootState) => state?.cart?.totalQuantity);
    const totalAmount = useSelector((state: RootState) => state?.cart?.total);
    const links = [{
        link: '/',
        name: 'nav.home'
    },
    // {
    //     link: '/new-home',
    //     name: 'nav.newHome'
    // },
    {
        link: '/contact-us',
        name: 'nav.contactUs'
    },
    {
        link: '/categories',
        name: 'nav.categories'
    },
    {
        link: '/ai-chat',
        name: 'nav.ai_chat'
    },
    {
        link: '/faqs',
        name: 'nav.faq'
    }
    ];

    const { t, i18n } = useTranslation();

    useEffect(() => {
        if (isMobileMenuOpen) {
            setShouldRender(true);
            // Small timeout to ensure DOM is ready
            setTimeout(() => setShow(true), 10);
        } else {
            setShow(false);
            // Wait for animation to complete before unmounting
            setTimeout(() => setShouldRender(false), 300);
        }
    }, [isMobileMenuOpen]);

    const handleClose = () => {
        setShow(false);
        setTimeout(() => {
            setIsMobileMenuOpen(false);
        }, 300);
    };
    const dispatch = useDispatch<AppDispatch>();

    const Footer = useSelector((state: RootState) => state?.footerSlice?.footerData)
    if (!shouldRender) return null;

    return (
        <>
            {/* Overlay */}
            <div
                className={`fixed inset-0 bg-black/50 z-[10000000000000] md:hidden transition-opacity duration-300 ease-in-out ${show ? 'opacity-100' : 'opacity-0'
                    }`}
                onClick={handleClose}
            />

            {/* Menu Sidebar */}
            <div
                className={`fixed start-0 top-0 h-full w-[280px] bg-gradient-to-b max-h-full overflow-y-auto gap-10 from-main-color flex flex-col justify-between  to-second-color z-[10000000000] md:hidden shadow-xl transform transition-transform duration-300 ease-out ${show ? 'translate-x-0' : 'ltr:-translate-x-full rtl:translate-x-full'
                    }`}
            >
                <div className='flex flex-col'>
                    <div className="flex flex-row w-full justify-between items-center gap-[14px] xl:gap-[24px] px-4 py-2 border-b border-gray-300">
                        <div className="flex flex-row items-center gap-[14px] xl:gap-[24px]">
                            <Link to={'/favorite'} className="relative">
                                <div className="bg-second-color w-[20px] h-[20px] rounded-full flex items-center justify-center text-[10px] text-white font-semibold absolute -start-3">
                                    05
                                </div>
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M12 5.66407L11.0145 4.68178C8.69849 2.37342 4.45695 3.17026 2.92549 6.07046C2.20523 7.43444 2.04328 9.40329 3.35715 11.9168C4.62254 14.3375 7.25305 17.2353 12 20.3928C16.747 17.2353 19.3775 14.3375 20.6429 11.9168C21.9567 9.40329 21.7948 7.43444 21.0745 6.07046C19.543 3.17026 15.3015 2.37342 12.9855 4.68178L12 5.66407ZM12 22C-9.08305 8.49121 5.50829 -2.05449 11.7584 3.52411C11.8404 3.59729 11.921 3.67325 12 3.75201C12.079 3.67325 12.1596 3.5973 12.2416 3.52412C18.4917 -2.0545 33.0831 8.4912 12 22Z" fill="#fff" />
                                </svg>
                            </Link>
                            <Link to={'/notifications'} title="Notification" className="rounded-full  flex items-center justify-center">
                                <div className="relative">
                                    <div className="bg-second-color w-[20px] h-[20px] rounded-full flex items-center justify-center text-[10px] text-white font-semibold absolute -top-1 -start-3">
                                        05
                                    </div>
                                    <svg width="20" height="22" viewBox="0 0 20 22" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M16.7501 8.71V8.005C16.7501 4.136 13.7261 1 10.0001 1C6.27406 1 3.25006 4.136 3.25006 8.005V8.71C3.25127 9.55155 3.01111 10.3758 2.55806 11.085L1.45006 12.81C0.439062 14.385 1.21106 16.526 2.97006 17.024C7.56635 18.3257 12.4338 18.3257 17.0301 17.024C18.7891 16.526 19.5611 14.385 18.5501 12.811L17.4421 11.086C16.9887 10.3769 16.7482 9.55265 16.7491 8.711L16.7501 8.71Z" stroke="#fff" strokeWidth="1.2" />
                                        <path d="M5.50006 18C6.15506 19.748 7.92206 21 10.0001 21C12.0781 21 13.8451 19.748 14.5001 18" stroke="#fff" strokeWidth="1.2" strokeLinecap="round" />
                                    </svg>
                                </div>
                            </Link>
                        </div>
                        <Link to={'/cart'} className="flex flex-row items-center gap-[17px]">
                            <div className="flex flex-col items-end xl:gap-[2px]">
                                <span className="text-[14px] text-[#fff]">{t('cart_title')} </span>
                                <span className="flex flex-row items-center text-[14px] text-[#fff] font-medium" dir="ltr">{totalAmount.toFixed(2)}
                                    <svg className="ms-1" width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <g clipPath="url(#clip0_1773_5507)">
                                            <path d="M0.860519 10.5962C0.375362 10.6056 -0.00666867 10.1767 0.00270633 9.70322C-0.00198117 6.85556 0.000362579 4.05947 0.00270633 1.69932C0.00270633 1.16728 0.370675 0.796973 0.898018 0.794629C2.20583 0.789941 3.76208 0.787598 5.00427 0.796973C6.83005 0.771191 8.49645 2.22432 8.72614 4.029C8.83161 5.16338 8.75427 6.41025 8.77536 7.54463V7.91963C8.80348 9.0376 7.17224 9.15244 7.06208 8.06494C7.01755 6.86494 7.0738 5.679 7.03864 4.47666C7.0152 3.52041 6.22536 2.65791 5.27849 2.55478C4.12771 2.47744 2.88083 2.54072 1.73005 2.52197C1.73005 4.8376 1.73005 7.38994 1.72536 9.6915C1.73239 10.2024 1.35036 10.5962 0.860519 10.5962Z" fill="#fff" stroke="white" strokeWidth="0.7" />
                                            <path d="M8.77139 11.2078C8.1878 11.2078 7.60655 11.2055 7.02296 11.2031C5.18546 11.2453 3.45342 9.74766 3.27061 7.94766C3.17686 6.85078 3.22842 5.73984 3.21671 4.64766L3.21905 4.07578C3.21436 3.55547 3.59405 3.16875 4.08858 3.16875C5.10811 3.20391 4.94405 4.25625 4.94639 4.97578C4.94874 5.82422 4.93467 6.67031 4.95577 7.52578C4.97921 8.48203 5.76905 9.34453 6.71827 9.44766C7.1378 9.49219 7.49874 9.47578 7.89952 9.47578C8.56514 9.48281 9.58936 9.47344 10.2644 9.47813C10.2667 7.18359 10.2644 4.575 10.2667 2.29688C10.2667 1.8 10.644 1.40859 11.1245 1.40625C11.6214 1.40625 11.9917 1.79766 11.9917 2.31328V9.74531C12.0362 10.4578 11.9636 11.1914 11.0823 11.2078C10.33 11.2055 9.51905 11.2102 8.77139 11.2078Z" fill="#fff" stroke="white" strokeWidth="0.7" />
                                        </g>
                                        <defs>
                                            <clipPath id="clip0_1773_5507">
                                                <rect width="12" height="12" fill="white" />
                                            </clipPath>
                                        </defs>
                                    </svg>
                                </span>
                            </div>
                            <div className="relative">
                                <div className="bg-second-color w-[20px] h-[20px] rounded-full flex items-center justify-center text-[10px] text-white font-semibold absolute -top-1 -start-3">
                                    {totalLength > 0 ? totalLength <= 9 ? `0${totalLength}` : totalLength : '0'}
                                </div>
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M12 2.375C13.9724 2.375 15.5714 3.91402 15.5714 5.8125V6.5H8.42857V5.8125C8.42857 3.91402 10.0276 2.375 12 2.375ZM17 6.5V5.8125C17 3.15463 14.7614 1 12 1C9.23858 1 7 3.15463 7 5.8125V6.5H2V20.25C2 21.7688 3.27919 23 4.85714 23H19.1429C20.7208 23 22 21.7688 22 20.25V6.5H17ZM3.42857 7.875H20.5714V20.25C20.5714 21.0094 19.9318 21.625 19.1429 21.625H4.85714C4.06816 21.625 3.42857 21.0094 3.42857 20.25V7.875Z" fill="#fff" />
                                </svg>
                            </div>
                        </Link>

                    </div>
                    <div className="flex items-center justify-between p-4 border-b border-gray-300">
                        <h2 className="text-lg text-white font-semibold">{t('menu')}</h2>
                        <button
                            type="button"
                            aria-label="Close"
                            onClick={handleClose}
                            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                        >
                            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M13 1L1 13M1 1L13 13" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </button>
                    </div>
                    {/* Links */}
                    <nav className="p-4 overflow-y-auto max-h-[calc(100vh-80px)] border-b border-gray-300">
                        <ul className="space-y-4">
                            {links.map((link: any, index: number) => (
                                <li
                                    key={index}
                                    className={`transform transition-all duration-500 ease-out ${show
                                        ? 'translate-x-0 opacity-100'
                                        : 'translate-x-8 opacity-0'
                                        }`}
                                    style={{
                                        transitionDelay: show ? `${100 + index * 50}ms` : '0ms'
                                    }}
                                >
                                    <Link
                                        to={link.link}
                                        className="block py-2 text-white hover:text-[#ECB0CA] transition-colors"
                                        onClick={handleClose}
                                    >
                                        {t(`${link.name}`)}
                                    </Link>
                                </li>
                            ))}

                            <li
                                className={`pt-4 border-t border-gray-300 transform transition-all duration-500 ease-out ${show
                                    ? 'translate-x-0 opacity-100'
                                    : 'translate-x-8 opacity-0'
                                    }`}
                                style={{
                                    transitionDelay: show ? `${100 + links.length * 50}ms` : '0ms'
                                }}
                            >
                                {Token && Token !== 'null' ? (
                                    <>
                                        <Link
                                            to="/settings"
                                            className="block py-2 text-white hover:text-[#ECB0CA] transition-colors"
                                            onClick={handleClose}
                                        >
                                            {t(`myProfile`)}
                                        </Link>
                                        {/* <Link
                                        to="/settings/orders"
                                        className="block py-2 text-white hover:text-[#ECB0CA] transition-colors"
                                        onClick={handleClose}
                                    >
                                        {t("bottomSection.orders")}
                                    </Link> */}
                                        <button
                                            className="block w-full text-start py-2 text-white hover:text-[#ECB0CA] transition-colors"
                                            onClick={() => {
                                                dispatch(setIsLogOut(true))
                                                handleClose();
                                            }}
                                        >
                                            {t(`logout`)}
                                        </button>
                                    </>
                                ) : (
                                    <>
                                        <Link
                                            to="/login"
                                            className="block py-2 text-white hover:text-[#ECB0CA] transition-colors"
                                            onClick={handleClose}
                                        >
                                            {t('nav.login')}
                                        </Link>
                                        <Link
                                            to="/sign-up"
                                            className="block py-2 text-white hover:text-[#ECB0CA] transition-colors"
                                            onClick={handleClose}
                                        >
                                            {t('nav.signUp')}
                                        </Link>
                                    </>
                                )}
                            </li>
                        </ul>
                    </nav>
                </div>

                {/* Bottom */}
                <div className=" rounded-[14px] w-full items-start flex flex-col p-4">
                    <div className="flex flex-col">
                        <span className="text-[22px] lg:text-[24px] font-bold text-white">{t('new_footer.contactUs.title')}</span>
                        <span className="text-[14px] lg:text-[16px] text-[#fff] mt-[8px]">{t('new_footer.contactUs.description')}</span>
                    </div>
                    <div className="flex flex-col  gap-3 md:border-t border-[#C7C7C7] border-dashed md:mt-[8px] pt-[12px]">
                        <div className="flex flex-row items-center gap-2.5">
                            <div className="w-[36px] lg:w-[40px] h-[36px] lg:h-[40px] rounded-full flex items-center justify-center bg-main-color">
                                <svg width="19" height="19" viewBox="0 0 19 19" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M6.03766 4.31578L6.68666 5.47878C7.27166 6.52878 7.03666 7.90478 6.11466 8.82778C6.11466 8.82778 4.99466 9.94678 7.02466 11.9758C9.05166 14.0028 10.1707 12.8858 10.1717 12.8858C11.0947 11.9628 12.4717 11.7278 13.5207 12.3128L14.6837 12.9628C16.2687 13.8468 16.4557 16.0688 15.0627 17.4628C14.2257 18.2988 13.1997 18.9508 12.0667 18.9928C10.1587 19.0658 6.91766 18.5828 3.66666 15.3328C0.416661 12.0818 -0.0663393 8.84078 0.0066607 6.93278C0.0496607 5.79978 0.700661 4.77378 1.53666 3.93678C2.93066 2.54378 5.15266 2.73078 6.03666 4.31678M9.25966 0.879776C9.27546 0.782518 9.31026 0.689326 9.36208 0.605524C9.41391 0.521722 9.48174 0.448954 9.5617 0.391376C9.64165 0.333799 9.73217 0.292541 9.82808 0.26996C9.92399 0.24738 10.0234 0.243919 10.1207 0.259776C10.1457 0.264776 10.2277 0.279776 10.2707 0.289776C10.3567 0.307776 10.474 0.337776 10.6227 0.379776C10.9197 0.466776 11.3347 0.609776 11.8327 0.837776C12.8287 1.29478 14.1537 2.09378 15.5297 3.46878C16.9057 4.84478 17.7047 6.17078 18.1617 7.16678C18.3897 7.66478 18.5317 8.07878 18.6187 8.37678C18.6622 8.52658 18.6999 8.67803 18.7317 8.83078L18.7367 8.86178C18.7696 9.05981 18.7234 9.26285 18.6079 9.42711C18.4925 9.59136 18.3171 9.70366 18.1197 9.73978C17.9239 9.77157 17.7234 9.7245 17.5623 9.60886C17.4011 9.49323 17.2923 9.31845 17.2597 9.12278C17.2388 9.01234 17.2118 8.90317 17.1787 8.79578C17.0765 8.45235 16.9495 8.1168 16.7987 7.79178C16.4087 6.94178 15.7067 5.76778 14.4687 4.52978C13.2307 3.29178 12.0577 2.59078 11.2067 2.20078C10.882 2.05001 10.5467 1.92301 10.2037 1.82078C10.0984 1.79122 9.99237 1.76454 9.88566 1.74078C9.68935 1.70783 9.5138 1.59918 9.39674 1.43818C9.27968 1.27718 9.23046 1.07668 9.25966 0.879776Z" fill="white" />
                                </svg>
                            </div>
                            <div className="flex flex-col ">
                                <span className="text-[13px] text-[#fff]/70">{t('new_footer.contactUs.phone.label')}</span>
                                <span dir="ltr" className="text-[12px] lg:text-[14px] font-medium text-[#fff]">{Footer?.contact_phone}</span>
                            </div>
                        </div>
                        <div className="flex flex-row items-center gap-2.5">
                            <div className="w-[36px] lg:w-[40px] h-[36px] lg:h-[40px]  rounded-full flex items-center justify-center bg-main-color">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M10 22.0017H14C17.771 22.0017 19.657 22.0017 20.828 20.8307C21.999 19.6597 22 17.7717 22 14.0017C22 10.2317 22 8.34472 20.828 7.17372C20.466 6.81072 20.034 6.56072 19.5 6.38772V9.16072C19.503 9.50072 19.509 10.0717 19.264 10.5937C19.02 11.1157 18.578 11.4777 18.314 11.6937C18.2873 11.7137 18.263 11.7337 18.241 11.7537L16.734 13.0087C15.874 13.7267 15.124 14.3507 14.45 14.7847C13.725 15.2507 12.94 15.5967 12 15.5967C11.06 15.5967 10.276 15.2507 9.55 14.7847C8.876 14.3507 8.127 13.7267 7.266 13.0097L5.759 11.7537L5.686 11.6937C5.422 11.4777 4.981 11.1157 4.736 10.5937C4.492 10.0717 4.496 9.50072 4.499 9.16072L4.5 9.06472V6.38672C3.966 6.55972 3.534 6.81072 3.172 7.17372C2 8.34472 2 10.2307 2 14.0017C2 17.7727 2 19.6587 3.172 20.8307C4.344 22.0027 6.229 22.0017 10 22.0017Z" fill="white" />
                                    <path fillRule="evenodd" clipRule="evenodd" d="M6.721 10.6L8.16 11.8C9.997 13.33 10.915 14.095 12.001 14.095C13.087 14.095 14.006 13.33 15.842 11.799L17.282 10.599C17.635 10.305 17.812 10.157 17.907 9.956C18.001 9.754 18.001 9.524 18.001 9.063V7C18.001 6.68 18.0003 6.38067 17.999 6.102C17.987 4.331 17.901 3.365 17.269 2.732C16.537 2 15.359 2 13.001 2H11.001C8.644 2 7.466 2 6.733 2.732C6.101 3.365 6.013 4.331 6.001 6.102C5.99967 6.38 5.99967 6.67933 6.001 7V9.063C6.001 9.523 6.001 9.754 6.096 9.956C6.19 10.157 6.366 10.305 6.721 10.6ZM9.251 6C9.251 5.80109 9.33002 5.61032 9.47067 5.46967C9.61132 5.32902 9.80209 5.25 10.001 5.25H14.001C14.1999 5.25 14.3907 5.32902 14.5313 5.46967C14.672 5.61032 14.751 5.80109 14.751 6C14.751 6.19891 14.672 6.38968 14.5313 6.53033C14.3907 6.67098 14.1999 6.75 14.001 6.75H10.001C9.80209 6.75 9.61132 6.67098 9.47067 6.53033C9.33002 6.38968 9.251 6.19891 9.251 6ZM10.251 9C10.251 8.80109 10.33 8.61032 10.4707 8.46967C10.6113 8.32902 10.8021 8.25 11.001 8.25H13.001C13.1999 8.25 13.3907 8.32902 13.5313 8.46967C13.672 8.61032 13.751 8.80109 13.751 9C13.751 9.19891 13.672 9.38968 13.5313 9.53033C13.3907 9.67098 13.1999 9.75 13.001 9.75H11.001C10.8021 9.75 10.6113 9.67098 10.4707 9.53033C10.33 9.38968 10.251 9.19891 10.251 9Z" fill="white" />
                                </svg>
                            </div>
                            <div className="flex flex-col ">
                                <span className="text-[13px] text-[#fff]/70">{t('new_footer.contactUs.email.label')}</span>
                                <span dir="ltr" className="text-[12px] lg:text-[14px] font-medium text-[#fff]">{Footer?.contact_email}</span>
                            </div>
                        </div>
                        <div className="flex flex-row items-center gap-2.5">
                            <div className="w-[36px] lg:w-[40px] h-[36px] lg:h-[40px]  shrink-0 flex items-center justify-center bg-main-color rounded-full">
                                <svg width="16" height="19" viewBox="0 0 16 19" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M13.6571 2.30377C10.5331 -0.769227 5.46814 -0.769227 2.34414 2.30377C1.60242 3.02841 1.01305 3.894 0.610657 4.84968C0.208265 5.80536 0.000976563 6.83184 0.000976562 7.86877C0.000976562 8.90571 0.208265 9.93219 0.610657 10.8879C1.01305 11.8435 1.60242 12.7091 2.34414 13.4338L8.00014 18.9988L13.6571 13.4338C14.3989 12.7091 14.9882 11.8435 15.3906 10.8879C15.793 9.93219 16.0003 8.90571 16.0003 7.86877C16.0003 6.83184 15.793 5.80536 15.3906 4.84968C14.9882 3.894 14.3989 3.02841 13.6571 2.30377ZM8.00014 10.4988C7.33214 10.4988 6.70514 10.2388 6.23214 9.76677C5.76389 9.29752 5.50092 8.66169 5.50092 7.99877C5.50092 7.33586 5.76389 6.70002 6.23214 6.23077C6.70414 5.75877 7.33214 5.49877 8.00014 5.49877C8.66814 5.49877 9.29614 5.75877 9.76814 6.23077C10.2364 6.70002 10.4994 7.33586 10.4994 7.99877C10.4994 8.66169 10.2364 9.29752 9.76814 9.76677C9.29614 10.2388 8.66814 10.4988 8.00014 10.4988Z" fill="white" />
                                </svg>
                            </div>
                            <div className="flex flex-col ">
                                <span className="text-[13px] text-[#fff]/70 ">{t('new_footer.location.title')}</span>
                                <span className="max-w-[237px] font-medium text-[12px] lg:text-[14px] text-[#fff]">{i18n.language === 'en' ? Footer?.location?.address_en : Footer?.location?.address_ar}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}