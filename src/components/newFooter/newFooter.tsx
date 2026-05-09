import { useTranslation } from "react-i18next";
import { useSelector } from "react-redux";
import { Link } from "react-router";
import type { RootState } from "../../utils/redux/store";

export default function NewFooter() {
    const { t, i18n } = useTranslation();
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
    const WebDetails = useSelector((state: RootState) => state?.webDetails?.details)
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
        // gradient-footer
        <div className={`md:h-[442px] relative z-200 rounded-t-[30px] bg-gradient-to-l from-main-color to-second-color flex flex-col items-center px-[24px] lg:px-[50px] ${i18n.language === "ar" ? "pt-[30px] md:pt-[60px]" : "pt-[40px]"}`}>
            <img src="/images/new/backgrounds/newFooterBg.png" alt="" className="absolute top-0 end-0 w-full" />
            <div className="gradient-footer rounded-t-[30px] h-[185px] w-full absolute top-0 start-0" />
            <div className="h-[430px] md:h-[280px] w-full bg-[#E2F1F7] rounded-t-[30px] absolute bottom-0 start-0" />


            <div className="flex flex-col md:flex-row items-center justify-between w-full max-w-[1347px] 3xl:max-w-[1547px] relative z-4">
                <div className="flex flex-col shrink-0">
                    <span className="max-w-[356px] text-white text-[12px] md:text-[14px] text-center md:text-start ltr:min-h-[80px] rtl:min-h-[30px]">{t('new_footer.description')}</span>
                    <div className="flex flex-row items-start pb-[10px] md:pb-0 mt-[40px] md:mt-[80px] gap-[100px]">
                        <div className="flex flex-col items-center md:items-start w-full md:w-fit justify-around">
                            <div className="flex flex-col">
                                <img src={WebDetails?.platform_light_theme?.logo || "/images/new/logos/bigLogo.png"} alt="Logo" className="w-[167px] lg:w-[244px] dark:hidden block h-[45px] lg:h-[65px]" />
                                <img src={WebDetails?.platform_dark_theme?.logo || "/images/new/logos/bigLogo.png"} alt="Logo" className="w-[167px] lg:w-[244px] hidden dark:block h-[45px] lg:h-[65px]" />
                                {/* Socials */}
                                <div className="flex flex-row items-center justify-center md:justify-start gap-[18px] mt-[17px]">
                                    {/* youtube */}
                                    {youtube && <Link to={youtube} target="_blank" className="bg-[#FF743C] w-[24px] lg:w-[35px] h-[24px] lg:h-[35px] rounded-full flex items-center justify-center border border-white outline-[5px] outline-[#FF743C]">
                                        <svg className="w-[10px] lg:w-[16px] h-[10px] lg:h-[16px]" width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <g clipPath="url(#clip0_1773_8942)">
                                                <path fillRule="evenodd" clipRule="evenodd" d="M5.53839 5.58625H8.54939V7.12987H8.59297C9.01227 6.37761 10.0376 5.58625 11.5666 5.58625C14.746 5.58625 15.3341 7.5649 15.3341 10.1389V15.3822H12.194V10.7342C12.194 9.62623 12.1709 8.1999 10.5612 8.1999C8.9262 8.1999 8.67563 9.40604 8.67563 10.6535V15.3822H5.53837V5.58625H5.53839ZM3.36149 2.86518C3.36149 3.76649 2.63004 4.49795 1.72873 4.49795C0.827417 4.49795 0.0957031 3.76649 0.0957031 2.86518C0.0957031 1.96387 0.827417 1.23242 1.72873 1.23242C2.63004 1.23242 3.36149 1.96387 3.36149 2.86518ZM0.0957031 5.58625H3.36149V15.3822H0.0957031V5.58625Z" fill="white" />
                                            </g>
                                            <defs>
                                                <clipPath id="clip0_1773_8942">
                                                    <rect width="15.2381" height="15.2381" fill="white" transform="translate(0.0957031 0.382812)" />
                                                </clipPath>
                                            </defs>
                                        </svg>
                                    </Link>}
                                    {/* X */}
                                    {x && <Link to={x} target="_blank" className="bg-[#FF743C] w-[24px] lg:w-[35px] h-[24px] lg:h-[35px] rounded-full flex items-center justify-center border border-white outline-[5px] outline-[#FF743C]">
                                        <svg className="w-[11px] lg:w-[18px] h-[14px] lg:h-[23px]" width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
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
                                    {/* Pinterset */}
                                    {tiktok && <Link to={tiktok} target="_blank" className="bg-[#FF743C] w-[24px] lg:w-[35px] h-[24px] lg:h-[35px] rounded-full flex items-center justify-center border border-white outline-[5px] outline-[#FF743C]">
                                        <svg className="w-[11px] lg:w-[18px] h-[14px] lg:h-[23px]" width="18" height="23" viewBox="0 0 18 23" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path fillRule="evenodd" clipRule="evenodd" d="M4.0915 22.4082C5.31128 21.3203 6.14865 19.7708 6.55744 18.1818C6.72227 17.5555 7.3948 14.9906 7.3948 14.9906C7.82997 15.828 9.11568 16.5335 10.4673 16.5335C14.5157 16.5335 17.43 12.8148 17.43 8.17963C17.43 3.74226 13.8102 0.425781 9.15524 0.425781C3.35964 0.425781 0.287109 4.31589 0.287109 8.54886C0.287109 10.5137 1.33546 12.9664 3.01019 13.7445C3.26074 13.8697 3.3992 13.8104 3.45854 13.5598C3.4981 13.3686 3.72887 12.4653 3.83436 12.0368C3.86733 11.9049 3.85414 11.7796 3.74205 11.6478C3.18821 10.9752 2.73986 9.73567 2.73986 8.58842C2.73986 5.62798 4.98161 2.75985 8.7992 2.75985C12.0959 2.75985 14.4036 5.00161 14.4036 8.21919C14.4036 11.8522 12.5706 14.3708 10.1838 14.3708C8.86513 14.3708 7.87612 13.2829 8.1992 11.9445C8.58161 10.3489 9.31348 8.62798 9.31348 7.48073C9.31348 6.45215 8.76623 5.59501 7.61238 5.59501C6.26074 5.59501 5.18601 6.98622 5.18601 8.85875C5.18601 10.0456 5.58161 10.85 5.58161 10.85C5.58161 10.85 4.24975 16.4741 4.00579 17.5225C3.73546 18.6829 3.84096 20.3115 3.95964 21.373L4.07832 22.4148L4.0915 22.4082Z" fill="white" />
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
                            {/* Linkes */}
                            <div className="flex flex-row w-full justify-between border-t items-center gap-3 md:gap-[36px] pt-[14px] mt-3 md:mt-[22px] md:border-t border-dashed border-[#C7C7C7]">
                                {
                                    links.map((link, index) => <Link key={index} to={link.link} className="text-[14px] lg:text-[16px] font-bold text-[#222222]">{t(`${link.name}`)}</Link>)
                                }
                            </div>
                        </div>

                    </div>
                </div>
                <div className="bg-white rounded-[14px] px-[18px] lg:px-[28px] py-[14px] md:py-[24px] w-full md:w-[260px] lg:w-[310px] items-center md:items-start flex flex-row gap-4 md:gap-0 md:flex-col">
                    <div className="flex flex-col">
                        <span className="text-[22px] lg:text-[24px] font-bold text-main-color">{t('new_footer.contactUs.title')}</span>
                        <span className="text-[14px] lg:text-[16px] text-[#222222] mt-[8px]">{t('new_footer.contactUs.description')}</span>
                    </div>
                    <div className="flex flex-col  gap-3 md:border-t border-[#C7C7C7] border-dashed md:mt-[8px] pt-[12px]">
                        <div className="flex flex-row items-center gap-2.5">
                            <div className="w-[36px] lg:w-[40px] h-[36px] lg:h-[40px] rounded-full flex items-center justify-center bg-main-color">
                                <svg width="19" height="19" viewBox="0 0 19 19" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M6.03766 4.31578L6.68666 5.47878C7.27166 6.52878 7.03666 7.90478 6.11466 8.82778C6.11466 8.82778 4.99466 9.94678 7.02466 11.9758C9.05166 14.0028 10.1707 12.8858 10.1717 12.8858C11.0947 11.9628 12.4717 11.7278 13.5207 12.3128L14.6837 12.9628C16.2687 13.8468 16.4557 16.0688 15.0627 17.4628C14.2257 18.2988 13.1997 18.9508 12.0667 18.9928C10.1587 19.0658 6.91766 18.5828 3.66666 15.3328C0.416661 12.0818 -0.0663393 8.84078 0.0066607 6.93278C0.0496607 5.79978 0.700661 4.77378 1.53666 3.93678C2.93066 2.54378 5.15266 2.73078 6.03666 4.31678M9.25966 0.879776C9.27546 0.782518 9.31026 0.689326 9.36208 0.605524C9.41391 0.521722 9.48174 0.448954 9.5617 0.391376C9.64165 0.333799 9.73217 0.292541 9.82808 0.26996C9.92399 0.24738 10.0234 0.243919 10.1207 0.259776C10.1457 0.264776 10.2277 0.279776 10.2707 0.289776C10.3567 0.307776 10.474 0.337776 10.6227 0.379776C10.9197 0.466776 11.3347 0.609776 11.8327 0.837776C12.8287 1.29478 14.1537 2.09378 15.5297 3.46878C16.9057 4.84478 17.7047 6.17078 18.1617 7.16678C18.3897 7.66478 18.5317 8.07878 18.6187 8.37678C18.6622 8.52658 18.6999 8.67803 18.7317 8.83078L18.7367 8.86178C18.7696 9.05981 18.7234 9.26285 18.6079 9.42711C18.4925 9.59136 18.3171 9.70366 18.1197 9.73978C17.9239 9.77157 17.7234 9.7245 17.5623 9.60886C17.4011 9.49323 17.2923 9.31845 17.2597 9.12278C17.2388 9.01234 17.2118 8.90317 17.1787 8.79578C17.0765 8.45235 16.9495 8.1168 16.7987 7.79178C16.4087 6.94178 15.7067 5.76778 14.4687 4.52978C13.2307 3.29178 12.0577 2.59078 11.2067 2.20078C10.882 2.05001 10.5467 1.92301 10.2037 1.82078C10.0984 1.79122 9.99237 1.76454 9.88566 1.74078C9.68935 1.70783 9.5138 1.59918 9.39674 1.43818C9.27968 1.27718 9.23046 1.07668 9.25966 0.879776Z" fill="white" />
                                </svg>
                            </div>
                            <div className="flex flex-col ">
                                <span className="text-[13px] text-[#222222]/70">{t('new_footer.contactUs.phone.label')}</span>
                                <span dir="ltr" className="text-[12px] lg:text-[14px] font-medium text-[#222222]">{Footer?.find((item: any) => item?.key === 'business_contact_number')?.value}</span>
                            </div>
                        </div>
                        <div className="flex flex-row items-center gap-2.5">
                            <div className="w-[36px] lg:w-[40px] h-[36px] lg:h-[40px]  rounded-full flex items-center justify-center bg-main-color">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M10 22.0017H14C17.771 22.0017 19.657 22.0017 20.828 20.8307C21.999 19.6597 22 17.7717 22 14.0017C22 10.2317 22 8.34472 20.828 7.17372C20.466 6.81072 20.034 6.56072 19.5 6.38772V9.16072C19.503 9.50072 19.509 10.0717 19.264 10.5937C19.02 11.1157 18.578 11.4777 18.314 11.6937C18.2873 11.7137 18.263 11.7337 18.241 11.7537L16.734 13.0087C15.874 13.7267 15.124 14.3507 14.45 14.7847C13.725 15.2507 12.94 15.5967 12 15.5967C11.06 15.5967 10.276 15.2507 9.55 14.7847C8.876 14.3507 8.127 13.7267 7.266 13.0097L5.759 11.7537L5.686 11.6937C5.422 11.4777 4.981 11.1157 4.736 10.5937C4.492 10.0717 4.496 9.50072 4.499 9.16072L4.5 9.06472V6.38672C3.966 6.55972 3.534 6.81072 3.172 7.17372C2 8.34472 2 10.2307 2 14.0017C2 17.7727 2 19.6587 3.172 20.8307C4.344 22.0027 6.229 22.0017 10 22.0017Z" fill="white" />
                                    <path fillRule="evenodd" clipRule="evenodd" d="M6.721 10.6L8.16 11.8C9.997 13.33 10.915 14.095 12.001 14.095C13.087 14.095 14.006 13.33 15.842 11.799L17.282 10.599C17.635 10.305 17.812 10.157 17.907 9.956C18.001 9.754 18.001 9.524 18.001 9.063V7C18.001 6.68 18.0003 6.38067 17.999 6.102C17.987 4.331 17.901 3.365 17.269 2.732C16.537 2 15.359 2 13.001 2H11.001C8.644 2 7.466 2 6.733 2.732C6.101 3.365 6.013 4.331 6.001 6.102C5.99967 6.38 5.99967 6.67933 6.001 7V9.063C6.001 9.523 6.001 9.754 6.096 9.956C6.19 10.157 6.366 10.305 6.721 10.6ZM9.251 6C9.251 5.80109 9.33002 5.61032 9.47067 5.46967C9.61132 5.32902 9.80209 5.25 10.001 5.25H14.001C14.1999 5.25 14.3907 5.32902 14.5313 5.46967C14.672 5.61032 14.751 5.80109 14.751 6C14.751 6.19891 14.672 6.38968 14.5313 6.53033C14.3907 6.67098 14.1999 6.75 14.001 6.75H10.001C9.80209 6.75 9.61132 6.67098 9.47067 6.53033C9.33002 6.38968 9.251 6.19891 9.251 6ZM10.251 9C10.251 8.80109 10.33 8.61032 10.4707 8.46967C10.6113 8.32902 10.8021 8.25 11.001 8.25H13.001C13.1999 8.25 13.3907 8.32902 13.5313 8.46967C13.672 8.61032 13.751 8.80109 13.751 9C13.751 9.19891 13.672 9.38968 13.5313 9.53033C13.3907 9.67098 13.1999 9.75 13.001 9.75H11.001C10.8021 9.75 10.6113 9.67098 10.4707 9.53033C10.33 9.38968 10.251 9.19891 10.251 9Z" fill="white" />
                                </svg>
                            </div>
                            <div className="flex flex-col ">
                                <span className="text-[13px] text-[#222222]/70">{t('new_footer.contactUs.email.label')}</span>
                                <span dir="ltr" className="text-[12px] lg:text-[14px] font-medium text-[#222222]">{Footer?.find((item: any) => item?.key === 'business_contact_email')?.value}</span>
                            </div>
                        </div>
                        <div className="flex flex-row items-center gap-2.5">
                            <div className="w-[36px] lg:w-[40px] h-[36px] lg:h-[40px]  shrink-0 flex items-center justify-center bg-main-color rounded-full">
                                <svg width="16" height="19" viewBox="0 0 16 19" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M13.6571 2.30377C10.5331 -0.769227 5.46814 -0.769227 2.34414 2.30377C1.60242 3.02841 1.01305 3.894 0.610657 4.84968C0.208265 5.80536 0.000976563 6.83184 0.000976562 7.86877C0.000976562 8.90571 0.208265 9.93219 0.610657 10.8879C1.01305 11.8435 1.60242 12.7091 2.34414 13.4338L8.00014 18.9988L13.6571 13.4338C14.3989 12.7091 14.9882 11.8435 15.3906 10.8879C15.793 9.93219 16.0003 8.90571 16.0003 7.86877C16.0003 6.83184 15.793 5.80536 15.3906 4.84968C14.9882 3.894 14.3989 3.02841 13.6571 2.30377ZM8.00014 10.4988C7.33214 10.4988 6.70514 10.2388 6.23214 9.76677C5.76389 9.29752 5.50092 8.66169 5.50092 7.99877C5.50092 7.33586 5.76389 6.70002 6.23214 6.23077C6.70414 5.75877 7.33214 5.49877 8.00014 5.49877C8.66814 5.49877 9.29614 5.75877 9.76814 6.23077C10.2364 6.70002 10.4994 7.33586 10.4994 7.99877C10.4994 8.66169 10.2364 9.29752 9.76814 9.76677C9.29614 10.2388 8.66814 10.4988 8.00014 10.4988Z" fill="white" />
                                </svg>
                            </div>
                            <div className="flex flex-col ">
                                <span className="text-[13px] text-[#222222]/70 ">{t('new_footer.location.title')}</span>
                                <span className="max-w-[237px] font-medium text-[12px] lg:text-[14px] text-[#222222]">{Footer?.find((item: any) => item?.key === 'business_address')?.value}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="bg-[#222222]/[25%] w-[995px] h-[1px] relative z-4 mt-6" />
            <div className="h-[50px] w-full relative z-4 flex flex-row-reverse items-center justify-center text-[14px] text-[#222222]">
                <span className="font-bold mx-1">{WebDetails?.platform_name || "VendorX"}</span>
                <span>{t('new_footer.copyright')} {year}</span>
            </div>
        </div>
    )
}
