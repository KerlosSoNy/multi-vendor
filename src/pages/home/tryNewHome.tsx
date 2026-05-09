import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next';
import { HttpMethod, useApi } from '../../utils/hooks/useApi';
import { AnimatePresence, motion } from 'framer-motion';
import { Commet } from 'react-loading-indicators';
import NewMainLayout from '../../layouts/newMainLayout';
import NewBannerSection from '../../components/newHome/newBannerSection';
import NewCarouselCategories from '../../components/newHome/newCarouselCategories';
import NewStoreCategories from '../../components/newHome/newStoreCategories';
import NewProducts from '../../components/newHome/newProducts';
import NewHomeBg from '../../components/newHome/newHomeBg';
import NewStores from '../../components/newHome/newStores';
import NewBackToSchool from '../../components/newHome/newBackToSchool';
import NewStoriesComponent from '../../components/showStore/reworkedStories/stories.tsx';

const SECTION_REGISTRY = [
    {
        match: (section: any) => section.type === 'banner' && section.key === 'banners',
        render: (section: any) => (
            <NewBannerSection
                key={section.key}
                banners={section.items}
                title={section.title}
                description={section.description}
                seeAllUrl={section.see_all_url}
            />
        ),
    },
    {
        match: (section: any) => section.type === 'category' && section.key === 'categories',
        render: (section: any) => (
            <NewCarouselCategories
                key={section.key}
                categories={section.items}
                title={section.title}
                description={section.description}
                seeAllUrl={section.see_all_url}
            />
        ),
    },
    {
        match: (section: any) => section.type === 'market_type' && section.key === 'market_types',
        render: (section: any) => (
            <NewStoreCategories
                key={section.key}
                stores={section.items}
                title={section.title}
                description={section.description}
                seeAllUrl={section.see_all_url}
            />
        ),
    },
    {
        match: (section: any) => section.type === 'market' && section.key === 'markets',
        render: (section: any) => (
            <NewStores
                key={section.key}
                mainSlides={section.items}
                title={section.title}
                description={section.description}
                seeAllUrl={section.see_all_url}
            />
        ),
    },
    {
        match: (section: any) =>
            section.type === 'product' &&
            ['new_products', 'featured_articles', 'best_sellers', 'from_orders', 'from_favorites', 'recently_viewed'].includes(section.key),
        render: (section: any) => (
            <div key={section.key} className="flex flex-col relative overflow-hidden">
                <NewHomeBg />
                <NewProducts
                    products={section.items}
                    title={section.title}
                    description={section.description}
                    seeAllUrl={section.see_all_url}
                />
            </div>
        ),
    },
    {
        match: (section: any) =>
            section.type === 'product' &&
            ['featured', 'new_arrivals', 'flash_deals', 'from_followed_markets', 'trending_now'].includes(section.key),
        render: (section: any) => (
            <NewBackToSchool
                key={section.key}
                products={section.items}
                title={section.title}
                description={section.description}
                seeAllUrl={section.see_all_url}
            />
        ),
    },
    {
        match: (section: any) =>
            section.type === "story" && section.key === "stories",
        render: (section: any) => (
            <div className="flex flex-row items-center w-full justify-center gap-[38px] mt-[30px] ">
                <NewStoriesComponent stories={section?.items} isSeperated={false} />
            </div>
        ),
    },
];

function renderSection(section: any) {
    if (!section?.items?.length) return null;

    const registry = SECTION_REGISTRY.find((r) => r.match(section));

    if (!registry) {
        if (process.env.NODE_ENV === 'development') {
            console.warn(`[TryNewHome] No renderer found for section:`, section);
        }
        return null;
    }

    return registry.render(section);
}

export default function TryNewHome() {
    const { i18n } = useTranslation();
    const [showContent, setShowContent] = useState(false);

    const { fetchData, loading, payLoad } = useApi({
        endPoint: 'home/new-mobile',
        method: HttpMethod.GET,
        withOutToast: true,
        page_key: 'home-page',
    });

    useEffect(() => {
        fetchData();
    }, [i18n?.language]);
    useEffect(() => {
        if (!loading) {
            const timer = setTimeout(() => setShowContent(true), 300);
            return () => clearTimeout(timer);
        }
        setShowContent(false);
    }, [loading]);

    const sections: any[] = Array.isArray(payLoad?.sections) ? payLoad.sections : [];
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
                    transition={{ duration: 1, ease: 'easeOut' }}
                >
                    <NewMainLayout>
                        {showContent && (
                            <div className="flex flex-col max-w-full w-full">
                                {sections.map((section: any, index: number) => {
                                    const rendered = renderSection(section);
                                    // ✅ Wrap with a keyed fragment to guarantee order & key
                                    return rendered ? (
                                        <div key={`${section.key}-${index}`}>
                                            {rendered}
                                        </div>
                                    ) : null;
                                })}
                            </div>
                        )}
                    </NewMainLayout>
                </motion.div>
            )}
        </AnimatePresence>
    );
}