import BottomNavbar from "./components/bottomNavbar";
import TopNavbar from "./components/topNavbar";

export default function Navbar() {
    return (
        <div className="flex flex-col  z-[100]">
            <TopNavbar />
            <BottomNavbar />
        </div>
    )
}
