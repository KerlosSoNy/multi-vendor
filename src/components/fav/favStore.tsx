import { Link } from "react-router";
import New from "../home/Stores/components/New";
import Stars from "../home/Stores/components/Stars";
import { useTranslation } from "react-i18next";
import type { Market } from "../../types";
import { useEffect, useState } from "react";
import type { AppDispatch, RootState } from "../../utils/redux/store";
import { useDispatch, useSelector } from "react-redux";
import { showToast } from "../../utils/redux/slices/toast";
import axiosInstance from "../../utils/axios/axsionInstance";

export default function FavStoreCard({ item }: { item: Market }) {
    const { t } = useTranslation();
    const [mainStore, setMainStore] = useState<Market>(item)
    const Token = useSelector((state: RootState) => state?.tokenSlice.token);
    const dispatch = useDispatch<AppDispatch>();
    const handleFollowStore = async () => {
        await axiosInstance.post(`/${import.meta.env.VITE_API_APP_TYPE}/${import.meta.env.VITE_API_VERSION}/markets/follow`, {
            market_id: item?.id,
        }).then((res) => {
            setMainStore({ ...mainStore, is_followed: !mainStore.is_followed, followers_count: res?.data.data.followers_count })
            if (mainStore.is_followed) {
                dispatch(showToast(t("product_details.unfollow_store"), "success"))
            } else {
                dispatch(showToast(t("product_details.followed_store_success"), "success"))
            }
        })
    }
    useEffect(() => {
        setMainStore(item)
    }, [item])
    return (
        <div className="w-full h-[348px] rounded-[22px] border-[2px] border-main-color  overflow-hidden relative flex flex-col items-center justify-center py-[22px] px-[30px]">
            <img src="/images/backgrounds/favStoreBox.png" alt="Background" className="w-full h-full absolute top-0 left-0 object-cover" />
            <img src={item?.logo_thumb} alt="Store Icon" className="w-[165px] h-[93px] mb-2 relative z-2 rounded-[9px]" />
            <span className="relative z-2 font-bold text-[14px] w-fit text-nowrap md:text-[17px] text-main-color px-[17px] h-[36px] flex items-center justify-center  rounded-[9px] border border-main-color mt-1">
                {item?.name}
            </span>
            <span title={item?.description} className="text-center text-[14px] line-clamp-2 text-[#5B5B5B] z-2 mt-4">
                {item?.description}
            </span>
            <div className='flex flex-row z-2 items-center gap-1 mt-4'>
                <Stars />
                <New />
            </div>
            <div className='flex flex-row items-center gap-[27.25px] justify-center mt-2 z-2'>
                <div className='flex flex-col items-center justify-center'>
                    <span className='text-second-color font-extrabold text-[14px]'>{item?.warehouse_stocks_count}</span>
                    <span className='text-[9px] text-[#7F8C8D] -mt1'>{t(`product`)}</span>
                </div>
                <div className='flex flex-col items-center justify-center'>
                    <span className='text-second-color font-extrabold text-[14px]'>{mainStore?.followers_count}</span>
                    <span className='text-[9px] text-[#7F8C8D] -mt1'>{t(`follower`)}</span>
                </div>
                <div className='flex flex-col items-center justify-center'>
                    <span className='text-second-color font-extrabold text-[14px] flex flex-row items-center'>
                        <svg width="13" height="13" viewBox="0 0 13 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M7.36495 2.25531L8.24495 4.01531C8.36495 4.26031 8.68495 4.49531 8.95495 4.54031L10.55 4.80531C11.57 4.97531 11.81 5.71531 11.075 6.44531L9.83495 7.68531C9.62495 7.89531 9.50995 8.30031 9.57495 8.59031L9.92995 10.1253C10.21 11.3403 9.56495 11.8103 8.48995 11.1753L6.99495 10.2903C6.72495 10.1303 6.27995 10.1303 6.00495 10.2903L4.50995 11.1753C3.43995 11.8103 2.78995 11.3353 3.06995 10.1253L3.42495 8.59031C3.48995 8.30031 3.37495 7.89531 3.16495 7.68531L1.92495 6.44531C1.19495 5.71531 1.42995 4.97531 2.44995 4.80531L4.04495 4.54031C4.30995 4.49531 4.62995 4.26031 4.74995 4.01531L5.62995 2.25531C6.10995 1.30031 6.88995 1.30031 7.36495 2.25531Z" fill="url(#paint0_linear_725_22748)" />
                            <defs>
                                <linearGradient id="paint0_linear_725_22748" x1="6.50104" y1="1.53906" x2="6.50104" y2="11.4582" gradientUnits="userSpaceOnUse">
                                    <stop stopColor="#FFE600" />
                                    <stop offset="1" stopColor="#E0C900" />
                                </linearGradient>
                            </defs>
                        </svg>
                        {item?.average_rating}
                    </span>
                    <span className='text-[9px] text-[#7F8C8D] -mt1'>{t(`rating`)}</span>
                </div>
            </div>
            <div className='flex flex-row items-center mt-2 gap-[13px] z-2'>
                <button
                    type='button'
                    onClick={() => {
                        if (Token) {
                            handleFollowStore()
                        } else {
                            dispatch(showToast(t(`product_details.loginFirst`), 'error'));
                        }
                    }}
                    title='follow'
                    className={`flex flex-row items-center gap-1 justify-center rounded-full h-[27px] px-[32px] bg-main-color ${mainStore?.is_followed ? 'bg-main-color' : 'bg-second-color'} box-shadow-Follow-store`}
                >
                    {(!mainStore?.is_followed) && <svg width="13" height="12" viewBox="0 0 13 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M10.2537 9H8.25342" stroke="white" strokeWidth="0.757075" strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M9.25342 11.0002V9" stroke="white" strokeWidth="0.757075" strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M6.71642 11C5.79295 11 4.87456 10.7868 4.17435 10.3604C2.94644 9.6095 2.94644 8.38586 4.17435 7.63963C5.5697 6.78679 7.85807 6.78679 9.25342 7.63963" stroke="white" strokeWidth="0.757075" strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M7.91108 1.88388C8.12729 2.20406 8.25342 2.58737 8.25342 3.00225C8.24891 4.08455 7.39756 4.96392 6.32549 5C6.28044 4.99549 6.22639 4.99549 6.17684 5C5.10477 4.96392 4.25342 4.08455 4.25342 3.00225C4.25342 1.89741 5.14531 1 6.25342 1" stroke="white" strokeWidth="0.757075" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>}
                    {
                        (mainStore?.is_followed) &&
                        <img src="/images/icons/unfollow.svg" alt="UnFollow" className="w-[13px] h-[12px]" />
                    }
                    <span className='text-[8px] text-white font-bold text-nowrap'>{(mainStore?.is_followed) ? t(`product_details.unfollow_store`) : t(`follow_store`)}</span>
                </button>
                <Link to={`/store/${item?.slug}`}
                    type='button'
                    title='Visit'
                    className='flex flex-row items-center gap-1 justify-center rounded-full h-[27px] px-[32px] bg-[#fff] border-[1px] border-gray-300'
                >
                    <svg width="13" height="13" viewBox="0 0 13 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <g clipPath="url(#clip0_725_22760)">
                            <path className="stroke-main-color" d="M1.76758 3.99992L3.97253 1.79499C4.06555 1.70141 4.17618 1.62716 4.29803 1.57654C4.41989 1.52591 4.55056 1.4999 4.68251 1.5H8.85241C8.98436 1.4999 9.11503 1.52591 9.23689 1.57654C9.35874 1.62716 9.46937 1.70141 9.56239 1.79499L11.7673 3.99992M2.76755 6.49983V10.4997C2.76755 10.7649 2.87291 11.0192 3.06044 11.2068C3.24797 11.3943 3.50232 11.4997 3.76753 11.4997H9.76739C10.0326 11.4997 10.2869 11.3943 10.4745 11.2068C10.662 11.0192 10.7674 10.7649 10.7674 10.4997V6.49983" stroke="#F15A29" strokeWidth="1.00943" strokeLinecap="round" strokeLinejoin="round" />
                            <path className="stroke-main-color" d="M8.26758 11.5V9.63333C8.26758 9.3858 8.16222 9.1484 7.97468 8.97337C7.78715 8.79833 7.53279 8.7 7.26758 8.7H6.26758C6.00236 8.7 5.74801 8.79833 5.56047 8.97337C5.37294 9.1484 5.26758 9.3858 5.26758 9.63333V11.5M1.76758 4.5H11.7676V5.9C11.7676 6.14754 11.6622 6.38493 11.4747 6.55997C11.2871 6.735 11.0328 6.83333 10.7676 6.83333C10.4754 6.81833 10.1964 6.71515 9.97258 6.53933C9.91292 6.49909 9.84119 6.47744 9.76758 6.47744C9.69397 6.47744 9.62224 6.49909 9.56258 6.53933C9.33871 6.71515 9.05971 6.81833 8.76758 6.83333C8.47545 6.81833 8.19644 6.71515 7.97258 6.53933C7.91292 6.49909 7.84119 6.47744 7.76758 6.47744C7.69397 6.47744 7.62224 6.49909 7.56258 6.53933C7.33871 6.71515 7.05971 6.81833 6.76758 6.83333C6.47545 6.81833 6.19644 6.71515 5.97258 6.53933C5.91292 6.49909 5.84119 6.47744 5.76758 6.47744C5.69397 6.47744 5.62224 6.49909 5.56258 6.53933C5.33871 6.71515 5.05971 6.81833 4.76758 6.83333C4.47545 6.81833 4.19644 6.71515 3.97258 6.53933C3.91292 6.49909 3.84119 6.47744 3.76758 6.47744C3.69397 6.47744 3.62224 6.49909 3.56258 6.53933C3.33871 6.71515 3.05971 6.81833 2.76758 6.83333C2.50236 6.83333 2.24801 6.735 2.06047 6.55997C1.87293 6.38493 1.76758 6.14754 1.76758 5.9V4.5Z" stroke="#F15A29" strokeWidth="1.00943" strokeLinecap="round" strokeLinejoin="round" />
                        </g>
                        <defs>
                            <clipPath id="clip0_725_22760">
                                <rect width="12" height="12" fill="white" transform="translate(0.767578 0.5)" />
                            </clipPath>
                        </defs>
                    </svg>
                    <span className='text-[8px] text-main-color font-bold  text-nowrap'>{t(`newStores.visitStore`)}</span>
                </Link>
            </div>
        </div>
    )
}
