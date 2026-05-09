import { useTranslation } from "react-i18next"
import { Link } from "react-router"
import type { Market } from "../../types"
import { useEffect, useState } from "react"
import { type AppDispatch, type RootState } from "../../utils/redux/store"
import { useDispatch, useSelector } from "react-redux"
import axiosInstance from "../../utils/axios/axsionInstance"
import { showToast } from "../../utils/redux/slices/toast"

export default function StoreSection({ isProductDetails, background, description, store }: { store: Market, isProductDetails?: boolean, background: string, subTitle?: string, description?: string }) {
    const { t, i18n } = useTranslation("", { keyPrefix: "product_details" })
    const [mainStore, setMainStore] = useState<Market>(store)
    const Token = useSelector((state: RootState) => state?.tokenSlice.token);
    const dispatch = useDispatch<AppDispatch>();
    const handleFollowStore = async () => {
        await axiosInstance.post(`/${import.meta.env.VITE_API_APP_TYPE}/${import.meta.env.VITE_API_VERSION}/markets/follow`, {
            market_id: store?.id,
        }).then(() => {
            setMainStore({ ...mainStore, is_followed: !mainStore.is_followed })
            if (mainStore.is_followed) {
                dispatch(showToast(t("unfollow_store"), "success"))
            } else {
                dispatch(showToast(t("followed_store_success"), "success"))
            }
        })
    }
    useEffect(() => {
        setMainStore(store)
    }, [store])
    return (
        <div className="mt-[50px] flex flex-col w-full">
            <div className="flex relative w-full h-[344px] flex-col items-center justify-center px-2">
                <img src={background || "/images/showStore/zaraShop.png"} alt="ZaraShop" className="w-full h-full object-cover absolute top-0 left-0 z-[1]" />
                <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-t from-main-color vie-[#F7931E] to-[#8B4513] z-[2] opacity-70" />
                {!isProductDetails && <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-second-color vie-[#F7931E] to-[#8B4513] z-[2] opacity-65" />}

                <div className="w-[120px] bg-white h-[120px] rounded-[20px] overflow-hidden flex items-center justify-center z-[3]">
                    <img src={store?.logo_thumb || "/images/showStore/zaraLogo.png"} alt="Zara" className="w-full h-full " />
                </div>
                <div className="flex flex-row gap-[5px] px-[18px] h-[30px] items-center rounded-full bg-white z-[3] mt-[14px]">
                    {i18n.language === "ar" ?
                        store?.country?.name_ar :
                        store?.country?.name_en
                    }
                </div>
                <span className="relative z-[2] mt-1.5 font-extrabold text-white text-[32px]">{store?.name}</span>
                {store?.description && <span className="font-[400] mt-1.5 text-[14px] lg:text-[16px] text-white relative z-[2] max-w-[600px] text-center">{store?.description || description}</span>}
            </div>
            <div className="flex flex-row items-center justify-center w-full px-2 h-[90px] gap-[54px] bg-[#F8F9FA]">
                <div className="flex flex-col items-center">
                    <span className="font-extrabold text-[24px] lg:text-[28px] text-second-color">{store?.warehouse_stocks_count}</span>
                    <span className="font-[400] text-[14px] text-[#7F8C8D]">{t(`products_count`)}</span>
                </div>
                <div className="flex flex-col items-center">
                    <span className="font-extrabold text-[24px] lg:text-[28px] text-second-color">{store?.followers_count}</span>
                    <span className="font-[400] text-[14px] text-[#7F8C8D]">{t(`followers_count`)}</span>
                </div>
                <div className="flex flex-col items-center">
                    <div className="flex flex-row gap-[6px] items-center">
                        <svg width="24" height="25" viewBox="0 0 24 25" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M13.7299 4.00989L15.4899 7.52989C15.7299 8.01989 16.3699 8.48989 16.9099 8.57989L20.0999 9.10989C22.1399 9.44989 22.6199 10.9299 21.1499 12.3899L18.6699 14.8699C18.2499 15.2899 18.0199 16.0999 18.1499 16.6799L18.8599 19.7499C19.4199 22.1799 18.1299 23.1199 15.9799 21.8499L12.9899 20.0799C12.4499 19.7599 11.5599 19.7599 11.0099 20.0799L8.01991 21.8499C5.87991 23.1199 4.57991 22.1699 5.13991 19.7499L5.84991 16.6799C5.97991 16.0999 5.74991 15.2899 5.32991 14.8699L2.84991 12.3899C1.38991 10.9299 1.85991 9.44989 3.89991 9.10989L7.08991 8.57989C7.61991 8.48989 8.25991 8.01989 8.49991 7.52989L10.2599 4.00989C11.2199 2.09989 12.7799 2.09989 13.7299 4.00989Z" fill="url(#paint0_linear_479_12174)" />
                            <defs>
                                <linearGradient id="paint0_linear_479_12174" x1="12.0021" y1="2.57739" x2="12.0021" y2="22.4157" gradientUnits="userSpaceOnUse">
                                    <stop stopColor="#FFE600" />
                                    <stop offset="1" stopColor="#E0C900" />
                                </linearGradient>
                            </defs>
                        </svg>
                        <span className="font-extrabold text-[24px] lg:text-[28px] text-second-color">{store?.average_rating}</span>
                    </div>
                    <span className="font-[400] text-[14px] text-[#7F8C8D]">{t(`rating`)}</span>
                </div>
            </div>
            <div className="mt-[22px] mb-[62px] gap-[26px] w-full px-4 flex flex-row items-center justify-center">
                <button onClick={() => {
                    if (Token) {
                        handleFollowStore()
                    } else {
                        dispatch(showToast(t(`loginFirst`), 'error'));
                    }
                }} className="w-[245px] h-[42px] lg:h-[52px] flex flex-row items-center justify-center rounded-full bg-second-color gap-1.5 box-shadow-Follow-store">
                    {(!mainStore?.is_followed) &&
                        <svg width="25" height="24" viewBox="0 0 25 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M19 19.5H15" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                            <path d="M17 21.5V17.5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                            <path d="M12.49 21.8099C10.67 21.8099 8.86004 21.3499 7.48004 20.4299C5.06004 18.8099 5.06004 16.1699 7.48004 14.5599C10.23 12.7199 14.74 12.7199 17.49 14.5599" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                            <path d="M16.1801 3.96C16.6601 4.67 16.9401 5.52 16.9401 6.44C16.9301 8.84 15.0401 10.79 12.6601 10.87C12.5601 10.86 12.4401 10.86 12.3301 10.87C9.95006 10.79 8.06006 8.84 8.06006 6.44C8.06006 3.99 10.0401 2 12.5001 2" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    }
                    <span className="font-bold text-[16px] text-white">{
                        (mainStore?.is_followed) ? t(`unfollow_store`) : t(`follow_store`)
                    }</span>
                </button>
                <Link to={`/store/${store?.slug}`} className="w-[245px] h-[42px] lg:h-[52px] flex flex-row items-center justify-center rounded-full bg-white border border-[#E9ECEF] gap-1.5 ">
                    <svg width="25" height="24" viewBox="0 0 25 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path className="stroke-main-color" d="M2.5 7L6.91 2.59C7.09606 2.40283 7.31732 2.25434 7.56103 2.15308C7.80474 2.05182 8.06609 1.99979 8.33 2H16.67C16.9339 1.99979 17.1953 2.05182 17.439 2.15308C17.6827 2.25434 17.9039 2.40283 18.09 2.59L22.5 7M4.5 12V20C4.5 20.5304 4.71071 21.0391 5.08579 21.4142C5.46086 21.7893 5.96957 22 6.5 22H18.5C19.0304 22 19.5391 21.7893 19.9142 21.4142C20.2893 21.0391 20.5 20.5304 20.5 20V12" stroke="#F15A29" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        <path className="stroke-main-color" d="M15.5 22V18C15.5 17.4696 15.2893 16.9609 14.9142 16.5858C14.5391 16.2107 14.0304 16 13.5 16H11.5C10.9696 16 10.4609 16.2107 10.0858 16.5858C9.71071 16.9609 9.5 17.4696 9.5 18V22M2.5 7H22.5V10C22.5 10.5304 22.2893 11.0391 21.9142 11.4142C21.5391 11.7893 21.0304 12 20.5 12C19.9157 11.9678 19.3577 11.7467 18.91 11.37C18.7907 11.2838 18.6472 11.2374 18.5 11.2374C18.3528 11.2374 18.2093 11.2838 18.09 11.37C17.6423 11.7467 17.0843 11.9678 16.5 12C15.9157 11.9678 15.3577 11.7467 14.91 11.37C14.7907 11.2838 14.6472 11.2374 14.5 11.2374C14.3528 11.2374 14.2093 11.2838 14.09 11.37C13.6423 11.7467 13.0843 11.9678 12.5 12C11.9157 11.9678 11.3577 11.7467 10.91 11.37C10.7907 11.2838 10.6472 11.2374 10.5 11.2374C10.3528 11.2374 10.2093 11.2838 10.09 11.37C9.64227 11.7467 9.08426 11.9678 8.5 12C7.91574 11.9678 7.35773 11.7467 6.91 11.37C6.79068 11.2838 6.64721 11.2374 6.5 11.2374C6.35279 11.2374 6.20932 11.2838 6.09 11.37C5.64227 11.7467 5.08426 11.9678 4.5 12C3.96957 12 3.46086 11.7893 3.08579 11.4142C2.71071 11.0391 2.5 10.5304 2.5 10V7Z" stroke="#F15A29" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <span className="font-bold text-[16px] text-second-color">{t(`visit_store`)}</span>
                </Link>
            </div>
        </div>
    )
}
