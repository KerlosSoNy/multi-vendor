import { Link } from 'react-router'

export default function NewBannerThree({ banner }: { banner: any }) {
    return (
        <div className='w-full overflow-hidden h-[520px] md:h-[380px] lg:h-[450px] !font-ibmArabic xl:h-[602px] relative bg-[#DBCAC0] rounded-[14px] flex flex-col items-center justify-center p-2 md:p-4 xl:p-[27.3px]'>
            <div className='w-[415px] h-[405px] bg-[#ED551B] blur-[184px] absolute -top-[100px] -left-[71px]' />
            <div className='w-[415px] h-[405px] bg-[#ED551B] blur-[184px] absolute -top-[82px] left-[150px]' />
            <div className='w-full h-full flex flex-col-reverse md:flex-row items-center md:items-end justify-center pt-3 md:pt-0 bg-white relative z-2 rounded-[14px] overflow-hidden gap-4 md:gap-[50px] lg:gap-[100px] 2xl:gap-[160px] '>
                <div className='w-[415px] h-[405px] bg-[#ED551B] blur-[384px] absolute -top-[302px] -left-[300px]' />
                <svg className='absolute top-10 lg:top-15 left-17 lg:left-30 2xl:left-35 z-4 w-[20px] lg:w-[33px] h-[20px] lg:h-[32px]' width="33" height="32" viewBox="0 0 33 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M16.0775 0C13.8576 11.7461 12.058 13.499 0 15.6614C12.0581 17.8238 13.8576 19.5767 16.0775 31.3228C18.2974 19.5767 20.0968 17.8238 32.155 15.6614C20.0968 13.499 18.2973 11.7461 16.0775 0Z" fill="white" />
                </svg>
                <div className='w-7 h-7 rounded-full bg-[#4BD08E] absolute top-[138px] left-15 hidden lg:block xl:hidden 2xl:block' />
                <div className='w-4.5 h-4.5 rounded-full bg-[#FBC300] absolute bottom-[134px] left-40' />
                <img src='/images/backgrounds/new/linesBanner1.png' alt='Lines' className='w-full h-full absolute top-0 start-0 ltr:rotate-y-180 z-1 object-cover md:object-fill opacity-20 md:opacity-100' />
                <img src="/images/backgrounds/new/halfCircle.png" alt='cicrule' className='absolute top-0 left-0 h-full w-[160px] lg:w-[220px] xl:w-[330px]' />
                <img alt='Dots' src="/images/backgrounds/new/HDots.png" className='absolute w-[50px] xl:w-[70px] h-[25px] xl:h-[30px] left-[70px] lg:left-[120px] xl:left-[170px] bottom-[30px] lg:bottom-[40px]' />
                <div className='w-[415px] h-[405px] bg-[#039088]/70 blur-[284px] absolute -bottom-[260px] -right-[102px]' />
                <div className='w-[265px] lg:w-[320px] xl:w-[448px] relative z-2 h-full flex items-end justify-center'>
                    <div className='w-[260px] lg:w-[320px] xl:w-[448px] h-[280px] lg:h-[330px] xl:h-[480px] rounded-t-[326px] bg-gradient-to-b from-[#ED551B]/80 to-transparent absolute bottom-0 left-0 z-2' />
                    <div className='w-[260px] lg:w-[320px] xl:w-[448px] h-[280px] lg:h-[330px] xl:h-[480px] rounded-t-[326px] bg-[#DBCAC0]  absolute bottom-0 left-0' />
                    {banner?.object_type !== 'WarehouseStock' &&
                        <div className='absolute bottom-10 lg:bottom-[80px] xl:bottom-[132px] flex flex-col font-Montserrat items-center justify-center z-10 end-8 md:end-2 lg:end-2 xl:end-[15px] w-[60px] lg:w-[80px] xl:w-[116px] h-15 lg:h-20 xl:h-[116px] rounded-full bg-gradient-to-r from-[#E89C3F] to-[#E86B3F]'>
                            <div className='flex flex-row justify-center items-end' dir='ltr'>
                                <span className='text-[20px] lg:text-[30px] xl:text-[40px] text-white font-extrabold'>60</span>
                                <span className='text-[10px] lg:text-[12px] xl:text-[19px] text-white mb-2 font-semibold'>%</span>
                            </div>
                            <span className='text-[20px] lg:text-[26px] xl:text-[37px] text-white font-extrabold -mt-3 lg:-mt-5 uppercase '>OFF</span>
                        </div>
                    }
                    <img src={banner?.details?.image ? banner?.details?.image : "/images/backgrounds/new/thirdBanner.png"} alt='Banner' className='h-[285px] lg:h-[340px] xl:h-[480px] w-[180px] lg:w-[210px] xl:w-[290px] relative z-4 object-cover ' />
                </div>
                <div className='max-w-[95%] md:max-w-[250px] lg:max-w-[320px] xl:max-w-[450px] w-full flex flex-col  md:pb-[35px] xl:pb-[67px] relative z-4'>
                    <div className='w-[100px] lg:w-[120px] xl:w-[195px] h-[100px] lg:h-[120px] xl:h-[195px] rounded-full bg-[#027FBF]/10 absolute -top-6 xl:-top-12 -start-8' />
                    <span className='text-black font-bold text-[17px] lg:text-[20px] xl:text-[34px]'>{banner?.details?.title} </span>
                    <span className='text-[#222222] text-[10px] lg:text-[12px] xl:text-[16px] mt-[17.75px]' dangerouslySetInnerHTML={{ __html: banner?.details?.description }} ></span>
                    {/* {banner?.object_type === 'WarehouseStock' && */}
                    <>
                        <div className='flex flex-row items-center justify-between mt-4 md:mt-2.5'>
                            <div className='flex flex-col'>
                                <div className='md:mt-2.5 xl:mt-4.5 flex flex-row items-end relative gap-2 w-fit'>
                                    <span className='text-[30px] lg:text-[40px] xl:text-[60px] relative z-2 leading-[32px] lg:leading-[40px] xl:leading-[55px] font-bold text-[#026A9E]'>$400</span>
                                    <span className='text-[14px] xl:text-[20px] relative z-2 font-bold text-[#222222]/40 line-through'>$1200</span>
                                </div>
                                <span className='text-[#222222] text-[10px] lg:text-[16px] font-normal ms-1.5 mt-1'>فقــــــــــــــــــــــــط لفتــــــــــــــرة محـــــــــــــــــدودة!</span>
                            </div>
                            <Link
                                target="_blank"
                                style={{ backgroundColor: banner?.details?.button?.color }}
                                to={banner?.action !== "link" ? banner?.object_type === 'WarehouseStock' && `/products/${banner?.object_id}` : banner?.redirect_link}
                                className='w-fit lg:w-[180px] xl:w-[227px] h-[32px] lg:h-[36px] xl:h-[43px] bg-[#026A9E] gap-4 lg:gap-0 rounded-full lg:mt-8 xl:mt-11 pe-1.5 ps-3 lg:ps-5 xl:ps-8 md:hidden flex flex-row items-center justify-between'>
                                <span className='text-[13px] xl:text-[16px] text-[#FFFFFF] font-medium font-ibmArabic'>{banner?.details?.button?.title}</span>
                                <div className='w-[26px] lg:w-[30px] h-[26px] lg:h-[30px] rounded-full flex items-center justify-center bg-[#FFFFFF]/20'>
                                    <svg width="17" height="11" viewBox="0 0 17 11" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M16 5.5H1ZM1 5.5L5.15385 1ZM1 5.5L5.15385 10Z" fill="#026A9E" />
                                        <path d="M16 5.5H1M1 5.5L5.15385 1M1 5.5L5.15385 10" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </div>
                            </Link>
                        </div>
                    </>
                    {/* } */}
                    <Link
                        target="_blank"
                        style={{ backgroundColor: banner?.details?.button?.color }}
                        to={banner?.action !== "link" ? banner?.object_type === 'WarehouseStock' && `/products/${banner?.object_id}` : banner?.redirect_link}
                        className='w-fit lg:w-[180px] xl:w-[227px] h-[32px] lg:h-[36px] xl:h-[43px] bg-[#026A9E] rounded-full gap-5 lg:gap-0 mt-6 lg:mt-8 xl:mt-11 pe-1.5 ps-3 lg:ps-5 xl:ps-8 hidden md:flex flex-row items-center justify-between'>
                        <span className='text-[13px] xl:text-[16px] text-[#FFFFFF] font-medium font-ibmArabic'>{banner?.details?.button?.title}</span>
                        <div className='w-[26px] lg:w-[30px] h-[26px] lg:h-[30px] rounded-full flex items-center justify-center bg-[#FFFFFF]/20'>
                            <svg width="17" height="11" viewBox="0 0 17 11" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M16 5.5H1ZM1 5.5L5.15385 1ZM1 5.5L5.15385 10Z" fill="#026A9E" />
                                <path d="M16 5.5H1M1 5.5L5.15385 1M1 5.5L5.15385 10" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </div>
                    </Link>
                </div>
            </div>
        </div>
    )
}
