import { Link, useLocation } from "react-router";

const SidebarItem = ({ to, icon, label }: { to: string; icon: React.ReactNode; label: string }) => {
    const location = useLocation();
    const isActive = location.pathname === to;

    return (
        <Link
            to={to}
            title={label}
            aria-label={label}
            className={`flex items-center gap-2 p-2 rounded-[8px] ${isActive ? 'bg-main-color text-white' : 'text-[#404553]'
                }`}
        >
            <div className="w-[32px] h-[32px] flex items-center justify-center rounded-full bg-[#ffe2d9]">
                {icon}
            </div>
            <span className="text-[16px] font-[400]">{label}</span>
        </Link>
    );
};

export default SidebarItem;