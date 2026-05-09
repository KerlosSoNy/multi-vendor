import { useEffect, useState } from "react";
import AddressCard from "../../../components/address/addressCard";
import AddNewAddressPopUp from "../../../components/address/addressDialog";
import { useDispatch, useSelector } from "react-redux";
import { type AppDispatch, type RootState } from "../../../utils/redux/store";
import { setAddressDialog } from "../../../utils/redux/slices/addressDialog";
import { useTranslation } from "react-i18next";
import { HttpMethod, useApi } from "../../../utils/hooks/useApi";
import { Commet } from "react-loading-indicators";
import axiosInstance from "../../../utils/axios/axsionInstance";
import { showToast } from "../../../utils/redux/slices/toast";
import Pagination from "../../../components/common/pagination/pagination";

export default function MyAddress() {
    const dispatch = useDispatch<AppDispatch>();
    const [activeTab, setActiveTab] = useState<string | null>(null);
    const Token = useSelector((state: RootState) => state?.tokenSlice.token)
    const [page, setPage] = useState(1);

    const { t, i18n } = useTranslation()
    const tabs = [
        {
            id: 1,
            type: null,
            name: t(`main_address.all_addresses`),
        },
        {
            id: 2,
            type: "home",
            name: t(`main_address.home`),
        },
        {
            id: 3,
            type: "office",
            name: t(`main_address.company`),
        },
        {
            id: 4,
            type: "apartment",
            name: t(`main_address.apartment`),
        }
    ]
    // Fetcch Data of addresses
    const { fetchData, payLoad, loading } = useApi({
        endPoint: "addresses",
        method: HttpMethod.GET,
        withOutToast: true,
        params: activeTab ? `?type=${activeTab}&page=${page}` : `?page=${page}`
    })


    const handleConfirmDelete = (id: number) => {
        axiosInstance.delete(`/${import.meta.env.VITE_API_APP_TYPE}/${import.meta.env.VITE_API_VERSION}/addresses/${id}`).then((res) => {
            fetchData()
            dispatch(showToast(res?.data?.message, "success"))
        }).catch((err: any) => {
            dispatch(showToast(err?.response?.data?.message, "error"))
        })
    }

    useEffect(() => {
        if (Token) {
            fetchData()
        }
    }, [i18n.language, activeTab])
    console.log(payLoad, "payLoad")
    return (
        <div className="flex flex-col w-full gap-[23px]">
            <div className="flex flex-row md:grid grid-cols-4 p-[9px] gap-[9px] h-[58px] xl:h-[68px] max-w-full overflow-x-auto rounded-[18px] shadow-[0px_4.413601398468018px_22.06800651550293px_0px_rgba(0,0,0,0.08)]">
                {
                    tabs.map((tab) => (
                        <button
                            title="tab"
                            type="button"
                            key={tab.id}
                            onClick={() => setActiveTab(tab.type)}
                            className={`text-[17px] font-bold min-w-[120px] shrink-0 rounded-[14px] duration-500 transition-all hover:cursor-pointer ${tab.type === activeTab ? 'text-[white] bg-gradient-to-br from-main-color to-second-color shadow-[0px_4.413601398468018px_16.55100440979004px_0px_rgba(255,127,92,0.30)]' : 'text-[#64748B]'}`}
                        >
                            {tab.name}
                        </button>
                    ))
                }
            </div>
            <div className="flex flex-row items-center justify-between w-full">
                <span className="text-[16px] md:text-[24px] font-bold text-[#2C3E50]">{t(`main_address.saved_addresses`)}</span>
                <button
                    className="bg-gradient-to-bl from-second-color to-[#F7931E] flex items-center justify-center h-[35px] md:h-[46px] px-[12px] md:px-[17.5px] rounded-[8px] text-[10px] md:text-[12px] font-bold text-white"
                    type="button"
                    onClick={() => dispatch(setAddressDialog(true))}
                >
                    {t(`main_address.add_new_address`)}
                </button>
            </div>
            <div className="flex flex-col w-full gap-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                    {
                        !loading ? payLoad?.data?.length !== 0 ? (payLoad?.data?.map((address: any, index: number) => (
                            <AddressCard key={index} address={address} handleConfirmDelete={handleConfirmDelete} />
                        ))) : (
                            <div className="relative col-span-2 w-full flex flex-col items-center justify-center z-[50] mt-[57px] py-[105px]">
                                <div className="w-[180px] h-[180px] rounded-full relative flex items-center justify-center">
                                    <img src="/images/backgrounds/borders.png" alt="" className="absolute top-0 left-0 w-full h-full" />
                                    <div className="w-[120px] flex items-center justify-center h-[120px] rounded-full relative z-[3] bg-[#FF7043] shadow-[0px_10px_30px_0px_rgba(0,168,142,0.20)]">
                                        <svg width="76" height="76" viewBox="0 0 76 76" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path opacity="0.4" d="M6.65039 69.6667V19.0951C6.65039 12.7301 9.81722 9.53174 16.1189 9.53174H35.8472C42.1488 9.53174 45.2838 12.7301 45.2838 19.0951V69.6667" fill="white" />
                                            <path d="M34.0413 28.5H18.3662C17.0679 28.5 15.9912 27.4233 15.9912 26.125C15.9912 24.8267 17.0679 23.75 18.3662 23.75H34.0413C35.3396 23.75 36.4163 24.8267 36.4163 26.125C36.4163 27.4233 35.3396 28.5 34.0413 28.5Z" fill="white" />
                                            <path d="M34.0413 40.375H18.3662C17.0679 40.375 15.9912 39.2983 15.9912 38C15.9912 36.7017 17.0679 35.625 18.3662 35.625H34.0413C35.3396 35.625 36.4163 36.7017 36.4163 38C36.4163 39.2983 35.3396 40.375 34.0413 40.375Z" fill="white" />
                                            <path d="M26.125 72.0417C24.8267 72.0417 23.75 70.9651 23.75 69.6667V57.7917C23.75 56.4934 24.8267 55.4167 26.125 55.4167C27.4233 55.4167 28.5 56.4934 28.5 57.7917V69.6667C28.5 70.9651 27.4233 72.0417 26.125 72.0417Z" fill="white" />
                                            <path d="M72.8332 67.2921H65.6448V57.7921C68.6531 56.8105 70.8382 53.9921 70.8382 50.6671V44.3338C70.8382 40.1855 67.4498 36.7971 63.3015 36.7971C59.1531 36.7971 55.7648 40.1855 55.7648 44.3338V50.6671C55.7648 53.9605 57.9181 56.7471 60.8631 57.7604V67.2921H3.1665C1.86817 67.2921 0.791504 68.3688 0.791504 69.6671C0.791504 70.9655 1.86817 72.0421 3.1665 72.0421H63.1115C63.1748 72.0421 63.2064 72.0738 63.2698 72.0738C63.3331 72.0738 63.3649 72.0421 63.4283 72.0421H72.8332C74.1315 72.0421 75.2082 70.9655 75.2082 69.6671C75.2082 68.3688 74.1315 67.2921 72.8332 67.2921Z" fill="white" />
                                        </svg>
                                    </div>
                                </div>
                                <span className="font-bold text-[26px] text-dark-text">{t(`address.no_address_saved`)}</span>
                                <span className="mt-[4px] text-[16px] text-[#777777] max-w-[307px] text-center">{t(`address.we_didnt_find_any_address`)}</span>
                                <button
                                    className="bg-gradient-to-br from-second-color to-[#F7931E] flex items-center justify-center h-[44px] px-[28px] rounded-[16px] text-[20px] mt-[24px] font-bold text-white shadow-[0px_8px_15px_0px_rgba(0,168,142,0.15)]"
                                    type="button"
                                    onClick={() => dispatch(setAddressDialog(true))}
                                >
                                    {t(`main_address.add_new_address`)}
                                </button>
                            </div>
                        ) :
                            <div className="relative col-span-2 w-full z-[50]">
                                <div className="flex flex-col items-center justify-center relative z-[10] min-h-[50vh] w-full text-center p-6">
                                    <Commet color="#F88D23" size="medium" text="" textColor="" />
                                </div>
                            </div>
                    }
                </div>
                <Pagination currentPage={page} totalPages={payLoad?.pagination?.total_pages} onPageChange={(page: number) => { setPage(page) }} />
            </div>
            <AddNewAddressPopUp fetchData={fetchData} />
        </div>
    )
}
