// components/ProductsFilter/EmptyState.tsx
import React from "react";

interface EmptyStateProps {
    t: any;
}

const EmptyState: React.FC<EmptyStateProps> = ({ t }) => {
    return (
        <div className='flex items-center flex-col justify-center min-h-[50vh]'>
            <div className='w-[180px] h-[180px] flex items-center justify-center rounded-full border-2 border-dashed border-main-color'>
                <div className='w-[150px] h-[150px] flex items-center justify-center rounded-full border-2 border-dashed border-main-color'>
                    <div className='w-[120px] h-[120px] flex items-center justify-center bg-main-color rounded-full shadow-[0px_10px_30px_0px_rgba(0,168,142,0.20)]'>
                        <svg width="80" height="72" viewBox="0 0 80 72" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M42.418 70.6461C41.092 71.118 38.908 71.118 37.582 70.6461C26.272 66.7528 1 50.5112 1 22.9831C1 10.8315 10.711 1 22.684 1C29.782 1 36.061 4.46068 40 9.80899C43.939 4.46068 50.257 1 57.316 1C69.289 1 79 10.8315 79 22.9831C79 50.5112 53.728 66.7528 42.418 70.6461Z" fill="white" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </div>
                </div>
            </div>
            <span className='font-bold text-[26px] text-third-color mt-2 [text-shadow:_0px_2px_4px_rgb(0_0_0_/_0.05)]'>
                {t('no_products')}
            </span>
            <span className='text-[16px] text-[#777777] max-w-[307px] text-center mt-1'>
                {t('no_products_description')}
            </span>
        </div>
    );
};

export default EmptyState;