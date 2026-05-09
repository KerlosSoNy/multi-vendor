import { useEffect, useRef } from 'react'
import { useTranslation } from 'react-i18next';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation } from 'swiper/modules';
import 'swiper/swiper-bundle.css';
import Stars from '../../Stores/components/Stars';
import New from '../../Stores/components/New';
import { Link } from 'react-router';

export default function SpecialProductCarousel({ categories }: { categories: any }) {
    const { i18n, t } = useTranslation()
    const specialProductSwiperRef = useRef<any>(null);

    useEffect(() => {
        return () => {
            if (specialProductSwiperRef.current) {
                specialProductSwiperRef.current.destroy();
            }
        };
    }, []);

    return (
        <div className="flex w-full flex-col items-center justify-center h-[501px] relative py-[17px]">
            <img src="/images/backgrounds/productCategory.png" alt="Background" className="absolute top-0 left-0 object-cover w-full h-full" />
            <div className="flex flex-col relative z-2 w-full h-full">
                <div className="flex flex-row w-full items-center justify-between px-[35px]">
                    <div className="flex flex-row items-center">
                        <img src="/images/icons/dots.svg" alt="Dots" className="w-[42px] h-[98px]" />
                        <div className="flex flex-col ms-[17px]">
                            <span className="font-bold text-[24px] text-main-color">{t(`product_categories`)}</span>
                            <span className="font-bold text-[40px] text-[#1f1f1f]">{t(`browse_products`)}<span className="text-main-color">{t(`featured`)}</span></span>
                        </div>
                    </div>
                    <div className="flex flex-row items-center gap-[35px]">
                        <button
                            title="Next"
                            onClick={() => specialProductSwiperRef.current?.slideNext()}
                            className={`flex items-center justify-center rounded-full bg-main-color backdrop-blur-[10px] shadow-md focus:outline-none transition-colors w-[27px] md:w-[47px] h-[27px] md:h-[47px] ${i18n.language === 'en' && 'rotate-y-180'}`}
                            aria-label="Next plan"
                        >
                            <svg width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M6.46875 13.4375L7.15625 14.125C7.46875 14.4062 7.9375 14.4062 8.21875 14.125L14.2812 8.03125C14.5938 7.75 14.5938 7.28125 14.2812 7L8.21875 0.90625C7.9375 0.625 7.4375 0.625 7.15625 0.90625L6.46875 1.59375C6.15625 1.90625 6.1875 2.375 6.46875 2.6875L10.25 6.25H1.25C0.84375 6.25 0.5 6.59375 0.5 7V8C0.5 8.4375 0.84375 8.75 1.25 8.75H10.25L6.46875 12.3438C6.1875 12.6562 6.15625 13.125 6.46875 13.4375Z" fill="white" />
                            </svg>
                        </button>
                        <button
                            title="Prev"
                            onClick={() => specialProductSwiperRef.current?.slidePrev()}
                            className={`flex items-center justify-center rounded-full bg-main-color backdrop-blur-[10px] shadow-md hover:bg-gray-50/50 focus:outline-none transition-colors w-[27px] md:w-[47px] h-[27px] md:h-[47px] ${i18n.language === 'en' && 'rotate-y-180'}`}
                            aria-label="Previous plan"
                        >
                            <svg width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M8.5625 1.59375L7.875 0.90625C7.5625 0.625 7.09375 0.625 6.8125 0.90625L0.71875 6.96875C0.4375 7.28125 0.4375 7.75 0.71875 8.03125L6.8125 14.125C7.09375 14.4062 7.5625 14.4062 7.875 14.125L8.5625 13.4375C8.84375 13.125 8.84375 12.6562 8.5625 12.3438L4.78125 8.75H13.75C14.1875 8.75 14.5 8.4375 14.5 8V7C14.5 6.59375 14.1875 6.25 13.75 6.25H4.78125L8.5625 2.6875C8.84375 2.375 8.875 1.90625 8.5625 1.59375Z" fill="white" />
                            </svg>
                        </button>
                    </div>
                </div>
                <div className="w-full ps-[35px] h-full mt-10">
                    <Swiper
                        modules={[Autoplay, Navigation]}
                        spaceBetween={20}
                        slidesPerView={4.3}
                        id={`${i18n.language}-Special-Products`}
                        key={`${i18n.language}-Special-Products`}
                        autoplay={{ delay: 5000 }}
                        loop
                        onInit={(swiper) => {
                            if (i18n.language === 'ar') {
                                swiper.changeLanguageDirection('rtl');
                            }
                        }}
                        className="rounded-lg z-[2] relative w-full"
                        onSwiper={(swiper) => {
                            specialProductSwiperRef.current = swiper;
                        }}
                    >
                        {
                            categories?.map((category: any, index: number) => {
                                return (
                                    <SwiperSlide key={`${category?.id}-Special-Products`}>
                                        <Link to={category?.children_count > 0 ? `/categories/${category?.slug}` : `/products-filters/${category?.slug}`} key={index} className="w-[300px] h-[300px] bg-white rounded-full border-[3px] border-main-color overflow-hidden relative flex flex-col items-center justify-end pb-[25px]">
                                            <img src="https://plus.unsplash.com/premium_photo-1664475926084-d20248544896?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt=""
                                                className='absolute w-full h-full object-cover top-0 left-0' />
                                            {/* <img src="/images/backgrounds/smallCircle.png" alt="Normal background" className='' /> */}
                                            <svg className='absolute w-full h-[137px] object-cover bottom-0 left-0' width="300" height="138" viewBox="0 0 300 138" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <path className='fill-second-color' d="M200.845 30.0707C252.333 21.7897 295.9 23.501 327 21.0248V114H-77.4982L-79 34.5942C-69.7487 35.4946 -47.4076 75.4943 -27.8955 62.6751C-0.141571 44.4413 21.3584 31.7185 55.9567 22.8308C111.172 8.64703 144.805 39.0838 200.845 30.0707Z" />
                                                <path className='fill-main-color' d="M202.5 39.52C253.925 29.1502 295.938 33.9358 327 30.835V145H-77V52.5569C-67.7601 53.6844 -46.9465 96.7819 -27.4584 80.7294C0.261307 57.8964 21.7348 41.9645 56.2905 30.8351C111.438 13.0737 146.529 50.8065 202.5 39.52Z" />
                                                <g opacity="0.27">
                                                    <path opacity="0.8" d="M470.134 311.461C535.144 246.037 535.144 139.963 470.134 74.5389C405.124 9.11463 299.722 9.11466 234.711 74.5389C169.701 139.963 169.701 246.037 234.711 311.461C299.722 376.885 405.124 376.885 470.134 311.461Z" stroke="white" strokeWidth="0.590601" strokeMiterlimit="10" />
                                                    <path opacity="0.8" d="M464.16 304.432C525.862 242.337 525.861 141.663 464.16 79.5683C402.459 17.4741 302.421 17.474 240.72 79.5683C179.019 141.663 179.019 242.337 240.72 304.432C302.421 366.526 402.459 366.526 464.16 304.432Z" stroke="white" strokeWidth="0.775105" strokeMiterlimit="10" />
                                                    <path opacity="0.8" d="M353 344C435.843 344 503 276.395 503 193C503 109.605 435.843 42 353 42C270.157 42 203 109.605 203 193C203 276.395 270.157 344 353 344Z" stroke="white" strokeWidth="0.959727" strokeMiterlimit="10" />
                                                    <path opacity="0.8" d="M352 334C429.872 334 493 270.424 493 192C493 113.576 429.872 50 352 50C274.128 50 211 113.576 211 192C211 270.424 274.128 334 352 334Z" stroke="white" strokeWidth="1.14435" strokeMiterlimit="10" />
                                                    <path opacity="0.8" d="M447.296 286.698C499.265 234.398 499.265 149.602 447.296 97.3021C395.327 45.0018 311.068 45.0018 259.099 97.302C207.129 149.602 207.129 234.398 259.099 286.698C311.068 338.998 395.327 338.998 447.296 286.698Z" stroke="white" strokeWidth="1.32885" strokeMiterlimit="10" />
                                                    <path opacity="0.8" d="M440.322 280.669C488.982 231.698 488.982 152.302 440.322 103.332C391.662 54.3613 312.768 54.3613 264.107 103.332C215.447 152.302 215.447 231.698 264.107 280.669C312.768 329.639 391.662 329.639 440.322 280.669Z" stroke="white" strokeWidth="1.51336" strokeMiterlimit="10" />
                                                    <path opacity="0.8" d="M433.348 274.639C478.699 228.999 478.699 155.001 433.348 109.361C387.997 63.7207 314.467 63.7207 269.116 109.361C223.765 155.001 223.765 228.999 269.116 274.639C314.467 320.279 387.997 320.279 433.348 274.639Z" stroke="white" strokeWidth="1.69798" strokeMiterlimit="10" />
                                                    <path opacity="0.8" d="M427.374 268.61C469.417 226.299 469.417 157.701 427.374 115.39C385.332 73.0801 317.167 73.0801 275.125 115.39C233.082 157.701 233.082 226.299 275.125 268.61C317.167 310.92 385.332 310.92 427.374 268.61Z" stroke="white" strokeWidth="1.8826" strokeMiterlimit="10" />
                                                    <path opacity="0.8" d="M449.272 206.999C458.016 152.467 421.353 101.156 367.384 92.3915C313.415 83.6273 262.576 120.729 253.832 175.261C245.088 229.793 281.751 281.105 335.72 289.869C389.689 298.633 440.528 261.531 449.272 206.999Z" stroke="white" strokeWidth="2.0671" strokeMiterlimit="10" />
                                                    <path opacity="0.8" d="M352 282C402.258 282 443 241.258 443 191C443 140.742 402.258 100 352 100C301.742 100 261 140.742 261 191C261 241.258 301.742 282 352 282Z" stroke="white" strokeWidth="2.25161" strokeMiterlimit="10" />
                                                    <path opacity="0.8" d="M410.452 250.521C442.568 218.201 442.568 165.799 410.452 133.479C378.337 101.158 326.267 101.158 294.151 133.479C262.035 165.799 262.035 218.201 294.151 250.521C326.267 282.842 378.337 282.842 410.452 250.521Z" stroke="white" strokeWidth="2.43623" strokeMiterlimit="10" />
                                                    <path opacity="0.8" d="M405.536 244.846C434.537 215.66 434.537 168.34 405.536 139.154C376.534 109.967 329.513 109.967 300.512 139.154C271.51 168.34 271.51 215.66 300.512 244.846C329.514 274.033 376.534 274.033 405.536 244.846Z" stroke="white" strokeWidth="2.62085" strokeMiterlimit="10" />
                                                    <path opacity="0.8" d="M399.562 238.817C425.255 212.961 425.255 171.039 399.562 145.183C373.869 119.327 332.213 119.327 306.521 145.183C280.828 171.039 280.828 212.961 306.521 238.817C332.213 264.673 373.869 264.673 399.562 238.817Z" stroke="white" strokeWidth="2.80536" strokeMiterlimit="10" />
                                                    <path opacity="0.8" d="M392.588 232.788C414.972 210.261 414.972 173.739 392.588 151.212C370.204 128.686 333.913 128.686 311.529 151.213C289.146 173.739 289.146 210.261 311.529 232.788C333.913 255.314 370.204 255.314 392.588 232.788Z" stroke="white" strokeWidth="2.98986" strokeMiterlimit="10" />
                                                    <path opacity="0.8" d="M401.081 197.395C404.265 170.243 385.062 145.644 358.189 142.453C331.315 139.261 306.949 158.685 303.765 185.837C300.581 212.989 319.785 237.587 346.658 240.779C373.531 243.971 397.897 224.547 401.081 197.395Z" stroke="white" strokeWidth="3.17448" strokeMiterlimit="10" />
                                                </g>
                                            </svg>

                                            <span className='font-bold text-[18px] text-white relative z-[2] truncate max-w-[80%]' title={category?.name}>{category?.name}</span>
                                            <div className='flex flex-row items-center relative z-2 gap-1.5 mb-1.5'>
                                                {category?.is_featured && <Stars />}
                                                {category?.is_new && <New />}
                                            </div>
                                            <div className='flex flex-row relative z-2 gap-2.5'>
                                                <div className='flex flex-row items-center justify-center gap-1 rounded-full h-[21px] border border-white px-[7px]'>
                                                    <svg width="12" height="13" viewBox="0 0 12 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                        <path opacity="0.4" d="M10.5203 4.095L6.00035 6.71L1.48035 4.095C1.68035 3.725 1.97035 3.4 2.29535 3.22L4.96535 1.74C5.53535 1.42 6.46535 1.42 7.03535 1.74L9.70535 3.22C10.0303 3.4 10.3203 3.725 10.5203 4.095Z" fill="white" />
                                                        <path opacity="0.6" d="M6.00031 6.70997V11.5C5.62531 11.5 5.25031 11.42 4.96531 11.26L2.29531 9.77997C1.69031 9.44497 1.19531 8.60497 1.19531 7.91497V5.08497C1.19531 4.76497 1.30531 4.41497 1.48031 4.09497L6.00031 6.70997Z" fill="white" />
                                                        <path d="M10.8053 5.08497V7.91497C10.8053 8.60497 10.3103 9.44497 9.70531 9.77997L7.03531 11.26C6.75031 11.42 6.37531 11.5 6.00031 11.5V6.70997L10.5203 4.09497C10.6953 4.41497 10.8053 4.76497 10.8053 5.08497Z" fill="white" />
                                                    </svg>
                                                    <span className={`${i18n.language === 'ar' ? 'text-[16px]' : 'text-[10px]'}  font-extrabold text-white`}>{category?.children_count}</span>
                                                    <span className={`${i18n.language === 'ar' ? 'text-[10px]' : 'text-[8px]'}  font-bold text-white`}>{t(`section`)}</span>
                                                </div>
                                                <div className='flex flex-row items-center justify-center gap-1 rounded-full h-[21px] border border-white px-[5px]'>
                                                    <svg width="13" height="13" viewBox="0 0 13 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                        <path opacity="0.4" d="M10.12 3.29003H9.92L8.23 1.60003C8.095 1.46503 7.875 1.46503 7.735 1.60003C7.6 1.73503 7.6 1.95503 7.735 2.09503L8.93 3.29003H4.07L5.265 2.09503C5.4 1.96003 5.4 1.74003 5.265 1.60003C5.13 1.46503 4.91 1.46503 4.77 1.60003L3.085 3.29003H2.885C2.435 3.29003 1.5 3.29003 1.5 4.57003C1.5 5.05503 1.6 5.37503 1.81 5.58503C1.93 5.71003 2.075 5.77503 2.23 5.81003C2.375 5.84503 2.53 5.85003 2.68 5.85003H10.32C10.475 5.85003 10.62 5.84003 10.76 5.81003C11.18 5.71003 11.5 5.41003 11.5 4.57003C11.5 3.29003 10.565 3.29003 10.12 3.29003Z" fill="white" />
                                                        <path d="M10.325 5.85006H2.67998C2.52998 5.85006 2.37498 5.84506 2.22998 5.81006L2.85998 9.65006C2.99998 10.5101 3.37498 11.5001 5.03998 11.5001H7.84498C9.52998 11.5001 9.82998 10.6551 10.01 9.71006L10.765 5.81006C10.625 5.84006 10.475 5.85006 10.325 5.85006ZM5.80498 9.08006C5.80498 9.27506 5.64998 9.43006 5.45498 9.43006C5.25998 9.43006 5.10498 9.27506 5.10498 9.08006V7.43006C5.10498 7.23506 5.25998 7.08006 5.45498 7.08006C5.64998 7.08006 5.80498 7.23506 5.80498 7.43006V9.08006ZM7.94498 9.08006C7.94498 9.27506 7.78998 9.43006 7.59498 9.43006C7.39998 9.43006 7.24498 9.27506 7.24498 9.08006V7.43006C7.24498 7.23506 7.39998 7.08006 7.59498 7.08006C7.78998 7.08006 7.94498 7.23506 7.94498 7.43006V9.08006Z" fill="white" />
                                                    </svg>
                                                    <span className={`${i18n.language === 'ar' ? 'text-[16px]' : 'text-[10px]'}  font-extrabold text-white`}>{category?.products_count}</span>
                                                    <span className={`${i18n.language === 'ar' ? 'text-[10px]' : 'text-[8px]'} font-bold text-white`}>{t(`product`)}</span>
                                                </div>
                                            </div>
                                        </Link>
                                    </SwiperSlide>
                                )
                            })
                        }
                    </Swiper>
                </div>
            </div>
        </div>
    )
}
