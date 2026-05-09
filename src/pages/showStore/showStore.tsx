import { useTranslation } from "react-i18next";
import VideoPopUp from "../../components/showStore/videoPopUp";
import MainLayout from "../../layouts/mainLayout";
import { Link, useParams } from "react-router";
import { HttpMethod, useApi } from "../../utils/hooks/useApi";
import { useEffect, useState } from "react";
import type { AppDispatch, RootState } from "../../utils/redux/store";
import { useDispatch, useSelector } from "react-redux";
import axiosInstance from "../../utils/axios/axsionInstance";
import { showToast } from "../../utils/redux/slices/toast";
import NewViewFeaturedSection from "../../components/products/newViewFeaturedSection";
import { AnimatePresence, motion } from "framer-motion";
import { Commet } from "react-loading-indicators";
import NewStoriesComponent from '../../components/showStore/reworkedStories/stories.tsx'
import EmptyState from "../../components/showStore/reworkedStories/emptyState.tsx";
export default function ShowStore() {
    const { t, i18n } = useTranslation()
    const { id } = useParams();
    const [showContent, setShowContent] = useState(false);

    const { fetchData, loading, payLoad } = useApi({
        endPoint: `markets/${id}`,
        method: HttpMethod.GET,
        withOutToast: true
    })

    const [mainData, setMainData] = useState<any>({});
    useEffect(() => {
        fetchData()
    }, [i18n.language])


    useEffect(() => {
        if (payLoad) {
            setMainData(payLoad)
        }
    }, [payLoad])
    const Token = useSelector((state: RootState) => state?.tokenSlice.token);
    const dispatch = useDispatch<AppDispatch>();
    const handleFollowStore = async () => {
        await axiosInstance.post(`/${import.meta.env.VITE_API_APP_TYPE}/${import.meta.env.VITE_API_VERSION}/markets/follow`, {
            market_id: payLoad?.market?.id,
        }).then((res) => {
            setMainData({
                ...mainData, market: {
                    ...mainData.market,
                    is_followed: !mainData.market.is_followed,
                    followers_count: res?.data?.data?.followers_count
                }
            })

            if (mainData.market.is_followed) {
                dispatch(showToast(t("product_details.unfollow_store"), "success"))
            } else {
                dispatch(showToast(t("product_details.followed_store_success"), "success"))
            }
        })
    }

    useEffect(() => {
        if (!loading) {
            const timer = setTimeout(() => {
                setShowContent(true);
            }, 300);

            return () => clearTimeout(timer);
        } else {
            setShowContent(false);
        }
    }, [loading]);
    return (
        <AnimatePresence mode="wait">
            {loading ? (
                <motion.div
                    key="loading"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1 }}
                    className="relative w-full z-[50]"
                >
                    <div className="flex flex-col items-center justify-center relative z-[10] min-h-[100vh] w-full text-center p-6">
                        <Commet color="#027FBF" size="medium" text="" textColor="" />
                    </div>
                </motion.div>
            ) : (
                <motion.div
                    key="content"
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, ease: "easeOut" }}
                >
                    {showContent && <MainLayout>
                        <div className="flex flex-col">
                            <div className="flex relative w-full lg:w-[calc(100%-48px)] -mt-2 h-[250px] flex-col items-center justify-center lg:mx-[24px]">
                                <img src="/images/showStore/zaraShop.png" alt="ZaraShop" className="w-full h-full object-cover absolute top-0 left-0 z-[1]" />
                                <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-second-color vie-[#F7931E] to-[#8B4513] z-[2] opacity-45" />

                                <div className="w-[120px] bg-white/30 backdrop-blur-2xl h-[120px] rounded-[20px] overflow-hidden flex items-center justify-center z-[3]">
                                    <img src={mainData?.market?.logo_thumb} alt="Zara" className="w-full h-full object-contain" />
                                </div>
                                <div className="flex flex-row gap-[5px] font-bold px-[18px] h-[30px] items-center rounded-full bg-white z-[3] mt-[14px]">
                                    <span>
                                        {i18n?.language === "en" ? mainData?.market?.country?.name_en : mainData?.market?.country?.name_ar}
                                    </span>
                                </div>
                            </div>

                            <div className="mx-10 relative z-2 w-[calc(100%-80px)] flex flex-col items-center justify-center mt-[30px] xl:mt-[25px] mb-[20px]">
                                <span className="font-extrabold text-[32px] text-[#2C3E50]">{mainData?.market?.name}</span>
                                <span className="max-w-[600px] text-center text-[16px] font-[400] text-[#7F8C8D] mt-1">{mainData?.market?.description}</span>

                                <div className="w-full bg-[#F8F9FA] rounded-[15px] mt-[10px] flex flex-row items-center justify-center gap-[60px] xl:py-[11.5px]">
                                    <div className="flex flex-col items-center justify-center gap-1">
                                        <span className="text-[26px] font-extrabold text-second-color">{mainData?.market?.warehouse_stocks_count}</span>
                                        <span className="text-[14px] font-[400] text-[#7F8C8D]">{t(`product`)}</span>
                                    </div>
                                    <div className="flex flex-col items-center justify-center gap-1">
                                        <span className="text-[26px] font-extrabold text-second-color">{mainData?.market?.followers_count}</span>
                                        <span className="text-[14px] font-[400] text-[#7F8C8D]">{t(`follower`)}</span>
                                    </div>
                                    <div className="flex flex-col items-center justify-center gap-1">
                                        <div className="flex flex-row items-center justify-center gap-1">
                                            <svg width="24" height="25" viewBox="0 0 24 25" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <path d="M13.73 4.01001L15.49 7.53001C15.73 8.02001 16.37 8.49001 16.91 8.58001L20.1 9.11001C22.14 9.45001 22.62 10.93 21.15 12.39L18.67 14.87C18.25 15.29 18.02 16.1 18.15 16.68L18.86 19.75C19.42 22.18 18.13 23.12 15.98 21.85L12.99 20.08C12.45 19.76 11.56 19.76 11.01 20.08L8.01997 21.85C5.87997 23.12 4.57997 22.17 5.13997 19.75L5.84997 16.68C5.97997 16.1 5.74997 15.29 5.32997 14.87L2.84997 12.39C1.38997 10.93 1.85997 9.45001 3.89997 9.11001L7.08997 8.58001C7.61997 8.49001 8.25997 8.02001 8.49997 7.53001L10.26 4.01001C11.22 2.10001 12.78 2.10001 13.73 4.01001Z" fill="url(#paint0_linear_412_740)" />
                                                <defs>
                                                    <linearGradient id="paint0_linear_412_740" x1="12.0021" y1="2.57751" x2="12.0021" y2="22.4158" gradientUnits="userSpaceOnUse">
                                                        <stop stopColor="#FFE600" />
                                                        <stop offset="1" stopColor="#E0C900" />
                                                    </linearGradient>
                                                </defs>
                                            </svg>
                                            <span className="text-[26px] font-extrabold text-second-color">{mainData?.market?.reviews_count}</span>
                                        </div>
                                        <span className="text-[14px] font-[400] text-[#7F8C8D]">{t(`rating`)}</span>
                                    </div>
                                </div>

                                <button
                                    onClick={() => {
                                        if (Token) {
                                            handleFollowStore()
                                        } else {
                                            dispatch(showToast(t(`product_details.loginFirst`), 'error'));
                                        }
                                    }}
                                    className={`flex flex-row gap-1.5 px-[64px] items-center justify-center rounded-full bg-gradient-to-r mt-[27px]  to-[#F7931E] box-shadow-Follow-store h-[52px] ${mainData?.market?.is_followed ? "from-main-color" : "from-second-color"}`}>
                                    {(!mainData?.market?.is_followed) && <svg width="24" height="24" viewBox="0 0 13 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M10.2537 9H8.25342" stroke="white" strokeWidth="0.757075" strokeLinecap="round" strokeLinejoin="round" />
                                        <path d="M9.25342 11.0002V9" stroke="white" strokeWidth="0.757075" strokeLinecap="round" strokeLinejoin="round" />
                                        <path d="M6.71642 11C5.79295 11 4.87456 10.7868 4.17435 10.3604C2.94644 9.6095 2.94644 8.38586 4.17435 7.63963C5.5697 6.78679 7.85807 6.78679 9.25342 7.63963" stroke="white" strokeWidth="0.757075" strokeLinecap="round" strokeLinejoin="round" />
                                        <path d="M7.91108 1.88388C8.12729 2.20406 8.25342 2.58737 8.25342 3.00225C8.24891 4.08455 7.39756 4.96392 6.32549 5C6.28044 4.99549 6.22639 4.99549 6.17684 5C5.10477 4.96392 4.25342 4.08455 4.25342 3.00225C4.25342 1.89741 5.14531 1 6.25342 1" stroke="white" strokeWidth="0.757075" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>}
                                    {
                                        (mainData?.market?.is_followed) &&
                                        <img src="/images/icons/unfollow.svg" alt="UnFollow" className="w-[23px] h-[24px]" />
                                    }
                                    <span className="text-[16px] font-bold text-white">
                                        {(mainData?.market?.is_followed) ? t(`product_details.unfollow_store`) : t(`follow_store`)}
                                    </span>
                                </button>
                            </div>
                            <div className="w-[calc(100%-40px)] mx-auto md:mx-10 md:w-[calc(100%-80px)] flex flex-col items-center justify-center">
                                <div className="bg-[#F8E2D8] rounded-full absolute w-[300px] h-[250px] -top-[59px] -start-[190px] z-[-1]" />
                                <span className="text-[16px] font-[400] text-[#4B3D39] text-center">{t(`follow_stories_text`)}</span>
                                <span className="text-[36px] xl:text-[42px] text-black font-bold ">{t(`store_stories`)}</span>
                                {mainData?.market?.stories?.length > 0 ?
                                    <>
                                        <div className="flex flex-row items-center gap-[38px] mt-[30px] ">
                                            <NewStoriesComponent stories={mainData?.market?.stories} isSeperated={false} />
                                        </div>
                                    </> :
                                    <div className="flex flex-row items-center gap-[38px] mt-[30px] ">
                                        <EmptyState
                                            type="no-user-stories"
                                            userName={mainData?.market?.name}
                                        />
                                    </div>
                                }
                            </div>
                            <div className="w-[calc(100%-40px)] mx-auto md:mx-10 md:w-[calc(100%-80px)]  xl:max-w-[calc(100%-250px)] 3xl:max-w-[1550px] xl:mx-auto flex flex-col items-center justify-center mt-[10px]  ">
                                <div className="flex flex-col md:flex-row items-start md:items-center justify-between w-full">
                                    <span className="text-[32px] max-w-[420px] xl:text-[38px] text-black font-[400]">{t(`explore_products_videos`)}</span>
                                    <span className="md:max-w-[290px] lg:max-w-[420px] font-[400] text-[10px] lg:text-[12px] text-[#585858]">{t(`video_description`)}</span>
                                </div>
                                <div className="flex flex-row max-w-full overflow-x-auto md:overflow-hidden md:grid grid-cols-3 xl:grid-cols-4 3xl:grid-cols-5 gap-3 xl:gap-10 mt-[25px]">
                                    {mainData?.market?.reels?.length > 0 && mainData?.market?.reels.map((reel: any, index: number) => (
                                        <VideoPopUp key={index} mainReel={reel} />
                                    ))}

                                </div>
                            </div>
                            {/* {mainData?.categories?.length > 0 && <NewCarouselCategories categories={mainData?.categories} />} */}
                            <div className="mb-[52px]  mt-10 2xl:mt-[96px] mx-auto max-w-[95%] w-full md:max-w-[750px] lg:max-w-[900px] xl:max-w-[calc(100%-250px)] 3xl:max-w-[1550px]">
                                <div className="flex flex-row items-center gap-3">
                                    <span className="text-[#FF743C] text-[14px] xl:text-[16px]">{t('new_categories.sectionTitle')}</span>
                                    <span className="px-3 text-[12px] xl:text-[14px] font-medium text-second-color rounded-full bg-second-color/10 h-[30px] flex items-center">{t('new_categories.categoriesCount', { count: mainData?.categories?.length })}</span>
                                </div>
                                <div className={`grid grid-flow-col gap-4 overflow-x-auto overflow-y-hidden mt-4 max-w-full
                                        auto-cols-[calc(50%-8px)] md:auto-cols-[calc(33.333%-11px)] lg:auto-cols-[calc(25%-12px)]
                                        ${mainData?.categories?.length <= 2
                                        ? 'grid-rows-1'
                                        : mainData?.categories?.length <= 3
                                            ? 'grid-rows-2 md:grid-rows-1'
                                            : mainData?.categories?.length <= 4
                                                ? 'grid-rows-2 lg:grid-rows-1'
                                                : 'grid-rows-2'
                                    }`}
                                >                                    {mainData?.categories?.map((category: any, index: number) => (
                                    <Link to={category?.children_count > 0 ? `/categories/${category?.slug}` : `/products-filters/${category?.slug}`} key={index} className="w-full shrink-0 h-[200px] md:h-[266px] bg-white rounded-[24px]  overflow-hidden relative flex flex-col items-start justify-end p-[10px]">
                                        <img src={category?.thumb_image_url} alt=""
                                            className='absolute w-full h-full object-cover top-0 left-0' />
                                        <div className='absolute top-0 left-0 w-full h-full bg-gradient-to-tr from-[#000000]/80 to-[#000000]/20 opacity-45' />
                                        <div className="flex flex-col w-full rounded-[10px] bg-black/10 backdrop-blur-xl p-2">
                                            <span className='font-bold text-[14px] md:text-[18px] text-white relative z-[2]'>{category?.name}</span>
                                            <span title={category?.description} className='text-[10px] md:text-[12px]  text-white relative z-[2] line-clamp-1'>{category?.description}</span>
                                        </div>
                                        {category?.children_count > 0 &&
                                            <div className='flex flex-row absolute top-[15px] end-[14px] z-2 gap-2.5'>
                                                <div className='flex flex-row items-center justify-center gap-1 rounded-full h-[21px] border border-white px-[7px]'>
                                                    <svg width="12" height="13" viewBox="0 0 12 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                        <path opacity="0.4" d="M10.5203 4.095L6.00035 6.71L1.48035 4.095C1.68035 3.725 1.97035 3.4 2.29535 3.22L4.96535 1.74C5.53535 1.42 6.46535 1.42 7.03535 1.74L9.70535 3.22C10.0303 3.4 10.3203 3.725 10.5203 4.095Z" fill="white" />
                                                        <path opacity="0.6" d="M6.00031 6.70997V11.5C5.62531 11.5 5.25031 11.42 4.96531 11.26L2.29531 9.77997C1.69031 9.44497 1.19531 8.60497 1.19531 7.91497V5.08497C1.19531 4.76497 1.30531 4.41497 1.48031 4.09497L6.00031 6.70997Z" fill="white" />
                                                        <path d="M10.8053 5.08497V7.91497C10.8053 8.60497 10.3103 9.44497 9.70531 9.77997L7.03531 11.26C6.75031 11.42 6.37531 11.5 6.00031 11.5V6.70997L10.5203 4.09497C10.6953 4.41497 10.8053 4.76497 10.8053 5.08497Z" fill="white" />
                                                    </svg>
                                                    <span className='font-extrabold text-[16px] text-white'>{category?.children_count}</span>
                                                    <span className='text-[10px] font-bold text-white'>{t(`section`)}</span>
                                                </div>
                                            </div>
                                        }
                                    </Link>
                                ))}
                                </div>
                            </div>
                            {mainData?.featured_products?.length > 0 && <div className="mb-[52px]  xl:mt-10 2xl:mt-[96px] mx-auto max-w-[95%] w-full md:max-w-[750px] lg:max-w-[900px] xl:max-w-[calc(100%-250px)] 3xl:max-w-[1550px]">
                                <div className="flex flex-col w-full items-center relative  ">
                                    <div className="bg-[#F8E2D8] rounded-full absolute w-[300px] h-[300px] top-[400px] -start-[190px]" />
                                    <div className="bg-[#F8E2D8] rounded-full absolute w-[300px] h-[300px] top-[50px] -end-[190px]" />

                                    <span className="font-[400] text-[18px] text-black">{t(`most_requested_products`)}</span>
                                    <span className="font-[400] text-[30px] md:text-[40px] xl:text-[50px] text-center text-black mt-[15px]">{t(`best_selling_products`)}</span>
                                    <NewViewFeaturedSection products={mainData?.featured_products} />
                                </div>
                            </div>}
                        </div>
                    </MainLayout>}
                </motion.div >
            )}
        </AnimatePresence >

    )
}
