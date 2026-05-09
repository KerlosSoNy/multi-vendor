import { useTranslation } from "react-i18next";
import { useSelector } from "react-redux";
import { useParams } from "react-router";
import { useEffect } from "react";
import { HttpMethod, useApi } from "../../../utils/hooks/useApi";
import type { RootState } from "../../../utils/redux/store";
import useCopyToClipboard from "../../../utils/hooks/useCopyToClipboard";

export function useSuccessfullyOrder() {
    const { i18n, t } = useTranslation()
    const copyToClipboard = useCopyToClipboard();
    const Order = useSelector((state: RootState) => state.successfullyOrderedSlice.data)
    const { id } = useParams()
    const { fetchData, payLoad, loading } = useApi({
        endPoint: `orders/${id}`,
        method: HttpMethod.GET,
        withOutToast: true
    })
    useEffect(() => {
        if (!Order?.id) {
            fetchData()
        }
    }, [Order])

    function formatDateArabic(dateStr: string) {
        const date = new Date(dateStr);
        const options = {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: '2-digit',
        };
        // @ts-expect-error Type Missing
        if (i18n.language === "en") return new Intl.DateTimeFormat('en', options).format(date);
        // @ts-expect-error Type Missing
        return new Intl.DateTimeFormat('ar', options).format(date);
    }
return{
    formatDateArabic,
    payLoad,
    loading,
    t,
    copyToClipboard,
    Order,i18n,
}
}