import { useSelector } from "react-redux"
import type { RootState } from "../../utils/redux/store"
import { Link } from "react-router";
import { useTranslation } from "react-i18next";

export default function V2Footer() {
    const WebDetails = useSelector((state: RootState) => state?.webDetails?.details)
    const { t } = useTranslation();
    const links =
        [{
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
    const year = new Date().getFullYear()
    const Footer = useSelector((state: RootState) => state?.footerSlice?.footerData)
    const {
        facebook,
        instagram,
        tiktok,
        x,
        youtube,
    } = (Footer?.social_media || {})
    return (
        <div className="w-full md:w-full h-fit pt-[22px] md:pt-0 relative font-neo">
            <div className="bg-gradient-to-l from-[#027FBF] to-[#068787] rounded-t-[20px] h-[185px] w-full absolute top-0 start-0" />
            <img alt="bg" src="/images/backgrounds/footerV2.png" className="w-full block md:hidden absolute top-0 left-0 object-cover z-2" />

            <div className="w-full  h-fit md:h-fit z-10 lg:h-[320px] rounded-t-[20px] bg-[#E2F1F7] md:bg-white justify-between px-[16px] lg:px-[34px] relative overflow-hidden flex flex-col">
                <img alt="bg" src="/images/backgrounds/footerV2.png" className="w-full md:block hidden absolute top-0 left-0 object-cover z-2" />


                <div className="bg-main-color w-[600px] h-[457px] xl:h-[460px] absolute md:block hidden top-1/2 -translate-y-1/2 -start-[370px] lg:start-[-285px] 2xl:-start-[253px] footer-ClipPath" />
                <div className="flex flex-col h-full md:flex-row items-center w-full justify-between ps-[20px] md:ps-0 pe-[20px] xl:pe-[100px] relative z-5 pt-[34px] md:pt-4 lg:pt-[30px] pb-4 lg:pb-[26px]">
                    <img src={Footer?.platform_light_theme?.logo || "/images/new/logos/bigLogo.png"} alt="Logo" className="w-[167px] lg:w-[213px] 2xl:w-[257px] dark:hidden block h-[45px] lg:h-[57px] 2xl:h-[72px]" />
                    {/* <img src={"/images/logos/bigLogo.png"} alt="Logo" className="w-[167px] lg:w-[213px] 2xl:w-[257px]  dark:hidden block  h-[45px] lg:h-[57px] 2xl:h-[72px] relative z-4" /> */}
                    <div className="flex flex-col items-center gap-2">
                        {/* <span className="text-[18px] font-medium">{t('new_footer.addresses')}</span> */}
                        <div className="flex flex-row md:flex-col w-fit items-start gap-[14px] mt-2  border-[#C7C7C7]">
                            {
                                links.map((link, index) => <Link key={index} to={link.link} className="text-[12px] md:text-[14px]  font-normal text-[#222222]">{t(`${link.name}`)}</Link>)
                            }
                        </div>
                    </div>
                    <div className="flex flex-col gap-1.5 items-center md:mt-0">
                        <span className="text-[14px] md:block hidden 2xl:text-[16px] font-normal text-[#222222]">{t('new_footer.contact_us_with_social_media')}</span>
                        <div className="flex flex-row items-center justify-center md:justify-start gap-[18px] mt-[17px]">
                            {/* youtube */}
                            {youtube &&
                                <Link to={youtube} target="_blank" className="bg-[#FF743C] w-[24px] lg:w-[35px] h-[24px] lg:h-[35px] rounded-full flex items-center justify-center border border-white outline-[5px] outline-[#FF743C]">
                                    <svg className="w-[22px] md:w-[15px] lg:w-[18px] 2xl:w-[25px] h-[22px] md:h-[15px] lg:h-[18px] 2xl:h-[25px]" viewBox="0 -0.5 25 25" fill="none" xmlns="http://www.w3.org/2000/svg"><g id="SVGRepo_bgCarrier" strokeWidth="0"></g><g id="SVGRepo_tracerCarrier" strokeLinecap="round" strokeLinejoin="round"></g><g id="SVGRepo_iconCarrier"> <path fillRule="evenodd" clipRule="evenodd" d="M18.168 19.0028C20.4724 19.0867 22.41 17.29 22.5 14.9858V9.01982C22.41 6.71569 20.4724 4.91893 18.168 5.00282H6.832C4.52763 4.91893 2.58998 6.71569 2.5 9.01982V14.9858C2.58998 17.29 4.52763 19.0867 6.832 19.0028H18.168Z " className="stroke-white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path> <path fillRule="evenodd" clipRule="evenodd" d="M12.008 9.17784L15.169 11.3258C15.3738 11.4454 15.4997 11.6647 15.4997 11.9018C15.4997 12.139 15.3738 12.3583 15.169 12.4778L12.008 14.8278C11.408 15.2348 10.5 14.8878 10.5 14.2518V9.75184C10.5 9.11884 11.409 8.77084 12.008 9.17784Z" className="stroke-white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path> </g></svg>
                                </Link>}
                            {/* tiktok */}
                            {tiktok && <Link to={tiktok} target="_blank" className="bg-[#FF743C] w-[24px] lg:w-[35px] h-[24px] lg:h-[35px] rounded-full flex items-center justify-center border border-white outline-[5px] outline-[#FF743C]">
                                <svg className="fill-white w-[10px] lg:w-[16px] h-[10px] lg:h-[16px]" viewBox="0 0 32 32" version="1.1" xmlns="http://www.w3.org/2000/svg"><g id="SVGRepo_bgCarrier" strokeWidth="0"></g><g id="SVGRepo_tracerCarrier" strokeLinecap="round" strokeLinejoin="round"></g><g id="SVGRepo_iconCarrier"><path className="fill-white" d="M16.656 1.029c1.637-0.025 3.262-0.012 4.886-0.025 0.054 2.031 0.878 3.859 2.189 5.213l-0.002-0.002c1.411 1.271 3.247 2.095 5.271 2.235l0.028 0.002v5.036c-1.912-0.048-3.71-0.489-5.331-1.247l0.082 0.034c-0.784-0.377-1.447-0.764-2.077-1.196l0.052 0.034c-0.012 3.649 0.012 7.298-0.025 10.934-0.103 1.853-0.719 3.543-1.707 4.954l0.020-0.031c-1.652 2.366-4.328 3.919-7.371 4.011l-0.014 0c-0.123 0.006-0.268 0.009-0.414 0.009-1.73 0-3.347-0.482-4.725-1.319l0.040 0.023c-2.508-1.509-4.238-4.091-4.558-7.094l-0.004-0.041c-0.025-0.625-0.037-1.25-0.012-1.862 0.49-4.779 4.494-8.476 9.361-8.476 0.547 0 1.083 0.047 1.604 0.136l-0.056-0.008c0.025 1.849-0.050 3.699-0.050 5.548-0.423-0.153-0.911-0.242-1.42-0.242-1.868 0-3.457 1.194-4.045 2.861l-0.009 0.030c-0.133 0.427-0.21 0.918-0.21 1.426 0 0.206 0.013 0.41 0.037 0.61l-0.002-0.024c0.332 2.046 2.086 3.59 4.201 3.59 0.061 0 0.121-0.001 0.181-0.004l-0.009 0c1.463-0.044 2.733-0.831 3.451-1.994l0.010-0.018c0.267-0.372 0.45-0.822 0.511-1.311l0.001-0.014c0.125-2.237 0.075-4.461 0.087-6.698 0.012-5.036-0.012-10.060 0.025-15.083z"></path> </g></svg>
                            </Link>}
                            {/* x */}
                            {x && <Link to={x} target="_blank" className="bg-[#FF743C] w-[24px] lg:w-[35px] h-[24px] lg:h-[35px] rounded-full flex items-center justify-center border border-white outline-[5px] outline-[#FF743C]">
                                <svg className="w-[11px] lg:w-[18px] h-[11px] lg:h-[18px]" width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <g clipPath="url(#clip0_166_20945)">
                                        <path d="M10.8 0.660156H12.904L8.30857 5.91101L13.7143 13.0573H9.48286L6.16629 8.72416L2.37543 13.0573H0.268L5.18229 7.43958L0 0.660156H4.33886L7.33371 4.62073L10.8 0.660156ZM10.0611 11.7996H11.2263L3.704 1.85216H2.45257L10.0611 11.7996Z" className="fill-white" />
                                    </g>
                                    <defs>
                                        <clipPath id="clip0_166_20945">
                                            <rect width="13.7143" height="13.7143" className="fill-white" />
                                        </clipPath>
                                    </defs>
                                </svg>
                            </Link>}
                            {/* Insta */}
                            {instagram && <Link to={instagram} target="_blank" className="bg-[#FF743C] w-[24px] lg:w-[35px] h-[24px] lg:h-[35px] rounded-full flex items-center justify-center border border-white outline-[5px] outline-[#FF743C]">
                                <svg className="w-[11px] lg:w-[18px] h-[11px] lg:h-[18px]" width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path fillRule="evenodd" clipRule="evenodd" d="M5.79929 0.425781H13.047C15.7687 0.425781 17.9944 2.62392 17.9944 5.30927V12.5374C17.9944 15.2234 15.7687 17.4209 13.047 17.4209H5.79929C3.07756 17.4209 0.851562 15.2234 0.851562 12.5374V5.30927C0.851562 2.62392 3.07754 0.425781 5.79929 0.425781ZM9.37681 4.33486C12.0217 4.33486 14.1679 6.48112 14.1679 9.12597C14.1679 11.7711 12.0217 13.9171 9.37681 13.9171C6.73132 13.9171 4.58538 11.7711 4.58538 9.12597C4.58538 6.48112 6.73132 4.33486 9.37681 4.33486ZM9.37681 5.95309C11.1282 5.95309 12.5497 7.37424 12.5497 9.12597C12.5497 10.8777 11.1282 12.2992 9.37681 12.2992C7.62476 12.2992 6.20362 10.8777 6.20362 9.12597C6.20362 7.37424 7.62476 5.95309 9.37681 5.95309ZM14.0119 3.67082C14.4416 3.67082 14.7899 4.01914 14.7899 4.44846C14.7899 4.8781 14.4416 5.22643 14.0119 5.22643C13.5826 5.22643 13.2343 4.8781 13.2343 4.44846C13.2343 4.01914 13.5826 3.67082 14.0119 3.67082ZM6.39152 1.81403H12.4554C14.7323 1.81403 16.5945 3.66701 16.5945 5.93132V12.0256C16.5945 14.2898 14.7323 16.1425 12.4554 16.1425H6.39152C4.1146 16.1425 2.25213 14.2898 2.25213 12.0255V5.93126C2.25213 3.66701 4.1146 1.81403 6.39152 1.81403Z" fill="white" />
                                </svg>
                            </Link>}
                            {/* Facebook */}
                            {facebook && <Link to={facebook} target="_blank" className="bg-[#FF743C]  w-[24px] lg:w-[35px] h-[24px] lg:h-[35px] rounded-full flex items-center justify-center border border-white outline-[5px] outline-[#FF743C]">
                                <svg className="w-[6px] lg:w-[9px] h-[14px] lg:h-[18px]" width="9" height="18" viewBox="0 0 9 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path fillRule="evenodd" clipRule="evenodd" d="M6.08413 3.64009H8.76251V0.425781H6.08413C4.01665 0.425781 2.3345 2.10792 2.3345 4.17541V5.78255H0.191406V8.99721H2.33386V17.5686H5.5485V8.99721H8.22691L8.76251 5.78258H5.5485V4.17541C5.5485 3.88497 5.79369 3.6398 6.0841 3.6398V3.64012L6.08413 3.64009Z" fill="white" />
                                </svg>
                            </Link>}
                        </div>
                    </div>
                </div>
                <div className="w-full border-t border-[#222222]/20 pt-[13px] relative z-4 mb-2 mt-2 md:mt-0 flex flex-row justify-between md:justify-end items-center gap-3">
                    <div className=" md:absolute md:top-1/2 md:left-1/2 md:mt-[3px]  md:-translate-x-1/2 md:-translate-y-1/2 z-4 flex flex-row-reverse items-center justify-center text-[10px] md:text-[14px] 2xl:text-[16px] text-[#222222]">
                        <span className="font-bold mx-1">{WebDetails?.platform_name || "VendorX"}</span>
                        <span>{t('new_footer.copyright')} {year}</span>
                    </div>
                    <div className="flex flex-row items-center gap-3 mb-1">
                        <Link to='/terms'>
                            <span className="text-[10px] md:text-[12px] lg:text-[14px] font-normal text-[#222222]">{t('new_footer.terms')}</span>
                        </Link>
                        <div className="w-[1px] md:w-[1.3px] h-[15px] md:h-[20px] bg-black" />
                        <Link to='/privacy'>
                            <span className="text-[10px] md:text-[12px] lg:text-[14px]  font-normal text-[#222222]">{t('new_footer.privacy')}</span>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    )
}
