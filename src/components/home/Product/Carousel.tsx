import { useEffect, useRef, useState } from "react";
import axiosInstance from "../../../utils/axios/axsionInstance";
import ProductCard from "./Cards/ProductCard";

export default function ProductCarousel({ title, subTitle, products, pic, styles = {} }: { title?: string, subTitle?: string, products?: any, pic?: string, styles?: any }) {
    const scrollContainerRef = useRef<HTMLDivElement>(null);
    const [, setShowLeftButton] = useState(false);
    const [, setShowRightButton] = useState(true);
    const SCROLL_AMOUNT = 284;
    const [mainProducts, setMainProduct] = useState(products)
    useEffect(() => {
        setMainProduct(products)
    }, [products])
    const checkScroll = () => {
        if (scrollContainerRef.current) {
            const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
            setShowLeftButton(scrollLeft > 0);
            setShowRightButton(scrollLeft < scrollWidth - clientWidth - 10);
        }
    };
    useEffect(() => {
        checkScroll();
        window.addEventListener('resize', checkScroll);
        return () => window.removeEventListener('resize', checkScroll);
    }, []);

    const scroll = (direction: 'left' | 'right') => {
        if (scrollContainerRef.current) {
            const scrollAmount = direction === 'left' ? -SCROLL_AMOUNT : SCROLL_AMOUNT;
            scrollContainerRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
        }
    };
    const handleFavorite = async (id: number) => {
        await axiosInstance.post(`/${import.meta.env.VITE_API_APP_TYPE}/${import.meta.env.VITE_API_VERSION}/favorites`, {
            object_id: id,
            object_type: 'SupplierProduct'
        }).then(() => {
            const newArray: any = products.map((item: any) => {
                if (item.supplier_product_id === id) {
                    item.product.is_favorite = !item?.product.is_favorite
                    return item;
                } else {
                    return item;
                }
            })
            setMainProduct(newArray)
        })
    }

    const getNewStyle = (type: string) => {
        switch (type) {
            case 'subTitle': return styles.subTitle ? styles.subTitle : `text-main-color`;
            case 'title': return styles.title ? styles.title : `text-[#1F1F1F]`;
        }
    }
    return (
        <div className="flex flex-col items-center justify-center mb-[16px] mt-3 py-5">
            <span className={`${getNewStyle('subTitle')} text-[23px] font-bold`}>{subTitle}</span>
            <span className={`text-[38px] font-bold text-[#1F1F1F] flex flex-col items-center ${getNewStyle('title')}`}>
                <span>{title}</span>
                <div className="w-[132px] h-[7px] bg-main-color rounded-full mt-1" />
            </span>
            {/* Main Carousel */}
            <div className="relative w-[1323px] h-[434px] rounded-[34px] mt-[26px] px-[100px] flex items-center">
                <img src={pic} alt="pic" className="absolute top-0 left-0 w-full h-full object-cover rounded-[34px]" />
                {/* Button Left */}
                <button
                    type="button"
                    onClick={() => scroll('left')}
                    className={`absolute top-1/2 focus:outline-none -translate-y-1/2 left-[-50px] rounded-full w-[100px] h-[100px] bg-white flex flex-col items-center justify-center z-10`}
                    aria-label={`Scroll left`}
                >
                    <div className="flex items-center justify-center bg-main-color rounded-full w-[51px] h-[51px]">
                        <svg width="20" height="19" viewBox="0 0 20 19" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M11.3535 16.918L10.4512 17.8203C10.041 18.1895 9.42578 18.1895 9.05664 17.8203L1.09961 9.82227C0.689453 9.45312 0.689453 8.83789 1.09961 8.46875L9.05664 0.470703C9.42578 0.101562 10.082 0.101562 10.4512 0.470703L11.3535 1.37305C11.7637 1.7832 11.7227 2.39844 11.3535 2.80859L6.39062 7.48438H18.2031C18.7363 7.48438 19.1875 7.93555 19.1875 8.46875V9.78125C19.1875 10.3555 18.7363 10.7656 18.2031 10.7656H6.39062L11.3535 15.4824C11.7227 15.8926 11.7637 16.5078 11.3535 16.918Z" fill="white" />
                        </svg>
                    </div>
                </button>
                {/* Button Right */}
                <button
                    type="button"
                    onClick={() => scroll('right')}
                    className={`absolute top-1/2 focus:outline-none -translate-y-1/2 right-[-50px] rounded-full w-[100px] h-[100px] bg-white flex flex-col items-center justify-center z-10`}
                    aria-label={`Scroll left`}
                >
                    <div className="flex items-center justify-center bg-main-color rounded-full w-[51px] h-[51px]">
                        <svg width="20" height="19" viewBox="0 0 20 19" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M8.64648 16.918L9.54883 17.8203C9.95898 18.1895 10.5742 18.1895 10.9434 17.8203L18.9004 9.82227C19.3105 9.45312 19.3105 8.83789 18.9004 8.46875L10.9434 0.470703C10.5742 0.101562 9.91797 0.101562 9.54883 0.470703L8.64648 1.37305C8.23633 1.7832 8.27734 2.39844 8.64648 2.80859L13.6094 7.48438H1.79688C1.26367 7.48438 0.8125 7.93555 0.8125 8.46875V9.78125C0.8125 10.3555 1.26367 10.7656 1.79688 10.7656H13.6094L8.64648 15.4824C8.27734 15.8926 8.23633 16.5078 8.64648 16.918Z" fill="white" />
                        </svg>
                    </div>
                </button>
                <div
                    ref={scrollContainerRef}
                    className="flex gap-[20px] overflow-x-auto relative overflow-y-visible h-fit scroll-smooth scroll-container pb-4 -mb-4"
                    onScroll={checkScroll}
                >
                    {mainProducts?.length > 0 &&
                        mainProducts?.map((product: any, index: number) => {
                            return (
                                <div key={index} className=''>
                                    <ProductCard handleFavorite={handleFavorite} product={product} />
                                </div>
                            )
                        })
                    }
                </div>
            </div>
        </div>
    )
}
