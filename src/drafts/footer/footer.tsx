import { useTranslation } from "react-i18next"
import { useSelector } from "react-redux"
import { Link } from "react-router"
import type { RootState } from "../../utils/redux/store"

export default function Footer() {
    const { t, i18n } = useTranslation()
    const Footer = useSelector((state: RootState) => state?.footerSlice?.footerData)
    const WebDetails = useSelector((state: RootState) => state?.webDetails?.details)
    const year = new Date().getFullYear()
    return (
        <div className="relative w-full h-[352px] pb-20 rounded-t-[25px] overflow-hidden px-[55px] pt-[57px] bg-second-color mt-1 flex flex-col items-center justify-between z-[100]">
            <div className="w-[110%] h-full absolute background-footer rounded-2xl top-0"></div>

            <img src="/images/backgrounds/whiteCloud.png" alt="Cloud" className="absolute -bottom-10 w-[110%] object-cover h-[100%]" />
            <div className="w-[130px] h-[130px] bg-gradient-to-br from-second-color to-main-color rounded-full absolute -bottom-6 -start-14" />
            <div className="flex flex-row items-start justify-between w-full">
                <div className="flex flex-col items-start relative z-[2] max-w-[272px]">
                    <img src={WebDetails?.platform_logo || "/images/logos/vendorX.png"} alt={WebDetails?.platform_name} className="w-[165px] h-[64px] mb-2" />
                    <span className="text-[15px] text-white leading-[26px] mt-1">{t(`footer.aboutUs`)}</span>
                </div>
                <div className="flex flex-col relative z-[2]">
                    <div className="relative z-[2]">
                        <span className="text-[22px] font-bold text-white leading-[26px]">{t(`footer.sections`)}</span>
                        <div className="w-[40px] h-[3px] bg-white mt-[18px]"></div>
                    </div>
                    <div className="max-w-[125px] min-w-[125px] mt-2 border-b-[1px] border-[#EEEEEE] flex flex-row items-center py-[15px]">
                        <svg className={`${i18n.language === "en" ? "rotate-y-180" : ""}`} width="9" height="13" viewBox="0 0 9 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M1.05469 6.3125L6.35938 0.980469C6.63281 0.734375 7.04297 0.734375 7.28906 0.980469L7.91797 1.60938C8.16406 1.85547 8.16406 2.26562 7.91797 2.53906L3.70703 6.75L7.91797 10.9883C8.16406 11.2617 8.16406 11.6719 7.91797 11.918L7.28906 12.5469C7.04297 12.793 6.63281 12.793 6.35938 12.5469L1.05469 7.21484C0.808594 6.96875 0.808594 6.55859 1.05469 6.3125Z" fill="white" />
                        </svg>
                        <Link to="/" className="ms-[11px] text-[15px] text-white">{t(`footer.home`)}</Link>
                    </div>
                    <div className="max-w-[125px] min-w-[125px] mt-2  flex flex-row items-center py-[15px]">
                        <svg className={`${i18n.language === "en" ? "rotate-y-180" : ""}`} width="9" height="13" viewBox="0 0 9 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M1.05469 6.3125L6.35938 0.980469C6.63281 0.734375 7.04297 0.734375 7.28906 0.980469L7.91797 1.60938C8.16406 1.85547 8.16406 2.26562 7.91797 2.53906L3.70703 6.75L7.91797 10.9883C8.16406 11.2617 8.16406 11.6719 7.91797 11.918L7.28906 12.5469C7.04297 12.793 6.63281 12.793 6.35938 12.5469L1.05469 7.21484C0.808594 6.96875 0.808594 6.55859 1.05469 6.3125Z" fill="white" />
                        </svg>
                        <Link to="/contact" className="ms-[11px] text-[15px] text-white">{t(`footer.contactUs`)}</Link>
                    </div>
                </div>
                <div className="p-[14px] rounded-[9px] min-w-[232px] overflow-hidden relative z-[2] bg-[#FFD8CB]/30 flex flex-col items-start shadow-[0px_4.407080173492432px_11.0177001953125px_0px_rgba(0,0,0,0.05)] backdrop-blur-[2px]">
                    <div className="bg-[#FFF8F1] absolute w-full h-full top-0 left-0 z-[0] ">
                        {/* {Second Background} */}
                    </div>
                    <span className="font-bold text-[24px] text-main-color relative z-[1]">{t(`footer.callUs`)}</span>
                    <span className="font-[400] text-[10px] text-[#777777] relative z-[1]">{t(`footer.we_are_here_to_help_you`)}</span>
                    <div className="flex flex-row w-full items-center py-[8.5px] px-[7px] relative z-[1] bg-white rounded-[7px] mt-[11px] shadow-[0px_2.203540086746216px_6.610620021820068px_0px_rgba(0,0,0,0.03)]">
                        <div className="flex items-center justify-center bg-main-color/10 w-[20px] h-[20px] rounded-[5px]">
                            <svg width="8" height="10" viewBox="0 0 8 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path className="fill-main-color" d="M3.39844 8.94922C0.832031 5.25781 0.375 4.87109 0.375 3.5C0.375 1.63672 1.86914 0.125 3.75 0.125C5.61328 0.125 7.125 1.63672 7.125 3.5C7.125 4.87109 6.65039 5.25781 4.08398 8.94922C3.92578 9.19531 3.55664 9.19531 3.39844 8.94922ZM3.75 4.90625C4.52344 4.90625 5.15625 4.29102 5.15625 3.5C5.15625 2.72656 4.52344 2.09375 3.75 2.09375C2.95898 2.09375 2.34375 2.72656 2.34375 3.5C2.34375 4.29102 2.95898 4.90625 3.75 4.90625Z" fill="#FF5722" />
                            </svg>
                        </div>
                        <div className="flex flex-col items-start ms-2">
                            <span className="font-[400] text-[5px] text-[#999999]">{t(`footer.address`)}</span>
                            <span className="font-bold text-[7px] text-dark-text">{Footer?.find((item: any) => item?.key === 'business_address')?.value}</span>
                        </div>
                    </div>
                    <div className="flex flex-row w-full items-center py-[8.5px] px-[7px] relative z-[1] bg-white rounded-[7px] mt-[9px] shadow-[0px_2.203540086746216px_6.610620021820068px_0px_rgba(0,0,0,0.03)]">
                        <div className="flex items-center justify-center bg-main-color/10 w-[20px] h-[20px] rounded-[5px]">
                            <svg width="10" height="10" viewBox="0 0 10 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path className="fill-main-color" d="M8.86133 6.48828C9.00195 6.55859 9.10742 6.7168 9.10742 6.89258C9.10742 6.91016 9.10742 6.94531 9.10742 6.98047L8.68555 8.80859C8.63281 9.00195 8.47461 9.125 8.28125 9.125C3.76367 9.125 0.125 5.48633 0.125 0.96875C0.125 0.775391 0.248047 0.617188 0.441406 0.564453L2.26953 0.142578C2.30469 0.142578 2.33984 0.125 2.35742 0.125C2.5332 0.125 2.69141 0.230469 2.76172 0.388672L3.60547 2.35742C3.62305 2.41016 3.64062 2.46289 3.64062 2.51562C3.64062 2.65625 3.57031 2.7793 3.48242 2.84961L2.41016 3.72852C3.06055 5.09961 4.15039 6.18945 5.52148 6.83984L6.40039 5.76758C6.4707 5.67969 6.59375 5.60938 6.7168 5.60938C6.78711 5.60938 6.83984 5.62695 6.89258 5.64453L8.86133 6.48828Z" fill="#FF5722" />
                            </svg>
                        </div>
                        <div className="flex flex-col items-start ms-2">
                            <span className="font-[400] text-[5px] text-[#999999]">{t(`footer.phoneNumber`)}</span>
                            <span className="font-bold text-[7px] text-dark-text">{Footer?.find((item: any) => item?.key === 'business_contact_number')?.value}</span>
                        </div>
                    </div>
                    <div className="flex flex-row w-full items-center py-[8.5px] px-[7px] relative z-[1] bg-white rounded-[7px] mt-[9px] shadow-[0px_2.203540086746216px_6.610620021820068px_0px_rgba(0,0,0,0.03)]">
                        <div className="flex items-center justify-center bg-main-color/10 w-[20px] h-[20px] rounded-[5px]">
                            <svg width="10" height="7" viewBox="0 0 10 7" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path className="fill-main-color" d="M8.94922 2.48242C9.01953 2.42969 9.125 2.48242 9.125 2.57031V6.15625C9.125 6.63086 8.73828 7 8.28125 7H0.96875C0.494141 7 0.125 6.63086 0.125 6.15625V2.57031C0.125 2.48242 0.212891 2.42969 0.283203 2.48242C0.6875 2.79883 1.19727 3.18555 2.99023 4.48633C3.35938 4.75 3.99219 5.33008 4.625 5.33008C5.24023 5.33008 5.89062 4.75 6.24219 4.48633C8.03516 3.18555 8.54492 2.79883 8.94922 2.48242ZM4.625 4.75C4.20312 4.76758 3.62305 4.24023 3.32422 4.0293C0.986328 2.3418 0.810547 2.18359 0.283203 1.76172C0.177734 1.69141 0.125 1.56836 0.125 1.42773V1.09375C0.125 0.636719 0.494141 0.25 0.96875 0.25H8.28125C8.73828 0.25 9.125 0.636719 9.125 1.09375V1.42773C9.125 1.56836 9.05469 1.69141 8.94922 1.76172C8.42188 2.18359 8.24609 2.3418 5.9082 4.0293C5.60938 4.24023 5.0293 4.76758 4.625 4.75Z" fill="#FF5722" />
                            </svg>
                        </div>
                        <div className="flex flex-col items-start ms-2">
                            <span className="font-[400] text-[5px] text-[#999999]">{t(`footer.email`)}</span>
                            <span className="font-bold text-[7px] text-dark-text">{Footer?.find((item: any) => item?.key === 'business_contact_email')?.value}</span>
                        </div>
                    </div>
                    {/* Social Media */}
                    <div className="flex flex-row items-center w-full justify-center relative z-[1] gap-[6px] mt-5">
                        <div className="rounded-full w-[18px] h-[18px] bg-white flex items-center justify-center">
                            {/* Linkedin */}
                            <svg width="8" height="7" viewBox="0 0 8 7" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path className="fill-main-color" d="M1.6875 7H0.234375V2.32812H1.6875V7ZM0.953125 1.70312C0.5 1.70312 0.125 1.3125 0.125 0.84375C0.125 0.390625 0.5 0.015625 0.953125 0.015625C1.42188 0.015625 1.79688 0.390625 1.79688 0.84375C1.79688 1.3125 1.42188 1.70312 0.953125 1.70312ZM7.10938 7H5.67188V4.73438C5.67188 4.1875 5.65625 3.5 4.90625 3.5C4.15625 3.5 4.04688 4.07812 4.04688 4.6875V7H2.59375V2.32812H3.98438V2.96875H4C4.20312 2.60938 4.67188 2.21875 5.375 2.21875C6.84375 2.21875 7.125 3.1875 7.125 4.4375V7H7.10938Z" fill="#FF5722" />
                            </svg>
                        </div>
                        <div className="rounded-full w-[18px] h-[18px] bg-white flex items-center justify-center">
                            {/* Instagram */}
                            <svg width="8" height="8" viewBox="0 0 8 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path className="fill-main-color" d="M3.625 2.20312C4.60938 2.20312 5.42188 3.01562 5.42188 4C5.42188 5 4.60938 5.79688 3.625 5.79688C2.625 5.79688 1.82812 5 1.82812 4C1.82812 3.01562 2.625 2.20312 3.625 2.20312ZM3.625 5.17188C4.26562 5.17188 4.78125 4.65625 4.78125 4C4.78125 3.35938 4.26562 2.84375 3.625 2.84375C2.96875 2.84375 2.45312 3.35938 2.45312 4C2.45312 4.65625 2.98438 5.17188 3.625 5.17188ZM5.90625 2.14062C5.90625 2.375 5.71875 2.5625 5.48438 2.5625C5.25 2.5625 5.0625 2.375 5.0625 2.14062C5.0625 1.90625 5.25 1.71875 5.48438 1.71875C5.71875 1.71875 5.90625 1.90625 5.90625 2.14062ZM7.09375 2.5625C7.125 3.14062 7.125 4.875 7.09375 5.45312C7.0625 6.01562 6.9375 6.5 6.53125 6.92188C6.125 7.32812 5.625 7.45312 5.0625 7.48438C4.48438 7.51562 2.75 7.51562 2.17188 7.48438C1.60938 7.45312 1.125 7.32812 0.703125 6.92188C0.296875 6.5 0.171875 6.01562 0.140625 5.45312C0.109375 4.875 0.109375 3.14062 0.140625 2.5625C0.171875 2 0.296875 1.5 0.703125 1.09375C1.125 0.6875 1.60938 0.5625 2.17188 0.53125C2.75 0.5 4.48438 0.5 5.0625 0.53125C5.625 0.5625 6.125 0.6875 6.53125 1.09375C6.9375 1.5 7.0625 2 7.09375 2.5625ZM6.34375 6.0625C6.53125 5.60938 6.48438 4.51562 6.48438 4C6.48438 3.5 6.53125 2.40625 6.34375 1.9375C6.21875 1.64062 5.98438 1.39062 5.6875 1.28125C5.21875 1.09375 4.125 1.14062 3.625 1.14062C3.10938 1.14062 2.01562 1.09375 1.5625 1.28125C1.25 1.40625 1.01562 1.64062 0.890625 1.9375C0.703125 2.40625 0.75 3.5 0.75 4C0.75 4.51562 0.703125 5.60938 0.890625 6.0625C1.01562 6.375 1.25 6.60938 1.5625 6.73438C2.01562 6.92188 3.10938 6.875 3.625 6.875C4.125 6.875 5.21875 6.92188 5.6875 6.73438C5.98438 6.60938 6.23438 6.375 6.34375 6.0625Z" fill="#FF5722" />
                            </svg>
                        </div>
                        <div className="rounded-full w-[18px] h-[18px] bg-white flex items-center justify-center">
                            {/* Twitter */}
                            <svg width="9" height="8" viewBox="0 0 9 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path className="fill-main-color" d="M7.29688 2.375C7.29688 2.45312 7.29688 2.51562 7.29688 2.59375C7.29688 4.76562 5.65625 7.25 2.64062 7.25C1.70312 7.25 0.84375 6.98438 0.125 6.51562C0.25 6.53125 0.375 6.54688 0.515625 6.54688C1.28125 6.54688 1.98438 6.28125 2.54688 5.84375C1.82812 5.82812 1.21875 5.35938 1.01562 4.70312C1.125 4.71875 1.21875 4.73438 1.32812 4.73438C1.46875 4.73438 1.625 4.70312 1.75 4.67188C1 4.51562 0.4375 3.85938 0.4375 3.0625V3.04688C0.65625 3.17188 0.921875 3.23438 1.1875 3.25C0.734375 2.95312 0.453125 2.45312 0.453125 1.89062C0.453125 1.57812 0.53125 1.29688 0.671875 1.0625C1.48438 2.04688 2.70312 2.70312 4.0625 2.78125C4.03125 2.65625 4.01562 2.53125 4.01562 2.40625C4.01562 1.5 4.75 0.765625 5.65625 0.765625C6.125 0.765625 6.54688 0.953125 6.85938 1.28125C7.21875 1.20312 7.57812 1.0625 7.89062 0.875C7.76562 1.26562 7.51562 1.57812 7.17188 1.78125C7.5 1.75 7.82812 1.65625 8.10938 1.53125C7.89062 1.85938 7.60938 2.14062 7.29688 2.375Z" fill="#FF5722" />
                            </svg>

                        </div>
                        <div className="rounded-full w-[18px] h-[18px] bg-white flex items-center justify-center">
                            {/* Facebook */}
                            <svg width="5" height="8" viewBox="0 0 5 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path className="fill-main-color" d="M4.48438 4.5H3.3125V8H1.75V4.5H0.46875V3.0625H1.75V1.95312C1.75 0.703125 2.5 0 3.64062 0C4.1875 0 4.76562 0.109375 4.76562 0.109375V1.34375H4.125C3.5 1.34375 3.3125 1.71875 3.3125 2.125V3.0625H4.70312L4.48438 4.5Z" fill="#FF5722" />
                            </svg>
                        </div>
                    </div>
                </div>
            </div>

            <div className="absolute bottom-5 w-full flex flex-row items-center justify-center">
                <span className="relative z-[2] text-[14px] font-[400px] text-white">© {year} - {t(`footer.rightsReserved`)} <span className="font-bold">{WebDetails?.platform_name || "VendorX"}</span></span>
            </div>
        </div>
    )
}
