import { useEffect, useState } from 'react';
import FaqCard from '../../components/faq/FaqCard'
import MainLayout from '../../layouts/mainLayout'
import Accordion from '../../components/faq/accordion';
import { useTranslation } from 'react-i18next';
import axiosInstance from '../../utils/axios/axsionInstance';

export default function Faqs() {
    const { t, i18n } = useTranslation()
    const [data, setData] = useState<any>([])
    const [activeTopic, setActiveTopic] = useState<string | null>(null);
    useEffect(() => {
        axiosInstance.get(`/${import.meta.env.VITE_API_APP_TYPE}/${import.meta.env.VITE_API_VERSION}/settings/faqs`).then((response) => {
            setData(response.data.data);
        }).catch((error) => {
            console.error('Error fetching FAQ data:', error);
        });
    }, [i18n.language]);
    useEffect(() => {
        if (data?.grouped_faqs?.length > 0) {
            setActiveTopic(data.grouped_faqs[0].slug);
        }
    }, [data])

    return (
        <MainLayout>
            <div className='flex flex-col items-center justify-center w-full h-[365px] relative px-6'>
                <img src="/images/backgrounds/faqbg-1.png" alt="Background" className="w-full h-full absolute top-0 left-0 object-cover" />
                <div className='flex flex-col items-center justify-center z-[2] relative'>
                    <span className='text-[16px] md:text-[18px] xl:text-[20px] text-white'>{t(`common_questions`)}</span>
                    <span className='text-[32px] md:text-[40px] xl:text-[48px] text-center text-white font-medium mt-3'>{t(`explore_common_questions`)}</span>
                    <span className='max-w-[545px] xl:max-w-[645px] mt-2 text-center text-white text-[16px] md:text-[18px] xl:text-[20px]'>{t(`search_answers_description`)}</span>
                    <div className='flex flex-row items-center w-full max-w-[475px] h-[50px] xl:h-[68px] bg-white/50 border border-[#BFBFBF] mt-7 rounded-[10px] xl:rounded-[20px] backdrop-blur-[20px] px-4'>
                        <svg width="25" height="24" viewBox="0 0 25 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path fillRule="evenodd" clipRule="evenodd" d="M13 2.75C17.8325 2.75 21.75 6.66751 21.75 11.5C21.75 16.3325 17.8325 20.25 13 20.25C8.16751 20.25 4.25 16.3325 4.25 11.5C4.25 6.66751 8.16751 2.75 13 2.75ZM23.25 11.5C23.25 5.83908 18.6609 1.25 13 1.25C7.33908 1.25 2.75 5.83908 2.75 11.5C2.75 14.0605 3.68887 16.4017 5.24113 18.1982L1.96967 21.4697C1.67678 21.7626 1.67678 22.2374 1.96967 22.5303C2.26256 22.8232 2.73744 22.8232 3.03033 22.5303L6.30179 19.2589C8.09826 20.8111 10.4395 21.75 13 21.75C18.6609 21.75 23.25 17.1609 23.25 11.5Z" fill="white" />
                        </svg>
                        <input type="text" placeholder={t(`search_question`)} className='w-full h-full text-[18px] text-[#fff] ms-5 outline-none' />
                    </div>
                </div>
            </div>
            <div className='flex flex-col items-center justify-center w-full xl:min-h-[1024px] relative py-[36px] px-2 md:px-[18px]'>
                <img src="/images/backgrounds/faqbg-2.png" alt="Background" className="w-full h-full absolute top-0 left-0 object-cover" />
                <div className='w-full h-full rounded-[30px] border-[2px] border-main-color bg-white/45 backdrop-blur-[4.2px] py-4 md:py-[25.5px] px-2 md:px-6 flex flex-col items-center justify-center'>
                    <span className='text-[16px] md:text-[18px] text-main-color border border-main-color px-2.5 rounded-full h-[28px] md:h-[34px] flex items-center'>{t(`about_faq`)}</span>
                    <span className='text-[30px] md:text-[36px] font-medium text-main-color leading-[28px] mt-6'>{t(`common_questions_title`)}</span>
                    <span className='max-w-[667px] text-center text-[#777777] text-[16px] md:text-[20px] leading-[28px] mt-6'>{t(`construction_description`)}</span>
                    <div className='grid grid-cols-2 lg:grid-cols-3 gap-x-3 md:gap-x-[40px] gap-y-3 md:gap-y-[26px] mt-[30px]'>
                        {
                            data?.featured_faqs?.map((item: any, index: number) => {
                                return (<FaqCard key={index} item={item} />)
                            })
                        }
                    </div>
                </div>
            </div>
            <div className='flex flex-col items-center justify-center -mb-3 w-full xl:min-h-[912px] relative py-[46px] px-3 md:px-10 lg:px-20 xl:px-[122px] bg-[#FAF9F8]'>
                <img src="/images/backgrounds/faqbg-3.png" alt="Background" className="w-full h-full absolute top-0 left-0 object-cover max-h-[912px]" />
                <div className='flex flex-row items-center z-20 justify-center gap-1.5 2xl:gap-[8px] bg-main-color  dark:bg-dark-main px-[9px] 2xl:px-[12px] h-[24px] 2xl:h-[32px] rounded-full'>
                    <svg className="w-[14px] 2xl:w-[24px] h-[14px] 2xl:h-[24px]" width="21" height="19" viewBox="0 0 21 19" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path className="fill-white dark:fill-[#111111]" d="M5.5 16.3389C5.21667 16.3389 4.97917 16.241 4.7875 16.0453C4.59583 15.8496 4.5 15.607 4.5 15.3177V13.2753H17.5V4.08472H19.5C19.7833 4.08472 20.0208 4.18258 20.2125 4.37831C20.4042 4.57403 20.5 4.81656 20.5 5.1059V17.9472C20.5 18.4068 20.2958 18.7259 19.8875 18.9046C19.4792 19.0833 19.1167 19.011 18.8 18.6876L16.5 16.3389H5.5ZM4.5 11.233L2.2 13.5817C1.88333 13.9051 1.52083 13.9774 1.1125 13.7987C0.704167 13.62 0.5 13.3009 0.5 12.8413V1.02118C0.5 0.731845 0.595833 0.489315 0.7875 0.293589C0.979167 0.097863 1.21667 0 1.5 0H14.5C14.7833 0 15.0208 0.097863 15.2125 0.293589C15.4042 0.489315 15.5 0.731845 15.5 1.02118V10.2118C15.5 10.5011 15.4042 10.7437 15.2125 10.9394C15.0208 11.1351 14.7833 11.233 14.5 11.233H4.5Z" />
                    </svg>
                    <span className='font-medium text-white dark:text-dark-primary text-[11px] 2xl:text-[16px]'>FAQ</span>
                </div>
                <span className='font-medium text-[30px] xl:text-[36px] text-main-color z-2 mt-2'>{t(`frequent_questions`)}</span>
                <div className='flex flex-col md:flex-row justify-center w-full items-start gap-6 md:gap-[80px] xl:gap-[50px] mt-[30px] z-2'>
                    <div className='flex flex-col max-w-[490px] w-full'>
                        <span className='font-medium text-[16px] md:text-[26px] xl:text-[32px] text-main-color'>{t(`topics`)}</span>
                        <div className='flex  flex-row max-w-full overflow-x-auto md:flex-col w-full mt-3 md:mt-6 gap-2 md:gap-4'>
                            {
                                data?.grouped_faqs?.map((item: any, index: number) => {
                                    return (
                                        <div onClick={() => setActiveTopic(item.slug)} key={index} className={`h-[45px] shrink-0 lg:h-[50px] xl:h-[61px] cursor-pointer w-fit md:w-full flex flex-row items-center px-[16px] rounded-[8px] ${item.slug === activeTopic && "bg-white border border-main-color"}`}>
                                            <span className={`${item.slug === activeTopic ? " text-main-color" : "text-[#1E293B]"} font-medium text-[18px] lg:text-[20px] xl:text-[24px]`}>
                                                {i18n?.language === "en" ? item.name_en : item.name_ar} ({item.faqs.length})
                                            </span>
                                        </div>
                                    )
                                })
                            }
                        </div>
                    </div>
                    <div className='flex flex-col min-w-[356px] max-w-[656px] w-full gap-4 pt-16 xl:pt-17.5'>
                        {
                            data?.grouped_faqs?.find((item: any) => item.slug === activeTopic)?.faqs?.map((item: any, index: number) => {
                                return (
                                    <Accordion key={index} description={item?.answer} title={item?.question} />
                                )
                            })
                        }
                    </div>
                </div>
            </div>
        </MainLayout>
    )
}
