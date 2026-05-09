import { useTranslation } from "react-i18next";
import NewTopSection from "./topSection";
import { Link, useNavigate } from "react-router";
import NewLanguageSwitcher from "./newLanguageDropdown";
// import NewDarkModeToggle from "./newToggleDarkMode";
import { useDispatch, useSelector } from "react-redux";
import { type AppDispatch, type RootState } from "../../utils/redux/store";
import { useEffect, useRef, useState } from "react";
import { setIsLogOut } from "../../utils/redux/slices/addressDialog";
import { useDebounce } from "../../utils/hooks/useDebounce";
import axiosInstance from "../../utils/axios/axsionInstance";
import MobileMenu from "./mobileMenu";

export default function NewNav() {
    const Token = useSelector((state: RootState) => state?.tokenSlice.token)
    const user: any = useSelector((state: RootState) => state.userSlice.user)
    const [data, setData] = useState<any>(null)
    const [menu, setMenu] = useState(false);
    const menuRef = useRef<HTMLDivElement>(null);
    const { t } = useTranslation()
    const dispatch = useDispatch<AppDispatch>();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");
    const [searchResults, setSearchResults] = useState<any[]>([]);
    const [isSearching, setIsSearching] = useState(false);
    const searchInputRef = useRef<HTMLInputElement>(null);
    const searchContainerRef = useRef<HTMLDivElement>(null);
    const [markets, setMarkets] = useState([])
    const debouncedSearchQuery = useDebounce(searchQuery, 500);
    const navigate = useNavigate();
    const links = [{
        link: '/',
        name: 'nav.home'
    },
    // {
    //     link: '/new-home',
    //     name: 'nav.newHome'
    // },
    {
        link: '/contact-us',
        name: 'nav.contactUs'
    },
    {
        link: '/categories',
        name: 'nav.categories'
    },
    {
        link: '/ai-chat',
        name: 'nav.ai_chat'
    },
    {
        link: '/faqs',
        name: 'nav.faq'
    }
    ];


    const isLinkActive = (linkHref: string) => {
        if (linkHref === '/' && window.location.pathname === '/') {
            return true;
        } else {
            if (window.location.pathname.includes(linkHref) && linkHref !== '/') {
                return true;
            } else {
                return false;
            }
        }
    };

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

    const searchProducts = async (query: string) => {
        setIsSearching(true);
        try {
            const response: any = await axiosInstance.get(`/${import.meta.env.VITE_API_APP_TYPE}/${import.meta.env.VITE_API_VERSION}/search?query=${query}`);
            const data: any = response.data;
            setSearchResults(data?.data.products || []);
            setMarkets(data?.data.markets || []);
        } catch (error) {
            setSearchResults([]);
            return error
        } finally {
            setIsSearching(false);
        }
    };

    useEffect(() => {
        if (debouncedSearchQuery) {
            searchProducts(debouncedSearchQuery);
        } else {
            setSearchResults([]);
        }
    }, [debouncedSearchQuery]);
    useEffect(() => {
        if (isSearchOpen && searchInputRef.current) {
            searchInputRef.current.focus();
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
    }, [isSearchOpen]);

    useEffect(() => {
        if (isMobileMenuOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isMobileMenuOpen]);

    const toggleMobileMenu = () => {
        setIsMobileMenuOpen(!isMobileMenuOpen);
        setIsSearchOpen(false);
    };

    const toggleSearch = () => {
        setIsSearchOpen(!isSearchOpen);
        setIsMobileMenuOpen(false);
        if (!isSearchOpen) {
            setSearchQuery("");
            setSearchResults([]);
        }
    };

    const handleProductClick = (element: any, type: string) => {
        setIsSearchOpen(false);
        setSearchQuery("");
        setSearchResults([]);
        if (type === 'market') {
            navigate(`/store/${element?.slug}`);
        } else {
            navigate(`/product/${element?.id}`);
        }
    };

    const handleSearchSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // if (searchQuery.trim()) {
        //     navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
        //     setIsSearchOpen(false);
        //     setSearchQuery("");
        //     setSearchResults([]);
        // }
    };
    return (
        <div className="flex flex-col w-full lg:mx-[24px] lg:w-[calc(100%-48px)] lg:mt-[24px] relative z-[10000000]">
            <NewTopSection toggleSearch={toggleSearch} isMobileMenuOpen={isMobileMenuOpen} toggleMobileMenu={toggleMobileMenu} />

            <div className="h-[54px] flex flex-row items-center justify-between lg:rounded-b-[10px] bg-gradient-to-r from-main-color to-second-color ps-[10px] lg:ps-[36px] pe-2 md:pe-[20px] lg:pe-[26px]">
                <div className="flex flex-row items-center w-full justify-between md:w-fit md:justify-start">
                    <NewLanguageSwitcher />
                    {/* <NewDarkModeToggle /> */}
                </div>

                <div className="hidden md:flex flex-row items-center justify-center gap-5 xl:gap-[30px] absolute left-1/2 -translate-x-1/2 ">
                    {
                        links.map((link, index) => (
                            <Link key={index} to={link.link} className={`text-[#FFFFFF]/60 font-medium text-[12px] xl:text-[16px] ${isLinkActive(link.link) ? '!text-[#FFFFFF]' : ''}`}>{t(`${link.name}`)}</Link>
                        ))
                    }
                </div>
                <div className="hidden md:block">
                    {(Token && Token !== 'null') ?
                        <div className="relative z-10" ref={menuRef}>
                            <button
                                id="langButton"
                                onClick={() => setMenu(!menu)}
                                className="bg-[#EFF2F9] rounded-full h-[35px] lg:h-[41px] py-[6.5px] min-w-[130px] px-1.5 flex flex-row items-center"
                            >
                                <div className="flex flex-row items-center gap-1.5">
                                    {
                                        (user?.image || data?.image) ? <img src={user?.image !== undefined ? user?.image : data?.image} alt="Profile" className="w-[24px] h-[24px] rounded-full object-cover" /> : <span className="bg-gradient-to-br from-second-color to-third-color w-[28px] h-[28px] rounded-full font-bold text-[18px] flex items-start justify-center text-white">
                                            {user?.full_name?.charAt(0) || data?.full_name?.charAt(0)}
                                        </span>
                                    }
                                    <span className="font-bold text-[14px] text-[#2D3436] mx-1">{user?.full_name || data?.full_name || "Loading"}</span>
                                </div>
                                <svg className={`${menu ? "rotate-180" : ""} duration-500 transition-all`} width="25" height="24" viewBox="0 0 25 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path fillRule="evenodd" clipRule="evenodd" d="M13.207 15.707C13.0195 15.8944 12.7652 15.9998 12.5 15.9998C12.2348 15.9998 11.9805 15.8944 11.793 15.707L6.136 10.05C6.04049 9.95772 5.96431 9.84738 5.9119 9.72537C5.85949 9.60337 5.8319 9.47215 5.83075 9.33937C5.8296 9.20659 5.8549 9.07491 5.90518 8.95202C5.95546 8.82912 6.02971 8.71747 6.1236 8.62357C6.2175 8.52968 6.32915 8.45543 6.45205 8.40515C6.57494 8.35487 6.70662 8.32957 6.8394 8.33072C6.97218 8.33187 7.1034 8.35946 7.2254 8.41187C7.34741 8.46428 7.45775 8.54046 7.55 8.63597L12.5 13.586L17.45 8.63597C17.6386 8.45381 17.8912 8.35302 18.1534 8.35529C18.4156 8.35757 18.6664 8.46274 18.8518 8.64815C19.0372 8.83356 19.1424 9.08437 19.1447 9.34657C19.147 9.60876 19.0462 9.86137 18.864 10.05L13.207 15.707Z" fill="#828282" />
                                </svg>
                            </button>
                            <ul className={`absolute left-0 w-full mt-2 bg-white rounded-md shadow-md transition-max-height duration-300 overflow-hidden ${menu ? 'max-h-40' : 'max-h-0'}`}>
                                <li className="px-4 py-2 cursor-pointer w-full flex hover:bg-gray-100">
                                    <Link to="/settings" className="w-full h-full text-[14px] text-nowrap">{t(`myProfile`)}</Link>
                                </li>
                                <li onClick={() => dispatch(setIsLogOut(true))} className="px-4 py-2 cursor-pointer hover:bg-gray-100 text-nowrap">{t(`logout`)}</li>
                            </ul>
                        </div> :
                        <div className="flex flex-row items-center gap-2 xl:gap-3">
                            <Link to={'/login'} className="flex items-center flex-row gap-1.5 px-2 xl:px-3 h-[28px] xl:h-[36px] text-white text-[10px] xl:text-[14px] rounded-full border border-white">
                                <svg className="w-4 xl:w-5 h-4 xl:h-5" width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M10.0003 8.33334C11.8413 8.33334 13.3337 6.84095 13.3337 5C13.3337 3.15906 11.8413 1.66667 10.0003 1.66667C8.15938 1.66667 6.66699 3.15906 6.66699 5C6.66699 6.84095 8.15938 8.33334 10.0003 8.33334Z" fill="white" />
                                    <path d="M16.6663 14.5833C16.6663 16.6542 16.6663 18.3333 9.99967 18.3333C3.33301 18.3333 3.33301 16.6542 3.33301 14.5833C3.33301 12.5125 6.31801 10.8333 9.99967 10.8333C13.6813 10.8333 16.6663 12.5125 16.6663 14.5833Z" fill="white" />
                                </svg>
                                {t('nav.login')}
                            </Link>
                            <Link to={'/sign-up'} className="flex flex-row items-center gap-1.5 px-2 xl:px-3  h-[28px] xl:h-[36px] bg-white text-[10px] xl:text-[14px] text-second-color rounded-full">
                                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path fillRule="evenodd" clipRule="evenodd" d="M6 12C3.17143 12 1.75714 12 0.879428 11.1206C-8.17435e-07 10.2429 0 8.82857 0 6C0 3.17143 -8.17435e-07 1.75714 0.879428 0.879428C1.75714 -8.17435e-07 3.17143 0 6 0C8.82857 0 10.2429 -8.17435e-07 11.1206 0.879428C12 1.75714 12 3.17143 12 6C12 8.82857 12 10.2429 11.1206 11.1206C10.2429 12 8.82857 12 6 12ZM4.04057 2.62629C3.85303 2.43874 3.59866 2.33338 3.33343 2.33338C3.0682 2.33338 2.81383 2.43874 2.62629 2.62629C2.43874 2.81383 2.33338 3.0682 2.33338 3.33343C2.33338 3.59866 2.43874 3.85303 2.62629 4.04057L4.58571 6L2.62629 7.95943C2.53342 8.05229 2.45976 8.16254 2.4095 8.28387C2.35924 8.4052 2.33338 8.53524 2.33338 8.66657C2.33338 8.7979 2.35924 8.92794 2.4095 9.04928C2.45976 9.17061 2.53342 9.28085 2.62629 9.37372C2.71915 9.46658 2.82939 9.54024 2.95073 9.5905C3.07206 9.64076 3.2021 9.66662 3.33343 9.66662C3.46476 9.66662 3.5948 9.64076 3.71613 9.5905C3.83746 9.54024 3.94771 9.46658 4.04057 9.37372L6 7.41429L7.95943 9.37372C8.05229 9.46658 8.16254 9.54024 8.28387 9.5905C8.4052 9.64076 8.53524 9.66662 8.66657 9.66662C8.7979 9.66662 8.92794 9.64076 9.04928 9.5905C9.17061 9.54024 9.28085 9.46658 9.37372 9.37372C9.46658 9.28085 9.54024 9.17061 9.5905 9.04928C9.64076 8.92794 9.66662 8.7979 9.66662 8.66657C9.66662 8.53524 9.64076 8.4052 9.5905 8.28387C9.54024 8.16254 9.46658 8.05229 9.37372 7.95943L7.41429 6L9.37372 4.04057C9.56126 3.85303 9.66662 3.59866 9.66662 3.33343C9.66662 3.0682 9.56126 2.81383 9.37372 2.62629C9.18617 2.43874 8.9318 2.33338 8.66657 2.33338C8.40134 2.33338 8.14697 2.43874 7.95943 2.62629L6 4.58571L4.04057 2.62629Z" fill="#068787" />
                                    <path d="M0.342773 4.02857C0.342773 2.37171 1.68592 1.02856 3.34277 1.02856H8.65705C10.3139 1.02856 11.6571 2.37171 11.6571 4.02856V8.31428C11.6571 9.97113 10.3139 11.3143 8.65706 11.3143H3.34278C1.68592 11.3143 0.342773 9.97113 0.342773 8.31428V4.02857Z" fill="#068787" />
                                    <path d="M6.16406 2.05713C6.37188 2.05844 6.57065 2.1418 6.7168 2.28955C6.86303 2.43755 6.94461 2.63814 6.94336 2.84619L6.93066 5.01904L9.10449 5.03271C9.2074 5.03337 9.30945 5.05429 9.4043 5.09424C9.49895 5.13416 9.58497 5.19211 9.65723 5.26514C9.72962 5.3384 9.78732 5.42561 9.82617 5.521C9.86502 5.61641 9.88441 5.71876 9.88379 5.82178C9.88316 5.92476 9.86225 6.02667 9.82227 6.12158C9.78228 6.21647 9.72364 6.30213 9.65039 6.37451C9.57715 6.44688 9.49085 6.50461 9.39551 6.54346C9.3001 6.58231 9.19774 6.60169 9.09473 6.60107L6.9209 6.58838L6.9082 8.76221C6.90756 8.86516 6.88665 8.96713 6.84668 9.06201C6.8067 9.15688 6.74802 9.24258 6.6748 9.31494C6.60161 9.38726 6.5152 9.44504 6.41992 9.48389C6.32456 9.52272 6.2221 9.5421 6.11914 9.5415C6.01615 9.54089 5.91425 9.51996 5.81934 9.47998C5.72443 9.44 5.63782 9.38232 5.56543 9.30908C5.49306 9.23584 5.43631 9.14858 5.39746 9.05322C5.35861 8.95781 5.33825 8.85546 5.33887 8.75244L5.35254 6.57861L3.17871 6.56592C2.97066 6.56467 2.77123 6.48051 2.625 6.33252C2.47899 6.18457 2.3972 5.98473 2.39844 5.77686C2.39968 5.56881 2.48384 5.36938 2.63184 5.22314C2.77982 5.07699 2.98048 4.99631 3.18848 4.99756L5.36133 5.01025L5.375 2.83643C5.37626 2.62839 5.45944 2.42893 5.60742 2.28271C5.75541 2.13651 5.95604 2.05588 6.16406 2.05713ZM9.50391 9.16162L9.41016 9.18408C9.42288 9.17151 9.43639 9.15964 9.44922 9.14697C9.4753 9.1212 9.50072 9.09517 9.52637 9.06982L9.50391 9.16162Z" fill="#F5F6FA" />
                                    <path d="M6.16406 2.05713L6.1672 1.55714L6.16706 1.55714L6.16406 2.05713ZM6.7168 2.28955L7.07246 1.93812L7.07227 1.93793L6.7168 2.28955ZM6.94336 2.84619L6.44337 2.84319L6.44337 2.84327L6.94336 2.84619ZM6.93066 5.01904L6.43067 5.01612L6.42775 5.51589L6.92752 5.51903L6.93066 5.01904ZM9.10449 5.03271L9.10768 4.53273L9.10764 4.53272L9.10449 5.03271ZM9.4043 5.09424L9.59859 4.63353L9.5984 4.63345L9.4043 5.09424ZM9.65723 5.26514L10.0129 4.91371L10.0127 4.91347L9.65723 5.26514ZM9.82617 5.521L10.2893 5.33243L10.2892 5.33238L9.82617 5.521ZM9.88379 5.82178L10.3838 5.82483L10.3838 5.82477L9.88379 5.82178ZM9.82227 6.12158L10.283 6.31576L10.2831 6.31569L9.82227 6.12158ZM9.65039 6.37451L10.0018 6.73018L10.0018 6.73017L9.65039 6.37451ZM9.39551 6.54346L9.58408 7.00654L9.58418 7.00649L9.39551 6.54346ZM9.09473 6.60107L9.09772 6.10108L9.09765 6.10108L9.09473 6.60107ZM6.9209 6.58838L6.92382 6.08839L6.42383 6.08547L6.42091 6.58546L6.9209 6.58838ZM6.9082 8.76221L7.40819 8.76531L7.40819 8.76513L6.9082 8.76221ZM6.84668 9.06201L7.30744 9.25618L7.30746 9.25612L6.84668 9.06201ZM6.6748 9.31494L7.02623 9.67061L7.02629 9.67055L6.6748 9.31494ZM6.41992 9.48389L6.60849 9.94697L6.6087 9.94688L6.41992 9.48389ZM6.11914 9.5415L6.11614 10.0415L6.11625 10.0415L6.11914 9.5415ZM5.81934 9.47998L5.62523 9.94077L5.62527 9.94078L5.81934 9.47998ZM5.56543 9.30908L5.20976 9.66051L5.20981 9.66056L5.56543 9.30908ZM5.39746 9.05322L4.93438 9.24179L4.93442 9.24188L5.39746 9.05322ZM5.33887 8.75244L4.83888 8.7493L4.83888 8.74944L5.33887 8.75244ZM5.35254 6.57861L5.85253 6.58176L5.85568 6.08154L5.35546 6.07862L5.35254 6.57861ZM3.17871 6.56592L3.17571 7.06591L3.17579 7.06591L3.17871 6.56592ZM2.625 6.33252L2.26912 6.68373L2.26933 6.68395L2.625 6.33252ZM2.39844 5.77686L1.89845 5.77386L1.89845 5.77388L2.39844 5.77686ZM2.63184 5.22314L2.28048 4.8674L2.28041 4.86748L2.63184 5.22314ZM3.18848 4.99756L3.18548 5.49755L3.18556 5.49755L3.18848 4.99756ZM5.36133 5.01025L5.35841 5.51025L5.85818 5.51317L5.86132 5.0134L5.36133 5.01025ZM5.375 2.83643L5.87499 2.83957L5.87499 2.83945L5.375 2.83643ZM5.60742 2.28271L5.25602 1.92702L5.25599 1.92705L5.60742 2.28271ZM9.50391 9.16162L9.6204 9.64786L9.91707 9.57678L9.98958 9.28046L9.50391 9.16162ZM9.41016 9.18408L9.05874 8.82841L7.78409 10.0878L9.52665 9.67032L9.41016 9.18408ZM9.44922 9.14697L9.80065 9.50264L9.44922 9.14697ZM9.52637 9.06982L10.012 9.18866L10.4321 7.47172L9.17491 8.71419L9.52637 9.06982ZM6.16406 2.05713L6.16092 2.55712C6.23683 2.5576 6.30871 2.58799 6.36132 2.64117L6.7168 2.28955L7.07227 1.93793C6.83258 1.69562 6.50694 1.55927 6.1672 1.55714L6.16406 2.05713ZM6.7168 2.28955L6.36113 2.64098C6.41403 2.69452 6.44382 2.76758 6.44337 2.84319L6.94336 2.84619L7.44335 2.84919C7.44539 2.50871 7.31202 2.18057 7.07246 1.93812L6.7168 2.28955ZM6.94336 2.84619L6.44337 2.84327L6.43067 5.01612L6.93066 5.01904L7.43066 5.02196L7.44335 2.84911L6.94336 2.84619ZM6.93066 5.01904L6.92752 5.51903L9.10135 5.5327L9.10449 5.03271L9.10764 4.53272L6.93381 4.51905L6.93066 5.01904ZM9.10449 5.03271L9.1013 5.5327C9.13876 5.53294 9.17593 5.54059 9.21019 5.55502L9.4043 5.09424L9.5984 4.63345C9.44298 4.56798 9.27605 4.5338 9.10768 4.53273L9.10449 5.03271ZM9.4043 5.09424L9.21 5.55494C9.24497 5.56969 9.27609 5.59083 9.3018 5.61681L9.65723 5.26514L10.0127 4.91347C9.89385 4.7934 9.75293 4.69862 9.59859 4.63353L9.4043 5.09424ZM9.65723 5.26514L9.30156 5.61656C9.32816 5.64348 9.34921 5.67547 9.36311 5.70961L9.82617 5.521L10.2892 5.33238C10.2254 5.17575 10.1311 5.03332 10.0129 4.91371L9.65723 5.26514ZM9.82617 5.521L9.36309 5.70957C9.37677 5.74314 9.38403 5.78031 9.3838 5.81878L9.88379 5.82178L10.3838 5.82477C10.3848 5.65721 10.3533 5.48967 10.2893 5.33243L9.82617 5.521ZM9.88379 5.82178L9.3838 5.81872C9.38357 5.85607 9.37598 5.89306 9.36148 5.92748L9.82227 6.12158L10.2831 6.31569C10.3485 6.16029 10.3827 5.99346 10.3838 5.82483L9.88379 5.82178ZM9.82227 6.12158L9.36151 5.92741C9.3477 5.96019 9.32679 5.99135 9.29896 6.01885L9.65039 6.37451L10.0018 6.73017C10.1205 6.61292 10.2169 6.47276 10.283 6.31576L9.82227 6.12158ZM9.65039 6.37451L9.29896 6.01885C9.27082 6.04665 9.23938 6.06716 9.20683 6.08042L9.39551 6.54346L9.58418 7.00649C9.74233 6.94205 9.88349 6.8471 10.0018 6.73018L9.65039 6.37451ZM9.39551 6.54346L9.20694 6.08038C9.17336 6.09405 9.13619 6.10131 9.09772 6.10108L9.09473 6.60107L9.09173 7.10107C9.25929 7.10207 9.42684 7.07057 9.58408 7.00654L9.39551 6.54346ZM9.09473 6.60107L9.09765 6.10108L6.92382 6.08839L6.9209 6.58838L6.91798 7.08837L9.09181 7.10107L9.09473 6.60107ZM6.9209 6.58838L6.42091 6.58546L6.40821 8.75929L6.9082 8.76221L7.40819 8.76513L7.42089 6.5913L6.9209 6.58838ZM6.9082 8.76221L6.40821 8.7591C6.40798 8.79649 6.40037 8.83354 6.3859 8.8679L6.84668 9.06201L7.30746 9.25612C7.37293 9.10071 7.40715 8.93384 7.40819 8.76531L6.9082 8.76221ZM6.84668 9.06201L6.38592 8.86785C6.37214 8.90055 6.3512 8.93177 6.32332 8.95933L6.6748 9.31494L7.02629 9.67055C7.14484 9.55338 7.24127 9.41321 7.30744 9.25618L6.84668 9.06201ZM6.6748 9.31494L6.32338 8.95928C6.29534 8.98698 6.26377 9.00759 6.23114 9.0209L6.41992 9.48389L6.6087 9.94688C6.76663 9.88248 6.90789 9.78754 7.02623 9.67061L6.6748 9.31494ZM6.41992 9.48389L6.23135 9.02081C6.19789 9.03443 6.16058 9.04174 6.12203 9.04151L6.11914 9.5415L6.11625 10.0415C6.28361 10.0425 6.45123 10.011 6.60849 9.94697L6.41992 9.48389ZM6.11914 9.5415L6.12214 9.04151C6.0849 9.04129 6.04792 9.03371 6.0134 9.01918L5.81934 9.47998L5.62527 9.94078C5.78059 10.0062 5.9474 10.0405 6.11614 10.0415L6.11914 9.5415ZM5.81934 9.47998L6.01344 9.0192C5.97663 9.00369 5.9455 8.98234 5.92105 8.9576L5.56543 9.30908L5.20981 9.66056C5.33014 9.78231 5.47224 9.87632 5.62523 9.94077L5.81934 9.47998ZM5.56543 9.30908L5.9211 8.95765C5.89643 8.93269 5.87545 8.90125 5.8605 8.86456L5.39746 9.05322L4.93442 9.24188C4.99717 9.3959 5.08969 9.53899 5.20976 9.66051L5.56543 9.30908ZM5.39746 9.05322L5.86054 8.86465C5.84566 8.82813 5.83865 8.79074 5.83886 8.75544L5.33887 8.75244L4.83888 8.74944C4.83785 8.92017 4.87155 9.0875 4.93438 9.24179L5.39746 9.05322ZM5.33887 8.75244L5.83886 8.75559L5.85253 6.58176L5.35254 6.57861L4.85255 6.57547L4.83888 8.7493L5.33887 8.75244ZM5.35254 6.57861L5.35546 6.07862L3.18163 6.06593L3.17871 6.56592L3.17579 7.06591L5.34962 7.0786L5.35254 6.57861ZM3.17871 6.56592L3.18171 6.06593C3.1065 6.06548 3.03386 6.03493 2.98067 5.98109L2.625 6.33252L2.26933 6.68395C2.5086 6.9261 2.83482 7.06387 3.17571 7.06591L3.17871 6.56592ZM2.625 6.33252L2.98088 5.98131C2.92739 5.9271 2.89798 5.85443 2.89843 5.77983L2.39844 5.77686L1.89845 5.77388C1.89642 6.11503 2.03059 6.44203 2.26912 6.68373L2.625 6.33252ZM2.39844 5.77686L2.89843 5.77985C2.89888 5.70465 2.92943 5.632 2.98326 5.57881L2.63184 5.22314L2.28041 4.86748C2.03825 5.10675 1.90049 5.43297 1.89845 5.77386L2.39844 5.77686ZM2.63184 5.22314L2.98319 5.57889C3.03567 5.52705 3.1084 5.49709 3.18548 5.49755L3.18848 4.99756L3.19147 4.49757C2.85257 4.49554 2.52396 4.62693 2.28048 4.8674L2.63184 5.22314ZM3.18848 4.99756L3.18556 5.49755L5.35841 5.51025L5.36133 5.01025L5.36425 4.51026L3.1914 4.49757L3.18848 4.99756ZM5.36133 5.01025L5.86132 5.0134L5.87499 2.83957L5.375 2.83643L4.87501 2.83328L4.86134 5.00711L5.36133 5.01025ZM5.375 2.83643L5.87499 2.83945C5.87546 2.76263 5.90617 2.69043 5.95885 2.63838L5.60742 2.28271L5.25599 1.92705C5.01271 2.16744 4.87706 2.49416 4.87501 2.8334L5.375 2.83643ZM5.60742 2.28271L5.95882 2.63841C6.01126 2.58661 6.0839 2.55666 6.16107 2.55712L6.16406 2.05713L6.16706 1.55714C5.82817 1.55511 5.49956 1.68642 5.25602 1.92702L5.60742 2.28271ZM9.50391 9.16162L9.38741 8.67538L9.29366 8.69784L9.41016 9.18408L9.52665 9.67032L9.6204 9.64786L9.50391 9.16162ZM9.41016 9.18408L9.76158 9.53976C9.76133 9.54 9.76174 9.53959 9.76329 9.53812C9.76499 9.53651 9.76693 9.53471 9.77045 9.53143C9.77616 9.52611 9.78813 9.515 9.80065 9.50264L9.44922 9.14697L9.09779 8.79131C9.09799 8.79111 9.09755 8.79155 9.09599 8.79302C9.09429 8.79463 9.09235 8.79645 9.08885 8.79971C9.08321 8.80496 9.07122 8.81608 9.05874 8.82841L9.41016 9.18408ZM9.44922 9.14697L9.80065 9.50264C9.81554 9.48792 9.82997 9.4734 9.84256 9.46074C9.85567 9.44755 9.86685 9.4363 9.87783 9.42546L9.52637 9.06982L9.17491 8.71419C9.16023 8.72869 9.14588 8.74313 9.13335 8.75574C9.12029 8.76888 9.10898 8.78025 9.09779 8.79131L9.44922 9.14697ZM9.52637 9.06982L9.04069 8.95099L9.01823 9.04279L9.50391 9.16162L9.98958 9.28046L10.012 9.18866L9.52637 9.06982Z" fill="#068787" />
                                </svg>
                                {t('nav.signUp')}
                            </Link>
                        </div>
                    }
                </div>
            </div>
            {/* Mobile Search Bar with Results */}
            {isSearchOpen && (
                <div ref={searchContainerRef} className="fixed inset-x-0 top-[125px] bg-white z-[99999] md:hidden shadow-md animate-slideDown">
                    <form onSubmit={handleSearchSubmit} className="px-4 py-3">
                        <div className="relative">
                            <input
                                ref={searchInputRef}
                                type="text"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder="Search products..."
                                className="w-full px-4 py-2 pr-10 border border-gray-300 rounded-full focus:outline-none focus:border-main-color focus:ring-1 focus:ring-main-color"
                            />
                            <button
                                type="submit"
                                title="search"
                                className="absolute right-2 top-1/2 -translate-y-1/2 p-1"
                            >
                                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path className="stroke-main-color" d="M6.90906 2C5.93814 2 4.98903 2.28791 4.18174 2.82733C3.37444 3.36674 2.74524 4.13343 2.37368 5.03045C2.00213 5.92746 1.90491 6.91451 2.09433 7.86677C2.28375 8.81904 2.75129 9.69375 3.43783 10.3803C4.12438 11.0668 4.99909 11.5344 5.95135 11.7238C6.90362 11.9132 7.89067 11.816 8.78768 11.4444C9.6847 11.0729 10.4514 10.4437 10.9908 9.63639C11.5302 8.8291 11.8181 7.87998 11.8181 6.90906C11.818 5.60712 11.3008 4.35853 10.3802 3.43792C9.45959 2.51731 8.211 2.00008 6.90906 2Z" stroke="#ECB0CA" strokeWidth="1.5" strokeMiterlimit="10" />
                                    <path className="stroke-main-color" d="M10.5713 10.5716L13.9997 14" stroke="#ECB0CA" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" />
                                </svg>
                            </button>
                        </div>
                    </form>

                    {/* Search Results Dropdown */}
                    {searchQuery && (
                        <div className="px-4 pb-4">
                            <div className="bg-white border border-gray-200 rounded-lg shadow-lg max-h-[60vh] overflow-y-auto">
                                {isSearching ? (
                                    <div className="p-4 text-center">
                                        <div className="inline-block animate-spin rounded-full h-6 w-6 border-b-2 border-[#ECB0CA]"></div>
                                        <p className="mt-2 text-sm text-gray-500">Searching...</p>
                                    </div>
                                ) : (searchResults.length > 0 || markets.length > 0) ? (
                                    <>
                                        <div className="p-3 border-b border-gray-100 bg-gray-50">
                                            <h3 className="text-sm font-semibold text-gray-700">
                                                {t("elements_found", { element: searchResults.length + markets.length })}
                                            </h3>
                                        </div>
                                        <div className="max-h-[400px] overflow-y-auto pt-2">
                                            {
                                                markets.length > 0 && (
                                                    <div className='flex flex-col'>
                                                        <span className='text-[14px] text-[#A1A1AA] font-bold px-4'>{t('markets')}</span>
                                                        <div className="divide-y divide-gray-100">
                                                            {markets.map((market: any, index: number) => (
                                                                <div
                                                                    key={`market-${index}`}
                                                                    onClick={() => handleProductClick(market, 'market')}
                                                                    className="px-4 py-3 hover:bg-gray-50 cursor-pointer flex items-center gap-3 border-b last:border-b-0"
                                                                >
                                                                    {market?.logo_thumb && (
                                                                        <img
                                                                            src={market?.logo_thumb}
                                                                            alt={market?.name}
                                                                            className="w-12 h-12 object-cover rounded"
                                                                        />
                                                                    )}
                                                                    <div className="flex-1">
                                                                        <h4 className="text-sm font-medium text-gray-900">{market?.name}</h4>
                                                                        {market?.description && (
                                                                            <p className="text-xs text-gray-500 truncate max-w-[240px]">{market?.description}</p>
                                                                        )}
                                                                    </div>
                                                                </div>
                                                            ))}
                                                        </div>
                                                    </div>
                                                )
                                            }
                                            {
                                                searchResults.length > 0 && (
                                                    <div className='flex flex-col'>
                                                        <span className='text-[14px] text-[#A1A1AA] font-bold px-4'>{t('products')}</span>
                                                        <div className="divide-y divide-gray-100">
                                                            {searchResults.map((product, index) => (
                                                                <div
                                                                    key={`product-${index}`}
                                                                    onClick={() => handleProductClick(product, 'product')}
                                                                    className="px-4 py-3 hover:bg-gray-50 cursor-pointer flex items-center gap-3 border-b last:border-b-0"
                                                                >
                                                                    {product?.product_variant?.featured_thumb_image_url && (
                                                                        <img
                                                                            src={product?.product_variant?.featured_thumb_image_url}
                                                                            alt={product?.name}
                                                                            className="w-12 h-12 object-cover rounded"
                                                                        />
                                                                    )}
                                                                    <div className="flex-1">
                                                                        <h4 className="text-sm font-medium text-gray-900 max-w-[240px] truncate">{product?.product?.name}</h4>
                                                                        {product?.product?.description && (
                                                                            <p className="text-xs text-gray-500 truncate max-w-[240px]">{product?.product?.description}</p>
                                                                        )}
                                                                        <p className="text-sm text-[#FF743C] font-medium mt-1">
                                                                            {product?.price?.price}{product?.price?.currency_symbol}
                                                                        </p>
                                                                    </div>
                                                                </div>
                                                            ))}
                                                        </div>
                                                    </div>
                                                )
                                            }
                                        </div>
                                        {/* <button
                                    onClick={handleSearchSubmit}
                                    className="w-full p-3 text-center text-sm font-medium text-[#ECB0CA] hover:bg-gray-50 transition-colors border-t border-gray-100 bg-white"
                                >
                                    {t("common.viewAllResults")}
                                </button> */}
                                    </>
                                ) : (
                                    <div className="p-8 text-center">
                                        <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className="mx-auto mb-4 text-gray-300">
                                            <circle cx="20" cy="20" r="16" stroke="currentColor" strokeWidth="2" />
                                            <path d="M32 32L44 44" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                                        </svg>
                                        <p className="text-sm text-gray-500">{t(`no_result`)} "{searchQuery}"</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    )}
                </div>
            )}
            <MobileMenu isMobileMenuOpen={isMobileMenuOpen} setIsMobileMenuOpen={setIsMobileMenuOpen} />
        </div>
    )
}
