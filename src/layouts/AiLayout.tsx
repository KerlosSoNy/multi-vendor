import { useTranslation } from "react-i18next";
import NewNav from "../components/newNav/newNav";
import Toast from "../components/toast/toast";
import LogOutDialog from "../components/logoutDialog/LogOutDialog";
import AiFooter from "../components/chat/footer";
import SideMenu from "../components/chat/sideMenu";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "../utils/redux/store";
import { Link } from "react-router";
import { setChatMenuPopup, setChatRatePopup } from "../utils/redux/slices/chatRateSlice";
import { useEffect, useState } from "react";
import axiosInstance from "../utils/axios/axsionInstance";
import RatePopup from "../components/chat/chat/ratePopup";
import { useAppSelector } from "../utils/redux/hook/hooks";

export default function AiLayout({ children, error }: { children: React.ReactNode, error?: string }) {
    const { i18n } = useTranslation();
    const isOpen = useSelector((state: RootState) => state.rateChat.chatMenu);
    const isRate = useAppSelector(state => state.rateChat.chatRate)

    const isChatBody = useSelector((state: RootState) => state.rateChat.chatBody);
    const dispatch = useDispatch<AppDispatch>();
    const Token = useSelector((state: RootState) => state?.tokenSlice.token)
    const [oldChats, setOldChats] = useState<any[]>([]);
    const [refreshKey, setRefreshKey] = useState(0);

    useEffect(() => {
        if (!isRate && Token) {
            axiosInstance.post(`/${import.meta.env.VITE_API_APP_TYPE}/${import.meta.env.VITE_API_VERSION}/ai-search/chat/list`).then((response) => {
                setOldChats(response.data.data);
                setRefreshKey(prev => prev + 1);
            }).catch((error) => {
                console.error("Failed to fetch old chat history:", error);
            })
        }
    }, [isRate])
    return (
        <div className={`flex flex-col max-w-screen relative ${i18n.language === "ar" ? "!font-neo" : "font-poppins"} min-h-screen overflow-y-visible !overflow-x-hidden bg-[#F7F8F9]`}>
            <div className='absolute w-[533.92px] h-[447.2px] bg-[#FF743C]/50 blur-[204px] -top-[57px] -right-[163px] z-3' />
            <div className='absolute w-[533.92px] h-[447.2px] bg-[#027FBF]/50 blur-[204px] -top-[349px] -right-[163px] z-3' />
            <div className='absolute w-[352.92px] h-[345.2px] bg-[#027FBF]/50 blur-[204px] -top-[103px] right-[362px] z-3' />
            <div className='absolute w-[583px] h-[537px] bg-[#027FBF]/60 blur-[204px] bottom-[0px] left-[-91px] z-1 opacity-50' />
            <img
                src="/images/new/backgrounds/linesReview.png"
                alt="Background"
                className="absolute top-0 left-0 "
            />
            {Token && <SideMenu key={refreshKey} error={error} oldChats={oldChats} />}
            <NewNav />
            <div className={`h-[calc(100vh-165px)] lg:h-[calc(100vh-190px)] relative flex flex-col transition-all duration-300 ${isChatBody ? "items-center justify-center" : "items-center justify-center"} w-full overflow-hidden`}>
                <div className={`absolute top-4  ps-4 md:ps-6 pe-4 md:pe-[34px] z-100000  left-0 w-full h-fit  flex-row items-center justify-between ${isChatBody ? "flex xl:hidden" : "flex lg:hidden"}`}>
                    <button title="Open and close Menu" type="button"
                        onClick={() => dispatch(setChatMenuPopup(!isOpen))}
                        className="w-[34px] h-[34px] rounded-[8px] flex items-center justify-center bg-white/50 backdrop-blur-2xl">
                        <div className={`transition-transform duration-300 ${isOpen ? "rotate-180" : "rotate-0"}`}>
                            {!isOpen ? (
                                <svg width="18" height="8" viewBox="0 0 18 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M1.26948 0H7.61688C7.95357 0 8.27647 0.132175 8.51454 0.367448C8.75261 0.602721 8.88636 0.921819 8.88636 1.25455C8.88636 1.58727 8.75261 1.90637 8.51454 2.14164C8.27647 2.37692 7.95357 2.50909 7.61688 2.50909H1.26948C0.932793 2.50909 0.609896 2.37692 0.371822 2.14164C0.133748 1.90637 0 1.58727 0 1.25455C0 0.921819 0.133748 0.602721 0.371822 0.367448C0.609896 0.132175 0.932793 0 1.26948 0ZM1.26948 5.01818H16.5032C16.8399 5.01818 17.1628 5.15036 17.4009 5.38563C17.639 5.6209 17.7727 5.94 17.7727 6.27273C17.7727 6.60545 17.639 6.92455 17.4009 7.15982C17.1628 7.3951 16.8399 7.52727 16.5032 7.52727H1.26948C0.932793 7.52727 0.609896 7.3951 0.371822 7.15982C0.133748 6.92455 0 6.60545 0 6.27273C0 5.94 0.133748 5.6209 0.371822 5.38563C0.609896 5.15036 0.932793 5.01818 1.26948 5.01818Z" fill="black" />
                                </svg>
                            ) : (
                                <svg width="13" height="13" viewBox="0 0 13 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M2.29971 0.772386L11.5682 10.041C11.773 10.2459 11.889 10.5227 11.8907 10.8107C11.8924 11.0987 11.7797 11.3743 11.5772 11.5767C11.3748 11.7791 11.0993 11.8919 10.8113 11.8902C10.5233 11.8885 10.2464 11.7725 10.0416 11.5676L0.773147 2.29898C0.568302 2.09413 0.452263 1.81726 0.450559 1.52926C0.448855 1.24126 0.561625 0.965738 0.76406 0.763299C0.966496 0.560859 1.24201 0.448088 1.53001 0.449792C1.818 0.451496 2.09487 0.567536 2.29971 0.772386Z" fill="black" />
                                    <path d="M10.0421 0.772386L0.77364 10.041C0.568794 10.2459 0.452756 10.5227 0.451052 10.8107C0.449347 11.0987 0.562118 11.3743 0.764553 11.5767C0.966989 11.7791 1.24251 11.8919 1.5305 11.8902C1.81849 11.8885 2.09536 11.7725 2.30021 11.5676L11.5686 2.29898C11.7735 2.09413 11.8895 1.81726 11.8912 1.52926C11.8929 1.24126 11.7802 0.965738 11.5777 0.763299C11.3753 0.560859 11.0998 0.448088 10.8118 0.449792C10.5238 0.451496 10.2469 0.567536 10.0421 0.772386Z" fill="black" />
                                </svg>
                            )}
                        </div>
                    </button>

                    <Link
                        to="/ai-chat"
                        className={`
                        p-2 rounded-lg
                        w-[34px] h-[34px] bg-white/50 backdrop-blur-3xl flex items-center justify-center
                        transition-all duration-300 ease-out
                        hover:bg-black/5 active:bg-black/10
                        hover:scale-110 active:scale-95
                    `}
                    >
                        <svg
                            className="transition-transform duration-300 hover:rotate-90"
                            width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"
                        >
                            <path d="M12.75 9C12.75 8.80109 12.671 8.61032 12.5303 8.46967C12.3897 8.32902 12.1989 8.25 12 8.25C11.8011 8.25 11.6103 8.32902 11.4697 8.46967C11.329 8.61032 11.25 8.80109 11.25 9V11.25H9C8.80109 11.25 8.61032 11.329 8.46967 11.4697C8.32902 11.6103 8.25 11.8011 8.25 12C8.25 12.1989 8.32902 12.3897 8.46967 12.5303C8.61032 12.671 8.80109 12.75 9 12.75H11.25V15C11.25 15.1989 11.329 15.3897 11.4697 15.5303C11.6103 15.671 11.8011 15.75 12 15.75C12.1989 15.75 12.3897 15.671 12.5303 15.5303C12.671 15.3897 12.75 15.1989 12.75 15V12.75H15C15.1989 12.75 15.3897 12.671 15.5303 12.5303C15.671 12.3897 15.75 12.1989 15.75 12C15.75 11.8011 15.671 11.6103 15.5303 11.4697C15.3897 11.329 15.1989 11.25 15 11.25H12.75V9Z" fill="black" />
                            <path fillRule="evenodd" clipRule="evenodd" d="M12.057 1.25H11.943C9.634 1.25 7.825 1.25 6.413 1.44C4.969 1.634 3.829 2.04 2.934 2.934C2.039 3.829 1.634 4.969 1.44 6.414C1.25 7.825 1.25 9.634 1.25 11.943V12.057C1.25 14.366 1.25 16.175 1.44 17.587C1.634 19.031 2.04 20.171 2.934 21.066C3.829 21.961 4.969 22.366 6.414 22.56C7.825 22.75 9.634 22.75 11.943 22.75H12.057C14.366 22.75 16.175 22.75 17.587 22.56C19.031 22.366 20.171 21.96 21.066 21.066C21.961 20.171 22.366 19.031 22.56 17.586C22.75 16.175 22.75 14.366 22.75 12.057V11.943C22.75 9.634 22.75 7.825 22.56 6.413C22.366 4.969 21.96 3.829 21.066 2.934C20.171 2.039 19.031 1.634 17.586 1.44C16.175 1.25 14.366 1.25 12.057 1.25ZM3.995 3.995C4.565 3.425 5.335 3.098 6.614 2.926C7.914 2.752 9.622 2.75 12 2.75C14.378 2.75 16.086 2.752 17.386 2.926C18.665 3.098 19.436 3.426 20.006 3.995C20.575 4.565 20.902 5.335 21.074 6.614C21.248 7.914 21.25 9.622 21.25 12C21.25 14.378 21.248 16.086 21.074 17.386C20.902 18.665 20.574 19.436 20.005 20.006C19.435 20.575 18.665 20.902 17.386 21.074C16.086 21.248 14.378 21.25 12 21.25C9.622 21.25 7.914 21.248 6.614 21.074C5.335 20.902 4.564 20.574 3.994 20.005C3.425 19.435 3.098 18.665 2.926 17.386C2.752 16.086 2.75 14.378 2.75 12C2.75 9.622 2.752 7.914 2.926 6.614C3.098 5.335 3.426 4.565 3.995 3.995Z" fill="black" />
                        </svg>
                    </Link>
                </div>
                <div className={`flex-1 min-h-0 relative flex flex-col transition-all duration-300 pb-5 ${isChatBody ? "items-center justify-center" : "items-center justify-center"} w-full`}>
                    {children}
                </div>
            </div>
            <AiFooter />
            <Toast />
            <LogOutDialog />
            <RatePopup isOpen={isRate} handleClose={() => {
                dispatch(setChatRatePopup(false))
            }} />
        </div >
    )
}
