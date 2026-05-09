// components/ProductsFilter/ProductsGrid.tsx
import React from "react";
import FilterProductCard from "../home/Product/Cards/FilterProductCard";
import Pagination from "../common/pagination/pagination";
import LoadingState from "./LoadingState";
import EmptyState from "./EmptyState";
import type { Product } from "../../types";

interface ProductsGridProps {
    t: any;
    loading: boolean;
    products: Product[];
    currentPage: number;
    totalPages: number;
    onPageChange: (page: number) => void;
}

const ProductsGrid: React.FC<ProductsGridProps> = ({
    t,
    loading,
    products,
    currentPage,
    totalPages,
    onPageChange
}) => {
    if (loading) {
        return <LoadingState />;
    }

    if (!products || products.length === 0) {
        return <EmptyState t={t} />;
    }

    return (
        <>
            <div className='grid grid-cols-1 md:grid-cols-3 px-[20px] xl:px-[100px] xl:grid-cols-4 3xl:grid-cols-5 4xl:grid-cols-6 mx-auto w-fit gap-2.5 md:gap-[40px] mb-[18px] mt-[10px] xl:mt-[30px]'>
                {products.map((product: Product, index: number) => (
                    <FilterProductCard key={index} item={product} />
                ))}
            </div>
            <Pagination
                withoutMargin
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={onPageChange}
            />
        </>
    );
};

export default ProductsGrid;