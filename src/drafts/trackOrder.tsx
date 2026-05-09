import { Link, useParams } from "react-router";
import { useTranslation } from "react-i18next";
import { useEffect, useState } from "react";
import TrackingBannar from "../components/orders/trackingBannar";
import TrackOrderTabOne from "../components/showStore/TrackOrderTabOne";
import TrackOrderTabTwo from "../components/showStore/TrackOrderTabTwo";
import TrackOrderTabThree from "../components/showStore/TrackOrderTabThree";
import ModelPopUp from "../components/showStore/ModelPopUp";
import { HttpMethod, useMultiApi } from "../utils/hooks/useMultiApi";
import NewMainLayout from "../layouts/newMainLayout";

export default function TrackOrder() {
    const { t, i18n } = useTranslation('', { keyPrefix: 'orders' });
    const [activeTab, setActiveTab] = useState<number>(1);
    const maxStep = 3;
    const [isOpen, setIsOpen] = useState(false);
    const { id } = useParams();
    const {
        returnedData,
        fetchData
    } = useMultiApi();

    useEffect(() => {
        if (id) {
            fetchData('order', {
                endPoint: `orders/${id}`,
                method: HttpMethod.GET,
                withOutToast: true
            })
        }
    }, [id, i18n?.language])

    return (
        <NewMainLayout>
            <div className="flex flex-col w-full h-full px-[34px] pt-[21px] pb-[89px] bg-[#fefaf9]">
                <div className="flex flex-row items-center shadow-[0px_2px_4px_0px_rgba(0,0,0,0.05)] rounded-[8px] bg-white px-[20px] py-[16px] text-[14px] text-[#666666] font-[400]">
                    <Link to="/settings" className="mx-0.5">{t('settings')}</Link>
                    /
                    <Link to="/settings/orders" className="mx-0.5">{t('my_orders')}</Link>
                    /
                    <span className="font-bold mx-0.5">{returnedData?.order?.order_number}</span>
                </div>
                <div className="flex flex-col gap-[23px] mt-[11px]">
                    <TrackingBannar activeTab={activeTab} setActiveTab={setActiveTab} maxStep={maxStep} />
                </div>
                {
                    activeTab === 1 && <div>
                        <TrackOrderTabOne data={returnedData?.order} />
                    </div>
                }
                {
                    activeTab === 2 && <div>
                        <TrackOrderTabTwo />
                    </div>
                }
                {
                    activeTab === 3 && <div>
                        <TrackOrderTabThree />
                    </div>
                }
            </div>
            <ModelPopUp handleClose={() => setIsOpen(false)} isOpen={isOpen} />
        </NewMainLayout>
    )
}
