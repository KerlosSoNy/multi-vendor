import DarkModeToggle from "./darkButton";
import LanguageSwitcher from "./languageDropdown";
import { useTranslation } from "react-i18next";
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import { setIsLogOut } from "../../../utils/redux/slices/addressDialog";
import type { RootState } from "../../../utils/redux/store";
import Notifications from "./notifications";

export default function TopNavbar() {
    const { t } = useTranslation();
    const dispatch = useDispatch();
    const [menu, setMenu] = useState(false);
    const menuRef = useRef<HTMLDivElement>(null);
    const user: any = useSelector((state: RootState) => state.userSlice.user)
    const Token = useSelector((state: RootState) => state?.tokenSlice.token)
    const WebDetails = useSelector((state: RootState) => state?.webDetails?.details)
    const [data, setData] = useState<any>(null)


    const handleClickOutside = (event: MouseEvent) => {
        if (menuRef.current && !menuRef.current.contains(event.target as Node) && (event.target as HTMLElement).id !== 'langButton') {
            setMenu(false);
        }
    };
    useEffect(() => {
        if (localStorage.getItem('user')) setData(JSON.parse(localStorage.getItem('user') || ''))
    }, [])

    useEffect(() => {
        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);
    return (
        <div className="flex flex-row justify-between h-[80px] p-4 items-center border-b-[1px] border-[#000]/10 bg-white dark:bg-black">
            <img src={WebDetails?.platform_logo || "/images/logos/vendorX.png"} alt={WebDetails?.platform_name} className="w-[143px] h-[50px] " />
            <div className="flex flex-row gap-[12px] items-center">
                <LanguageSwitcher />
                {(Token && Token !== 'null') && <Notifications />}
                {(Token && Token !== 'null') &&
                    <Link to={'/favorite'} className="rounded-full border-[1px] border-red-200 w-[44px] h-[44px] flex items-center justify-center">
                        <svg className={`${window.location.pathname === '/favorite' ? 'fill-red-500' : ''}`} width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M12.62 20.81C12.28 20.93 11.72 20.93 11.38 20.81C8.48 19.82 2 15.69 2 8.69001C2 5.60001 4.49 3.10001 7.56 3.10001C9.38 3.10001 10.99 3.98001 12 5.34001C13.01 3.98001 14.63 3.10001 16.44 3.10001C19.51 3.10001 22 5.60001 22 8.69001C22 15.69 15.52 19.82 12.62 20.81Z" stroke="#FB3748" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </Link>
                }
                <Link to={'/cart'} className="rounded-full border-[1px] border-second-color w-[44px] h-[44px] flex items-center justify-center">
                    <img src="/images/icons/Bag.png" alt="Bag Icon" className="w-6 h-6" />
                </Link>
                <DarkModeToggle />
                {(Token && Token !== 'null') ?
                    <div className="relative z-10" ref={menuRef}>
                        <button
                            id="langButton"
                            onClick={() => setMenu(!menu)}
                            className="bg-[#EFF2F9] rounded-full h-[41px] py-[6.5px] px-2.5 flex flex-row items-center"
                        >
                            <span className="bg-gradient-to-br from-second-color to-third-color w-[28px] h-[28px] rounded-full font-bold text-[18px] flex items-start justify-center text-white">
                                {user?.full_name?.charAt(0) || data?.full_name?.charAt(0)}
                            </span>
                            <span className="font-bold text-[14px] text-[#2D3436] mx-2">{user?.full_name || data?.full_name || "Loading"}</span>
                            <svg className={`${menu ? "rotate-180" : ""} duration-500 transition-all`} width="25" height="24" viewBox="0 0 25 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path fillRule="evenodd" clipRule="evenodd" d="M13.207 15.707C13.0195 15.8944 12.7652 15.9998 12.5 15.9998C12.2348 15.9998 11.9805 15.8944 11.793 15.707L6.136 10.05C6.04049 9.95772 5.96431 9.84738 5.9119 9.72537C5.85949 9.60337 5.8319 9.47215 5.83075 9.33937C5.8296 9.20659 5.8549 9.07491 5.90518 8.95202C5.95546 8.82912 6.02971 8.71747 6.1236 8.62357C6.2175 8.52968 6.32915 8.45543 6.45205 8.40515C6.57494 8.35487 6.70662 8.32957 6.8394 8.33072C6.97218 8.33187 7.1034 8.35946 7.2254 8.41187C7.34741 8.46428 7.45775 8.54046 7.55 8.63597L12.5 13.586L17.45 8.63597C17.6386 8.45381 17.8912 8.35302 18.1534 8.35529C18.4156 8.35757 18.6664 8.46274 18.8518 8.64815C19.0372 8.83356 19.1424 9.08437 19.1447 9.34657C19.147 9.60876 19.0462 9.86137 18.864 10.05L13.207 15.707Z" fill="#828282" />
                            </svg>
                        </button>
                        <ul className={`absolute left-0 w-full mt-2 bg-white rounded-md shadow-md transition-max-height duration-300 overflow-hidden ${menu ? 'max-h-40' : 'max-h-0'}`}>
                            <li className="px-4 py-2 cursor-pointer w-full flex hover:bg-gray-100">
                                <Link to="/settings" className="w-full h-full">Settings</Link>
                            </li>
                            <li onClick={() => dispatch(setIsLogOut(true))} className="px-4 py-2 cursor-pointer hover:bg-gray-100">Log Out</li>
                        </ul>
                    </div> :
                    <>
                        <Link to={'/login'} className="flex items-center justify-center text-center shadow text-[15px] font-bold text-neutral-1000 gap-[5px] rounded-full border-[1px] border-main-color h-[42px] min-w-[140px]">
                            {t('nav.login')}
                        </Link>
                        <Link to={'/sign-up'} className="flex items-center justify-center text-center shadow text-[15px] font-bold text-white gap-[5px] rounded-full bg-main-color h-[42px] min-w-[140px]">
                            {/* SVG Content */}
                            {t('nav.signUp')}
                        </Link>
                    </>
                }
            </div>
        </div>
    );
}