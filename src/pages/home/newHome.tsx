import { useTranslation } from "react-i18next";
import NewMainLayout from "../../layouts/newMainLayout";
import { useEffect, useState } from "react";
import { HttpMethod, useApi } from "../../utils/hooks/useApi";
import { AnimatePresence, motion } from "framer-motion";
import { Commet } from "react-loading-indicators";
import NewBannerSection from "../../components/newHome/newBannerSection";
import NewCarouselCategories from "../../components/newHome/newCarouselCategories";
import NewStoreCategories from "../../components/newHome/newStoreCategories";
import NewProducts from "../../components/newHome/newProducts";
import NewHomeBg from "../../components/newHome/newHomeBg";
import NewStores from "../../components/newHome/newStores";
import NewBackToSchool from "../../components/newHome/newBackToSchool";

export default function NewHome() {
    const { i18n } = useTranslation()
    const [showContent, setShowContent] = useState(false);

    const { fetchData, loading, payLoad } = useApi({
        endPoint: 'home/website',
        method: HttpMethod.GET,
        withOutToast: true,
        page_key: 'home-page',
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

                    <NewMainLayout>
                        {showContent && (
                            <div className="flex flex-col max-w-full w-full">
                                {payLoad?.banners?.length > 0 && <NewBannerSection banners={payLoad?.banners} />}
                                {payLoad?.categories?.length > 0 && <NewCarouselCategories categories={payLoad?.categories} />}
                                {payLoad?.market_types?.length > 0 && <NewStoreCategories stores={payLoad?.market_types} />}

                                <div className="flex flex-col relative overflow-hidden">
                                    <NewHomeBg />
                                    {payLoad?.new_products?.length > 0 && <NewProducts products={payLoad?.new_products} />}
                                    {/* <NewStore /> */}
                                </div>
                                {payLoad?.markets?.length > 0 && <NewStores mainSlides={payLoad?.markets} />}
                                {payLoad?.featured_products?.length > 0 && <NewBackToSchool products={payLoad?.featured_products} />}
                            </div>
                        )}
                    </NewMainLayout>
                </motion.div>
            )}
        </AnimatePresence>
    )
}
