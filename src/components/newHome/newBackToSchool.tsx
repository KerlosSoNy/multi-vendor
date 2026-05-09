import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/swiper-bundle.css";
import { useTranslation } from "react-i18next";
import { useEffect, useRef, useState } from "react";
import axiosInstance from "../../utils/axios/axsionInstance";
import NewFeaturedProducts from "./newFeaturedProducts";

interface ProductCard {
    id: number;
    title: string;
    image: string;
    price: number;
    oldPrice?: number;
    discount?: string;
    rating: number;
    reviews: number;
    logo: string;
    isNew?: boolean;
    isFavorite?: boolean;
    sizes?: string[];
    colors?: string[];
}



export default function NewBackToSchool({ products, title, description }: any) {
    const { i18n, t } = useTranslation()
    const backToSchool: any = useRef(null);
    const [mainProducts, setMainProduct] = useState(products)
    useEffect(() => {
        return () => {
            if (backToSchool.current) {
                backToSchool.current.destroy();
            }
        };
    }, []);

    const handleFavorite = async (id: number) => {
        await axiosInstance.post(`/${import.meta.env.VITE_API_APP_TYPE}/${import.meta.env.VITE_API_VERSION}/favorites`, {
            object_id: id,
            object_type: 'SupplierProduct'
        }).then(() => {
            const newArray: any = mainProducts.map((item: any) => {
                if (item.supplier_product_id === id) {
                    if (item.product.is_favorite) {
                        item.likes_count -= 1
                        item.product.is_favorite = false
                    } else {
                        item.product.likes_count += 1
                        item.product.is_favorite = true
                    }
                    return item;
                } else {
                    return item;
                }
            })
            setMainProduct(newArray)
        })
    }


    return (
        <div className="flex flex-col items-center justify-center py-10 md:py-[85px] px-6 2xl:px-[125px] relative">
            <img src="/images/new/icons/dots.svg" alt="Dots" className="absolute top-10 md:top-[80px] lg:top-[115px] end-10 md:end-[125px]" />
            <span className="text-[16px] text-[#F15A29]">{title}</span>
            <span className="text-[#1F1F1F] text-[24px] text-center font-bold mt-2.5">{description}</span>
            <div className="relative  w-full h-[418px] mt-10">
                <Swiper
                    modules={[Autoplay]}
                    spaceBetween={16}
                    slidesPerView={4}
                    breakpoints={{
                        320: {
                            slidesPerView: 1.6,
                            spaceBetween: 16
                        },
                        768: {
                            slidesPerView: 3,
                            spaceBetween: 16
                        },
                        1020: {
                            slidesPerView: 3,
                            spaceBetween: 16
                        },
                        1280: {
                            slidesPerView: 4,
                            spaceBetween: 16
                        }
                    }}
                    navigation
                    onInit={(swiper) => {
                        if (i18n.language === 'ar') {
                            swiper.changeLanguageDirection('rtl');
                        }
                    }}
                    onBeforeInit={(swiper) => {
                        if (i18n.language === 'ar') {
                            swiper.changeLanguageDirection('rtl');
                        }
                    }}
                    dir={i18n.language === "en" ? "ltr" : "rtl"}
                    pagination={{ clickable: true }}
                    autoplay={{ delay: 5000 }}
                    loop
                    onSwiper={(swiper) => {
                        backToSchool.current = swiper;
                    }}
                    className="z-[2]  h-[418px] w-full md:w-[893px]  xl:w-[1190px]"
                >
                    {
                        [...mainProducts, ...mainProducts].map((card: ProductCard, index: number) => {
                            return (
                                <SwiperSlide key={index}>
                                    <NewFeaturedProducts card={card} handleFavorite={handleFavorite} i18n={i18n} t={t} />
                                </SwiperSlide>
                            )
                        })
                    }
                </Swiper>
            </div>
            <div className={`flex  items-center mt-6 gap-[6px] ${i18n.language === "ar" ? "flex-row" : "flex-row-reverse"}`}>
                <button
                    title="Prev"
                    type="button"
                    onClick={() => backToSchool?.current?.slidePrev()}
                    className="w-[34px] h-[34px] rounded-full border border-main-color flex items-center justify-center cursor-pointer transition-all hover:border-main-color/70"
                >
                    <svg width="10" height="10" viewBox="0 0 10 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path className="fill-main-color" d="M3.30779 8.97716C3.19062 8.85996 3.1248 8.70102 3.1248 8.53529C3.1248 8.36956 3.19062 8.21062 3.30779 8.09341L6.40154 4.99966L3.30779 1.90591C3.19394 1.78804 3.13094 1.63016 3.13237 1.46629C3.13379 1.30242 3.19952 1.14566 3.3154 1.02978C3.43128 0.913898 3.58804 0.848167 3.75191 0.846744C3.91579 0.84532 4.07366 0.908316 4.19154 1.02217L7.72716 4.55779C7.84433 4.67499 7.91016 4.83394 7.91016 4.99966C7.91016 5.16539 7.84433 5.32433 7.72716 5.44154L4.19154 8.97716C4.07433 9.09433 3.91539 9.16016 3.74966 9.16016C3.58394 9.16016 3.42499 9.09433 3.30779 8.97716Z" fill="#027FBF" />
                    </svg>
                </button>
                <button
                    title="next"
                    type="button"
                    onClick={() => backToSchool?.current?.slideNext()}
                    className="w-[34px] h-[34px] rounded-full border border-[#C6C7C8] flex items-center justify-center cursor-pointer transition-all hover:border-[#C6C7C8]/80"
                >
                    <svg width="10" height="10" viewBox="0 0 10 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M6.69221 8.97716C6.80938 8.85996 6.8752 8.70102 6.8752 8.53529C6.8752 8.36956 6.80938 8.21062 6.69221 8.09341L3.59846 4.99966L6.69221 1.90591C6.80606 1.78804 6.86906 1.63016 6.86763 1.46629C6.86621 1.30242 6.80048 1.14566 6.6846 1.02978C6.56872 0.913898 6.41196 0.848167 6.24809 0.846744C6.08421 0.84532 5.92634 0.908316 5.80846 1.02217L2.27284 4.55779C2.15567 4.67499 2.08984 4.83394 2.08984 4.99966C2.08984 5.16539 2.15567 5.32433 2.27284 5.44154L5.80846 8.97716C5.92567 9.09433 6.08461 9.16016 6.25034 9.16016C6.41606 9.16016 6.57501 9.09433 6.69221 8.97716Z" fill="#C6C7C8" />
                    </svg>
                </button>
            </div>
        </div>
    )
}

