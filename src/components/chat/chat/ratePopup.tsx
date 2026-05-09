import React, { useCallback, useEffect, useRef, useState } from 'react'
import ReactDOM from 'react-dom';
import { motion } from "framer-motion";
import axiosInstance from '../../../utils/axios/axsionInstance';
import { useAppSelector } from '../../../utils/redux/hook/hooks';
import { setRateStatus } from '../../../utils/redux/slices/chatRateSlice';
import { useDispatch } from 'react-redux';
import { type AppDispatch } from '../../../utils/redux/store';
import { useTranslation } from 'react-i18next';

interface Choice {
    id: string;
    label: string;
}

interface RatingSelectorProps {
    choices: Choice[];
    defaultSelected?: string;
    onChange?: (selectedId: string) => void;
}

const RatingSelector: React.FC<RatingSelectorProps> = ({
    choices,
    defaultSelected,
    onChange,
}) => {
    const [selected, setSelected] = useState<string>(defaultSelected || '');

    const handleSelect = (id: string) => {
        setSelected(id);
        onChange?.(id);
    };

    return (
        <div className="flex flex-wrap gap-2.5 justify-start mt-6">
            {choices.map((choice) => {
                const isSelected = selected === choice.id;
                return (
                    <button
                        key={choice.id}
                        onClick={() => handleSelect(choice.id)}
                        className={`
                            flex items-center gap-[5px] px-4 h-[26px] rounded-full 
                            transition-all duration-200 ease-in-out
                            font-medium text-sm
                            ${isSelected
                                ? 'bg-[#FF743C] text-white'
                                : 'bg-[#FF743C]/10 text-black '
                            }
                            `}
                    >
                        <div
                            className={`
                            w-[14px]  h-[14px] rounded-full border-4 flex items-center justify-center
                            ${isSelected
                                    ? 'border-[#EFF0F4] bg-[#FF743C]'
                                    : 'border-[#000000]/10 bg-[#eff0f4]'
                                }
                        `}
                        >
                            {isSelected && (
                                <div className="w-2 h-2 rounded-full bg-[#FF743C]" />
                            )}
                        </div>
                        <span className='text-[14px] font-medium'>{choice.label}</span>
                    </button>
                );
            })}
        </div>
    );
};


export default function RatePopup({ isOpen, handleClose }: { isOpen: boolean, handleClose: () => void }) {
    const { t } = useTranslation();
    const [mounted, setMounted] = useState(false);
    const dispatch = useDispatch<AppDispatch>();
    const popupRef = useRef<HTMLDivElement>(null);
    const [comment, setComment] = useState('');
    const [error, setError] = useState('');
    const [selectedId, setSelectedId] = useState<string | null>(null);
    const ratingChoices: Choice[] = [
        { id: 'excellent', label: t("rate.excellent") },
        { id: 'good', label: t("rate.good") },
        { id: 'average', label: t("rate.average") },
        { id: 'poor', label: t("rate.poor") },
        { id: 'very_poor', label: t("rate.very_poor") },
    ];

    const handleChange = (selectedId: string) => {
        setSelectedId(selectedId);
    };

    useEffect(() => {
        setMounted(true);
        return () => setMounted(false);
    }, []);

    const handleClickOutside = useCallback(
        (event: MouseEvent) => {
            if (popupRef.current && !popupRef.current.contains(event.target as Node)) {
                handleClose()
            }
        },
        [handleClose]
    );
    const thread_id = useAppSelector(state => state.rateChat.threadId)

    const handleSubmit = () => {
        if (selectedId) {
            axiosInstance.post(`/${import.meta.env.VITE_API_APP_TYPE}/${import.meta.env.VITE_API_VERSION}/ai-search/chat/close`, {
                review_comment: comment,
                review_rating: selectedId,
                thread_id: thread_id,
            }).then((response) => {
                dispatch(setRateStatus('completed'));
                handleClose();
                return response;
            }).catch((error) => {
                console.error("Failed to submit rating:", error);
            })
        } else {
            setError(t("rate.errorRequired"));
            return;
        }
    }
    useEffect(() => {
        setComment('');
        setSelectedId(null);

        if (isOpen) {

            document.addEventListener("mousedown", handleClickOutside);
        }
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [isOpen, handleClickOutside]);

    useEffect(() => {
        if (isOpen) {
            dispatch(setRateStatus(null))
            document.body.style.overflow = 'hidden';
            document.documentElement.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
            document.documentElement.style.overflow = '';
        }
    }, [isOpen]);

    if (!mounted || !isOpen) return null;
    const portalContent = (
        <div className="fixed inset-0 flex items-center justify-center bg-black/30 backdrop-blur-[25px] z-[10000099999999999999]">
            <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.5 }}
                className={`relative z-4 lg:backdrop-blur-[50px] overflow-y-auto h-screen w-[90%] lg:w-screen overflow-hidden xl:ps-5 3xl:ps-[62px] pe-0 xl:pe-5 3xl:pe-[69px]
                bg-transparent py-[30px] xl:py-8 flex flex-col justify-center items-center`}
            >
                <div ref={popupRef} className="w-full md:w-[440px] h-[458px] bg-white rounded-[16px] flex flex-col overflow-hidden relative">
                    <button onClick={handleClose} type='button' title='close' className='top-[35px] z-100 start-[35px] absolute rounded-full flex items-center justify-center w-6 h-6 border border-[#CBD5E1] bg-[#000000]/10'>
                        <svg width="8" height="8" viewBox="0 0 8 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M1.78361 0.306019C1.58767 0.110078 1.32192 0 1.04482 0C0.767713 0 0.50196 0.110078 0.306019 0.306019C0.110078 0.50196 0 0.767712 0 1.04481C0 1.32192 0.110078 1.58767 0.306019 1.78361L2.52241 4L0.306019 6.21639C0.110078 6.41233 0 6.67808 0 6.95519C0 7.23229 0.110078 7.49804 0.306019 7.69398C0.50196 7.88992 0.767713 8 1.04482 8C1.32192 8 1.58767 7.88992 1.78361 7.69398L4 5.47759L6.21639 7.69398C6.41233 7.88992 6.67808 8 6.95518 8C7.23229 8 7.49804 7.88992 7.69398 7.69398C7.88992 7.49804 8 7.23229 8 6.95519C8 6.67808 7.88992 6.41233 7.69398 6.21639L5.47759 4L7.69398 1.78361C7.88992 1.58767 8 1.32192 8 1.04481C8 0.767712 7.88992 0.50196 7.69398 0.306019C7.49804 0.110078 7.23229 0 6.95518 0C6.67808 0 6.41233 0.110078 6.21639 0.306019L4 2.52241L1.78361 0.306019Z" fill="white" />
                        </svg>
                    </button>
                    <div className='relative w-full h-[106px] bg-[#D9D9D9] overflow-hidden'>
                        <div className='absolute bg-[#f1f1f1] h-[300px] w-[1000px] -top-60 -start-[640px] -rotate-16  rounded-bl-[300px]' />
                        <img alt='stars' src='/images/chat/stars.png' className='absolute z-10 top-1/2 -translate-y-1/2 left-1/2 -translate-x-1/2' />
                    </div>
                    <div className='flex flex-col items-center pt-[16px] px-[34px] pb-[34px]'>
                        <span className='font-medium text-[16px] text-black'>{t("rate.title")}</span>
                        <span className='text-[12px] text-black/40 mt-1'>{t("rate.subtitle")}</span>
                        <RatingSelector
                            choices={ratingChoices}
                            onChange={handleChange}
                        />
                        {error && <span className='text-red-500 text-[12px] mt-2 text-start w-full'>{error}</span>}
                        <div className='mt-[17px] pt-4 border-t border-[#DDDDDD] w-full'>
                            <textarea name='message' id='message' value={comment} onChange={(e) => setComment(e.target.value)} placeholder={t("rate.commentPlaceholder")} title='message' className='h-[84px] bg-[#F4F4F5] rounded-[6px] p-[14px] w-full resize-none text-[12px] text-black/50' />
                        </div>
                        <button onClick={handleSubmit} type='button' className='mt-[14px] w-full h-[36px] bg-gradient-to-r from-[#DE5239] to-[#EBAA46] rounded-full text-white font-medium text-[14px]'>{t("rate.submitButton")}</button>
                    </div>
                </div>
            </motion.div>
        </div>
    )

    return ReactDOM.createPortal(portalContent, document.body);
}
