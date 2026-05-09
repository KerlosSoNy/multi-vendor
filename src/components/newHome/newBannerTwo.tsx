import { Link } from 'react-router'

export default function NewBannerTwo({ banner }: { banner?: any }) {
    const hasButton = !!banner?.details?.button;
    const bannerHref = banner?.action === "link" ? banner?.redirect_link : `/product/${banner?.object_id}`;
    if (hasButton) {
        return (
            <div className='w-full overflow-hidden h-[520px] md:h-[380px] lg:h-[450px]  xl:h-[500px]  2xl:h-[640px] relative bg-white rounded-[14px] flex flex-col md:flex-row md:items-end md:justify-center gap-2 md:gap-[100px] lg:gap-[170px] xl:gap-[253px]' >
                <img alt='Dots' src="/images/backgrounds/new/yDots.png" className='absolute w-[66px] h-[156px] bottom-1/2 translate-y-1/2 end-[130px]' />
                <img alt='arrow' src="/images/backgrounds/new/arrow.png" className='absolute w-[30px] lg:w-[48px] h-[60px] lg:h-[82px] left-1/2 -translate-x-1/2 bottom-[92px] -me-10' />
                <img alt='Dots' src="/images/backgrounds/new/HDots.png" className='absolute w-[50px] lg:w-[70px] h-[25px] lg:h-[30px] left-1/2 -translate-x-1/2 bottom-[50px] me-10' />
                <div className='absolute right-1/2 translate-x-1/2 w-full xl:w-[calc(100%-40px)] h-full'>
                    <div className='relative w-full h-full overflow-hidden rounded-[14px]'>
                        <svg
                            preserveAspectRatio="none"
                            className='z-2 absolute top-0 left-0 w-full h-[320px] md:h-[190px] lg:h-[230px] xl:h-[285px] 2xl:h-[396px] ' height="395" viewBox="0 0 1399 395" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <g className='w-full relative 3xl:!w-[1900px]' style={{ mixBlendMode: 'multiply' }}>
                                <path className='w-full relative 3xl:!w-[1900px]' d="M1399 260.506V14C1399 6.26801 1392.73 0 1385 0H14C6.26807 0 0 6.26803 0 14V178.637C0 187.378 7.9165 194.039 16.5565 192.715C73.1484 184.042 260.648 160.43 356 211C645.392 364.478 797.492 402.154 1057.71 393.746C1243.82 387.733 1369.31 291.5 1394.38 270.664C1397.42 268.14 1399 264.454 1399 260.506Z" fill="#FF743C" />
                            </g>
                        </svg>
                        <svg
                            className="absolute inset-0 w-full h-[320px] md:h-[190px] lg:h-[230px] xl:h-[285px] 2xl:h-[396px] rotate-4 top-1 lg:top-4"
                            viewBox="0 0 1399 395"
                            height="395"
                            preserveAspectRatio="none"
                        >
                            <g className='!w-full' style={{ mixBlendMode: 'multiply' }}>
                                <path className='!w-full' d="M1399 260.506V14C1399 6.26801 1392.73 0 1385 0H14C6.26807 0 0 6.26803 0 14V178.637C0 187.378 7.9165 194.039 16.5565 192.715C73.1484 184.042 260.648 160.43 356 211C645.392 364.478 797.492 402.154 1057.71 393.746C1243.82 387.733 1369.31 291.5 1394.38 270.664C1397.42 268.14 1399 264.454 1399 260.506Z" fill="#ebebeb" />
                            </g>
                        </svg>

                        <img src='/images/backgrounds/new/linesBanner1.png' alt='Lines' className='w-full object-cover md:object-fill h-full absolute top-0 start-0 ltr:rotate-y-180 z-3' />
                    </div>
                </div>
                <div className='flex flex-col max-w-[95%] px-4 pt-3.5 md:max-w-[280px] lg:max-w-[340px] xl:max-w-[393px] relative z-10 md:pb-14 3xl:pb-10'>
                    <img alt='Heart' src="/images/backgrounds/new/loveSign.png" className='absolute w-[80px] lg:w-[100px] xl:w-[139px] h-[75px] lg:h-[94px] xl:h-[124px] -bottom-10 md:bottom-[165px] end-0 md:-end-10 xl:-end-26' />
                    <span className='font-bold text-[20px] lg:text-[24px] xl:text-[28px] 2xl:text-[34px] text-white'>{banner?.details?.title}</span>
                    <div className='max-w-[260px] md:max-w-full mt-5 md:mt-20 lg:mt-[90px] 2xl:mt-[116px] text-white md:text-[#222222] text-[12px] lg:text-[14px] xl:text-[16px] font-normal' dangerouslySetInnerHTML={{ __html: banner?.details?.description }}></div>
                    <Link
                        target="_blank"
                        style={{ backgroundColor: banner?.details?.button?.color }}
                        to={banner?.action !== "link" ? banner?.object_type === 'WarehouseStock' && `/products/${banner?.object_id}` : banner?.redirect_link}
                        className='w-fit lg:w-[180px] border border-white/20 xl:w-[227px] h-[32px] lg:h-[36px] xl:h-[43px] bg-[#FF743C] rounded-full gap-5 lg:gap-0 mt-6 lg:mt-8 xl:mt-5 pe-0.5 lg:pe-1.5 ps-3 lg:ps-5 xl:ps-8 flex flex-row items-center justify-between'>
                        <span className='text-[13px] xl:text-[16px] text-white font-normal font-ibmArabic'>اكتشف تشكيلتنا المميزة</span>
                        <div className='w-[26px] lg:w-[30px] h-[26px] lg:h-[30px] rounded-full flex items-center justify-center bg-white/40'>
                            <svg width="17" height="11" viewBox="0 0 17 11" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M16 5.5H1ZM1 5.5L5.15385 1ZM1 5.5L5.15385 10Z" fill="#026A9E" />
                                <path d="M16 5.5H1M1 5.5L5.15385 1M1 5.5L5.15385 10" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </div>
                    </Link>
                </div>
                <div className='w-[200px] mx-auto md:mx-0 md:w-[250px] lg:w-[300px] 2xl:w-[404px] flex flex-col justify-end h-[569px] relative z-10'>
                    <div className='absolute top-20 md:top-[300px] lg:top-[250px] xl:top-[210px] 2xl:top-[110px] text-[10px] md:text-[10px] lg:text-[10px] xl:text-[13px] 2xl:text-[16px] font-medium text-[#222222] start-[-70px] md:start-[-120px] xl:start-[-180px] max-w-[120px] md:max-w-[180px] lg:max-w-[200px] xl:max-w-[220px] 2xl:max-w-[262px] py-[8px] lg:py-[15px] px-2 xl:px-[15px] rounded-full bg-white/70 backdrop-blur-3xl'>
                        {banner?.details?.sub_title}
                    </div>
                    <div dangerouslySetInnerHTML={{ __html: banner?.details?.sub_description }} className='absolute  bottom-[30px] xl:bottom-[120px] 2xl:bottom-[155px] text-[10px] lg:text-[10px] xl:text-[13px] 2xl:text-[16px] font-medium text-[#222222] -end-10 xl:-end-30 2xl:-end-35  max-w-[120px] lg:max-w-[200px] xl:max-w-[220px] 2xl:max-w-[232px] py-[8px] lg:py-[10px] px-2 xl:px-[15px] rounded-full bg-white/70 backdrop-blur-3xl shadow-md'>
                    </div>
                    {banner?.image_url && <img src={banner?.image_url || "/images/backgrounds/new/iphoneCuted.png"} alt="Iphone" />}
                </div>
            </div >
        )
    } else {
        return (
            <Link to={bannerHref} target="_blank" className='w-full overflow-hidden bg-white h-[520px] md:h-[380px] lg:h-[450px]  xl:h-[500px]  2xl:h-[640px] relative  rounded-[14px] flex flex-col md:flex-row md:items-end md:justify-center gap-2 md:gap-[100px] lg:gap-[170px] xl:gap-[253px]' >
                {banner?.image_url && <img src={banner?.image_url || "/images/backgrounds/new/iphoneCuted.png"} alt="Iphone" className='w-full h-full absolute top-0 left-0' />}
            </Link>
        )
    }
}
