import { motion, AnimatePresence } from "framer-motion";
import { useTranslation } from "react-i18next";
import { useEffect, useState } from "react";
import { Commet } from "react-loading-indicators";
import { HttpMethod, useApi } from "../utils/hooks/useApi";
import MainLayout from "../layouts/mainLayout";
import BannerSection from "../components/home/bannerSection";
import SpecialProductCarousel from "../components/home/Product/special/SpecialProductCarousel";
import StoreCategoryCarouse from "../components/home/Stores/storeCategoryCarouse";
import ProductCarousel from "../components/home/Product/Carousel";
import NewProductCarouse from "../components/home/Product/newProductCarousel/newProductCarousel";
import StoresCarousel from "../components/home/Stores/StoresCarousel";

export default function Home() {
    const styles = {
        subTitle: 'text-main-color',
        title: 'text-[#1F1F1F]'
    }
    const { t, i18n } = useTranslation()
    const [showContent, setShowContent] = useState(false);

    const { fetchData, payLoad, loading } = useApi({
        endPoint: 'home/website',
        method: HttpMethod.GET,
        withOutToast: true
    })

    useEffect(() => {
        fetchData()
    }, [i18n?.language])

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
        <>
            <AnimatePresence mode="wait">
                {loading ? (
                    <motion.div
                        key="loading"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.5 }}
                        className="relative w-full z-[50]"
                    >
                        <div className="flex flex-col items-center justify-center relative z-[10] min-h-[100vh] w-full text-center p-6">
                            <Commet color="#F15A29" size="medium" text="" textColor="" />
                        </div>
                    </motion.div>
                ) : (
                    <motion.div
                        key="content"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, ease: "easeOut" }}
                    >
                        <MainLayout>
                            {showContent && (
                                <div className="flex flex-col">
                                    {payLoad?.banners?.length > 0 && <BannerSection banners={payLoad?.banners} />}
                                    {payLoad?.categories?.length > 0 && <SpecialProductCarousel categories={payLoad?.categories} />}
                                    {payLoad?.market_types?.length > 0 && <StoreCategoryCarouse stores={payLoad?.market_types} />}
                                    {payLoad?.new_products?.length > 0 && <ProductCarousel products={payLoad?.new_products} styles={styles} title={t(`new_products_title`)} subTitle={t(`new_products_subtitle`)} pic="https://plus.unsplash.com/premium_photo-1663036999053-032355dbd7a5?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" />}
                                    {payLoad?.featured_products?.length > 0 && <NewProductCarouse products={payLoad?.featured_products} />}
                                    {payLoad?.markets?.length > 0 && <StoresCarousel slides={payLoad?.markets} title={t(`explore_stores_title`)} subTitle={t(`our_stores_subtitle`)} background="/images/backgrounds/exampleBg.png" />}
                                </div>
                            )}
                        </MainLayout>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    )
}