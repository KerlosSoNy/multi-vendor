import { useEffect } from "react";
import OffersCard from "../../../components/offers/offersCard";
import { HttpMethod, useApi } from "../../../utils/hooks/useApi";
import { Commet } from "react-loading-indicators";
import { useTranslation } from "react-i18next";

export default function Offers() {
    const { fetchData, loading, payLoad } = useApi({
        endPoint: 'coupons',
        method: HttpMethod.GET,
        withOutToast: true
    })
    const { t, i18n } = useTranslation()
    useEffect(() => {
        fetchData()
    }, [i18n?.language])
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 2xl:grid-cols-3 gap-3 w-full h-full">
            {!loading && payLoad?.length > 0 ?
                <>
                    {
                        payLoad?.length > 0 &&
                        payLoad?.map((item: any, index: number) => (
                            <OffersCard key={index} item={item} />
                        ))
                    }
                    {/* <Pagination currentPage={page} totalPages={5} onPageChange={(page: number) => { setPage(page) }} /> */}
                </>
                : loading ? <div className="relative col-span-3 w-full z-[50]">
                    <div className="flex flex-col items-center justify-center relative z-[10] min-h-[50vh] w-full text-center p-6">
                        <Commet color="#F15A29" size="medium" text="" textColor="" />
                    </div>
                </div> :
                    <div className='flex items-center col-span-3 flex-col justify-center min-h-[50vh]'>
                        <div className='w-[180px] h-[180px] flex items-center justify-center rounded-full border-2 border-dashed border-main-color'>
                            <div className='w-[150px] h-[150px] flex items-center justify-center rounded-full border-2 border-dashed border-main-color'>
                                <div className='w-[120px] h-[120px] flex items-center justify-center bg-main-color rounded-full shadow-[0px_10px_30px_0px_rgba(0,168,142,0.20)]'>
                                    <svg className="w-[80px] h-[72px]" width="19" height="19" viewBox="0 0 19 19" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path className='stroke-white' d="M3.15788 11.6061L1.95455 10.4028C1.46372 9.91195 1.46372 9.10445 1.95455 8.61361L3.15788 7.41026C3.36371 7.20443 3.52996 6.80068 3.52996 6.51568V4.81357C3.52996 4.11691 4.09996 3.54693 4.79663 3.54693H6.49871C6.78371 3.54693 7.18746 3.3807 7.3933 3.17487L8.59662 1.97152C9.08746 1.48069 9.89496 1.48069 10.3858 1.97152L11.5891 3.17487C11.795 3.3807 12.1987 3.54693 12.4837 3.54693H14.1858C14.8825 3.54693 15.4525 4.11691 15.4525 4.81357V6.51568C15.4525 6.80068 15.6187 7.20443 15.8245 7.41026L17.0279 8.61361C17.5187 9.10445 17.5187 9.91195 17.0279 10.4028L15.8245 11.6061C15.6187 11.812 15.4525 12.2157 15.4525 12.5007V14.2027C15.4525 14.8994 14.8825 15.4695 14.1858 15.4695H12.4837C12.1987 15.4695 11.795 15.6357 11.5891 15.8415L10.3858 17.0449C9.89496 17.5357 9.08746 17.5357 8.59662 17.0449L7.3933 15.8415C7.18746 15.6357 6.78371 15.4695 6.49871 15.4695H4.79663C4.09996 15.4695 3.52996 14.8994 3.52996 14.2027V12.5007C3.52996 12.2078 3.36371 11.8041 3.15788 11.6061Z" stroke="#F15A29" strokeWidth="1.1875" strokeLinecap="round" strokeLinejoin="round" />
                                        <path className='stroke-white' d="M7.125 11.875L11.875 7.125" stroke="#F15A29" strokeWidth="1.1875" strokeLinecap="round" strokeLinejoin="round" />
                                        <path className='stroke-white' d="M11.475 11.4792H11.4821" stroke="#F15A29" strokeWidth="1.58333" strokeLinecap="round" strokeLinejoin="round" />
                                        <path className='stroke-white' d="M7.51648 7.52083H7.5236" stroke="#F15A29" strokeWidth="1.58333" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </div>
                            </div>
                        </div>
                        <span className='font-bold text-[26px] text-third-color mt-2 [text-shadow:_0px_2px_4px_rgb(0_0_0_/_0.05)]'>{t("offers.noCouponsTitle")}</span>
                        <span className='text-[16px] text-[#777777] max-w-[307px] text-center mt-1'> {t("offers.noCouponsSubtitle")}</span>
                    </div>
            }
        </div>
    )
}
