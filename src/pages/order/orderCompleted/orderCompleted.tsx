import { Link, useParams } from "react-router";
import { useTranslation } from "react-i18next";
import { useState } from "react";
import MainLayout from "../../../layouts/mainLayout";
import { ReviewComponent } from "../../../components/orders/success/reviewComponent";
import { SuccessModal } from "../../../components/orders/success/popupSuccess";
import RatePopUp from "../../../components/viewOrder/ratePopup";

interface Tab {
    id: string;
    label: string;
    icon?: React.ReactNode;
    isActive?: boolean;
}

export default function OrderCompleted() {
    const { t, i18n } = useTranslation()
    const { id } = useParams();
    const [tab, setTab] = useState<any>()
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isOpen, setIsOpen] = useState(false);
    const customTabs: Tab[] = [
        {
            id: 'service',
            label: t(`review.tabs.service`),
            icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path fillRule="evenodd" clipRule="evenodd" d="M21.838 11.126L21.609 13.562C21.231 17.574 21.042 19.581 19.859 20.79C18.678 22 16.906 22 13.36 22H10.64C7.09496 22 5.32296 22 4.13996 20.79C2.95696 19.58 2.76896 17.574 2.39096 13.562L2.16096 11.126C1.98096 9.214 1.89096 8.257 2.21896 7.862C2.30171 7.75935 2.40396 7.67407 2.5198 7.61109C2.63565 7.5481 2.7628 7.50865 2.89396 7.495C3.36996 7.453 3.96696 8.133 5.16196 9.493C5.77996 10.197 6.08896 10.548 6.43296 10.603C6.62509 10.6332 6.82184 10.6016 6.99496 10.513C7.31396 10.353 7.52495 9.918 7.94995 9.049L10.187 4.465C10.989 2.822 11.39 2 12 2C12.61 2 13.011 2.822 13.813 4.465L16.05 9.049C16.474 9.919 16.686 10.353 17.005 10.513C17.181 10.602 17.375 10.633 17.567 10.603C17.911 10.548 18.22 10.197 18.838 9.493C20.033 8.133 20.63 7.453 21.106 7.495C21.2371 7.50865 21.3643 7.5481 21.4801 7.61109C21.596 7.67407 21.6982 7.75935 21.781 7.862C22.108 8.257 22.018 9.214 21.838 11.126ZM12.952 12.7L12.854 12.524C12.474 11.842 12.284 11.501 12 11.501C11.716 11.501 11.526 11.842 11.146 12.524L11.048 12.7C10.94 12.894 10.886 12.99 10.802 13.054C10.717 13.118 10.612 13.142 10.402 13.19L10.212 13.233C9.47396 13.4 9.10496 13.483 9.01696 13.766C8.92896 14.048 9.18095 14.342 9.68396 14.93L9.81396 15.082C9.95696 15.25 10.029 15.333 10.061 15.436C10.093 15.54 10.082 15.651 10.061 15.874L10.041 16.078C9.96496 16.862 9.92696 17.255 10.156 17.429C10.386 17.604 10.732 17.445 11.423 17.126L11.601 17.044C11.798 16.954 11.896 16.909 12 16.909C12.104 16.909 12.202 16.954 12.399 17.044L12.577 17.126C13.268 17.445 13.614 17.604 13.844 17.429C14.074 17.255 14.035 16.862 13.959 16.077L13.939 15.874C13.918 15.651 13.907 15.54 13.939 15.437C13.971 15.333 14.043 15.25 14.186 15.082L14.316 14.93C14.819 14.342 15.071 14.048 14.983 13.765C14.895 13.483 14.526 13.4 13.788 13.233L13.598 13.19C13.388 13.142 13.283 13.118 13.198 13.054C13.114 12.991 13.06 12.894 12.952 12.7Z" fill={tab === 'service' ? '#FFC107' : "#059669"} />
            </svg>

        },
        {
            id: 'price',
            label: t(`review.tabs.price`),
            icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M8.25 5C5.933 5.006 4.693 5.063 3.778 5.674C3.34106 5.96591 2.96591 6.34106 2.674 6.778C2 7.787 2 9.19 2 12C2 14.81 2 16.213 2.674 17.222C2.96591 17.6589 3.34106 18.0341 3.778 18.326C4.693 18.937 5.933 18.994 8.25 19V14.906C7.606 14.7395 7.03555 14.3638 6.6283 13.8379C6.22104 13.312 6.00005 12.6657 6.00005 12.0005C6.00005 11.3353 6.22104 10.689 6.6283 10.1631C7.03555 9.63718 7.606 9.26147 8.25 9.095V5ZM9.75 19H14.25V5H9.75V19ZM15.75 5V9.095C16.3936 9.26181 16.9635 9.6376 17.3704 10.1634C17.7773 10.6892 17.998 11.3352 17.998 12C17.998 12.6648 17.7773 13.3108 17.3704 13.8366C16.9635 14.3624 16.3936 14.7382 15.75 14.905V19C18.067 18.994 19.308 18.937 20.222 18.326C20.6589 18.0341 21.0341 17.6589 21.326 17.222C22 16.213 22 14.81 22 12C22 9.19 22 7.787 21.326 6.778C21.0341 6.34106 20.6589 5.96591 20.222 5.674C19.307 5.063 18.067 5.005 15.75 5Z" fill="#059669" />
            </svg>
        },
        {
            id: 'packaging',
            label: t(`review.tabs.packaging`),
            icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M17.578 4.432L15.578 3.382C13.822 2.461 12.944 2 12 2C11.056 2 10.178 2.46 8.422 3.382L8.101 3.551L17.024 8.65L21.04 6.64C20.394 5.908 19.352 5.361 17.578 4.43M21.748 7.964L17.75 9.964V13C17.75 13.1989 17.671 13.3897 17.5303 13.5303C17.3897 13.671 17.1989 13.75 17 13.75C16.8011 13.75 16.6103 13.671 16.4697 13.5303C16.329 13.3897 16.25 13.1989 16.25 13V10.714L12.75 12.464V21.904C13.468 21.725 14.285 21.297 15.578 20.618L17.578 19.568C19.729 18.439 20.805 17.875 21.403 16.86C22 15.846 22 14.583 22 12.06V11.943C22 10.05 22 8.866 21.748 7.964ZM11.25 21.904V12.464L2.252 7.964C2 8.866 2 10.05 2 11.941V12.058C2 14.583 2 15.846 2.597 16.86C3.195 17.875 4.271 18.44 6.422 19.569L8.422 20.618C9.715 21.297 10.532 21.725 11.25 21.904ZM2.96 6.641L12 11.161L15.411 9.456L6.525 4.378L6.422 4.432C4.649 5.362 3.606 5.909 2.96 6.642" fill="#BA8A61" />
            </svg>
        },
        {
            id: 'reserved',
            label: t(`review.tabs.content`),
            icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M20.27 16.265L20.975 12.185C21.0164 11.9458 21.005 11.7005 20.9417 11.4663C20.8784 11.232 20.7646 11.0144 20.6084 10.8286C20.4522 10.6429 20.2573 10.4935 20.0374 10.391C19.8174 10.2884 19.5777 10.2352 19.335 10.235H14.154C14.0331 10.235 13.9136 10.2087 13.8039 10.1579C13.6942 10.1071 13.5968 10.033 13.5186 9.94082C13.4404 9.84861 13.3832 9.74049 13.351 9.62395C13.3187 9.50741 13.3123 9.38525 13.332 9.26596L13.995 5.22096C14.1021 4.56416 14.0715 3.89227 13.905 3.24796C13.8332 2.98196 13.6955 2.73836 13.5046 2.53964C13.3137 2.34092 13.0759 2.19349 12.813 2.11096L12.668 2.06396C12.3401 1.95906 11.9846 1.98338 11.674 2.13196C11.334 2.29596 11.086 2.59496 10.994 2.94996L10.518 4.78396C10.3667 5.36767 10.1465 5.9313 9.86202 6.46296C9.44702 7.23996 8.80502 7.86296 8.13702 8.43796L6.69802 9.67796C6.49839 9.85047 6.34247 10.0678 6.24305 10.3122C6.14362 10.5566 6.10352 10.8211 6.12602 11.084L6.93802 20.477C6.97381 20.8924 7.16406 21.2793 7.47121 21.5612C7.77836 21.8432 8.18007 21.9997 8.59702 22H13.245C16.727 22 19.698 19.574 20.27 16.265Z" fill="#E8A411" />
                <path fillRule="evenodd" clipRule="evenodd" d="M2.96802 9.48497C3.16128 9.47652 3.35033 9.54307 3.49568 9.67072C3.64103 9.79837 3.73144 9.97724 3.74802 10.17L4.71802 21.406C4.73445 21.5733 4.7166 21.7422 4.66556 21.9024C4.61452 22.0626 4.53136 22.2107 4.42116 22.3377C4.31096 22.4646 4.17603 22.5678 4.02462 22.6409C3.87321 22.714 3.70849 22.7554 3.54052 22.7627C3.37255 22.77 3.20486 22.743 3.04769 22.6833C2.89052 22.6236 2.74717 22.5324 2.6264 22.4155C2.50562 22.2985 2.40996 22.1582 2.34524 22.003C2.28053 21.8478 2.24813 21.6811 2.25002 21.513V10.234C2.2501 10.0407 2.32482 9.85483 2.4586 9.71528C2.59238 9.57573 2.77488 9.49322 2.96802 9.48497Z" fill="#E8A411" />
            </svg>
        }
    ];

    const handleTabChange = (tabId: string) => {
        setTab(tabId);
        console.log('Tab changed to:', tabId);
    };

    const handleSubmit = () => {
        setIsOpen(false);
        handleOpenModal();
        console.log('Submit clicked');
    };

    const handleDownloadBill = () => {
        console.log('Download bill clicked');
    };



    const handleOpenModal = () => {
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
    };

    const handleNavigateToHome = () => {
        setIsModalOpen(false);
        // Add your navigation logic here
    };
    return (
        <MainLayout>
            <div className="flex flex-col bg-[#f7f8f9] py-[40px]">
                {/* Header */}
                <div className="flex flex-row gap-[34px] px-[24px] xl:px-[60px]">
                    <div className="flex flex-col w-full lg:w-[calc(100%-484px)] 2xl:min-w-[860px] shrink-0">
                        <div className="flex flex-col bg-[#E2F1F7] rounded-[14px] w-full">
                            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 px-4 lg:px-[30px] pt-[30px] pb-[18px] w-full ">
                                <div className="flex flex-col">
                                    <span className="text-[24px] font-bold text-main-color">{t('orders.delivered')}</span>
                                    <div className="flex flex-row items-center gap-[6px]">
                                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <g clipPath="url(#clip0_1922_3966)">
                                                <path className="fill-main-color" d="M15.5 3.5V4.5H0.5V3.5C0.499882 2.92367 0.698892 2.36501 1.06335 1.91855C1.4278 1.47209 1.93532 1.16527 2.5 1.05V1.5C2.5 1.775 2.725 2 3 2C3.275 2 3.5 1.775 3.5 1.5V1H5V1.5C5 1.775 5.225 2 5.5 2C5.775 2 6 1.775 6 1.5V1H7.5V1.5C7.5 1.775 7.725 2 8 2C8.275 2 8.5 1.775 8.5 1.5V1H10V1.5C10 1.775 10.225 2 10.5 2C10.775 2 11 1.775 11 1.5V1H12.5V1.5C12.5 1.775 12.725 2 13 2C13.275 2 13.5 1.775 13.5 1.5V1.05C14.0647 1.16527 14.5722 1.47209 14.9367 1.91855C15.3011 2.36501 15.5001 2.92367 15.5 3.5ZM8 0.5C7.725 0.5 7.5 0.725 7.5 1H8.5C8.5 0.725 8.275 0.5 8 0.5ZM3 0.5C2.725 0.5 2.5 0.725 2.5 1V1.05C2.66 1.015 2.83 1 3 1H3.5C3.5 0.725 3.275 0.5 3 0.5ZM5.5 0.5C5.225 0.5 5 0.725 5 1H6C6 0.725 5.775 0.5 5.5 0.5ZM10.5 0.5C10.225 0.5 10 0.725 10 1H11C11 0.725 10.775 0.5 10.5 0.5ZM13 0.5C12.725 0.5 12.5 0.725 12.5 1H13C13.17 1 13.34 1.015 13.5 1.05V1C13.5 0.725 13.275 0.5 13 0.5ZM15.5 12C15.5 13.935 13.935 15.5 12 15.5C10.065 15.5 8.5 13.935 8.5 12C8.5 10.065 10.065 8.5 12 8.5C13.935 8.5 15.5 10.065 15.5 12ZM13.5 12C13.5 11.725 13.275 11.5 13 11.5H12.5V10.5C12.5 10.225 12.275 10 12 10C11.725 10 11.5 10.225 11.5 10.5V12C11.5 12.275 11.725 12.5 12 12.5H13C13.275 12.5 13.5 12.275 13.5 12ZM15.5 5.5V9.18C15.08 8.65539 14.5473 8.23199 13.9414 7.94118C13.3356 7.65036 12.672 7.49958 12 7.5C9.52 7.5 7.5 9.52 7.5 12C7.49958 12.672 7.65036 13.3356 7.94118 13.9414C8.23199 14.5473 8.65539 15.08 9.18 15.5H3C1.62 15.5 0.5 14.38 0.5 13V5.5H15.5ZM4 13C4 12.725 3.775 12.5 3.5 12.5C3.225 12.5 3 12.725 3 13C3 13.275 3.225 13.5 3.5 13.5C3.775 13.5 4 13.275 4 13ZM4 10.5C4 10.225 3.775 10 3.5 10C3.225 10 3 10.225 3 10.5C3 10.775 3.225 11 3.5 11C3.775 11 4 10.775 4 10.5ZM4 8C4 7.725 3.775 7.5 3.5 7.5C3.225 7.5 3 7.725 3 8C3 8.275 3.225 8.5 3.5 8.5C3.775 8.5 4 8.275 4 8ZM7 13C7 12.725 6.775 12.5 6.5 12.5C6.225 12.5 6 12.725 6 13C6 13.275 6.225 13.5 6.5 13.5C6.775 13.5 7 13.275 7 13ZM7 10.5C7 10.225 6.775 10 6.5 10C6.225 10 6 10.225 6 10.5C6 10.775 6.225 11 6.5 11C6.775 11 7 10.775 7 10.5ZM7 8C7 7.725 6.775 7.5 6.5 7.5C6.225 7.5 6 7.725 6 8C6 8.275 6.225 8.5 6.5 8.5C6.775 8.5 7 8.275 7 8Z" fill="#027FBF" />
                                            </g>
                                            <defs>
                                                <clipPath id="clip0_1922_3966">
                                                    <rect width="16" height="16" fill="white" />
                                                </clipPath>
                                            </defs>
                                        </svg>
                                        <span className="text-[10px] font-light text-[#222222]">{t('orders.order_date')}</span>
                                        <span className="text-[12px] text-[#222222] font-bold">{t('orders.date')}</span>
                                    </div>
                                </div>
                                <button title='Open Popup' type='button' onClick={() => setIsOpen(!isOpen)} className="text-[14px]  font-bold text-[#FF743C] flex md:hidden flex-row items-center gap-2">
                                    <span>{t('write_review')}</span>
                                    <svg className={`${i18n.language === "en" ? "rotate-y-180" : ""}`} width="20" height="12" viewBox="0 0 20 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M19 6H1M1 6L5.92308 1M1 6L5.92308 11" stroke="#FF743C" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </button>
                                <div className="flex flex-row items-center w-fit rounded-[8px] border-[2px] h-[44px] border-main-color">
                                    <Link to={`/orders/${id}/details`} className={`text-[16px] flex items-center justify-center font-[400] rounded-s-[6px] rounded-e-[8px] h-full px-[26px] ${location.pathname.includes("/details") ? "text-white bg-main-color" : "text-[#222222]"}`}>
                                        {t('orders.order_log')}
                                    </Link>
                                    <Link to={`/orders/${id}/tracking`} className={`text-[16px] flex items-center justify-center font-[400] rounded-e-[6px] rounded-s-[8px] h-full px-[26px] ${location.pathname.includes("/tracking") || location.pathname.includes("/order-completed") ? "text-white bg-main-color" : "text-[#222222]"}`}>
                                        {t('orders.track_order')}
                                    </Link>
                                </div>
                            </div>
                            <div className="flex flex-row items-start px-[10px] md:px-[22px] py-[16px] md:py-[28px] bg-main-color rounded-[14px]">
                                <div className="mt-2 w-1 md:w-[8px] h-1 md:h-[8px] rounded-full bg-white shrink-0" />
                                <span className="text-[12px] md:text-[16px] text-white ms-2 max-w-[680px]">{t(`order_processing_message`)}</span>
                            </div>
                        </div>
                        <div className="hidden lg:flex flex-col">
                            <h1 className="text-[16px] font-bold text-black mb-2 leading-[42px]">{t(`review.title`)}</h1>
                            <ReviewComponent
                                tabs={customTabs}
                                onTabChange={handleTabChange}
                                onSubmit={handleSubmit}
                                onDownloadBill={handleDownloadBill}
                            />
                        </div>
                        <div className=" relative bg-white rounded-[16px] mt-4 flex lg:hidden flex-col items-center shrink-0 w-full lg:w-[450px] lg:max-w-[450px] pt-[54px] px-[24px] pb-[24px] shadow-[0px_0px_44px_0px_rgba(0,0,0,0.10)]">
                            <div className="w-full h-[200px] absolute top-0 start-0" >
                                <div className="w-full h-full relative bg-gradient-to-bl from-main-color overflow-hidden to-second-color rounded-t-[16px]">
                                    <div className="bg-black/10 w-[800px] h-[600px] rounded-full absolute top-[-380px] start-10 rotate-12 " />
                                </div>
                            </div>
                            <span className="font-bold text-center text-[28px] text-[#FFFFFF] relative z-2">{t('success.deliveryTitle')}</span>
                            <div className="flex flex-col bg-white relative z-2 items-center pt-[51px] px-[50px] pb-[40px] mt-10 rounded-[12px] shadow-[0px_0px_44px_0px_rgba(0,0,0,0.10)]">
                                <img src="/images/new/successOrder.png" alt="Bag" className="w-[195px] h-[196px] relative z-2 " />
                                <span className="text-[15px] text-[#A1A1A1] text-center mt-[24px]">{t('success.deliveryDescription')}</span>
                                <button className="px-[24px] font-medium text-[14px] text-white rounded-full flex items-center h-[36px] bg-main-color mt-6">{t('success.reorderButton')}</button>
                            </div>
                        </div>
                    </div>
                    <div className=" relative bg-white rounded-[16px] hidden lg:flex flex-col items-center shrink-0 w-full lg:w-[450px] lg:max-w-[450px] pt-[54px] px-[24px] pb-[24px] shadow-[0px_0px_44px_0px_rgba(0,0,0,0.10)]">
                        <div className="w-full h-[200px] absolute top-0 start-0" >
                            <div className="w-full h-full relative bg-gradient-to-bl from-main-color overflow-hidden to-second-color rounded-t-[16px]">
                                <div className="bg-black/10 w-[800px] h-[600px] rounded-full absolute top-[-380px] start-10 rotate-12 " />
                            </div>
                        </div>
                        <span className="font-bold text-center text-[28px] text-[#FFFFFF] relative z-2">{t('success.deliveryTitle')}</span>
                        <div className="flex flex-col bg-white relative z-2 items-center pt-[51px] px-[50px] pb-[40px] mt-10 rounded-[12px] shadow-[0px_0px_44px_0px_rgba(0,0,0,0.10)]">
                            <img src="/images/new/successOrder.png" alt="Bag" className="w-[195px] h-[196px] relative z-2 " />
                            <span className="text-[15px] text-[#A1A1A1] text-center mt-[24px]">{t('success.deliveryDescription')}</span>
                            <button className="px-[24px] font-medium text-[14px] text-white rounded-full flex items-center h-[36px] bg-main-color mt-6">{t('success.reorderButton')}</button>
                        </div>
                    </div>
                </div>
                <RatePopUp
                    isOpen={isOpen}
                    setIsOpen={setIsOpen}
                    customTabs={customTabs}
                    handleTabChange={handleTabChange}
                    handleSubmit={handleSubmit}
                    handleDownloadBill={handleDownloadBill}
                />
                <SuccessModal
                    isOpen={isModalOpen}
                    onClose={handleCloseModal}
                    onNavigateToHome={handleNavigateToHome}
                    title={t(`modal.thankYouTitle`)}
                    description={t(`modal.thankYouDescription`)}
                    buttonText={t(`modal.homeButton`)}
                />
            </div>
        </MainLayout>
    )
}
