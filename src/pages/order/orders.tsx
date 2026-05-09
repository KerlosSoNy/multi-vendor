import { useEffect, useState } from "react";
import OrderCard from "../../components/orders/OrderCard";
import { useTranslation } from "react-i18next";
import { HttpMethod, useMultiApi } from "../../utils/hooks/useMultiApi";
import { Commet } from "react-loading-indicators";

export default function Orders() {
    const [activeTab, setActiveTab] = useState<number | null>(null);
    const { t, i18n } = useTranslation('', { keyPrefix: 'orders' });


    const { fetchData, returnedData, loading } = useMultiApi();

    useEffect(() => {
        fetchData('statuses', {
            endPoint: 'orders/statuses', method: HttpMethod.POST, withOutToast: true, payload: {
                type: 'order'
            }
        })
    }, [i18n.language])
    useEffect(() => {
        if (returnedData?.statuses?.length > 0) {
            setActiveTab(returnedData?.statuses[0]?.id)
        }
    }, [returnedData?.statuses])
    useEffect(() => {
        if (activeTab) {
            fetchData('orders', {
                endPoint: 'orders/type', method: HttpMethod.POST, withOutToast: true, payload: {
                    order_status_id: activeTab
                }
            })
        }
    }, [activeTab])
    return (
        <div className="flex flex-col relative w-full lg:w-[calc(100%-360px)]  gap-[23px]">
            <div className="flex flex-row items-center p-[9px] max-w-full overflow-x-auto overflow-y-hidden w-full gap-[9px] h-[58px] xl:h-[68px] rounded-[18px] shadow-[0px_4.413601398468018px_22.06800651550293px_0px_rgba(0,0,0,0.08)]">
                {
                    returnedData?.statuses?.map((tab: any, index: number) => (
                        <button
                            title="tab"
                            type="button"
                            key={index}
                            style={{ backgroundColor: tab.id === activeTab && tab?.color }}
                            onClick={() => setActiveTab(tab?.id)}
                            className={`text-[17px] min-w-[160px] xl:min-w-[210px] font-bold rounded-[14px] h-[38px] xl:h-[48px] duration-500 transition-all hover:cursor-pointer ${tab.id === activeTab ? `text-[white]  shadow-[0px_4.413601398468018px_16.55100440979004px_0px_rgba(255,127,92,0.30)]` : 'text-[#64748B]'}`}
                        >
                            {tab.name}
                        </button>
                    ))
                }
            </div>
            <div className="flex flex-col w-full" >
                {!loading.statuses && !loading.orders && returnedData?.orders?.length > 0 ?
                    <div className="grid grid-cols-1 xl:grid-cols-2 3xl:grid-cols-3 4xl:grid-cols-4 gap-2.5 max-w-full w-full">
                        {returnedData?.orders?.map((order: any, index: number) => (
                            <OrderCard key={index} order={order} />
                        ))}
                    </div>
                    : loading.orders ? <div className="relative  w-full z-[50]">
                        <div className="flex flex-col items-center  justify-center relative z-[10] min-h-[50vh] w-full text-center p-6">
                            <Commet color="#F15A29" size="medium" text="" textColor="" />
                        </div>
                    </div> :
                        <div className='flex items-center mt-10 flex-col justify-center min-h-[50vh]'>
                            <div className='w-[150px] xl:w-[180px] h-[150px] xl:h-[180px] flex items-center justify-center rounded-full border-2 border-dashed border-main-color'>
                                <div className='w-[120px] xl:w-[150px] h-[120px] xl:h-[150px] flex items-center justify-center rounded-full border-2 border-dashed border-main-color'>
                                    <div className='w-[90px] xl:w-[120px] h-[90px] xl:h-[120px] flex items-center justify-center bg-main-color rounded-full shadow-[0px_10px_30px_0px_rgba(0,168,142,0.20)]'>
                                        <svg className="w-[50px] xl:w-[80px] pt-2" width="80" height="72" viewBox="0 0 80 72" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M42.418 70.6461C41.092 71.118 38.908 71.118 37.582 70.6461C26.272 66.7528 1 50.5112 1 22.9831C1 10.8315 10.711 1 22.684 1C29.782 1 36.061 4.46068 40 9.80899C43.939 4.46068 50.257 1 57.316 1C69.289 1 79 10.8315 79 22.9831C79 50.5112 53.728 66.7528 42.418 70.6461Z" fill="white" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                        </svg>
                                    </div>
                                </div>
                            </div>
                            <span className='font-bold text-[26px] text-dark-text mt-2 [text-shadow:_0px_2px_4px_rgb(0_0_0_/_0.05)]'>{t('noOrders')}</span>
                            <span className='text-[16px] text-[#777777] max-w-[307px] text-center mt-1'> {t('noOrdersMessage')}</span>
                        </div>
                }
            </div>
        </div>
    )
}
