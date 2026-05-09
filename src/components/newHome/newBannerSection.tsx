import Carousel from '../common/carousel/carousel'
import { SwiperSlide } from 'swiper/react'
import NewBannerOne from './newBannerOne'
import NewBannerTwo from './newBannerTwo'



export default function NewBannerSection({ banners }: any) {
    return (
        <div className="w-[calc(100vw-24px)] font-neo mb-4 md:w-[calc(100vw-48px)] mx-auto mt-[24px]  h-[520px] md:h-[380px]  lg:h-[450px] xl:h-[602px]">
            <Carousel>
                {
                    banners?.length > 0 && banners?.map((banner: any, index: number) => {
                        if (index % 2 === 0) {
                            return (
                                <SwiperSlide key={index} className="rounded-[20px] overflow-hidden" >
                                    <NewBannerOne banner={banner} />
                                </SwiperSlide>
                            )
                        } else {
                            return (
                                <SwiperSlide key={index} className="rounded-[20px] overflow-hidden" >
                                    <NewBannerTwo banner={banner} />
                                </SwiperSlide>
                            )
                        }
                    })
                }
                {/*   
                  <SwiperSlide key={index}>
                                <div className='w-full h-[300px] 2md:h-[380px] lg:h-[480px] xl:h-[580px] 2xl:h-[680px] rounded-[14px] overflow-hidden relative bg-white ps-4 md:ps-8 2md:ps-10 xl:ps-[77px] pe-6 md:pe-10 xl:pe-[90px] pb-[70px] 2md:pb-[90px] lg:pb-[120px] xl:pb-[182px] flex flex-row md:justify-between pt-[18px] md:pt-[40px] lg:pt-[101px]'>
                                    <img src="/images/new/backgrounds/mainBg.png" alt="Main Bg" className={`w-full h-full absolute md:block hidden top-0 left-0 ${i18n.language === 'en' ? 'rotate-y-180' : ''}`} />
                                    <img src="/images/new/backgrounds/mobileBanner.png" alt="Main Bg" className={`w-full h-full block md:hidden absolute top-0 left-0 ${i18n.language === 'en' ? 'rotate-y-180' : ''}`} />
                                    <div className='flex flex-col relative z-2'>
                                        <span className={`max-w-[250px] lg:max-w-[300px] xl:max-w-[373px]  4xl:max-w-full font-bold text-black ${i18n.language === 'ar' ? 'text-[14px] md:text-[18px] 2md:text-[22px] lg:text-[26px] xl:text-[32px]' : 'text-[12px] md:text-[16px] lg:text-[20px] xl:text-[24px]'}`}>
                                            {banner?.details?.title}
                                        </span>
                                        <Link
                                            target="_blank"
                                            to={banner?.action !== "link" ? banner?.object_type === 'WarehouseStock' && `/products/${banner?.object_id}` : banner?.redirect_link}
                                            style={{ backgroundColor: banner?.details?.button?.color }}
                                            className='flex flex-row items-center h-[28px] md:h-[35px] xl:h-[42px]  rounded-full ps-[12px] pe-1.5 w-fit gap-[12px] mt-[18px]'>
                                            <span className='text-white text-[10px] md:text-[13px] 2md:text-[16px]'>{banner?.details?.button?.title}</span>
                                            <div className='w-[24px] lg:w-[30px] h-[24px] lg:h-[30px] rounded-full bg-white/30 flex items-center justify-center'>
                                                <svg className={`${i18n.language === 'en' && 'rotate-y-180'}`} width="17" height="11" viewBox="0 0 17 11" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                    <path d="M16 5.5H1M1 5.5L5.15385 1M1 5.5L5.15385 10" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                                </svg>
                                            </div>
                                        </Link>
                                        <div className='md:hidden flex flex-col  mt-[18px]   relative z-2 max-w-[140px] md:max-w-[170px] lg:max-w-[200px] xl:max-w-[295px] pb-3'>
                                            <span dangerouslySetInnerHTML={{ __html: banner?.details?.description }} className='text-[10px] 2md:text-[12px] lg:text-[14px] xl:text-[16px] text-black' />
                                        </div>
                                    </div>
                                    <div className={`h-[40px] md:h-[50px] 2md:h-[60px] lg:h-[65px] xl:h-[95px] bg-white w-[140px] md:w-[160px] lg:w-[200px] xl:w-[285px] rounded-[10px] absolute top-20 2md:top-26 lg:top-30 xl:top-35 ${i18n.language === 'en' ? 'left-1/2 translate-x-1/4' : 'right-1/2 -translate-x-1/4'} 2md:ms-8`}>
                                        <div className='relative w-full h-full flex items-center  rounded-[10px] shadow-[0px_4px_14px_0px_rgba(0,0,0,0.07)] ps-6 lg:ps-14 xl:ps-[63px] pe-[20px] md:pt-2 2md:pt-[13px] xl:pt-[29px] md:pb-[18px] font-medium text-[10px] md:text-[12px] xl:text-[16px] text-[#222222]'>
                                            <span className='line-clamp-2'>{banner?.details?.sub_title}</span>
                                            <div className='w-[30px] md:w-[40px] lg:w-[50px] xl:w-[60px] h-[30px] md:h-[40px] lg:h-[50px] xl:h-[60px] rounded-full flex items-center justify-center end-[20px] top-[-24px] md:top-[-30px] absolute bg-white shadow-[0px_4px_20px_0px_rgba(0,0,0,0.06)]' >
                                                <svg className={`${i18n.language === 'en' && 'rotate-y-180'} w-[31px] h-[16px] md:h-[22px] xl:h-[28px]`} width="31" height="28" viewBox="0 0 31 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                    <path d="M21.1717 0.189523C19.6567 0.464003 18.2568 1.19062 17.151 2.27646C16.0451 3.3623 15.2837 4.75803 14.964 6.28518C14.1507 4.96362 12.9714 3.91452 11.5736 3.269C10.1759 2.62347 8.62153 2.41016 7.10492 2.65571C6.04023 2.79711 5.01349 3.15017 4.08349 3.69466C3.15349 4.23916 2.3385 4.96439 1.68518 5.82884C1.03186 6.69329 0.553043 7.67998 0.276146 8.7324C-0.000750593 9.78483 -0.0702936 10.8823 0.071507 11.9621C1.53935 20.4463 18.6642 28 18.6642 28C18.6642 28 32.3181 15.0332 30.8962 6.50233C30.4279 4.35933 29.1417 2.49184 27.3191 1.30869C25.4966 0.125537 23.2861 -0.276884 21.1717 0.189523Z" fill="#FF1A37" />
                                                </svg>
                                            </div>
                                        </div>
                                    </div>
                                    <img src={banner?.details?.image ? banner?.details?.image : "/images/new/backgrounds/girl.png"} alt="Girl Example" className={`absolute -bottom-10 h-full ${i18n.language === 'en' ? 'left-1/4 4xl:left-1/2 translate-x-1/4 rotate-y-180' : 'right-1/4 4xl:right-1/2 -translate-x-1/4 4xl:translate-x-1/2'} z-1 -ms-14 md:ms-0 xl:ms-4 `} />
                                    <div className='hidden md:flex flex-col h-full justify-end  relative z-2 max-w-[170px] lg:max-w-[200px] xl:max-w-[295px] pb-3'>
                                        <span dangerouslySetInnerHTML={{ __html: banner?.details?.description }} className='text-[10px] 2md:text-[12px] lg:text-[14px] xl:text-[16px] text-white' />
                                    </div>
                                </div>
                            </SwiperSlide>
                             */}
                {/* <SwiperSlide>
                    <div className='w-full h-[680px] rounded-[14px] overflow-hidden relative bg-white ps-[47px] pe-[94px] pb-[104px] flex flex-row justify-between pt-[166px]'>
                        <img src="/images/new/backgrounds/secondBanner.png" alt="Main Bg" className={`w-full h-full absolute top-0 left-0 ${i18n.language === 'en' ? 'rotate-y-180' : ''}`} />
                        <div className='flex flex-col relative z-2'>
                            <span className={`max-w-[373px] font-bold text-black ${i18n.language === 'ar' ? 'text-[32px]' : 'text-[24px]'}`}>
                                {t('banner.mainTitle')}<br />
                                <span className='text-[#FF743C]'>{t('banner.highlightedText')}</span> {t('banner.titleSuffix')}
                            </span>
                        </div>
                        <div className={`h-[95px] bg-white w-[232px] rounded-[10px] absolute top-[130px] ${i18n.language === 'en' ? 'left-1/2 translate-x-1/4' : 'right-1/2 -translate-x-1/2'}  ms-22 z-5`}>
                            <div className='relative w-full h-full rounded-[10px] shadow-[0px_4px_14px_0px_rgba(0,0,0,0.07)] ps-[22px] pe-2 pt-[29px] pb-[18px] font-medium text-[16px] text-[#222222]'>
                                <span className='line-clamp-2'>{t('banner.summerCollection')}</span>
                                <div className='w-[60px] h-[60px] rounded-full flex items-center justify-center end-[20px] top-[-30px] absolute bg-white shadow-[0px_4px_20px_0px_rgba(0,0,0,0.06)]' >
                                    <svg width="31" height="28" viewBox="0 0 31 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M21.1717 0.189523C19.6567 0.464003 18.2568 1.19062 17.151 2.27646C16.0451 3.3623 15.2837 4.75803 14.964 6.28518C14.1507 4.96362 12.9714 3.91452 11.5736 3.269C10.1759 2.62347 8.62153 2.41016 7.10492 2.65571C6.04023 2.79711 5.01349 3.15017 4.08349 3.69466C3.15349 4.23916 2.3385 4.96439 1.68518 5.82884C1.03186 6.69329 0.553043 7.67998 0.276146 8.7324C-0.000750593 9.78483 -0.0702936 10.8823 0.071507 11.9621C1.53935 20.4463 18.6642 28 18.6642 28C18.6642 28 32.3181 15.0332 30.8962 6.50233C30.4279 4.35933 29.1417 2.49184 27.3191 1.30869C25.4966 0.125537 23.2861 -0.276884 21.1717 0.189523Z" fill="#FF1A37" />
                                    </svg>
                                </div>
                            </div>
                        </div>
                        <div className={`h-[100px] bg-white w-[259px] rounded-[10px] absolute bottom-[85px]  z-5 ${i18n.language === 'en' ? 'right-1/2 -ranslate-x-1/2 me-55' : 'left-1/2 translate-x-1/2 me-20'}`}>
                            <div className='relative w-full h-full flex flex-col justify-between rounded-[10px] shadow-[0px_4px_14px_0px_rgba(0,0,0,0.07)] px-[16px] pt-[11px] pb-[18px] font-medium text-[16px] text-[#222222]'>
                                <span className={`line-clamp-1 ${i18n.language === 'en' ? 'text-[10px]' : 'text-[16px]'}`}>{t('banner.secondBanner.uniqueCollection')}</span>
                                <button className='flex flex-row items-center justify-between h-[42px] bg-[#FF743C] rounded-full ps-[12px] pe-1.5 gap-[12px] mt-1.5 w-full'>
                                    <span className={`text-white  ${i18n.language === 'en' ? 'text-[10px]' : 'text-[16px]'}`}>{t('banner.secondBanner.discoverSpecial')}</span>
                                    <div className='w-[30px] h-[30px] shrink-0 rounded-full bg-white/30 flex items-center justify-center'>
                                        <svg className={`${i18n.language === 'en' && 'rotate-y-180'}`} width="17" height="11" viewBox="0 0 17 11" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M16 5.5H1M1 5.5L5.15385 1M1 5.5L5.15385 10" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                        </svg>
                                    </div>
                                </button>
                                <img src="/images/new/logos/emoji.png" alt="Emoji" className={`absolute top-[-45px]  ${i18n.language === 'en' ? 'rotate-y-180 end-[-25px]' : 'end-[-15px]'}`} />
                            </div>
                        </div>
                        <img src="/images/new/backgrounds/secondGirl.png" alt="Girl Example" className={`absolute h-full -bottom-10 ms-10 z-1 ${i18n.language === 'en' ? 'left-1/5 translate-x-1/5 rotate-y-180' : 'right-1/5 -translate-x-1/5 '}`} />
                        <div className='flex flex-col h-full justify-end  relative z-2 max-w-[240px]'>
                            <span className={`text-[#222222] ${i18n.language === 'en' ? 'text-[13px]' : 'text-[16px]'}`}>{t('banner.bottomDescription')}</span>
                        </div>
                    </div>
                </SwiperSlide> */}
            </Carousel>
        </div >
    )
}
