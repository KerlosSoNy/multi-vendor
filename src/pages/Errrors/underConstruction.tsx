import ErrorLayout from '../../layouts/errorLayout'
import { useTranslation } from 'react-i18next';

export default function UnderConstruction() {
    const { t, i18n } = useTranslation();
    return (
        <ErrorLayout>
            <div className="w-full h-full min-h-[473px] sm:min-h-[600px] md:min-h-[700px] bg-white/80 backdrop-blur-[4px] rounded-[20px] sm:rounded-[25px] md:rounded-[30px] border-[2px] border-main-color py-[25px] px-4 sm:px-8 md:px-12 lg:ps-[70px] lg:px-0 flex flex-col items-start justify-center relative overflow-hidden">
                <img
                    src={i18n.language === 'ar' ? "/images/backgrounds/underConstruction.png" : "/images/backgrounds/underConstructionEn.png"}
                    alt="Under Construction"
                    className="absolute md:block hidden top-0 end-0 h-auto w-[40%] sm:w-[45%] md:w-[50%] lg:w-auto object-contain opacity-80 md:opacity-100"
                />

                <div className='relative z-[10] max-w-full sm:max-w-[400px] md:max-w-[450px] lg:max-w-[509px]'>
                    <img
                        src="/images/Auth/topRight.png"
                        alt="Top Icon"
                        className={`absolute -top-6 md:block hidden  sm:-top-7 md:-top-9 -start-8 sm:-start-10 md:-start-12 w-[40px] sm:w-[50px] md:w-auto ${i18n.language === "en" && "rotate-y-180 !-top-10 sm:!-top-12 md:!-top-15 -start-10 sm:-start-12 md:-start-14"}`}
                    />
                    <span className="block text-center leading-[40px] sm:leading-[50px] md:leading-[60px] lg:leading-[71px] text-[28px] sm:text-[36px] md:text-[44px] lg:text-[52px] font-bold text-[#000]">
                        "{t(`titleMainPart`)}
                        <span className='text-main-color ms-1'>{t(`titleHighlightedPart`)}</span>!"
                    </span>
                </div>

                <div className='max-w-full  sm:max-w-[380px] md:max-w-[440px] lg:max-w-[498px] z-2 mt-3 sm:mt-4 relative'>
                    <span className="block text-center text-[14px] sm:text-[16px] md:text-[18px] lg:text-[19px] text-[#909090] md:text-start leading-[24px] sm:leading-[27px] md:leading-[29px] lg:leading-[31px] z-2">
                        {t('description_under_construction')}
                    </span>
                    <img
                        src="/images/Auth/bottomLeft.png"
                        alt="Bottom Icon"
                        className={`absolute w-[40px] md:block hidden  sm:w-[50px] md:w-auto ${i18n.language === "en" ? "rotate-y-180 -end-3 sm:-end-4 md:-end-5 -bottom-6 sm:-bottom-7 md:-bottom-8" : "-end-5 sm:-end-6 md:-end-8 bottom-5 sm:bottom-6 md:bottom-8"}`}
                    />
                </div>
            </div>
        </ErrorLayout>
    )
}