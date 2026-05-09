import MainLayout from "../../layouts/mainLayout";
import NewRatingComponent from "../../components/reviews/newReviews";
import { useParams } from "react-router";
import { useEffect, useRef, useState } from "react";
import axiosInstance from "../../utils/axios/axsionInstance";
import ReviewCardCompact from "../../components/reviews/ReviewCardCompact";
import { useTranslation } from "react-i18next";
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation } from 'swiper/modules';
import 'swiper/swiper-bundle.css';

export default function Reviews() {
    const { id } = useParams();
    const [data, setData] = useState<any>(null);
    const [loading, setLoading] = useState<boolean>(true); // Start with true
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        setLoading(true);
        setError(null);
        axiosInstance.post(`/${import.meta.env.VITE_API_APP_TYPE}/${import.meta.env.VITE_API_VERSION}/products/reviews`, {
            warehouse_stock_id: id
        }).then((response) => {
            setData(response.data?.data);
        }).catch((error) => {
            console.error("Error fetching review data:", error);
            setError("Failed to load reviews");
        }).finally(() => {
            setLoading(false); // Always set loading to false
        });
    }, [id])

    const { i18n, t } = useTranslation()
    const storeSwiperRef = useRef<any>(null);

    useEffect(() => {
        return () => {
            if (storeSwiperRef.current) {
                storeSwiperRef.current.destroy();
            }
        };
    }, []);

    // Loading State
    if (loading) {
        return (
            <MainLayout>
                <div className='w-full h-full max-w-full overflow-hidden pt-[53px] pb-10 flex flex-col items-center justify-center'>
                    <div className='absolute w-[533.92px] h-[447.2px] bg-[#FF743C]/50 blur-[204px] -top-[57px] -right-[163px] z-3' />
                    <div className='absolute w-[533.92px] h-[447.2px] bg-[#027FBF]/50 blur-[204px] top-[349px] -right-[163px] z-3' />
                    <div className='absolute w-[352.92px] h-[345.2px] bg-[#027FBF]/50 blur-[204px] top-[103px] right-[362px] z-3' />
                    <div className='absolute w-[783px] h-[737px] bg-[#027FBF]/60 blur-[204px] bottom-[267px] left-[-91px] z-1 opacity-50' />
                    <img
                        src="/images/new/backgrounds/linesReview.png"
                        alt="Background"
                        className="absolute top-0 left-0"
                    />
                    <div className="w-[calc(100%-50px)] z-10 border border-[#CBD5E1] max-w-[995px] overflow-hidden mx-auto min-h-[568px] bg-white rounded-[16px] flex items-center justify-center">
                        {/* Loading Spinner */}
                        <div className="flex flex-col items-center gap-4">
                            <div className="w-12 h-12 border-4 border-[#027FBF] border-t-transparent rounded-full animate-spin"></div>
                            <span className="text-[#027FBF] font-medium">{t('reviews.loading')}</span>
                        </div>
                    </div>
                </div>
            </MainLayout>
        );
    }

    // Error State
    if (error) {
        return (
            <MainLayout>
                <div className='w-full h-full max-w-full overflow-hidden pt-[53px] pb-10 flex flex-col items-center justify-center'>
                    <div className='absolute w-[533.92px] h-[447.2px] bg-[#FF743C]/50 blur-[204px] -top-[57px] -right-[163px] z-3' />
                    <div className='absolute w-[533.92px] h-[447.2px] bg-[#027FBF]/50 blur-[204px] top-[349px] -right-[163px] z-3' />
                    <div className="w-[calc(100%-50px)] z-10 border border-[#CBD5E1] max-w-[995px] overflow-hidden mx-auto min-h-[568px] bg-white rounded-[16px] flex items-center justify-center">
                        <div className="flex flex-col items-center gap-4">
                            <svg className="w-16 h-16 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            <span className="text-red-500 font-medium">{error}</span>
                            <button
                                onClick={() => window.location.reload()}
                                className="px-4 py-2 bg-[#027FBF] text-white rounded-lg hover:bg-[#026a9e] transition-colors"
                            >
                                {t('reviews.error.retry')}
                            </button>
                        </div>
                    </div>
                </div>
            </MainLayout>
        );
    }

    // Empty State
    if (!data || !data.reviews || data.reviews.length === 0) {
        return (
            <MainLayout>
                <div className='w-full h-full min-h-screen max-w-full overflow-hidden pt-[53px] pb-10 flex flex-col items-center justify-center'>
                    <div className='absolute w-[533.92px] h-[447.2px] bg-[#FF743C]/50 blur-[204px] -top-[57px] -right-[163px] z-3' />
                    <div className='absolute w-[533.92px] h-[447.2px] bg-[#027FBF]/50 blur-[204px] top-[349px] -right-[163px] z-3' />
                    <div className="w-[calc(100%-50px)] z-10 border border-[#CBD5E1] max-w-[995px] overflow-hidden mx-auto min-h-[568px] bg-white rounded-[16px] flex items-center justify-center">
                        <div className="flex flex-col items-center gap-4">
                            <svg className="w-16 h-16 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                            </svg>
                            <span className="text-gray-500 font-medium">{t('reviews.empty.noReviews')}</span>
                        </div>
                    </div>
                </div>
            </MainLayout>
        );
    }

    return (
        <MainLayout>
            <div className='w-full h-full max-w-full overflow-hidden pt-[53px] pb-10 flex flex-col items-center justify-center'>
                <div className='absolute w-[533.92px] h-[447.2px] bg-[#FF743C]/50 blur-[204px] -top-[57px] -right-[163px] z-3' />
                <div className='absolute w-[533.92px] h-[447.2px] bg-[#027FBF]/50 blur-[204px] top-[349px] -right-[163px] z-3' />
                <div className='absolute w-[352.92px] h-[345.2px] bg-[#027FBF]/50 blur-[204px] top-[103px] right-[362px] z-3' />
                <div className='absolute w-[783px] h-[737px] bg-[#027FBF]/60 blur-[204px] bottom-[267px] left-[-91px] z-1 opacity-50' />
                <img
                    src="/images/new/backgrounds/linesReview.png"
                    alt="Background"
                    className="absolute top-0 left-0 "
                />
                <div className="w-[calc(100%-50px)] z-10 border border-[#CBD5E1] pt-[34px] md:pt-0 max-w-[995px] md:w-[calc(100%-32px)] lg:w-[calc(100%-50px)] xl:w-[calc(100%-230px)] 2xl:w-[calc(100%-430px)] 3xl:w-[calc(100%-850px)] overflow-hidden mx-auto min-h-[568px] bg-white rounded-[16px] relative gap-4 lg:gap-10 ps-4 lg:ps-[70px] pe-4 lg:pe-[50px] flex flex-col md:flex-row items-center">
                    <img
                        src="/images/new/backgrounds/topCover.png"
                        alt="Background"
                        className="absolute object-cover top-0 right-0 w-full h-[285px] z-2"
                    />
                    <div className="w-full absolute top-0 left-0 h-[285px] bg-[#027FBF]" />
                    <div className="flex flex-col items-start relative z-5 w-[360px] px-[30px] md:px-0">
                        <span className="text-white font-bold text-[20px]">
                            {t('reviews.title')}
                        </span>
                        <span className="text-[#FFFFFF]/70 text-[12px] font-normal max-w-[224px] text-start mt-2">
                            {t('reviews.description')}
                        </span>
                        <div className='flex flex-row items-center gap-1.5 mt-1.5'>
                            <button
                                title="Next"
                                onClick={() => storeSwiperRef.current?.slideNext()}
                                className={`flex items-center justify-center focus:outline-none transition-colors ${i18n.language === 'en' && 'rotate-y-180'}`}
                                aria-label="Next plan"
                            >
                                <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M7 14H21M21 14L16.029 9M21 14L16.029 19" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                            </button>
                            <button
                                title="Prev"
                                onClick={() => storeSwiperRef.current?.slidePrev()}
                                className={`flex items-center justify-center hover:bg-gray-50/50 focus:outline-none transition-colors ${i18n.language === 'en' && 'rotate-y-180'}`}
                                aria-label="Previous plan"
                            >
                                <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M21 14H7M7 14L11.971 9M7 14L11.971 19" stroke="white" strokeOpacity="0.5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                            </button>
                        </div>
                        <div className="mt-5 mb-[50px] min-h-[90px] rounded-[8px] bg-white flex flex-col w-full px-4 pt-4 pb-5 gap-[14px]">
                            <span className="font-medium text-[14px] text-[#1F1F1F]">{data?.reviews?.[0]?.product_name || ""}</span>
                            <span className="font-normal text-[12px] line-clamp-2 text-[#1F1F1F]/70">{data?.reviews?.[0]?.product_variant_name || ""}</span>
                        </div>
                        <div className="flex flex-col items-start -mt-6">
                            <div className="flex flex-col -mb-5">
                                <div className="flex flex-row items-center">
                                    <span className="font-bold text-[82px] text-[#000000]">{data?.statistics?.average_rating}</span>
                                    <span className="text-[16px] text-[#000000]/60 font-[400]">/5</span>
                                </div>
                            </div>
                            <NewRatingComponent statics={data?.statistics?.rating_distribution} />
                        </div>
                    </div>
                    <div className="w-[362px] shrink-0 lg:w-[451px] relative z-10 h-full mt-5">
                        <Swiper
                            modules={[Autoplay, Navigation]}
                            spaceBetween={20}
                            slidesPerView={1}
                            centeredSlides={true}
                            breakpoints={{
                                768: {
                                    slidesPerView: data?.reviews?.length > 2 ? 1.5 : 1,
                                    spaceBetween: 20
                                },
                                1024: {
                                    slidesPerView: 1,
                                    spaceBetween: 20
                                }
                            }}
                            id={`${i18n.language}-Store-Categories`}
                            key={`${i18n.language}-Store-Categories`}
                            autoplay={{ delay: 5500 }}
                            loop={data?.reviews?.length > 1}
                            onInit={(swiper) => {
                                if (i18n.language === 'ar') {
                                    swiper.changeLanguageDirection('rtl');
                                }
                            }}
                            className="rounded-lg z-[2]"
                            onSwiper={(swiper) => {
                                storeSwiperRef.current = swiper;
                            }}
                        >
                            {data?.reviews?.map((review: any) => (
                                <SwiperSlide key={review.warehouse_stock_id}>
                                    <ReviewCardCompact key={review.warehouse_stock_id} review={review} />
                                </SwiperSlide>
                            ))}
                        </Swiper>
                    </div>
                </div>
            </div>
        </MainLayout>
    )
}