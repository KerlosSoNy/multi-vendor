import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router";

export default function BottomNavbar() {
    const links = [{
        link: '/',
        name: 'nav.home'
    },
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
    const { t } = useTranslation()
    const [isOpen, setIsOpen] = useState(false);

    const toggleDropdown = () => setIsOpen(!isOpen);
    const dropdownRef: any = useRef(null)

    const handleClickOutside = (event: MouseEvent) => {
        if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
            setIsOpen(false);
        }
    };

    useEffect(() => {
        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);
    return (
        <div className="w-full rounded-b-[25px] h-[80px] bg-white ps-[28px] pe-10 shadow-lg flex flex-row items-center justify-between">
            <div className="flex flex-row items-center justify-center gap-10 ">
                {
                    links.map((link, index) => (
                        <Link key={index} to={link.link} className="text-dark-text font-bold text-[16px]">{t(`${link.name}`)}</Link>
                    ))
                }
            </div>
            <div className="flex flex-row items-center rounded-full bg-black/5 min-w-[450px] h-[53px]">
                <div className="relative noShrink">
                    <button
                        type="button"
                        title="Toggle dropdown"
                        className=" px-4 py-2 gap-2 flex items-center"
                        onClick={toggleDropdown}
                    >
                        <svg className={`${isOpen ? 'rotate-180 text-main-color' : ''} transition-transform duration-300 `} width="19" height="19" viewBox="0 0 19 19" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <g clipPath="url(#clip0_132_9109)">
                                <path fillRule="evenodd" clipRule="evenodd" d="M10.0943 12.7709C9.93934 12.9176 9.72923 13 9.51015 13C9.29107 13 9.08097 12.9176 8.92603 12.7709L4.25223 8.34511C4.17332 8.27294 4.11038 8.18661 4.06708 8.09116C4.02378 7.9957 4.00098 7.89304 4.00003 7.78916C3.99908 7.68528 4.01998 7.58226 4.06152 7.48611C4.10307 7.38996 4.16441 7.30261 4.24199 7.22915C4.31956 7.15569 4.41181 7.0976 4.51335 7.05826C4.61488 7.01892 4.72368 6.99913 4.83338 7.00003C4.94308 7.00093 5.05149 7.02251 5.15229 7.06352C5.25309 7.10452 5.34426 7.16412 5.42047 7.23885L9.51015 11.1115L13.5998 7.23885C13.7557 7.09633 13.9644 7.01747 14.181 7.01926C14.3976 7.02104 14.6048 7.10332 14.758 7.24838C14.9112 7.39343 14.9981 7.58966 15 7.79479C15.0019 7.99993 14.9186 8.19755 14.7681 8.34511L10.0943 12.7709Z" fill="#F15A29" />
                            </g>
                            <defs>
                                <clipPath id="clip0_132_9109">
                                    <rect width="19" height="19" fill="white" />
                                </clipPath>
                            </defs>
                        </svg>
                        <span className="font-bold text-[14px] text-dark-text">{t(`nav.allSections`)}</span>
                    </button>
                    <ul className={`absolute left-0 w-full mt-5 bg-white rounded-md shadow-md overflow-hidden transform transition-max-height z-[1000000] duration-300 ${isOpen ? 'max-h-40' : 'max-h-0'}`}>
                        <li className="px-4 py-2 cursor-pointer hover:bg-gray-100">Option 1</li>
                        <li className="px-4 py-2 cursor-pointer hover:bg-gray-100">Option 2</li>
                        <li className="px-4 py-2 cursor-pointer hover:bg-gray-100">Option 3</li>
                    </ul>
                </div>
                <div className="w-[1px] h-[25px] bg-[#000]/10" />

                <input type="text" placeholder={t(`nav.searchProducts`)} className="ms-3.5 w-[54%] outline-none placeholder:text-[#757575] placeholder:font-bold" />
                <span className="rounded-full flex items-center justify-center w-[42px] h-[42px] bg-main-color noShrink">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M11 20C15.9706 20 20 15.9706 20 11C20 6.02944 15.9706 2 11 2C6.02944 2 2 6.02944 2 11C2 15.9706 6.02944 20 11 20Z" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M18.9299 20.6898C19.4599 22.2898 20.6699 22.4498 21.5999 21.0498C22.4499 19.7698 21.8899 18.7198 20.3499 18.7198C19.2099 18.7098 18.5699 19.5998 18.9299 20.6898Z" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                </span>
            </div>
        </div>
    )
}

