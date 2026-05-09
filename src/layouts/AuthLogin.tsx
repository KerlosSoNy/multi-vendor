import React from 'react'
import { useTranslation } from 'react-i18next'

export default function NewAuthLogin({
    children,
    title,
    subTitle,
    image,
}: {
    children: React.ReactNode,
    title?: string,
    subTitle?: string,
    image?: string,
}) {
    const { t } = useTranslation();

    return (
        <div className='w-full h-full max-w-full overflow-hidden pt-9 pb-[120px] flex flex-col items-center justify-center'>
            <div className='absolute w-[582.92px] h-[447.2px] bg-[#FF743C]/50 blur-[204px] -top-[127px] -right-[137px] z-1' />
            <div className='absolute w-[514.85px] h-[447.2px] bg-[#027FBF]/60 blur-[204px] top-[147px] -right-[137px] z-2' />
            <div className='absolute w-[305.69px] h-[345.85px] bg-[#068787]/60 blur-[204px] bottom-[-56px] left-[-30px] z-1' />
            <div className='absolute w-[305.69px] h-[350.85px] bg-[#FF743C]/60 blur-[204px] bottom-[120px] left-[-91px] z-2' />
            <div className='absolute w-[305.69px] h-[350.85px] bg-[#027FBF]/60 blur-[204px] bottom-[267px] left-[-91px] z-1' />
            <img
                src="/images/new/backgrounds/newAuthBg.png"
                alt="Background"
                className="absolute object-cover top-0 right-0 w-full h-full"
            />
            <div className="w-[calc(100%-50px)] max-w-[1100px] md:w-[calc(100%-50px)] xl:w-[calc(100%-230px)] 2xl:w-[calc(100%-430px)] 3xl:w-[calc(100%-850px)] overflow-hidden pt-10 mx-auto lg:min-h-[603px] bg-[#027FBF] rounded-[16px] relative gap-10 lg:gap-[52px] md:pe-[30px] xl:pe-[53px] md:ps-[28px] flex flex-col md:flex-row items-end">
                <img
                    src="/images/new/backgrounds/topBlue.png"
                    alt="Background"
                    className="absolute object-cover top-0 right-0 w-full h-[181px]"
                />
                <img
                    src={image || "/images/new/backgrounds/cartWithGifts.png"}
                    alt="Background"
                    className="absolute  md:block hidden bottom-0 -start-10 lg:start-0 w-[351px] lg:w-[461px] h-[311px] lg:h-[341px]"
                />
                <div className='pb-[10px] md:pb-[111px] flex flex-col w-full md:w-fit relative z-2 mx-auto'>
                    <img
                        src={image || "/images/new/backgrounds/cartWithGifts.png"}
                        alt="Background"
                        className="absolute object-cover block md:hidden -bottom-20 left-1/2 -translate-x-1/2 w-[351px] lg:w-[461px] h-[311px] lg:h-[341px]"
                    />
                    <div className='text-white max-w-[80%] md:max-w-[240px] relative z-2 lg:max-w-[316px] text-[20px] lg:text-[24px] mx-auto font-bold text-center'>
                        {title}
                    </div>
                    <div className='mt-3 text-[14px] max-w-[80%] md:max-w-full text-center text-white relative z-2 mx-auto'>
                        {subTitle}
                    </div>
                    <div className='flex flex-col px-2 md:px-0 justify-between items-start w-full md:w-[280px] lg:w-[425px] gap-10 lg:gap-[120px] mt-[56px]'>
                        <div className='px-[18px] rounded-full text-[14px] lg:text-[18px] bg-white/30 backdrop-blur-[34px] font-bold text-white flex items-center justify-center h-[32px] lg:h-[44px]'>
                            {t('authLayout.newOffersDaily')}
                        </div>
                        <div className='w-full flex flex-row justify-end'>
                            <div className='px-[18px] rounded-full text-[14px] lg:text-[18px] bg-white/30 backdrop-blur-[34px] font-bold text-white flex items-center justify-center h-[32px] lg:h-[44px]'>
                                <span>{t('authLayout.startShoppingNow')}</span>
                                <svg width="34" height="20" viewBox="0 0 34 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path fillRule="evenodd" clipRule="evenodd" d="M12.9066 3.69153C12.969 3.74497 13.0202 3.81017 13.0573 3.88341C13.0945 3.95665 13.1168 4.03649 13.1231 4.11837C13.1294 4.20025 13.1194 4.28257 13.0939 4.36061C13.0683 4.43865 13.0276 4.51089 12.9741 4.57319L8.32331 9.99986L12.9741 15.4265C13.0307 15.4883 13.0743 15.5609 13.1023 15.6398C13.1303 15.7188 13.1421 15.8026 13.1371 15.8862C13.132 15.9699 13.1102 16.0516 13.0729 16.1267C13.0357 16.2017 12.9837 16.2685 12.9201 16.323C12.8565 16.3776 12.7826 16.4188 12.7027 16.4442C12.6229 16.4696 12.5387 16.4787 12.4553 16.4709C12.3719 16.4632 12.2909 16.4387 12.2171 16.399C12.1433 16.3593 12.0782 16.3052 12.0258 16.2399L7.02581 10.4065C6.92876 10.2933 6.87542 10.149 6.87542 9.99986C6.87542 9.8507 6.92876 9.70646 7.02581 9.59319L12.0258 3.75986C12.1337 3.63418 12.2871 3.55648 12.4522 3.54382C12.6174 3.53116 12.7808 3.58459 12.9066 3.69236" fill="white" />
                                    <path fillRule="evenodd" clipRule="evenodd" d="M19.5732 3.69153C19.6355 3.74497 19.6867 3.81017 19.7239 3.88341C19.761 3.95665 19.7834 4.03649 19.7896 4.11837C19.7959 4.20025 19.786 4.28257 19.7604 4.36061C19.7349 4.43865 19.6942 4.51089 19.6407 4.57319L14.9899 9.99986L19.6407 15.4265C19.6973 15.4883 19.7408 15.5609 19.7688 15.6398C19.7968 15.7188 19.8087 15.8026 19.8036 15.8862C19.7986 15.9699 19.7768 16.0516 19.7395 16.1267C19.7022 16.2017 19.6502 16.2685 19.5866 16.323C19.523 16.3776 19.4491 16.4188 19.3693 16.4442C19.2894 16.4696 19.2053 16.4787 19.1219 16.4709C19.0384 16.4632 18.9574 16.4387 18.8836 16.399C18.8098 16.3593 18.7448 16.3052 18.6923 16.2399L13.6924 10.4065C13.5953 10.2933 13.542 10.149 13.542 9.99986C13.542 9.8507 13.5953 9.70646 13.6924 9.59319L18.6923 3.75986C18.8003 3.63418 18.9536 3.55648 19.1188 3.54382C19.284 3.53116 19.4474 3.58459 19.5732 3.69236" fill="white" fillOpacity="0.5" />
                                    <path fillRule="evenodd" clipRule="evenodd" d="M26.24 3.69153C26.3023 3.74497 26.3535 3.81017 26.3907 3.88341C26.4278 3.95665 26.4501 4.03649 26.4564 4.11837C26.4627 4.20025 26.4528 4.28257 26.4272 4.36061C26.4016 4.43865 26.361 4.51089 26.3075 4.57319L21.6566 9.99986L26.3075 15.4265C26.364 15.4883 26.4076 15.5609 26.4356 15.6398C26.4636 15.7188 26.4754 15.8026 26.4704 15.8862C26.4654 15.9699 26.4435 16.0516 26.4063 16.1267C26.369 16.2017 26.317 16.2685 26.2534 16.323C26.1898 16.3776 26.1159 16.4188 26.0361 16.4442C25.9562 16.4696 25.8721 16.4787 25.7886 16.4709C25.7052 16.4632 25.6242 16.4387 25.5504 16.399C25.4766 16.3593 25.4116 16.3052 25.3591 16.2399L20.3591 10.4065C20.2621 10.2933 20.2087 10.149 20.2087 9.99986C20.2087 9.8507 20.2621 9.70646 20.3591 9.59319L25.3591 3.75986C25.467 3.63418 25.6204 3.55648 25.7856 3.54382C25.9507 3.53116 26.1142 3.58459 26.24 3.69236" fill="white" fillOpacity="0.2" />
                                </svg>
                            </div>
                        </div>
                    </div>
                </div>
                <div className='bg-white w-[94%]  mx-auto md:mx-0 md:w-[calc(100%-306px)] lg:w-[calc(100%-477px)]  min-h-[200px] rounded-t-[16px] relative z-3'>
                    {children}
                </div>
            </div>
        </div>
    )
}