import { useEffect, useState } from 'react';
import Pagination from '../../components/common/pagination/pagination';
import FavCard from '../../components/fav/favCard';
import MainLayout from '../../layouts/mainLayout'
import { useTranslation } from 'react-i18next';
import { HttpMethod, useMultiApi } from '../../utils/hooks/useMultiApi';
import { Commet } from 'react-loading-indicators';
import NewStoriesComponent from '../../components/showStore/reworkedStories/stories.tsx'

export default function Favorite() {
    const [page, setPage] = useState(1);
    const { returnedData, loading, fetchData } = useMultiApi()
    const [selectedTab, setSelectedTab] = useState<string | null>(null);
    useEffect(() => {
        fetchData('tabs', {
            endPoint: 'favorites',
            method: HttpMethod.GET,
            withOutToast: true
        })
    }, [page])
    const { t, i18n } = useTranslation();

    useEffect(() => {
        if (selectedTab) {
            fetchData('favorites', {
                endPoint: 'favorites/items',
                method: HttpMethod.POST,
                withOutToast: true,
                payload: { object_type: selectedTab }
            })
        }
    }, [selectedTab, i18n?.language])

    useEffect(() => {
        if (returnedData?.tabs?.length > 0) {
            setSelectedTab(returnedData.tabs[0].model_name)
        }
    }, [returnedData.tabs])
    return (
        <MainLayout>
            <div className='flex flex-col px-[10px] md:px-[38px] py-[28px]'>
                <div className='flex flex-col items-center justify-center w-full h-[182px] relative bg-gradient-to-br from-second-color to-third-color'>
                    <img src="/images/backgrounds/favBg.png" alt="Background" className="absolute top-0 left-0 w-full h-full  object-cover " />
                    <div className='flex flex-col items-center justify-end h-[128px] relative z-2'>
                        <img src="/images/icons/heart-02.png" alt="Icon" className="absolute top-0 left-1/2 -translate-x-1/2" />
                        <span className='px-[27.5px] h-[50px] md:h-[70px] flex items-center justify-center relative text-[30px] md:text-[45px] mb-5 md:mb-0 font-bold text-white rounded-full bg-main-color'>
                            <span className='z-3'>{t(`favorite_products_title`)}</span>
                            <div className='w-full h-full bg-main-color absolute rounded-full z-2' />
                            <div className='w-full h-full bg-white absolute z-1 rounded-full -rotate-3' />
                        </span>
                    </div>
                </div>
                <div className='w-full flex flex-row items-center justify-between py-2.5 md:py-4 mt-2.5 border-b-[1px] border-[#DDDDDD]'>
                    <span className='text-[14px] md:text-[20px] font-bold text-main-color'>{t(selectedTab === "Story"
                        ? "stories_count" : `favorite_products_count`, { count: returnedData?.favorites?.length || 0 })}</span>
                    <div className='h-[28px] md:h-[37px] w-[180px] md:w-[220px] rounded-full border border-[#E2E2E2] flex items-center flex-row p-1'>
                        <input type="text" placeholder={t(`search_placeholder`)} title='Search' className='w-full h-full bg-transparent outline-none px-2.5 text-[12px]' />
                        <button title='Search' type='button' className='w-[20px] md:w-[28px] shrink-0 h-[20px] md:h-[28px] bg-main-color rounded-full flex items-center justify-center'>
                            <svg className='md:w-[17px] md:h-[17px] w-[12px] h-[12px]' width="17" height="17" viewBox="0 0 17 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M7.79167 14.1667C11.3125 14.1667 14.1667 11.3125 14.1667 7.79169C14.1667 4.27087 11.3125 1.41669 7.79167 1.41669C4.27085 1.41669 1.41667 4.27087 1.41667 7.79169C1.41667 11.3125 4.27085 14.1667 7.79167 14.1667Z" stroke="white" strokeWidth="1.04717" strokeLinecap="round" strokeLinejoin="round" />
                                <path d="M13.4087 14.6553C13.7841 15.7886 14.6412 15.902 15.2999 14.9103C15.902 14.0036 15.5054 13.2599 14.4145 13.2599C13.607 13.2528 13.1537 13.8832 13.4087 14.6553Z" stroke="white" strokeWidth="1.04717" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </button>
                    </div>
                </div>

                {!loading.favorites && !loading.tabs && returnedData?.favorites?.length > 0 ?
                    <>

                        <div className='bg-white rounded-full shadow-2xl mx-auto h-[54px] p-2 flex flex-row max-w-[95%] overflow-x-auto items-center mt-2'>
                            {
                                returnedData?.tabs?.length > 0 &&
                                returnedData?.tabs?.map((tab: any, index: number) => (
                                    <button key={index} onClick={() => { setSelectedTab(tab.model_name) }} className={`flex items-center h-full px-4 ${tab.model_name === selectedTab ? 'bg-main-color text-white' : 'bg-white text-black'} rounded-full`}>
                                        {tab.tab_name}
                                    </button>
                                ))
                            }
                        </div>
                        {selectedTab === "Story" && returnedData?.favorites?.length > 0 && <div className="flex flex-row items-center gap-[38px] mt-[30px] xl:mt-[62px]">
                            <NewStoriesComponent stories={returnedData?.favorites} isSeperated={false} />
                        </div>}
                        {selectedTab !== "Story" &&
                            <div className='grid grid-cols-2 2md:grid-cols-3 xl:grid-cols-4 3xl:grid-cols-5 4xl:grid-cols-6 gap-[14px] md:gap-[24px] xl:gap-[50px] mt-[30px]'>
                                {
                                    returnedData?.favorites.map((product: any, index: number) => (
                                        <FavCard key={index} item={product} />
                                    ))
                                }
                            </div>
                        }
                        <Pagination currentPage={page} totalPages={5} onPageChange={(page: number) => { setPage(page) }} />
                    </> : loading.favorites ? <div className="relative w-full z-[50]">
                        <div className="flex flex-col items-center justify-center relative z-[10] min-h-[50vh] w-full text-center p-6">
                            <Commet color="#F15A29" size="medium" text="" textColor="" />
                        </div>
                    </div> : loading.favorites === false &&
                    <div className='flex items-center flex-col justify-center min-h-[50vh]'>
                        <div className='w-[180px] h-[180px] flex items-center justify-center rounded-full border-2 border-dashed border-main-color'>
                            <div className='w-[150px] h-[150px] flex items-center justify-center rounded-full border-2 border-dashed border-main-color'>
                                <div className='w-[120px] h-[120px] flex items-center justify-center bg-main-color rounded-full shadow-[0px_10px_30px_0px_rgba(0,168,142,0.20)]'>
                                    <svg width="80" height="72" viewBox="0 0 80 72" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M42.418 70.6461C41.092 71.118 38.908 71.118 37.582 70.6461C26.272 66.7528 1 50.5112 1 22.9831C1 10.8315 10.711 1 22.684 1C29.782 1 36.061 4.46068 40 9.80899C43.939 4.46068 50.257 1 57.316 1C69.289 1 79 10.8315 79 22.9831C79 50.5112 53.728 66.7528 42.418 70.6461Z" fill="white" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </div>
                            </div>
                        </div>
                        <span className='font-bold text-[26px] text-third-color mt-2 [text-shadow:_0px_2px_4px_rgb(0_0_0_/_0.05)]'>{t('no_favorites_title')}</span>
                        <span className='text-[16px] text-[#777777] max-w-[307px] text-center mt-1'>{t(`no_favorites_description`)}</span>
                        <button className='flex flex-row items-center justify-center gap-1  px-[15px] h-[44px] rounded-[16px] bg-gradient-to-br from-second-color to-[#F7931E] mt-5'>
                            <span className='text-[32px] font-bold text-white'>+</span>
                            <span className='text-[20px] font-bold text-white'>{t('add_favorite_products')}</span>
                        </button>
                    </div>
                }
            </div>
        </MainLayout>
    )
}
