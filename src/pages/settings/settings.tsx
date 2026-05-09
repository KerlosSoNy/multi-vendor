import { Outlet, useLocation, useNavigate } from "react-router";
import SettingSidebar from "../../components/settings/settingSidebar";
import MainLayout from "../../layouts/mainLayout";
import { useTranslation } from "react-i18next";
import DeleteAccountPopup from "../../components/profile/deleteAccountPopup";
import { useEffect, useState } from "react";
import SettingSidebarSmallMobile from "../../components/settings/settingSideBarSmallMobiles";
import SettingSidebarMobile from "../../components/settings/settingSidebarMobile";

export default function Settings() {
    const location = useLocation();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const { t } = useTranslation('', { keyPrefix: 'mainHeader' });

    function checkPage(type: string) {
        if (location.pathname === '/settings') {
            if (type === 'title') return t('profile_title');
            if (type === 'subtitle') return t('profile_subtitle');
        } else if (location.pathname === '/settings/orders') {
            if (type === 'title') return t('orders_title');
            if (type === 'subtitle') return t('orders_subtitle');
        } else if (location.pathname === '/settings/addresses') {
            if (type === 'title') return t('addresses_title');
            if (type === 'subtitle') return t('addresses_subtitle');
        } else if (location.pathname === '/settings/change-password') {
            if (type === 'title') return t('change_password_title');
            if (type === 'subtitle') return t('change_password_subtitle');
        } else if (location.pathname === '/settings/privacy') {
            if (type === 'title') return t('privacy_title');
            if (type === 'subtitle') return t('privacy_subtitle');
        } else if (location.pathname === '/settings/offers') {
            if (type === 'title') return t('offers_title');
            if (type === 'subtitle') return t('offers_subtitle');
        } else if (location.pathname === '/settings/fav-store') {
            if (type === 'title') return t(`my_favorite_stores`);
            if (type === 'subtitle') return t(`favorite_stores_description`);
        }
    }
    const navigate = useNavigate();
    useEffect(() => {
        const user = localStorage.getItem('user') && JSON.parse(localStorage.getItem('user') || '');
        if (!user) {
            navigate('/not-authenticated');
        }
    }, [])


    const toggleMobileMenu = () => {
        setIsMobileMenuOpen(!isMobileMenuOpen);
    };

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            const target = event.target as HTMLElement;
            if (isMobileMenuOpen && !target.closest('.setting-menu') && !target.closest('.setting-button')) {
                setIsMobileMenuOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, [isMobileMenuOpen]);
    return (
        <MainLayout>
            <div className="flex flex-col w-[calc(100vw-20px)] md:w-[calc(100vw-44px)] mx-auto border-[#D3D3D3] rounded-[24px] mt-[31px] gap-[10px] xl:gap-[30px] mb-[42px] px-[16px] xl:px-[34px] pt-[20px] xl:pt-[27px] pb-6 xl:pb-[47px] border-[1px]">
                <div className="w-full relative flex flex-col items-center justify-center min-h-[137px] rounded-[10px] bg-gradient-to-r from-main-color to-third-color overflow-hidden">
                    <div className="w-[802px] h-[553px] bg-main-color absolute circleSettingProfile -top-34 -end-76 z-6" />
                    <div className="w-[802px] h-[553px] bg-[#fff]/10 absolute circleSettingProfile2 -top-32 -end-44 z-5 rotate-[30deg]" />
                    <span className="text-[20px] md:text-[33px] font-bold relative z-12  text-white">{checkPage('title') || ""}</span>
                    <span className="text-[12px] md:text-[15px] font-[400] px-4 text-center relative z-12  text-white mb-2">{checkPage('subtitle') || ""}</span>
                    <button
                        title="Open Menu"
                        type="button"
                        onClick={toggleMobileMenu}
                        className="setting-button w-[34px] h-[34px] relative z-12 rounded-full shrink-0 bg-[#D89CB6] flex lg:hidden items-center justify-center transition-transform hover:scale-105"
                    >
                        {isMobileMenuOpen ? (
                            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M13 1L1 13M1 1L13 13" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        ) : (
                            <svg width="19" height="14" viewBox="0 0 19 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M1.76948 0.818176H8.11688C8.45357 0.818176 8.77647 0.948436 9.01454 1.1803C9.25261 1.41216 9.38636 1.72664 9.38636 2.05454C9.38636 2.38244 9.25261 2.69692 9.01454 2.92878C8.77647 3.16064 8.45357 3.2909 8.11688 3.2909H1.76948C1.43279 3.2909 1.1099 3.16064 0.871822 2.92878C0.633748 2.69692 0.5 2.38244 0.5 2.05454C0.5 1.72664 0.633748 1.41216 0.871822 1.1803C1.1099 0.948436 1.43279 0.818176 1.76948 0.818176ZM1.76948 10.7091H12.2987C12.6354 10.7091 12.9583 10.8393 13.1964 11.0712C13.4344 11.3031 13.5682 11.6175 13.5682 11.9454C13.5682 12.2734 13.4344 12.5878 13.1964 12.8197C12.9583 13.0516 12.6354 13.1818 12.2987 13.1818H1.76948C1.43279 13.1818 1.1099 13.0516 0.871823 12.8197C0.633749 12.5878 0.5 12.2734 0.5 11.9454C0.5 11.6175 0.633749 11.3031 0.871823 11.0712C1.1099 10.8393 1.43279 10.7091 1.76948 10.7091ZM1.76948 5.76363H17.0032C17.3399 5.76363 17.6628 5.89389 17.9009 6.12575C18.139 6.35762 18.2727 6.67209 18.2727 6.99999C18.2727 7.3279 18.139 7.64237 17.9009 7.87424C17.6628 8.1061 17.3399 8.23636 17.0032 8.23636H1.76948C1.43279 8.23636 1.1099 8.1061 0.871822 7.87424C0.633748 7.64237 0.5 7.3279 0.5 6.99999C0.5 6.67209 0.633748 6.35762 0.871822 6.12575C1.1099 5.89389 1.43279 5.76363 1.76948 5.76363Z" fill="white" />
                            </svg>
                        )}
                    </button>
                </div>
                <div className={`flex flex-row ${location.pathname === '/settings/privacy' && 'h-[827px]'} gap-6 items-start min-h-fit w-full`}>
                    <div className="z-10 lg:block hidden">
                        <SettingSidebar />
                    </div>
                    <Outlet />
                </div>
                <DeleteAccountPopup />
                <SettingSidebarSmallMobile isOpen={isMobileMenuOpen} setIsOpen={setIsMobileMenuOpen} />
            </div>
            <SettingSidebarMobile isOpen={isMobileMenuOpen} setIsOpen={setIsMobileMenuOpen} />
        </MainLayout>
    );
}