import { useCallback, useEffect, useRef, useState } from "react";
import type { RootState } from "../redux/store";
import { useSelector } from "react-redux";
import { useDebounce } from "./useDebounce";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router";
import axiosInstance from "../axios/axsionInstance";

export function useNavbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [searchResults, setSearchResults] = useState<any[]>([]);
    const [isSearching, setIsSearching] = useState(false);
    const [showSearchResults, setShowSearchResults] = useState(false);

    const navigate = useNavigate();
    const toggleDropdown = () => setIsOpen(!isOpen);
    const { t } = useTranslation()
    const totalLength = useSelector((state: RootState) => state?.cart?.totalQuantity);
    const totalAmount = useSelector((state: RootState) => state?.cart?.total);
    const WebDetails = useSelector((state: RootState) => state?.webDetails?.details)
    const dropdownRef = useRef<HTMLDivElement>(null)
    const searchRef = useRef<HTMLDivElement>(null)
    const [markets, setMarkets] = useState([])
    const debouncedSearchQuery = useDebounce(searchQuery, 500);

    const handleClickOutside = (event: MouseEvent) => {
        if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
            setIsOpen(false);
        }
        if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
            setShowSearchResults(false);
        }
    };

    // Search API call
    const searchProducts = useCallback(async (query: string) => {
        if (!query.trim()) {
            setSearchResults([]);
            setShowSearchResults(false);
            return;
        }

        setIsSearching(true);
        setShowSearchResults(true);

        try {
            // Replace with your actual API endpoint
            const response: any = await axiosInstance.get(`/${import.meta.env.VITE_API_APP_TYPE}/${import.meta.env.VITE_API_VERSION}/search?query=${query}`);
            const data: any = response.data;
            setSearchResults(data?.data.products || []);
            setMarkets(data?.data.markets || []);
        } catch (error) {
            console.error('Search error:', error);
            setSearchResults([]);
        } finally {
            setIsSearching(false);
        }
    }, []);

    useEffect(() => {
        if (debouncedSearchQuery) {
            searchProducts(debouncedSearchQuery);
        } else {
            setSearchResults([]);
            setShowSearchResults(false);
        }
    }, [debouncedSearchQuery, searchProducts]);

    useEffect(() => {
        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    const handleSearchInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setSearchQuery(e.target.value);
    };

    const handleSearchResultClick = (product: any, type: string) => {
        setSearchQuery('');
        setShowSearchResults(false);

        if (type === 'product') {
            navigate(`/products/${product.id}`);
        } else {
            navigate(`/store/${product.slug}`);
        }
    };


    const handleSearchSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            setShowSearchResults(false);
            navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
            setSearchQuery('');
        }
    };
    return {
        isOpen,
        toggleDropdown,
        totalLength,
        totalAmount,
        WebDetails,
        markets,
        searchQuery,
        searchResults,
        isSearching,
        showSearchResults,
        searchRef,
        dropdownRef,
        navigate,
        setSearchQuery,
        searchProducts,
        handleSearchInputChange,
        handleSearchResultClick,
        handleSearchSubmit,
        setShowSearchResults,
        debouncedSearchQuery,
        t
    }
}