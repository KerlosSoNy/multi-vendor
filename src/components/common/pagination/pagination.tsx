import React, { useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { useSearchParams } from 'react-router';

interface PaginationProps {
    currentPage: number;
    totalPages: number;
    isDark?: boolean
    withoutMargin?: boolean
    onPageChange: (page: number) => void;
}

export default function Pagination({ isDark, currentPage, totalPages, onPageChange, withoutMargin }: PaginationProps) {
    const [searchParams, setSearchParams] = useSearchParams();
    const initializedRef = useRef(false);

    useEffect(() => {
        if (initializedRef.current) return;
        initializedRef.current = true;

        const pageParam = searchParams.get('page');

        if (!pageParam) {
            setSearchParams({ page: '1' }, { replace: true });
            if (currentPage !== 1) {
                onPageChange(1);
            }
        } else {
            const pageNumber = parseInt(pageParam);
            if (!isNaN(pageNumber) && pageNumber > 0 && pageNumber <= totalPages) {
                if (currentPage !== pageNumber) {
                    onPageChange(pageNumber);
                }
            } else {
                setSearchParams({ page: '1' }, { replace: true });
                if (currentPage !== 1) {
                    onPageChange(1);
                }
            }
        }
    }, []); // Run only once on mount

    const handlePageChange = (page: number) => {
        // Update URL (this will add to history)
        setSearchParams(prev => {
            prev.set('page', page.toString());
            return prev;
        });
        onPageChange(page);
    };

    const getPageNumbers = () => {
        const pages: any = [];
        const showEllipsis = totalPages > 7;

        if (!showEllipsis) {
            for (let i = 1; i <= totalPages; i++) {
                pages.push(i);
            }
        } else {
            if (currentPage <= 3) {
                for (let i = 1; i <= 3; i++) pages.push(i);
                pages.push('...');
                pages.push(totalPages);
            } else if (currentPage >= totalPages - 2) {
                pages.push(1);
                pages.push('...');
                for (let i = totalPages - 3; i <= totalPages; i++) pages.push(i);
            } else {
                pages.push(1);
                pages.push('...');
                pages.push(currentPage - 1);
                pages.push(currentPage);
                pages.push(currentPage + 1);
                pages.push('...');
                pages.push(totalPages);
            }
        }

        return pages;
    };

    const { i18n } = useTranslation()

    return (
        <div className={`flex items-center relative z-[10] justify-center space-x-3  ${withoutMargin ? "mt-0" : "mt-[65px]"}`}>
            <button
                onClick={() => currentPage > 1 && handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className={`${i18n.language === 'ar' && 'rotate-180'} bg-main-color/50 p-2 rounded-full flex items-center justify-center w-[34px] h-[34px] disabled:opacity-50 disabled:cursor-not-allowed`}
                aria-label="Previous page"
            >
                <svg width="19" height="14" viewBox="0 0 19 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M17.75 6.82143H0.750002M0.750002 6.82143L6.78621 0.75M0.750002 6.82143L6.78621 12.8929" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
            </button>

            {getPageNumbers().map((page: any, index: any) => (
                <React.Fragment key={index}>
                    {page === '...' ? (
                        <span className={`py-2  ${isDark ? "text-main-color text-[18px] font-bold -mb-3" : "text-[18px] font-bold -mb-3 text-main-color"}`}>. . .</span>
                    ) : (
                        <button
                            onClick={() => typeof page === 'number' && handlePageChange(page)}
                            className={`hover:cursor-pointer w-[34px] h-[34px] flex bg-main-color items-center justify-center  font-normal text-[12px]  rounded-full text-white ${currentPage === page && '!bg-main-color/50'}`}
                        >
                            {page < 10 ? `0${page}` : page}
                        </button>
                    )}
                </React.Fragment>
            ))}

            <button
                onClick={() => currentPage < totalPages && handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                className={`${i18n.language === 'ar' && 'rotate-180'} bg-main-color p-2 rounded-full flex items-center justify-center w-[34px] h-[34px] disabled:opacity-50 disabled:cursor-not-allowed`}
                aria-label="Next page"
            >
                <svg width="19" height="14" viewBox="0 0 19 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M0.75 6.82143H17.75ZM17.75 6.82143L11.7138 0.75ZM17.75 6.82143L11.7138 12.8929Z" fill="#027FBF" fillOpacity="0.16" />
                    <path d="M0.75 6.82143H17.75M17.75 6.82143L11.7138 0.75M17.75 6.82143L11.7138 12.8929" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
            </button>
        </div>
    );
};