import { useState } from "react";
import { Link } from "react-router";

export default function ProductCard() {
    const [isFavorited, setIsFavorited] = useState(false);
    const handleFavoriteClick = (e: React.MouseEvent) => {
        e.preventDefault(); // Prevent default action
        e.stopPropagation(); // Stop event bubbling
        setIsFavorited(!isFavorited);
    };
    return (
        <Link to={`/products/3`} className='shadow-[0px_2.8117518424987793px_16.729923248291016px_0px_rgba(0,0,0,0.19)] flex flex-col overflow-hidden relative rounded-[8px] h-[276px] w-full min-w-[309px] bg-white'>
            <div className="clipPathContentSideSettings bg-gradient-to-r from-second-color to-third-color opacity-30 absolute w-full h-full top-36 left-00 -rotate-10" />
            <div className="cloudClipPath absolute w-[570px] h-[129px]  -bottom-5 bg-second-color/[27%] left-0 " />
            <img src="/images/home/woman.png" alt="Product Image" className='h-[165px] w-fulll object-cover' />
            <button
                type="button"
                title="like"
                onClick={handleFavoriteClick}
                className="w-[28px] h-[28px] rounded-full bg-[#FF0000]/60 flex items-center justify-center absolute top-[12px] end-[15px]"
            >
                <svg width="17" height="16" viewBox="0 0 17 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path fillRule="evenodd" clipRule="evenodd" d="M8.56256 4.17631C8.10323 3.62219 7.30856 3 6.09856 3C3.98189 3 2.56256 5.04875 2.56256 6.95656C2.56256 10.9448 7.37723 14 8.56256 14C9.74789 14 14.5626 10.9448 14.5626 6.95656C14.5626 5.04875 13.1432 3 11.0266 3C9.81656 3 9.02189 3.62219 8.56256 4.17631Z" className={`${isFavorited ? 'fill-[#fff]' : ''} duration-500 transition-all`} stroke="#fff" strokeWidth="1.12723" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
            </button>
            <span className="text-[14px] text-[#F0FDF4] bg-[#EF4444] rounded-full flex items-center justify-center px-[11.6px] py-[3px] absolute top-[12px] start-[15px]">
                خصم 10٪
            </span>
            <div className="flex flex-col mt-4 mb-2 mx-[14px]">
                <div className="flex flex-row items-center gap-[5px]">
                    <svg width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M8.62696 1.42705C8.32761 0.505738 7.0242 0.50574 6.72485 1.42705L5.76753 4.37336C5.63366 4.78538 5.2497 5.06434 4.81648 5.06434H1.71855C0.749824 5.06434 0.347051 6.30395 1.13076 6.87336L3.63704 8.69427C3.98753 8.94892 4.13419 9.40028 4.00031 9.81231L3.043 12.7586C2.74365 13.6799 3.79813 14.446 4.58184 13.8766L7.08812 12.0557C7.43861 11.8011 7.9132 11.8011 8.26369 12.0557L10.77 13.8766C11.5537 14.446 12.6082 13.6799 12.3088 12.7586L11.3515 9.8123C11.2176 9.40028 11.3643 8.94892 11.7148 8.69427L14.221 6.87335C15.0048 6.30395 14.602 5.06434 13.6333 5.06434H10.5353C10.1021 5.06434 9.71815 4.78538 9.58427 4.37336L8.62696 1.42705Z" fill="#F1B826" />
                    </svg>
                    <span className="font-bold text-black text-[14px]">4.9</span>
                    <span className="text-[14px] font-[400] text-[#A8A8A8]">(1.2k)</span>
                </div>
                <span className="mt-[5px] font-bold text-black text-[14px]">فستان خفيف مبارك</span>
                <div className="flex flex-row mt-[5px] items-center gap-[14px]">
                    <span className="font-bold text-black text-[19px]">$699.00</span>
                    <span className="font-bold text-[#F61515] text-[14px] line-through mt-0.5">$730.00</span>
                </div>
            </div>
        </Link>
    )
}
