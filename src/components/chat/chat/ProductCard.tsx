
import React, { useState } from 'react';
import { Link } from 'react-router';

interface ProductCardProps {
    product: any;
    onFavoriteToggle?: (productId: string) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onFavoriteToggle }) => {
    const [isFavorite, setIsFavorite] = useState(product.isFavorite || false);

    const handleFavoriteClick = () => {
        setIsFavorite(!isFavorite);
        onFavoriteToggle?.(product.id);
    };

    return (
        <Link to={`/products/${product.product_id}`} className="bg-white  overflow-hidden w-full md:w-[183px] rounded-md h-[235px] flex-shrink-0 border border-gray-100">
            <div className="relative">
                {/* <button
                    type="button"
                    title="Add to favorite"
                    className="absolute top-2 right-2 z-10"
                    onClick={handleFavoriteClick}
                >
                    <svg width="16" height="15" viewBox="0 0 16 15" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M7.3068 0.882373C7.49149 0.516473 8.01378 0.516008 8.19912 0.88158L10.077 4.58564C10.1497 4.72911 10.2871 4.82882 10.446 4.85358L14.5418 5.49176C14.9461 5.55476 15.1077 6.05034 14.8182 6.33955L11.8788 9.27552C11.7653 9.38885 11.7131 9.54974 11.7384 9.7081L12.3922 13.8034C12.4567 14.2075 12.0349 14.5138 11.6706 14.3272L7.98032 12.4376C7.83709 12.3642 7.6673 12.3643 7.52414 12.4378L3.8451 14.3259C3.48079 14.5129 3.0585 14.2066 3.12306 13.8023L3.7767 9.7081C3.80198 9.54974 3.74977 9.38885 3.6363 9.27552L0.696946 6.33955C0.407401 6.05034 0.568954 5.55476 0.973317 5.49176L5.06855 4.85367C5.22779 4.82886 5.36531 4.72881 5.43793 4.58493L7.3068 0.882373Z" fill="url(#paint0_linear_124_2468)" />
                        <defs>
                            <linearGradient id="paint0_linear_124_2468" x1="7.75755" y1="0" x2="7.75755" y2="14.7763" gradientUnits="userSpaceOnUse">
                                <stop stopColor="#C7801F" />
                                <stop offset="1" stopColor="#FEE57E" />
                            </linearGradient>
                        </defs>
                    </svg>
                </button> */}
                {product.discount && (
                    <div className="absolute -top-2 -left-2 w-[57px] h-[57px]">
                        <div className='relative w-full h-full'>
                            <img src='/images/chat/discountBanner.png' alt='discount' className='w-full h-full' />
                            <div className='flex flex-col absolute bottom-2.5 right-2.5 -rotate-25'>
                                <span className='text-[9px] text-white font-bold -mb-1'>30%</span>
                                <span className='text-[9px] text-white font-light'>خصم</span>
                            </div>
                        </div>
                    </div>
                )}
                <img
                    src={product.image_url}
                    alt={product.product_name}
                    className="w-full h-[149px] object-cover"
                />
            </div>
            <div className="p-2">
                <div className="flex flex-row justify-between items-center mb-2">
                    <h3 className="text-[10px] font-medium text-[#222222] text-start flex-1 ">
                        {product.product_name}
                    </h3>
                    <button
                        type="button"
                        title="Add to favorite"
                        onClick={handleFavoriteClick}
                        className="p-1.5 rounded-full hidden bg-[#EFF0F4] border border-gray-200 hover:bg-gray-50 transition-colors"
                    >
                        <svg width="11" height="9" viewBox="0 0 11 9" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M2.86621 0.5H2.87012C3.25982 0.496859 3.64525 0.595275 3.99023 0.787109C4.33504 0.978911 4.62922 1.25864 4.84473 1.60156L5.26562 2.27246L5.69043 1.60449C5.90791 1.26228 6.20352 0.983118 6.54883 0.791016C6.89396 0.599099 7.27905 0.499161 7.66895 0.5C8.87842 0.506324 9.89572 1.45975 10.0234 2.71094L10.0371 2.96484C10.0364 3.56721 9.76866 4.21157 9.30566 4.86621C8.84517 5.51725 8.22101 6.13736 7.58008 6.67969C6.94148 7.22003 6.30009 7.67119 5.81738 7.98828C5.5952 8.13423 5.40662 8.24987 5.26953 8.33301C5.13234 8.24876 4.94396 8.13095 4.72168 7.9834C4.2387 7.6628 3.59699 7.20737 2.95801 6.66406C2.31656 6.11865 1.69232 5.49641 1.23145 4.84668C0.766996 4.19191 0.5 3.55269 0.5 2.96191C0.500249 1.58657 1.57502 0.5 2.86621 0.5Z" stroke="black" />
                        </svg>
                    </button>
                </div>
                <div className='flex flex-row items-center justify-between mb-2 gap-1'>
                    <div className='flex flex-row items-center gap-1 justify-start'>
                        <div className='text-[8px] rounded-[6px] px-1 py-1 text-main-color bg-main-color/10'>
                            {product.brand}
                        </div>
                        <div className='text-[8px] rounded-[6px] px-1 py-1 text-second-color bg-second-color/10'>
                            {product.category}
                        </div>
                    </div>
                    <div className="flex items-center justify-end gap-0.5 bg-[#FFF7DB] rounded-[6px] px-0.5">
                        <span className="text-[8px] text-[#222222]">{product.quality_rating}</span>
                        {/* <span className="text-[8px] font-medium text-[#222222]">{product.rating}</span> */}
                        <svg width="11" height="11" viewBox="0 0 11 11" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M4.12262 2.43622C4.69319 1.41266 4.97848 0.900879 5.40501 0.900879C5.83153 0.900879 6.11682 1.41266 6.6874 2.43622L6.83501 2.70103C6.99715 2.99189 7.07822 3.13732 7.20463 3.23328C7.33103 3.32924 7.48846 3.36486 7.80332 3.4361L8.08997 3.50096C9.19796 3.75165 9.75196 3.877 9.88376 4.30084C10.0156 4.72469 9.63788 5.16633 8.88253 6.04962L8.68711 6.27814C8.47246 6.52914 8.36514 6.65464 8.31685 6.80991C8.26857 6.96517 8.2848 7.13262 8.31725 7.46751L8.34679 7.7724C8.46099 8.9509 8.51809 9.54015 8.17303 9.8021C7.82796 10.0641 7.30926 9.82522 6.27184 9.34756L6.00345 9.22399C5.70865 9.08825 5.56125 9.02038 5.40501 9.02038C5.24876 9.02038 5.10136 9.08825 4.80656 9.22399L4.53817 9.34756C3.50076 9.82522 2.98205 10.0641 2.63699 9.8021C2.29192 9.54015 2.34902 8.9509 2.46322 7.7724L2.49277 7.46751C2.52522 7.13262 2.54144 6.96517 2.49316 6.80991C2.44488 6.65464 2.33756 6.52914 2.12291 6.27814L1.92749 6.04962C1.17213 5.16633 0.794453 4.72469 0.926257 4.30084C1.05806 3.877 1.61206 3.75165 2.72005 3.50096L3.0067 3.4361C3.32156 3.36486 3.47898 3.32924 3.60539 3.23328C3.73179 3.13732 3.81286 2.99189 3.975 2.70103L4.12262 2.43622Z" fill="#FFC700" />
                        </svg>
                    </div>
                </div>
                <div className="flex items-center justify-start gap-2 mt-1">
                    <span className="text-[13px] font-medium text-[#FF743C]">
                        {product.formatted_price}
                    </span>
                    {product.originalPrice && (
                        <span className="text-[10px] text-[#FF743C]/70 line-through">
                            {product.originalPrice}{product.currency}
                        </span>
                    )}
                </div>
            </div>
        </Link>
    );
};

export default ProductCard;