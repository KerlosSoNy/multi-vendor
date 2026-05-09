import { useEffect, type ReactNode } from "react";
import LogOutDialog from "../components/logoutDialog/LogOutDialog";
import Toast from "../components/toast/toast";
import { useLocation } from "react-router";
import NewNav from "../components/newNav/newNav";
import { useTranslation } from "react-i18next";
import V2Footer from "../components/v2Footer/v2Footer";

type ScrollToTopProps = {
    children: ReactNode;
};

export function ScrollToTopWrapper({ children }: ScrollToTopProps) {
    const location = useLocation();

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [location.pathname]);

    return <>{children}</>;
}


export default function MainLayout({ children }: { children: React.ReactNode }) {
    const { i18n } = useTranslation();

    return (
        <ScrollToTopWrapper>
            <div className={`flex flex-col max-w-screen relative ${i18n.language === "ar" ? "!font-ibmArabic" : "font-poppins"} min-h-screen max-w-full overflow-hidden bg-[#F7F8F9]`}>
                <NewNav />
                <div className="min-h-[60vh] ">
                    {children}
                </div>
                <V2Footer />
                <Toast />
                <LogOutDialog />
            </div>
        </ScrollToTopWrapper>
    )
}
