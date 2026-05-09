import { useDispatch, useSelector } from 'react-redux'
import { type AppDispatch, type RootState } from '../../utils/redux/store'
import { useCallback, useEffect, useRef } from 'react';
import { setIsLogOut } from '../../utils/redux/slices/addressDialog';
import { motion } from "framer-motion";
import { useTranslation } from 'react-i18next';
import { HttpMethod, useApi } from '../../utils/hooks/useApi';
import { clearToken, setToken } from '../../utils/redux/slices/tokenSlice';
import { notifyGuest } from '../../utils/hooks/useNotifications';
import { disconnectEcho } from '../../utils/typeScriptReverb/redux/echoThunks';

export default function LogOutDialog() {
    const popupRef = useRef<HTMLDivElement>(null);
    const isOpen = useSelector((state: RootState) => state.addressDialogSlice.isLogOut);
    const dispatch = useDispatch<AppDispatch>()
    const { t } = useTranslation()
    const handleClickOutside = useCallback(
        (event: MouseEvent) => {
            if (popupRef.current && !popupRef.current.contains(event.target as Node)) {
                dispatch(setIsLogOut(false));
            }
        },
        [dispatch]
    );
    useEffect(() => {
        if (isOpen) {
            document.addEventListener("mousedown", handleClickOutside);
        }
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [isOpen, handleClickOutside]);


    useEffect(() => {
        if (isOpen) {
            document.body.classList.add("no-scroll");
        } else {
            document.body.classList.remove("no-scroll");
        }

        return () => document.body.classList.remove("no-scroll");
    }, [isOpen])


    const { fetchData } = useApi({
        endPoint: "auth/logout",
        method: HttpMethod.GET,
        navigateTo: '/'
    })
    const handleLogOut = async () => {
        // logOutNotificationUser();
        const res = await fetchData();
        if (res && res.status === 200) {
            localStorage.removeItem('user');
            localStorage.removeItem('encryptedToken');
            dispatch(disconnectEcho());
            dispatch(setToken(null))
            dispatch(setIsLogOut(false))
            dispatch(clearToken())
            notifyGuest();
            // echo.leave('vendorx-test-private');
        }
    }
    if (!isOpen) return null;
    return (
        <div className="fixed inset-0 flex items-center  max-w-screen  my-container justify-center bg-black/30 backdrop-blur-sm z-[1000000000000]">
            <motion.div

                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.5 }}
                className={`relative z-[4]  lg:backdrop-blur-[50px] overflow-y-auto  h-screen w-[90%] lg:w-screen my-container overflow-hidden 
                    bg-transparent pb-[60px] xl:pb-[32px] flex flex-col justify-center items-center`}
            >
                <div ref={popupRef} className="w-[359px] h-[161px] flex flex-col  bg-[#FFFFFF] rounded-[24px]  relative overflow-hidden z-[3] p-[18px]">
                    <img src="/images/backgrounds/logoutBg.png" alt="Background" className='w-full h-full object-cover absolute top-0 left-0 z-[1]' />
                    <div className='bg-main-color  shrink-0 h-[76px] w-full mb-[16px] flex flex-col items-center justify-center relative z-[4] rounded-[15px]'>
                        <svg className='absolute top-[11px] end-[12px] cursor-pointer z-[4]' onClick={() => {
                            dispatch(setIsLogOut(false))
                        }} width="18" height="19" viewBox="0 0 18 19" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <rect y="0.5" width="18" height="18" rx="9" fill="white" fillOpacity="0.2" />
                            <rect x="6" y="5.5" width="9" height="2" transform="rotate(45 6 5.5)" fill="white" />
                            <rect x="5" y="12.5" width="9" height="2" transform="rotate(-45 5 12.5)" fill="white" />
                        </svg>
                        <div className="w-[802px] h-[553px] bg-[#fff]/10 absolute circleSettingProfile2 -top-32 -end-108 z-3 rotate-[30deg]" />
                        <span className='font-bold text-[15px] text-[#FFFFFF]'>{t(`log_out`)}</span>
                        <span className='text-[11px] text-white font-[400]'>{t(`reminder_message`)}</span>
                    </div>
                    <div className='grid grid-cols-2 gap-[16px] relative z-[5] h-[44px] shrink-0'>
                        <button type='button' onClick={() => dispatch(setIsLogOut(false))} className='w-full h-full rounded-full relative z-[5] flex items-center border-[0.75px] border-[#E0E0E0] justify-center text-[#666666] font-bold text-[12px] bg-white shadow-[0px_3.75px_11.25px_0px_rgba(255,107,107,0.30)]'>{t(`cancel_button`)}</button>
                        <button type='button' onClick={handleLogOut} className='w-full h-full rounded-full relative z-[10] flex items-center justify-center text-white font-bold text-[12px] bg-main-color shadow-[0px_3.75px_11.25px_0px_rgba(255,107,107,0.30)]'>{t(`confirm_button`)} </button>
                    </div>
                </div>
            </motion.div>
        </div>
    )
}
