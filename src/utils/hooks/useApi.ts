import { useEffect, useState } from "react";
import * as yup from "yup";
import { useLocation, useNavigate } from "react-router";
import axiosInstance from "../axios/axsionInstance";
import { flattenObject } from "../functions/flattenObject";
import { useDispatch } from "react-redux";
import type { AppDispatch } from "../redux/store";
import { setErrorHandle } from "../redux/slices/errors_handle";
import { showToast } from "../redux/slices/toast";
import { useTranslation } from "react-i18next";
import axiosInstanceAuth from "../axios/authAxios";

export const HttpMethod = {
    GET: "get",
    POST: "post",
    PUT: "put",
    DELETE: "delete",
    PATCH: "patch"
} as const;

export type HttpMethod = typeof HttpMethod[keyof typeof HttpMethod];

interface Props {
    endPoint: string;
    method?: HttpMethod;
    version?: string;
    payload?: any;
    skipAuth?: any;
    validation?: yup.Schema;
    navigateTo?: string;
    withOutToast?: boolean;
    isModule?: boolean;
    isOpen?: boolean;
    page_key?: string;
    params?: string;
    fullResponse?: boolean;
    isFormData?: boolean; // <-- NEW PROP
}

const buildFormData = (data: Record<string, any>): FormData => {
    const formData = new FormData();
    const appendFormData = (obj: any, parentKey?: string) => {
        if (obj === undefined) return;
        if (obj === null) {
            if (parentKey) {
                formData.append(parentKey, ""); 
            }
            return;
        }
        if (Array.isArray(obj)) {
            obj.forEach((item, index) => {
                const key = parentKey ? `${parentKey}[${index}]` : `${index}`;
                if (item instanceof File || item instanceof Blob) {
                    formData.append(key, item);
                } else if (typeof item === "object" && item !== null) {
                    appendFormData(item, key);
                } else {
                    formData.append(key, String(item));
                }
            });
        } else if (typeof obj === "object" && !(obj instanceof File) && !(obj instanceof Blob)) {
            Object.keys(obj).forEach((key) => {
                const value = obj[key];
                const fullKey = parentKey ? `${parentKey}[${key}]` : key;
                if (value instanceof File || value instanceof Blob) {
                    formData.append(fullKey, value);
                } else if (value === null) {
                    formData.append(fullKey, "");
                } else if (typeof value === "object" && value !== null) {
                    appendFormData(value, fullKey);
                } else if (value === undefined) {
                    // skip undefined
                } else {
                    formData.append(fullKey, String(value));
                }
            });
        } else {
            formData.append(parentKey ?? "", obj instanceof Blob ? obj : String(obj));
        }
    };

    appendFormData(data);
    return formData;
};

export function useApi<T>({
    isOpen,
    isModule,
    page_key,
    endPoint,
    navigateTo,
    method = HttpMethod.GET,
    validation,
    version,
    payload,
    withOutToast,
    params,
    fullResponse = false,
    skipAuth = false,
    isFormData = false, 
}: Props) {
    const [payLoad, setData] = useState<T | null | any>(null);
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [loading, setLoading] = useState<boolean>(false);
    const navigate = useNavigate();
    const dispatch = useDispatch<AppDispatch>();
    const { t } = useTranslation();
    const location = useLocation();

    useEffect(() => {
        if (isModule) {
            setErrors({});
        }
    }, [isOpen]);

    const fetchData = async () => {
        setLoading(true);
        setErrors({});
        try {
            if (validation) await validation.validate(payload, { abortEarly: false });

            // ---- Build the final data & headers ----
            const requestData = isFormData ? buildFormData(payload) : payload;

            const headers: Record<string, string> = {
                "page-key": page_key ?? "",
                "X-Api-Key": `${import.meta.env.VITE_API_KEY}`,
            };

            if (isFormData) {
                headers["Content-Type"] = "multipart/form-data";
            }

            const axiosClient = skipAuth ? axiosInstanceAuth : axiosInstance;

            const response = await axiosClient({
                method,
                url: `/${import.meta.env.VITE_API_APP_TYPE}/${
                    import.meta.env.VITE_API_VERSION || version
                }/${endPoint}${params ? `${params}` : ""}`,
                data: requestData,
                headers,
            });

            setData(fullResponse ? response : response.data.data);

            if (!withOutToast) {
                dispatch(showToast(response.data.message, "success"));
            }
            if (navigateTo) {
                navigate(navigateTo);
            }
            return response;
        } catch (err: any) {
            if (fullResponse) {
                setErrors(err?.response?.data);
            } else {
                const errorMessage =
                    err?.response?.data?.errors ||
                    err?.response?.data?.message ||
                    "An error occurred";
                const backEndValidationError =
                    err?.response?.data?.errors ||
                    err?.response?.data?.message ||
                    {};

                if (err.inner) {
                    const validationErrors: any = {};
                    err.inner.forEach((error: any) => {
                        validationErrors[error.path] = error.message;
                    });
                    setErrors(validationErrors);
                } else {
                    if (err.response?.status === 403) {
                        dispatch(
                            setErrorHandle({
                                message:
                                    err?.response?.data?.message ||
                                    "You are not authorized to perform this action.",
                                link: `/${
                                    import.meta.env.VITE_API_VERSION || version
                                }/${endPoint}`,
                                page: location?.pathname,
                            })
                        );
                    } else {
                        setErrors(flattenObject(backEndValidationError));
                        if (err?.response?.status !== 401) {
                            if (!withOutToast && typeof errorMessage === "string") {
                                dispatch(
                                    showToast({
                                        title: t("toast.error"),
                                        message: errorMessage,
                                        type: "error",
                                    })
                                );
                            } else {
                                dispatch(showToast("An error occurred", "error"));
                            }
                        }
                    }
                }
            }
            return err;
        } finally {
            setLoading(false);
        }
    };

    return { payLoad, errors, setErrors, loading, fetchData };
}