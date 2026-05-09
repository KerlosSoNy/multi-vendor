'use client';
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import ReactDOM from 'react-dom';
import { Star } from "lucide-react";
import { useTranslation } from "react-i18next";
import { ImagePicker } from "./viewOrder/upLoad/upLoad";
import * as yup from 'yup';
import axiosInstance from "../utils/axios/axsionInstance";

const ratingSchema = yup.object().shape({
    rating: yup
        .number()
        .min(1, 'Please select a rating')
        .max(5, 'Rating must be between 1 and 5')
        .required('Rating is required'),
    comment: yup
        .string()
        .trim()
        .min(10, 'Comment must be at least 10 characters')
        .max(500, 'Comment must not exceed 500 characters')
        .required('Comment is required'),
    images: yup
        .array()
        .notRequired(),
});

interface ValidationErrors {
    rating?: string;
    comment?: string;
    images?: string;
}
export default function ProductRateComponents({ isOpen, handleClose, product }: { isOpen: boolean, handleClose: () => void, product?: any }) {
    const { t } = useTranslation();
    const [data, setData] = useState<any>({})
    const [errors, setErrors] = useState<any>({})
    const popupRef = useRef<HTMLDivElement>(null);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [images, setImages] = useState<File[]>([]);
    useEffect(() => {
        if (product) {
            setData({
                ...data,
                order_product_id: product.id,
            })
        }
    }, [product])

    // const handleClickOutside = useCallback(
    //     (event: MouseEvent) => {
    //         if (popupRef.current && !popupRef.current.contains(event.target as Node)) {
    //             handleClose()
    //         }
    //     },
    //     [handleClose]
    // );

    // useEffect(() => {
    //     if (isOpen) {
    //         document.addEventListener("mousedown", handleClickOutside);
    //     }
    //     return () => {
    //         document.removeEventListener("mousedown", handleClickOutside);
    //     };
    // }, [isOpen, handleClickOutside]);

    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
            document.documentElement.style.overflow = 'hidden';
        } else {
            setData({});
            setErrors({});
            document.body.style.overflow = '';
            document.documentElement.style.overflow = '';
        }
    }, [isOpen]);

    const handleStarClick = (value: number) => {
        setData({
            ...data,
            rating: value
        });
    };

    const validateForm = async (): Promise<boolean> => {
        try {
            await ratingSchema.validate(data, { abortEarly: false });
            setErrors({});
            return true;
        } catch (err) {
            if (err instanceof yup.ValidationError) {
                const newErrors: ValidationErrors = {};
                err.inner.forEach((error) => {
                    if (error.path) {
                        newErrors[error.path as keyof ValidationErrors] = error.message;
                    }
                });
                setErrors(newErrors);
            }
            return false;
        }
    };

    const onSubmit = async () => {
        setIsSubmitting(true);

        const isValid = await validateForm();

        if (!isValid) {
            setIsSubmitting(false);
            return;
        }
        const formData = new FormData();
        formData.append('rating', data.rating);
        formData.append('comment', data.comment);
        formData.append('order_product_id', product.id);
        images.forEach((image, index) => {
            formData.append(`images[${index}]`, image);
        });
        try {
            await axiosInstance.post(`/${import.meta.env.VITE_API_APP_TYPE}/${import.meta.env.VITE_API_VERSION}/orders/reviews`, formData).then((res) => {
                setData({});
                setErrors({});
                handleClose();
                return res;
            }).catch((error) => {
                console.error("Error submitting rating:", error);
            })
        } catch (error) {
            console.error("Error submitting rating:", error);
        } finally {
            setIsSubmitting(false);
        }
    }


    if (!isOpen) return null;

    const portalContent = (
        <div className="fixed inset-0 flex items-center justify-center bg-black/30 backdrop-blur-[25px] z-[10000099999999999999]">
            <motion.div
                ref={popupRef}
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.5 }}
                onMouseDown={(e) => e.stopPropagation()}
                onClick={(e) => e.stopPropagation()}
                className={`relative z-4 lg:backdrop-blur-[50px] overflow-y-auto h-screen w-[98%] lg:w-screen overflow-hidden xl:ps-5 3xl:ps-[62px] pe-0 xl:pe-5 3xl:pe-[69px]
                bg-transparent py-[30px] xl:py-8 flex flex-col justify-center items-center`}
            >
                <div className="max-w-full md:max-w-[476px] md:min-w-[475px] flex flex-col bg-white rounded-t-[30px] rounded-b-[10px] relative  max-h-full overflow-y-auto overflow-x-hidden z-3">
                    <div className="flex flex-col w-full px-4 pt-6 pb-4">
                        {/* Header */}
                        <div className="top-5 left-5 absolute rounded-full bg-black/20 w-5 h-5 flex items-center justify-center cursor-pointer text-black text-[12px] font-bold" onClick={handleClose}>
                            X
                        </div>
                        <span className="flex flex-row items-center justify-center w-full">
                            <h1 className="text-[16px] md:text-[20px] font-bold text-black mb-2 mx-auto">Rate Product Right now</h1>
                        </span>
                        <div className="flex justify-center  gap-2 mt-5">
                            {[1, 2, 3, 4, 5].map((value) => (
                                <button
                                    title={'Star'}
                                    type="button"
                                    key={value}
                                    onClick={() => handleStarClick(value)}
                                    className="transition-all duration-200"
                                >
                                    <Star
                                        size={38}
                                        className={value <= data?.rating ? 'fill-yellow-400 text-yellow-400' : 'fill-gray-300 text-gray-300'}
                                    />
                                </button>
                            ))}

                        </div>
                        {errors?.rating && <span className="text-red-500 text-[12px] mt-1 ">{errors?.rating}</span>}
                        {!errors?.rating && <div className="mb-5" />}
                        <ImagePicker
                            oldImages={data?.images}
                            multiple={true}
                            maxImages={3}
                            error={errors?.images}
                            label={"Upload Images"}
                            onImagesChange={(newFiles) => {
                                setImages(newFiles);
                            }} maxFileSize={2 * 1024 * 1024}
                        />
                        <textarea onChange={(e) => setData({ ...data, comment: e.target.value })} name="comment" id="message" className='bg-[#F4F4F5] w-full h-[94px] resize-none rounded-[6px] p-[14px] text-[#222222]/50 text-[12px] mt-4' placeholder={t(`review.share_feedback`)}></textarea>
                        {errors?.comment && <span className="text-red-500 text-[12px] mt-1 mb-5">{errors?.comment}</span>}
                        {!errors?.comment && <div className="mb-5" />}

                        <button
                            onClick={onSubmit}
                            disabled={isSubmitting}
                            className={`text-[12px] text-center w-full md:text-[14px] font-bold text-[#FFFFFF] 
                                flex items-center justify-center rounded-full px-3 md:px-[24px] h-[36px] bg-second-color
                                ${isSubmitting ? 'opacity-50 cursor-not-allowed' : 'hover:opacity-90 transition-opacity'}`}
                        >
                            {isSubmitting ? (
                                <span className="flex items-center gap-2">
                                    <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                                        <circle
                                            className="opacity-25"
                                            cx="12"
                                            cy="12"
                                            r="10"
                                            stroke="currentColor"
                                            strokeWidth="4"
                                            fill="none"
                                        />
                                        <path
                                            className="opacity-75"
                                            fill="currentColor"
                                            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                                        />
                                    </svg>
                                    {t('common.submitting', 'Submitting...')}
                                </span>
                            ) : (
                                t('review.rate_experience', 'Rate Experience')
                            )}
                        </button>
                    </div>
                </div>
            </motion.div>
        </div>
    );

    return ReactDOM.createPortal(portalContent, document.body);
}