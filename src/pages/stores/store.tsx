import { useTranslation } from "react-i18next";
import MainLayout from "../../layouts/mainLayout";
import { useEffect, useState } from "react";
import { HttpMethod, useApi } from "../../utils/hooks/useApi";
import FavStoreCard from "../../components/fav/favStore";
import Pagination from "../../components/common/pagination/pagination";
import { Commet } from "react-loading-indicators";
import { useParams } from "react-router";

export default function Store() {
    const { t, i18n } = useTranslation()
    const { id } = useParams()
    const [markets, setMarkets] = useState<any>([]);
    const { fetchData, loading } = useApi({
        endPoint: "market-types/" + id + "/markets",
        method: HttpMethod.GET,
        withOutToast: true
    })
    const [page, setPage] = useState(1);

    const handleFetchData = async () => {
        try {
            const res = await fetchData()
            setMarkets(res?.data)
        } catch (error) {
            return error
        }
    }

    useEffect(() => {
        handleFetchData()
    }, [i18n?.language])
    return (
        <MainLayout>

            <div className='flex flex-col md:px-[24px] 2xl:px-[38px] md:py-[28px]'>
                <div className='flex flex-col items-center justify-center w-full h-[140px] md:h-[182px] relative bg-gradient-to-br from-second-color to-third-color'>
                    <div className='flex flex-col items-center justify-end h-[90px] md:h-[110px] xl:h-[128px] relative z-2'>
                        <img src="/images/icons/heart-02.png" alt="Icon" className="absolute top-0 left-1/2 -translate-x-1/2" />
                        <span className='px-[27.5px] h-[40px] md:h-[55px] xl:h-[70px] flex items-center justify-center relative text-[32px] md:text-[36px] xl:text-[45px] font-bold text-white rounded-full bg-main-color'>
                            <span className='z-3'>{t('stores')}</span>
                            <div className='w-full h-full bg-main-color absolute rounded-full z-2' />
                            <div className='w-full h-full bg-white absolute z-1 rounded-full -rotate-3' />
                        </span>
                    </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 3xl:grid-cols-4 4xl:grid-cols-5 gap-x-4 gap-y-6 mt-5 mx-auto min-h-[35vh] px-[16px] mb-5 md:mb-0 md:px-0">
                    {
                        !loading && markets?.data?.length > 0 ? <>
                            {markets?.data?.map((item: any, index: number) => {
                                return (
                                    <FavStoreCard key={index} item={item} />
                                )
                            })}
                            <div className="col-span-1 md:col-span-2 xl:col-span-3 3xl:col-span-4 4xl:col-span-5 flex items-center justify-center">
                                <Pagination withoutMargin currentPage={page} totalPages={5} onPageChange={(page: number) => { setPage(page) }} />
                            </div>
                        </> :
                            <div className="relative w-full col-span-1 md:col-span-2 xl:col-span-3 z-[50]">
                                <div className="flex flex-col items-center justify-center relative z-[10] min-h-[50vh] w-full text-center p-6">
                                    <Commet color="#F15A29" size="medium" text="" textColor="" />
                                </div>
                            </div>
                    }
                </div>
            </div>
        </MainLayout>
    )
}
