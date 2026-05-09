import { useTranslation } from "react-i18next";
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Link } from "react-router";

const BreadcrumbRTL = ({ data, handleBack }: any) => {
    const { i18n, t } = useTranslation()
    return (
        <div className="flex flex-row ms-6 md:ms-4 3xl:ms-0 flex-wrap w-full justify-start text-white font-medium">
            {import.meta.env.VITE_CATEGORIES_KEY !== "one_shoot" ? data?.length > 0 &&
                data.map((category: any, index: number) => {
                    const isLast = index === data.length - 1;
                    const isRTL = i18n?.language === 'ar';
                    return (
                        <Link to={index === data.length - 1 ? `/categories/${category.slug}/category` : ``} key={index} className="flex items-center gap-1 text-[#CDA63D] h-[40px] pb-3 text-[12px] md:text-[14px] lg:text-[16px] xl:text-[20px] 2xl:text-[24px]">
                            {index === 0 && <div className="w-[5px] md:w-[10px] h-[5px] md:h-[10px] rounded-full bg-[#CDA63D] me-1 md:me-2" />}
                            <span className="hover:border-b-[2px] hover:cursor-pointer duration-500 transition-all">{category.name}</span>
                            {!isLast && (isRTL ? <ChevronLeft size={16} /> : <ChevronRight size={16} />)}
                        </Link>
                    )
                }) : <>
                <span className="flex items-center gap-1 text-[#CDA63D] h-[40px] pb-3 text-[12px] md:text-[14px] lg:text-[16px] xl:text-[20px] 2xl:text-[24px]">
                    <div className="w-[5px] md:w-[10px] h-[5px] md:h-[10px] rounded-full bg-[#CDA63D] me-1 md:me-2" />
                    <span className="hover:border-b-[2px] hover:cursor-pointer duration-500 transition-all">{t('navbar.home')}</span>
                    {(i18n?.language === 'ar' ? <ChevronLeft size={16} /> : <ChevronRight size={16} />)}
                </span>
                {
                    data?.map((category: any, index: number) => {
                        const isLast = index === data.length - 1;
                        const isRTL = i18n?.language === 'ar';
                        return (
                            <span key={index} className="flex items-center gap-1 text-[#CDA63D] h-[40px] pb-3 text-[12px] md:text-[14px] lg:text-[16px] xl:text-[20px] 2xl:text-[24px]">
                                <span className="hover:border-b-[2px] hover:cursor-pointer duration-500 transition-all">{category.name}</span>
                                <button className="bg-white/50 hover:cursor-pointer text-[12px] text-black/60 rounded-full w-[20px] h-[20px] flex items-center justify-center ms-1" onClick={() => handleBack(category.id)}>
                                    x
                                </button>
                                {!isLast && (isRTL ? <ChevronLeft size={16} /> : <ChevronRight size={16} />)}
                            </span>
                        )
                    })
                }
            </>
            }
        </div>
    );
};

export default BreadcrumbRTL;
