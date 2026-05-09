import { motion } from "framer-motion";
import { useEffect, useRef, useCallback } from "react";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../../utils/redux/store";
import { useAddress } from "../../pages/settings/hooks/useAddress";
import { setAddress, setAddressDialog } from "../../utils/redux/slices/addressDialog";
import ApartmentTab from "./appertmentTab";
import HomeTab from "./homeTab";
import OfficeTab from "./officeTab";
import NewAddressTabs from "./newAddressTabs";
import MainSelectMenu from "../common/mainCustomSelectMenu/mainCustomSelectMenu";

export default function AddNewAddressPopUp({ fetchData }: { fetchData: () => void }) {
    const popupRef = useRef<HTMLDivElement>(null);
    const { t, i18n } = useTranslation()
    const isOpen = useSelector((state: RootState) => state.addressDialogSlice.isOpen)
    const dispatch = useDispatch()
    const {
        activeTap, setActiveTap, setData, handleChangeNumber, errors, handleSubmit, setProduct, area, data } = useAddress()
    const handleClickOutside = useCallback(
        (event: MouseEvent) => {
            if (popupRef.current && !popupRef.current.contains(event.target as Node)) {
                dispatch(setAddressDialog(false));
                dispatch(setAddress(null))
                setProduct({})
            }
        },
        [dispatch]
    );

    useEffect(() => {
        if (isOpen) {
            document.addEventListener("mousedown", handleClickOutside);
        }
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [isOpen, handleClickOutside]);


    useEffect(() => {
        if (isOpen) {
            document.body.classList.add("no-scroll");
        } else {
            fetchData()
            document.body.classList.remove("no-scroll");
        }

        return () => document.body.classList.remove("no-scroll");
    }, [isOpen])

    const handleClose = () => {
        dispatch(setAddressDialog(false))
        dispatch(setAddress(null))
        setProduct({})
    }

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 flex items-center  max-w-screen  my-container justify-center bg-black/30 backdrop-blur-sm z-[100000000000]">
            <motion.div

                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.5 }}
                className={`relative z-[4]  lg:backdrop-blur-[50px] overflow-y-auto  h-screen w-[90%] lg:w-screen my-container overflow-hidden xl:ps-[20px] 3xl:ps-[62px] pe-0 xl:pe-[20px] 3xl:pe-[69px]
                   bg-transparent py-[60px] xl:py-[32px] flex flex-col justify-center items-center`}
            >
                <div ref={popupRef} className="max-w-[646px] max-h-[90vh] noScrollBar overflow-y-auto flex flex-col gap-[21px] bg-[#FFFFFF] rounded-[24px] relative z-[3]">
                    <div className="flex w-full items-center relative justify-center h-[58px] shrink-0 bg-gradient-to-br from-[#FF916E] to-main-color rounded-t-[15px]">
                        <span className="font-bold text-[18px] text-white">{t('address.addNewAddress')}</span>
                        <button type="button" onClick={() => handleClose()} className="absolute end-4 top-1/2 -translate-y-1/2 hover:cursor-pointer" title="close">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <rect width="24" height="24" rx="12" fill="white" fillOpacity="0.2" />
                                <rect x="8" y="7" width="12" height="2" transform="rotate(45 8 7)" fill="white" />
                                <rect x="7" y="16" width="12" height="2" transform="rotate(-45 7 16)" fill="white" />
                            </svg>
                        </button>
                    </div>
                    {/* Select Menus Side */}
                    <img src="/images/backgrounds/Background.png" alt="Map" className="w-full h-[201px] -mt-5" />
                    <div className="flex flex-col max-w-full w-full px-2 md:px-[47px]">
                        <NewAddressTabs activeTap={activeTap} setActiveTap={setActiveTap} />
                        <div className="mt-6" />
                        {/* Area */}
                        <MainSelectMenu defaultData={data?.area_id} options={area?.map((item: any) => ({ id: item?.id, name: item?.name }))} error={errors?.area_id} isFormed label={t('address.labels.area')} onChange={(e: any) => setData((prev: any) => ({ ...prev, area_id: e?.id }))} />
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-[7px] mt-6 w-full">
                            {/* City */}
                            <MainSelectMenu
                                defaultData={data?.city_id}
                                options={area?.length > 0 && area?.find((item: any) => item?.id === data?.area_id)?.cities?.map((item: any) => ({ id: item?.id, name: i18n?.language === 'ar' ? item?.name_ar : item?.name_en }))}
                                error={errors?.city_id} isFormed label={t('address.labels.city')} onChange={(e: any) => setData((prev: any) => ({ ...prev, city_id: e?.id }))} />

                            {/* District */}
                            <MainSelectMenu
                                defaultData={data?.district_id}
                                options={area?.length > 0 && area?.find((item: any) => item?.id === data?.area_id)?.cities?.find((item: any) => item?.id === data?.city_id)?.districts?.map((item: any) => ({ id: item?.id, name: i18n?.language === 'ar' ? item?.name_ar : item?.name_en }))}
                                error={errors?.district_id} isFormed label={t('address.labels.neighborhood')} onChange={(e: any) => setData((prev: any) => ({ ...prev, district_id: e?.id }))} />

                        </div>
                        <div className="bg-[#FFFFFF]/[58%] w-full backdrop-blur-[50px] rounded-[24px] flex flex-col  pt-5 pb-6 gap-6">
                            {
                                activeTap === "apartment" && <ApartmentTab t={t} data={data} setData={setData} errors={errors} handleChangeNumber={handleChangeNumber} />
                            }
                            {
                                activeTap === "home" && <HomeTab t={t} data={data} setData={setData} errors={errors} handleChangeNumber={handleChangeNumber} />
                            }
                            {
                                activeTap === 'office' && <OfficeTab t={t} data={data} setData={setData} errors={errors} handleChangeNumber={handleChangeNumber} />
                            }
                        </div>
                        <button
                            onClick={handleSubmit}
                            className=" hover:cursor-pointer relative h-[50px] w-full bg-main-color rounded-[10px] flex flex-row items-center ps-[2px] pe-[11px] py-0.5 gap-1.5 font-medium text-white text-[16px] justify-center mb-[25px]"
                        >
                            {t(`address.add`)}
                        </button>
                    </div>
                </div>
            </motion.div>
        </div>
    );
};
