import MainLayout from "../../layouts/mainLayout";
import { useProductsFilter } from "../../components/products-filter/hooks/useProductsFilter";
import FilterHeader from "../../components/products-filter/FilterHeader";
import FilterSection from "../../components/products-filter/FilterSection";
import SelectedFiltersBadge from "../../components/products-filter/SelectedFiltersBadge";
import ClearFilterButton from "../../components/products-filter/ClearFilterButton";
import ProductsGrid from "../../components/products-filter/ProductsGrid";


export default function ProductsFilter() {
    const {
        sortOption,
        updateSort,
        t,
        i18n,
        page,
        setPage,
        loading,
        payLoad,
        displayedFilters,
        filters,
        showAllFilters,
        toggleShowFilters,
        visibleFiltersCount,
        selected,
        setSelected,
        selectedFilters,
        toggleSelectedFilters,
        getSelectedCount,
        totalChildren,
        children,
        handleResetFilters,
        allSelectedFilters
    } = useProductsFilter();
    return (
        <MainLayout>
            <div className="flex flex-col relative pt-0 md:pt-[25px] lg:mx-[24px] lg:-mt-2 px-[10px] md:px-[22px] rounded-b-[30px] overflow-hidden pb-4 bg-[#359C9D]">
                <img
                    src="/images/backgrounds/filterbg.png"
                    alt="Background"
                    className={`w-full h-full absolute top-0 left-0 object-cover min-h-[200px] max-h-[215px] ${i18n.language === 'en' && 'rotate-y-180'
                        }`}
                />

                <FilterHeader t={t}
                    productsCount={payLoad?.total || 0}
                    sortOption={sortOption}
                    updateSort={updateSort}
                />

                <FilterSection
                    t={t}
                    displayedFilters={displayedFilters}
                    filters={filters}
                    visibleFiltersCount={visibleFiltersCount}
                    showAllFilters={showAllFilters}
                    selected={selected}
                    selectedFilters={selectedFilters}
                    totalChildren={totalChildren}
                    children={children}
                    onToggleShowFilters={toggleShowFilters}
                    onSelectFilter={setSelected}
                    onToggleFilter={toggleSelectedFilters}
                    getSelectedCount={getSelectedCount}
                />

                <div className="w-full flex flex-row items-start justify-between relative z-2 py-2">
                    <SelectedFiltersBadge
                        t={t}
                        allSelectedFilters={allSelectedFilters}
                        onRemoveFilter={toggleSelectedFilters}
                    />
                    <ClearFilterButton t={t} onClick={handleResetFilters} />
                </div>
            </div>
            <div className="flex flex-col gap-[15px] mt-2.5 md:mt-8 items-center mb-[30px]">
                <span className="lg:mb-[10px] text-[16px] text-start font-medium w-full px-[20px] xl:px-[100px]">
                    {t("breadcrumb", { categoryName: payLoad?.category?.name })}
                </span>
                <ProductsGrid
                    t={t}
                    loading={loading}
                    products={payLoad?.products?.data}
                    currentPage={page}
                    totalPages={payLoad?.products?.pagination?.total_pages}
                    onPageChange={setPage}
                />
            </div>
        </MainLayout>
    );
}