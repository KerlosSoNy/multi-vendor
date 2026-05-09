import { useTranslation } from "react-i18next";
import { Link } from "react-router";


export default function NewStore() {
    const { t, i18n } = useTranslation()
    return (
        <div className="flex felx-row items-center justify-center h-[625px] gap-[80px] w-full relative py-[68px]">
            <img src="https://images.unsplash.com/photo-1528698827591-e19ccd7bc23d?q=80&w=1752&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="Background" className="w-full h-full absolute top-0 left-0" />
            <img src="/images/backgrounds/lolies.png" alt="Background" className="w-full h-full absolute top-0 left-0 z-3" />
            <div className="w-full h-full absolute top-0 left-0 bg-gradient-to-tr from-[#000000]/20 to-[50%] to-main-color" />
            <div className="flex flex-col items-center justify-center relative z-4">
                <span className="font-bold text-white text-[20px] px-2.5 flex items-center justify-center bg-white/15 rounded-[15px] h-[56px]">{t(`new_store_with_us`)}</span>
                <span className={`font-extrabold text-white -rotate-3 mt-2 ${i18n?.language === 'ar' ? ' text-[96px] ' : ' text-[76px] '} text-center max-w-[590px]`}>{t(`welcome_new_store`)}</span>
                <span className="text-[96px] font-extrabold text-main-color h-[92px] flex items-center justify-center rounded-[10px] -rotate-3 mt-3 bg-white px-[65px]">ZARA</span>
                <button className="h-[70px] relative px-[42px] mt-6 flex items-center justify-center text-[24px] font-bold text-main-color">
                    <img src="/images/backgrounds/buttonBg.png" alt="Background" className="absolute top-0 left-0 w-full h-full" />
                    <Link to={`/store/1`} className="z-3 relative">{t(`explore_store_now`)}</Link>
                </button>
            </div>
            <div className="relative h-full w-fit flex items-center justify-center z-4">
                {/* <img src="/images/backgrounds/cards.png" alt="Background"  />
                 */}
                <svg className="absolute top-1/2 -translate-y-1/2 left-1/2 -translate-x-1/2 " width="379" height="400" viewBox="0 0 379 400" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path className="fill-second-color" d="M151.613 5.29214L302.351 12.4414C318.639 13.2139 330.821 27.6849 328.805 43.8653L289.231 361.415C287.525 375.104 276.103 385.512 262.315 385.944L75.0656 391.803C56.7151 392.377 42.7899 375.435 46.9079 357.544L122.993 26.9851C126.032 13.7851 138.083 4.65042 151.613 5.29214Z" />
                    <path d="M221.082 2.41485L360.716 59.6314C375.805 65.8139 382.439 83.5304 375.123 98.103L231.549 384.098C225.36 396.426 211.114 402.41 197.978 398.199L19.5872 341.014C2.10489 335.41 -5.34469 314.78 4.52367 299.3L186.854 13.2731C194.135 1.85139 208.548 -2.72092 221.082 2.41485Z" fill="white" />
                </svg>

                <img src="/images/backgrounds/zara.png" alt="Logo" className="w-[470px] h-[270px] rounded-[16px] z-2" />
            </div>
        </div>
    )
}
