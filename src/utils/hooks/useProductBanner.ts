import { useEffect, useState, useCallback, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import type { AppDispatch, RootState } from '../../utils/redux/store';
import { decreaseCount, increaseCount } from '../../utils/redux/slices/cart';
import type { AttributeOption, ProductResponse } from '../../types';
import axiosInstance from '../../utils/axios/axsionInstance';
import { showToast } from '../../utils/redux/slices/toast';

interface ProductAttribute {
    id: number;
    slug: string;
    name: string;
    display_name: string;
    options: AttributeOption[];
    is_required: boolean;
    type: string;
}

interface SelectedAttributes {
    [slug: string]: string | null;
}

interface UseProductBannerProps {
    product: ProductResponse;
    setSelectedProduct?: React.Dispatch<React.SetStateAction<any>>;
    setMainProduct?: React.Dispatch<React.SetStateAction<any>>;
    selectedProduct?: any;
}

export const useProductBanner = ({ 
    product, 
    setSelectedProduct, 
    selectedProduct, 
    setMainProduct 
}: UseProductBannerProps) => {
    const { t, i18n } = useTranslation("", { keyPrefix: "product_details" });
    const dispatch = useDispatch<AppDispatch>();
    const cart = useSelector((state: any) => state.cart.cart);
    const Token = useSelector((state: RootState) => state?.tokenSlice.token);

    // Dynamic attributes state
    const [attributes, setAttributes] = useState<ProductAttribute[]>([]);
    const [selectedAttributes, setSelectedAttributes] = useState<SelectedAttributes>({});
    const [availableOptions, setAvailableOptions] = useState<{ [slug: string]: string[] }>({});
    const [primaryAttribute, setPrimaryAttribute] = useState<string | null>(null);

    // Cart state
    const [count, setCount] = useState(0);
    const [totalCards, setTotalCards] = useState(0);


     const [isInitialized, setIsInitialized] = useState(false);
    // ==========================================
    // Initialize attributes dynamically
    // ==========================================
   useEffect(() => {
        if (product?.attributes?.length > 0) {
            const attrs = product.attributes.map((attr: any) => ({
                id: attr.id,
                slug: attr.slug,
                name: attr.name,
                display_name: attr.display_name,
                options: attr.options || [],
                is_required: attr.is_required,
                type: attr.type
            }));

            setAttributes(attrs);

            // Initialize selected attributes as null
            const initialSelected: SelectedAttributes = {};
            attrs.forEach(attr => {
                initialSelected[attr.slug] = null;
            });
            setSelectedAttributes(initialSelected);

            // Set primary attribute
            const sortedByOptions = [...attrs].sort((a, b) => 
                (b.options?.length || 0) - (a.options?.length || 0)
            );
            setPrimaryAttribute(sortedByOptions[0]?.slug || null);

            // Initialize all options as available
            const initialAvailable: { [slug: string]: string[] } = {};
            attrs.forEach(attr => {
                initialAvailable[attr.slug] = attr.options.map((opt: any) => opt.value);
            });
            setAvailableOptions(initialAvailable);

            // Reset initialization flag when product changes
            setIsInitialized(false);
        } else {
            setAttributes([]);
            setSelectedAttributes({});
            setPrimaryAttribute(null);
            
            if (product?.warehouse_stocks?.length === 1) {
                setSelectedProduct?.(product.warehouse_stocks[0]);
            }
            setIsInitialized(true);
        }
    }, [product, setSelectedProduct]);

    // ==========================================
    // Handle attribute selection
    // ==========================================
    const handleAttributeSelect = useCallback((slug: string, value: string) => {
        setSelectedAttributes(prev => ({
            ...prev,
            [slug]: value
        }));
    }, []);

    // Helper to check if an attribute matches a type (flexible matching)
    const isAttributeType = useCallback((slug: string, type: 'size' | 'color' | 'fit') => {
        const lowerSlug = slug.toLowerCase();
        return lowerSlug === type || 
               lowerSlug.startsWith(type) || 
               lowerSlug.includes(type);
    }, []);

    // Get attribute by type (for backward compatibility)
    const getAttributeByType = useCallback((type: 'size' | 'color' | 'fit') => {
        return attributes.find(attr => isAttributeType(attr.slug, type));
    }, [attributes, isAttributeType]);

    // ==========================================
    // Filter variants based on selected attributes
    // ==========================================
    useEffect(() => {
        if (!product?.warehouse_stocks?.length) return;

        // If no attributes, select first variant
        if (attributes.length === 0) {
            setSelectedProduct?.(product.warehouse_stocks[0]);
            return;
        }

        // Get all selected values (non-null)
        const activeSelections = Object.entries(selectedAttributes)
            .filter(([, value]) => value !== null);

        if (activeSelections.length === 0) {
            // No selection made yet - don't auto-select
            return;
        }

        // Filter variants that match ALL selected attributes
        const matchingVariants = product.warehouse_stocks.filter((stock: any) => {
            const variantAttributes = stock?.product_variant?.variant_attributes || [];
            
            return activeSelections.every(([slug, selectedValue]) => {
                // Find attribute value in variant
                const attrDef = attributes.find(a => a.slug === slug);
                if (!attrDef) return true; // Skip if attribute not found
                
                // Check if variant has this attribute value
                return variantAttributes.some((va: any) => {
                    // Match by value
                    return va.value === selectedValue;
                });
            });
        });

        // Select first matching variant
        if (matchingVariants.length > 0) {
            setSelectedProduct?.(matchingVariants[0]);
        }

        // Update available options for non-primary attributes
        const newAvailableOptions: { [slug: string]: string[] } = {};
        
        attributes.forEach(attr => {
            if (attr.slug === primaryAttribute && selectedAttributes[attr.slug]) {
                // Keep all options for primary
                newAvailableOptions[attr.slug] = attr.options.map((opt: any) => opt.value);
            } else {
                // Filter based on other selections
                const relevantSelections = Object.entries(selectedAttributes)
                    .filter(([key, value]) => key !== attr.slug && value !== null);

                if (relevantSelections.length === 0) {
                    newAvailableOptions[attr.slug] = attr.options.map((opt: any) => opt.value);
                } else {
                    const variantsWithOtherSelections = product.warehouse_stocks.filter((stock: any) => {
                        const variantAttrs = stock?.product_variant?.variant_attributes || [];
                        
                        return relevantSelections.every(([, selectedValue]) => 
                            variantAttrs.some((va: any) => va.value === selectedValue)
                        );
                    });

                    const availableValues = variantsWithOtherSelections
                        .flatMap((stock: any) => stock?.product_variant?.variant_attributes || [])
                        .filter((va: any) => attr.options.some((opt: any) => opt.value === va.value))
                        .map((va: any) => va.value);

                    newAvailableOptions[attr.slug] = [...new Set(availableValues)];
                }
            }
        });

        setAvailableOptions(newAvailableOptions);

    }, [selectedAttributes, product?.warehouse_stocks, attributes, primaryAttribute, setSelectedProduct]);

    // ==========================================
    // Cart Operations
    // ==========================================
    const getCartPayload = useCallback(() => ({
        main_id: product?.id || 1,
        id: selectedProduct?.id || 1,
        availability: selectedProduct?.quantity_available,
        price: selectedProduct?.price?.current_price,
        name: product?.name,
        category: product?.category?.name || '',
        currency: selectedProduct?.price?.currency_symbol,
        image: selectedProduct?.product_variant?.featured_thumb_image_url || '',
        attributes: selectedAttributes, // Store all selected attributes
        discount: selectedProduct?.price?.has_discount ? selectedProduct?.price?.price : null,
        isNew: false,
        isSpecial: false,
        market_name: product?.market?.name || '',
        market_logo: product?.market?.logo_thumb || '',
    }), [product, selectedProduct, selectedAttributes]);

    const handleDecrement = useCallback(() => {
        if (count > 0) {
            const newCount = count - 1;
            // @ts-expect-error TS2345
            dispatch(decreaseCount({
                ...getCartPayload(),
                quantity: newCount,
            }));
            setCount(newCount);
        }
    }, [count, dispatch, getCartPayload]);

    const handleIncrement = useCallback(() => {
        if (selectedProduct?.quantity_available > count) {
            const newCount = count + 1;
            // @ts-expect-error TS2345
            dispatch(increaseCount({
                ...getCartPayload(),
                quantity: newCount,
            }));
            setCount(newCount);
        }
    }, [count, selectedProduct?.quantity_available, dispatch, getCartPayload]);


        useEffect(() => {
        if (isInitialized) return;
        if (attributes.length === 0) return;
        if (!primaryAttribute) return;

        // Wait for availableOptions to be set
        const available = availableOptions[primaryAttribute];
        if (!available || available.length === 0) return;

        const primaryAttr = attributes.find(attr => attr.slug === primaryAttribute);
        if (!primaryAttr) return;

        const firstOption = primaryAttr.options.find(opt => available.includes(opt.value));
        
        if (firstOption) {
            setSelectedAttributes(prev => ({
                ...prev,
                [primaryAttribute]: firstOption.value
            }));
            setIsInitialized(true);
        }
    }, [attributes, primaryAttribute, availableOptions, isInitialized]);

    // ==========================================
    // Favorite Operations
    // ==========================================
    const handleFavorite = useCallback(async (id: number) => {
        try {
            await axiosInstance.post(
                `/${import.meta.env.VITE_API_APP_TYPE}/${import.meta.env.VITE_API_VERSION}/favorites`,
                {
                    object_id: id,
                    object_type: 'SupplierProduct'
                }
            );

            setSelectedProduct?.((prevProduct: any) => ({
                ...prevProduct,
                supplier_product: {
                    ...prevProduct.supplier_product,
                    is_favorite: !prevProduct.supplier_product.is_favorite
                }
            }));

            setMainProduct?.((prevProduct: any) => ({
                ...prevProduct,
                warehouse_stocks: prevProduct.warehouse_stocks.map((stock: any) => {
                    if (stock?.id === selectedProduct?.id) {
                        return {
                            ...stock,
                            supplier_product: {
                                ...stock.supplier_product,
                                is_favorite: !stock.supplier_product.is_favorite
                            }
                        };
                    }
                    return stock;
                })
            }));
        } catch (error) {
            dispatch(showToast(t('favorite_error'), 'error'));
            return error
        }
    }, [selectedProduct?.id, setSelectedProduct, setMainProduct, dispatch, t]);

    const handleFavoriteClick = useCallback(() => {
        if (Token) {
            handleFavorite(+(selectedProduct?.supplier_product_id));
        } else {
            dispatch(showToast(t('login_first'), 'error'));
        }
    }, [Token, selectedProduct?.supplier_product_id, handleFavorite, dispatch, t]);

    // ==========================================
    // Cart sync
    // ==========================================
    useEffect(() => {
        const total = cart.reduce((acc: number, item: any) => {
            if (item.main_id === product?.id) {
                return acc + item.quantity * item?.price;
            }
            return acc;
        }, 0);
        setTotalCards(total);
    }, [cart, product?.id]);

    useEffect(() => {
        const cartItem = cart.find((item: any) => 
            item.id === selectedProduct?.id &&
            JSON.stringify(item.attributes) === JSON.stringify(selectedAttributes)
        );
        setCount(cartItem?.quantity || 0);
    }, [cart, selectedProduct?.id, selectedAttributes]);

    // ==========================================
    // Computed values for backward compatibility
    // ==========================================
    const sizes = useMemo(() => getAttributeByType('size')?.options || [], [getAttributeByType]);
    const colors = useMemo(() => getAttributeByType('color')?.options || [], [getAttributeByType]);
    const mainFits = useMemo(() => getAttributeByType('fit')?.options || [], [getAttributeByType]);

    const selectedSize = useMemo(() => {
        const sizeAttr = getAttributeByType('size');
        return sizeAttr ? selectedAttributes[sizeAttr.slug] : null;
    }, [getAttributeByType, selectedAttributes]);

    const selectedColor = useMemo(() => {
        const colorAttr = getAttributeByType('color');
        return colorAttr ? selectedAttributes[colorAttr.slug] : null;
    }, [getAttributeByType, selectedAttributes]);

    const selectedFit = useMemo(() => {
        const fitAttr = getAttributeByType('fit');
        return fitAttr ? selectedAttributes[fitAttr.slug] : null;
    }, [getAttributeByType, selectedAttributes]);

    // Backward compatible handlers
    const handleSizeSelect = useCallback((size: string) => {
        const sizeAttr = getAttributeByType('size');
        if (sizeAttr) handleAttributeSelect(sizeAttr.slug, size);
    }, [getAttributeByType, handleAttributeSelect]);

    const handleColorSelect = useCallback((color: string) => {
        const colorAttr = getAttributeByType('color');
        if (colorAttr) handleAttributeSelect(colorAttr.slug, color);
    }, [getAttributeByType, handleAttributeSelect]);

    const handleSelectFit = useCallback((fit: string) => {
        const fitAttr = getAttributeByType('fit');
        if (fitAttr) handleAttributeSelect(fitAttr.slug, fit);
    }, [getAttributeByType, handleAttributeSelect]);

    const availableSizes = useMemo(() => {
        const sizeAttr = getAttributeByType('size');
        return sizeAttr ? availableOptions[sizeAttr.slug] || [] : [];
    }, [getAttributeByType, availableOptions]);

    const availableColors = useMemo(() => {
        const colorAttr = getAttributeByType('color');
        return colorAttr ? availableOptions[colorAttr.slug] || [] : [];
    }, [getAttributeByType, availableOptions]);

    const availableFits = useMemo(() => {
        const fitAttr = getAttributeByType('fit');
        return fitAttr ? availableOptions[fitAttr.slug] || [] : [];
    }, [getAttributeByType, availableOptions]);

    const isPrimarySelected = useMemo(() => {
        return primaryAttribute ? !!selectedAttributes[primaryAttribute] : true;
    }, [primaryAttribute, selectedAttributes]);

    // Check if all required attributes are selected
    const allRequiredSelected = useMemo(() => {
        return attributes
            .filter(attr => attr.is_required)
            .every(attr => selectedAttributes[attr.slug] !== null);
    }, [attributes, selectedAttributes]);

    // Check if product has no variants (single product)
    const isSingleVariant = useMemo(() => {
        return attributes.length === 0 || product?.warehouse_stocks?.length === 1;
    }, [attributes.length, product?.warehouse_stocks?.length]);

    return {
        // Dynamic attributes (new API)
        attributes,
        selectedAttributes,
        availableOptions,
        primaryAttribute,
        handleAttributeSelect,
        allRequiredSelected,
        isSingleVariant,

        // Backward compatible API
        selectedColor,
        selectedSize,
        selectedFit,
        count,
        totalCards,
        sizes,
        colors,
        mainFits,
        availableSizes,
        availableColors,
        availableFits,
        primarySelector: primaryAttribute,
        isPrimarySelected,

        // Handlers
        handleSizeSelect,
        handleSelectFit,
        handleColorSelect,
        handleDecrement,
        handleIncrement,
        handleFavoriteClick,

        // Utils
        t,
        i18n
    };
};