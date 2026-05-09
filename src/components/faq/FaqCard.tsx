import { Star } from "lucide-react"

export default function FaqCard({ item }: { item?: any }) {
    return (
        <div className='w-full xl:w-[360px] h-[230px] md:h-[290px] xl:h-[339px] relative rounded-[20px] flex flex-col items-center justify-center bg-main-color overflow-hidden'>
            <img src="/images/backgrounds/faqsBg.png" alt="Background" className="w-full h-full absolute top-0 left-0 object-cover" />
            <div className='w-full h-full flex flex-col items-center py-10 px-2 md:px-[30px] z-2'>
                <div className='w-[40px] md:w-[60px] h-[40px] md:h-[60px] rounded-full bg-white flex items-center justify-center text-[24px]'>
                    <Star />
                </div>
                <span className='font-medium text-white mt-5 text-[18px] md:text-[20px] xl:text-[24px] text-center line-clamp-2'>{item?.question}</span>
                <span className='text-white text-center text-[12px] md:text-[14px] xl:text-[16px] mt-5 line-clamp-4 shrink-0' title={item?.answer}>{item?.answer}</span>
            </div>
        </div>
    )
}
