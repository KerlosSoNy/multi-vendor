import MainLayout from "../../layouts/mainLayout";
import ProductBannar from "../../components/products/ProductBannar";
// import RatingComponent from "../../components/products/Rating";
import StoreSection from "../../components/products/StoreSection";
// import RateCarousel from "../../components/products/RateCarousel";
// import { useTranslation } from "react-i18next";
// import ProductDetailsCard from "../../components/home/Product/Cards/ProductDetailsCard";
import ProductBrand from "../../components/home/Product/banners/brand";
import ProductDetailsBannar from "../../components/home/Product/banners/details";
// import ProductInformation from "../../components/home/Product/banners/information";
import { useSelector } from "react-redux";
import type { RootState } from "../../utils/redux/store";
import { useEffect, useState } from "react";
import PopupCart from "../../components/popupCart";
import { useMultiApi } from "../../utils/hooks/useMultiApi";
import { HttpMethod } from "../../utils/hooks/useApi";
import { useParams } from "react-router";
import { Commet } from "react-loading-indicators";
import { useTranslation } from "react-i18next";

export default function ProductDetails() {
    const { i18n } = useTranslation()
    // const data = [
    //     {
    //         date: '13 أكتوبر 2024',
    //         name: 'محمد ماثيو',
    //         rating: 5,
    //         comment: 'تتوافق التزام NextGen بالاستدامة والممارسات الأخلاقية بشكل قوي مع مستهلكي اليوم، مما يضع العلامة التجارية كخيار مسؤول في عالم الموضة.',
    //         avatarUrl: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?q=80&w=2574&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
    //     },
    //     {
    //         date: '13 أكتوبر 2024',
    //         name: 'أليكس ماثيو',
    //         rating: 4,
    //         comment: 'تتوافق التزام NextGen بالاستدامة والممارسات الأخلاقية بشكل قوي مع مستهلكي اليوم، مما يضع العلامة التجارية كخيار مسؤول في عالم الموضة.',
    //         avatarUrl: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?q=80&w=2574&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
    //     },
    //     {
    //         date: '13 أكتوبر 2024',
    //         name: 'أليكس كيو',
    //         rating: 3,
    //         comment: 'تتوافق التزام NextGen بالاستدامة والممارسات الأخلاقية بشكل قوي مع مستهلكي اليوم، مما يضع العلامة التجارية كخيار مسؤول في عالم الموضة.',
    //         avatarUrl: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?q=80&w=2574&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
    //     },
    // ];
    const [selectedProduct, setSelectedProduct] = useState<any>(null);
    const { returnedData, fetchData, loading } = useMultiApi();
    const { id } = useParams();
    const [mainProduct, setMainProduct] = useState<any>(null);
    useEffect(() => {
        fetchData('product', {
            endPoint: `products/${id}`,
            method: HttpMethod.GET
        });
    }, [i18n?.language])

    const cart = useSelector((state: RootState) => state.cart.cart);
    const [singleCart, setSingleCart] = useState<any | null>(null);
    const [totalCount, setTotalCount] = useState(1);

    useEffect(() => {
        if (cart.length > 0) {
            setSingleCart(cart.filter((item: any) => item.main_id === returnedData?.product?.id))
        } else {
            setSingleCart(null);
        }
    }, [cart, selectedProduct])

    useEffect(() => {
        if (returnedData?.product) {
            setMainProduct(returnedData?.product);
        }
    }, [returnedData])
    useEffect(() => {
        if (singleCart?.length > 0) {
            setTotalCount(singleCart.reduce((total: number, item: any) => total + item.quantity, 0));
        }
    }, [singleCart])
    const [isOpen, setIsOpen] = useState(false);
    return (
        <MainLayout>
            <div className="w-full max-w-[1260px] 2xl:max-w-[1550px] mx-auto">
                {loading?.product === false ?
                    <>
                        <ProductBannar setMainProduct={setMainProduct} product={mainProduct} setSelectedProduct={setSelectedProduct} selectedProduct={selectedProduct} />
                        <ProductDetailsBannar description={mainProduct?.description} />
                        <ProductBrand brand={mainProduct?.brand} />
                        {/* <ProductInformation /> */}
                        {/* <div className="grid grid-cols-2 items-end justify-center gap-10 w-[calc(100%-86px)] mx-auto  mt-[50px] relative">
                <div className="flex flex-col">
                    <span className="font-bold text-[48px] text-third-color">{t(`ratings_reviews`)}</span>
                    <div className="flex flex-row mt-[50px] gap-[22px]">
                        <div className="flex flex-col">
                            <div className="flex flex-row items-end">
                                <span className="font-bold text-[162px] text-[#33333] leading-[162px]">4,5</span>
                                <span className="text-[32px] text-[#666666] font-[400]">/5</span>
                            </div>
                            <span className="font-[400] text-[20px] text-[#666666]">{t(`total_reviews`, { count: 50 })}</span>
                        </div>
                        <RatingComponent />
                    </div>
                </div>
                <div>
                    <RateCarousel items={data} />
                </div>
            </div> */}
                        {/* <div className="flex flex-col items-center justify-center w-[calc(100%-86px)] mx-auto  mt-[50px] relative">
                <span className="font-[400] text-[18px] text-[#060606]">{t(`products_you_might_like`)}</span>
                <span className="font-bold text-[50px] text-[#060606]">{t(`related_products`)}</span>
                <div className="grid grid-cols-4 gap-[24px] mt-[24px]">
                    <ProductDetailsCard />
                    <ProductDetailsCard isDiscount />
                    <ProductDetailsCard />
                    <ProductDetailsCard isDiscount />
                </div>
                <button type="button" title="More" className="text-[12px] font-[400] text-main-color px-[24px] h-[26px] flex items-center justify-center border border-main-color rounded-[10px] mt-[24px]">
                    {t(`view_more`)}
                </button>
            </div> */}
                        <StoreSection store={mainProduct?.market} isProductDetails background={'/images/backgrounds/storeBg.png'} />
                        {!isOpen && singleCart?.length > 0 &&
                            <div onClick={() => setIsOpen(true)} className="fixed z-[10] bottom-[38px] start-[22px] bg-gradient-to-br from-[#F59E0B] to-[#D97706] w-[72px] h-[72px] rounded-full flex items-center justify-center shadow-[0px_0px_13.399999618530273px_0px_rgba(241,90,41,1.00)]">
                                <div className="flex flex-col items-center justify-center relative w-full h-full">
                                    <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M7.12499 20.9551C6.91499 23.4001 8.84998 25.5001 11.31 25.5001H27.285C29.445 25.5001 31.335 23.7301 31.5 21.5851L32.31 10.3351C32.49 7.84508 30.6 5.82007 28.095 5.82007H8.73" stroke="white" strokeWidth="2.25" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
                                        <path d="M3 3H5.61001C7.23001 3 8.505 4.395 8.37 6L7.62 15.075" stroke="white" strokeWidth="2.25" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
                                        <path d="M24.375 33C25.4105 33 26.25 32.1605 26.25 31.125C26.25 30.0895 25.4105 29.25 24.375 29.25C23.3395 29.25 22.5 30.0895 22.5 31.125C22.5 32.1605 23.3395 33 24.375 33Z" stroke="white" strokeWidth="2.25" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
                                        <path d="M12.375 33C13.4105 33 14.25 32.1605 14.25 31.125C14.25 30.0895 13.4105 29.25 12.375 29.25C11.3395 29.25 10.5 30.0895 10.5 31.125C10.5 32.1605 11.3395 33 12.375 33Z" stroke="white" strokeWidth="2.25" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
                                        <path d="M13.5 12H31.5" stroke="white" strokeWidth="2.25" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                    <span className="absolute bottom-0 end-0 w-fit h-fit px-2 rounded-full bg-main-color flex items-center justify-center text-[16px] font-bold text-white">{
                                        totalCount
                                    }</span>
                                </div>
                            </div>
                        }
                        <PopupCart setIsOpen={setIsOpen} isOpen={isOpen} singleCart={singleCart} />
                    </> : <div className="relative w-full z-[50]">
                        <div className="flex flex-col items-center justify-center relative z-[10] min-h-[50vh] w-full text-center p-6">
                            <Commet color="#F15A29" size="medium" text="" textColor="" />
                        </div>
                    </div>
                }
            </div>
        </MainLayout>
    )
}
