import { useEffect, useState } from "react";
import Pagination from "../../../components/common/pagination/pagination"
import FavStoreCard from "../../../components/fav/favStore";
import { useTranslation } from "react-i18next";
import { HttpMethod, useApi } from "../../../utils/hooks/useApi";
import { Commet } from "react-loading-indicators";

export default function FavStore() {
    const [page, setPage] = useState(1);
    const { t, i18n } = useTranslation()

    const { payLoad, loading, fetchData } = useApi({
        endPoint: 'markets/followed',
        method: HttpMethod.GET,
        withOutToast: true
    })

    useEffect(() => {
        fetchData()
    }, [i18n?.language])

    return (
        <div className="flex flex-col w-full h-full">
            <div className='w-full flex flex-row items-center justify-between pb-2 md:pb-4 md:py-4 xl:mt-2.5 border-b-[1px] border-[#DDDDDD]'>
                <span className='text-[15px] md:text-[20px] font-bold text-main-color'>{t(`my_favorite_stores`)} ({payLoad?.length || 0})</span>
                <div className='h-[37px] w-[160px] md:w-[220px] rounded-full border border-[#E2E2E2] flex items-center flex-row p-1'>
                    <input type="text" placeholder={t(`search_for_store`)} title='Search' className='w-full h-full bg-transparent outline-none px-2.5 text-[12px]' />
                    <button title='Search' type='button' className='w-[28px] shrink-0 h-[28px] bg-main-color rounded-full flex items-center justify-center'>
                        <svg width="17" height="17" viewBox="0 0 17 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M7.79167 14.1667C11.3125 14.1667 14.1667 11.3125 14.1667 7.79169C14.1667 4.27087 11.3125 1.41669 7.79167 1.41669C4.27085 1.41669 1.41667 4.27087 1.41667 7.79169C1.41667 11.3125 4.27085 14.1667 7.79167 14.1667Z" stroke="white" strokeWidth="1.04717" strokeLinecap="round" strokeLinejoin="round" />
                            <path d="M13.4087 14.6553C13.7841 15.7886 14.6412 15.902 15.2999 14.9103C15.902 14.0036 15.5054 13.2599 14.4145 13.2599C13.607 13.2528 13.1537 13.8832 13.4087 14.6553Z" stroke="white" strokeWidth="1.04717" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </button>
                </div>
            </div>
            <div className="flex flex-col w-full">
                {!loading && payLoad?.length > 0 ?
                    <>
                        <div className="grid grid-cols-1 md:grid-cols-2 3xl:grid-cols-3 4xl:grid-cols-4 gap-4 mt-4 w-full h-full min-h-[55vh]">
                            {payLoad?.map((item: any, index: number) => {
                                return (
                                    <FavStoreCard key={index} item={item} />
                                )
                            })}
                        </div>
                        <div className="-mt-5">
                            <Pagination currentPage={page} totalPages={5} onPageChange={(page: number) => { setPage(page) }} />
                        </div>
                    </>
                    : loading ? <div className="relative w-full z-[50] col-span-2">
                        <div className="flex flex-col items-center justify-center relative z-[10] min-h-[50vh] w-full text-center p-6">
                            <Commet color="#F15A29" size="medium" text="" textColor="" />
                        </div>
                    </div> : !loading &&
                    <div className='flex items-center flex-col justify-center md:col-span-2 min-h-[50vh]'>
                        <div className='w-[180px] h-[180px] flex items-center justify-center rounded-full border-2 border-dashed border-main-color'>
                            <div className='w-[150px] h-[150px] flex items-center justify-center rounded-full border-2 border-dashed border-main-color'>
                                <div className='w-[120px] h-[120px] flex items-center justify-center bg-main-color rounded-full shadow-[0px_10px_30px_0px_rgba(0,168,142,0.20)]'>
                                    <svg className="w-[60px] h-[60px]" width="19" height="19" viewBox="0 0 19 19" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path className='fill-white' d="M18.0106 17.4166C18.0106 17.7412 17.7414 18.0104 17.4168 18.0104H1.5835C1.25891 18.0104 0.989746 17.7412 0.989746 17.4166C0.989746 17.0841 1.25891 16.8229 1.5835 16.8229H17.4168C17.7414 16.8229 18.0106 17.0841 18.0106 17.4166Z" fill="#F15A29" />
                                        <path className='fill-white' opacity="0.4" d="M16.625 7.90079V16.8229H2.33545L2.37503 7.89286C2.37503 7.40995 2.5967 6.95082 2.98462 6.64999L8.52628 2.34332C9.09628 1.89207 9.90379 1.89207 10.4738 2.34332L16.0155 6.64999C16.4034 6.95082 16.625 7.40995 16.625 7.90079Z" fill="#F15A29" />
                                        <path className='fill-white' d="M10.6875 6.53125H8.3125C7.98792 6.53125 7.71875 6.26208 7.71875 5.9375C7.71875 5.61292 7.98792 5.34375 8.3125 5.34375H10.6875C11.0121 5.34375 11.2812 5.61292 11.2812 5.9375C11.2812 6.26208 11.0121 6.53125 10.6875 6.53125Z" fill="#F15A29" />
                                        <path className='fill-white' d="M12.2707 8.70837H6.729C6.07192 8.70837 5.5415 9.23879 5.5415 9.89587V17.4167H13.4582V9.89587C13.4582 9.23879 12.9278 8.70837 12.2707 8.70837ZM8.51025 14.0521C8.51025 14.3767 8.24109 14.6459 7.9165 14.6459C7.59192 14.6459 7.32275 14.3767 7.32275 14.0521V12.8646C7.32275 12.54 7.59192 12.2709 7.9165 12.2709C8.24109 12.2709 8.51025 12.54 8.51025 12.8646V14.0521Z" fill="#F15A29" />
                                    </svg>
                                </div>
                            </div>
                        </div>
                        <span className='font-bold text-[26px] text-third-color mt-2 [text-shadow:_0px_2px_4px_rgb(0_0_0_/_0.05)]'>{t('no_fav_stores')}</span>
                        <span className='text-[16px] text-[#777777] max-w-[307px] text-center mt-1'>{t(`we_coudlnt_find_any_fav_store`)}</span>
                    </div>
                }
            </div>
        </div>
    )
}
