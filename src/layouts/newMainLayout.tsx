import { useEffect, type ReactNode } from "react";
import { useLocation } from "react-router";
import Toast from "../components/toast/toast";
import LogOutDialog from "../components/logoutDialog/LogOutDialog";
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

export default function NewMainLayout({ children }: { children: React.ReactNode }) {
    const { i18n } = useTranslation();
    return (
        <ScrollToTopWrapper>
            <div className={`flex flex-col max-w-screen ${i18n.language === "ar" ? "!font-ibmArabic" : "font-poppins"} min-h-screen overflow-hidden bg-[#F7F8F9]`}>
                <NewNav />
                <div className="min-h-[60vh]">
                    {children}
                </div>
                {/* <NewFooter /> */}
                <V2Footer />
                <Toast />
                <LogOutDialog />
            </div>
        </ScrollToTopWrapper>
    )
}
