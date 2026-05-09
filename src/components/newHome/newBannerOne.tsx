import { Link } from 'react-router'

export default function NewBannerOne({ banner }: { banner: any }) {
    const hasButton = !!banner?.details?.button;
    const bannerHref = banner?.action === "link" ? banner?.redirect_link : `/product/${banner?.object_id}`;
    if (hasButton) {
        return (
            <div className='w-full overflow-hidden h-[520px] md:h-[300px] lg:h-[480px] py-5  xl:h-[580px] 2xl:h-[640px] relative bg-white rounded-[14px] flex flex-col md:flex-row items-center justify-center gap-2 md:gap-[30px] xl:gap-[107px] pt-4'>
                <img src='/images/backgrounds/new/linesBanner1.png' alt='Lines' className='w-full h-full absolute top-0 start-0 ltr:rotate-y-180 z-3' />
                <div className='bg-[#FF743C]/30 w-[285px] h-[416px]  blur-[184px] rounded-full absolute bottom-1 -start-[126px] z-1' />
                <div className='bg-[#FDDB20]/40 w-[285px] h-[536px]  blur-[184px] rounded-full absolute -top-[21px] -start-[126px] z-2' />
                <div className=' md:w-[calc(100%-80px)] lg:w-[calc(100%-140px)] flex flex-row items-center justify-center h-[calc(100%-150px)] -rotate-90 md:rotate-0 absolute top-1/2 -translate-y-1/2 left-1/2 -translate-x-1/2 rounded-[38px] z-4'>
                    <svg className='relative overflow-hidden' width="1258" height="490" viewBox="0 0 1258 490" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M1222 0C1238.97 0 1247.46 0.000382999 1252.73 5.27246C1258 10.5445 1258 19.0294 1258 36V132C1258 167.827 1258 185.74 1246.87 196.87C1235.74 208 1217.83 208 1182 208H757C721.173 208 703.26 208 692.13 219.13C681 230.26 681 248.173 681 284V414C681 449.827 681 467.74 669.87 478.87C658.74 490 640.827 490 605 490H36C19.0294 490 10.5445 490 5.27246 484.728C0.000382999 479.455 0 470.971 0 454V36C0 19.0294 0.000383641 10.5445 5.27246 5.27246C10.5445 0.000383118 19.0294 0 36 0H1222Z" fill="#026A9E" />

                        <path d="M17.195 0C14.8208 12.8963 12.8962 14.8208 0 17.195C12.8963 19.5692 14.8208 21.4937 17.195 34.39C19.5692 21.4937 21.4937 19.5692 34.39 17.195C21.4937 14.8208 19.5691 12.8963 17.195 0Z" fill="white" transform="translate(85, 140)" className='translate-y-[-20px]' />

                        <image href="/images/backgrounds/new/circle.png" x="-120" y="-284" width="876" height="885" transform="translate(0, 140)" />

                        <image href="/images/backgrounds/new/stars.png" x="10" y="-126" width="690" height="590" transform="translate(0, 140)" />
                    </svg>
                </div>
                <div className='relative z-10 w-[280px] mx-auto md:mx-0 lg:w-[450px] xl:w-[607px] md:-ms-5 xl:-ms-25 h-fit flex flex-col items-center'>
                    <div className='absolute top-[30px] lg:top-[110px] text-[8px] lg:text-[10px] xl:text-[16px] font-medium text-[#222222] -end-6 md:end-0 max-w-[120px] lg:max-w-[200px] xl:max-w-[262px] py-[8px] lg:py-[15px] px-2 xl:px-[15px] rounded-full bg-white/70 backdrop-blur-3xl'>
                        {banner?.details?.sub_title}
                    </div>
                    <div dangerouslySetInnerHTML={{ __html: banner?.details?.sub_description }} className='absolute  bottom-[30px] lg:bottom-20 text-[8px] lg:text-[10px] xl:text-[16px] font-medium text-[#222222] -start-10 lg:start-0  max-w-[120px] lg:max-w-[200px] xl:max-w-[262px] py-[8px] lg:py-[15px] px-2 xl:px-[15px] rounded-full bg-white/70 backdrop-blur-3xl'>

                    </div>
                    {/* {banner?.object_type === 'WarehouseStock' && <div className='absolute bottom-10 lg:bottom-[80px] xl:bottom-[132px] end-11 lg:end-21 xl:end-[135px] w-[80px] xl:w-[116px] h-20 xl:h-[116px] rounded-full bg-gradient-to-r blur-2xl from-[#E89C3F] to-[#E86B3F]' />}
                {banner?.object_type === 'WarehouseStock' &&
                    <div className='absolute bottom-10 lg:bottom-[80px] xl:bottom-[132px] flex flex-col font-Montserrat items-center justify-center end-8 md:end-16 lg:end-20 xl:end-[125px] w-[60px] lg:w-[80px] xl:w-[116px] h-15 lg:h-20 xl:h-[116px] rounded-full bg-gradient-to-r from-[#E89C3F] to-[#E86B3F]'>
                        <div className='flex flex-row justify-center items-end' dir='ltr'>
                            <span className='text-[20px] lg:text-[30px] xl:text-[40px] text-white font-extrabold'>60</span>
                            <span className='text-[10px] lg:text-[12px] xl:text-[19px] text-white mb-2 font-semibold'>%</span>
                        </div>
                        <span className='text-[20px] lg:text-[26px] xl:text-[37px] text-white font-extrabold -mt-3 lg:-mt-5 uppercase '>OFF</span>
                    </div>
                } */}
                    {banner?.image_url && <img src={banner?.image_url ? banner?.image_url : "/images/backgrounds/new/iphone.png"} alt='Banner' className='w-[180px] md:w-[150px] lg:w-[250px] xl:w-[325px] h-[300px] md:h-[250px] lg:h-[450px] xl:h-[597px]  me-8 md:me-18' />}
                </div>
                <div className='flex flex-col max-w-[95%] md:max-w-[300px] lg:max-w-[350px] xl:max-w-[403px] mt-4 md:mt-0 relative z-10 w-full font-ibmArabic'>
                    <span className='font-bold text-white text-[17px] lg:text-[22px] xl:text-[34px]'>{banner?.details?.title}</span>
                    <span className='font-normal text-white text-[10px] lg:text-[12px] xl:text-[16px] mt-1.5 xl:mt-3.5 leading-[18px] lg:leading-[26px]' dangerouslySetInnerHTML={{ __html: banner?.details?.description }}></span>
                    <>
                        <div className='flex flex-row items-center justify-between mt-4 md:mt-2.5'>
                            {banner?.object_type === 'WarehouseStock' &&
                                <div className='flex flex-col'>
                                    <div className='md:mt-2.5 xl:mt-4.5 flex flex-row items-end relative gap-2 w-fit'>
                                        <div className='h-[20px] xl:h-[26px] bg-[#FF743C] w-[calc(100%+10px)] absolute bottom-0 start-0' />
                                        <span className='text-[30px] lg:text-[40px] xl:text-[60px] relative z-2 leading-[32px] lg:leading-[40px] xl:leading-[55px] font-bold text-white'>$400</span>
                                        <span className='text-[14px] xl:text-[20px] relative z-2 font-bold text-white line-through'>$1200</span>
                                    </div>
                                    <span className='text-white text-[10px] lg:text-[16px] font-normal ms-1.5'>فقــــــــــــــــــــــــط لفتــــــــــــــرة محـــــــــــــــــدودة!</span>
                                </div>
                            }
                            <Link
                                target="_blank"
                                style={{ backgroundColor: banner?.details?.button?.color }}
                                to={banner?.action !== "link" ? banner?.object_type === 'WarehouseStock' && `/products/${banner?.object_id}` : banner?.redirect_link}
                                className='w-fit lg:w-[180px] xl:w-[227px] h-[32px] lg:h-[36px] xl:h-[43px] bg-white gap-4 lg:gap-0 rounded-full lg:mt-8 xl:mt-11 pe-1.5 ps-3 lg:ps-5 xl:ps-8 md:hidden flex flex-row items-center justify-between'>
                                <span className='text-[13px] xl:text-[16px] text-[#222222] font-medium font-ibmArabic'>{banner?.details?.button?.title}</span>
                                <div className='w-[26px] lg:w-[30px] h-[26px] lg:h-[30px] rounded-full flex items-center justify-center bg-[#026A9E]'>
                                    <svg width="17" height="11" viewBox="0 0 17 11" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M16 5.5H1ZM1 5.5L5.15385 1ZM1 5.5L5.15385 10Z" fill="#026A9E" />
                                        <path d="M16 5.5H1M1 5.5L5.15385 1M1 5.5L5.15385 10" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </div>
                            </Link>
                        </div>
                    </>
                    <Link
                        target="_blank"
                        style={{ backgroundColor: banner?.details?.button?.color }}
                        to={banner?.action !== "link" ? banner?.object_type === 'WarehouseStock' && `/products/${banner?.object_id}` : banner?.redirect_link}
                        className='w-fit lg:w-[180px] xl:w-[227px] h-[32px] lg:h-[36px] xl:h-[43px] bg-white rounded-full gap-5 lg:gap-0 mt-6 lg:mt-8 xl:mt-11 pe-1.5 ps-3 lg:ps-5 xl:ps-8 hidden md:flex flex-row items-center justify-between'>
                        <span className='text-[13px] xl:text-[16px] text-[#222222] font-medium font-ibmArabic'>{banner?.details?.button?.title}</span>
                        <div className='w-[26px] lg:w-[30px] h-[26px] lg:h-[30px] rounded-full flex items-center justify-center bg-[#026A9E]'>
                            <svg width="17" height="11" viewBox="0 0 17 11" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M16 5.5H1ZM1 5.5L5.15385 1ZM1 5.5L5.15385 10Z" fill="#026A9E" />
                                <path d="M16 5.5H1M1 5.5L5.15385 1M1 5.5L5.15385 10" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </div>
                    </Link>
                </div>
            </div>
        )
    } else {
        return (
            <Link to={bannerHref} target="_blank" className='w-full overflow-hidden h-[520px] md:h-[300px] lg:h-[480px] py-5  xl:h-[580px] 2xl:h-[640px] relative bg-white rounded-[14px] flex flex-col md:flex-row items-center justify-center gap-2 md:gap-[30px] xl:gap-[107px] pt-4'>
                {banner?.image_url && <img src={banner?.image_url ? banner?.image_url : "/images/backgrounds/new/iphone.png"} alt='Banner' className='w-full h-full ' />}
            </Link>
        )
    }
}
