import React, { useState, useRef, useEffect } from 'react';
import type { CardData } from './types';
import { useAppDispatch } from '../../../utils/redux/hook/hooks';
import { setChatRatePopup, setRateThreadid } from '../../../utils/redux/slices/chatRateSlice';
import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';

interface CardProps {
    card: CardData;
    onClose?: (id: number) => void;
    onTitleUpdate?: (id: number, newTitle: string) => void;
}

const Card: React.FC<CardProps> = ({ card, onTitleUpdate }) => {
    const dispatch = useAppDispatch();
    const [isEditing, setIsEditing] = useState(false);
    const [title, setTitle] = useState(card.title);
    const inputRef = useRef<HTMLInputElement>(null);
    const isClickingEditButton = useRef(false); // Track if clicking edit button
    const { t, i18n } = useTranslation();
    useEffect(() => {
        if (isEditing && inputRef.current) {
            inputRef.current.focus();
            inputRef.current.select();
        }
    }, [isEditing]);

    // Deselect text when editing ends
    useEffect(() => {
        if (!isEditing && inputRef.current) {
            // Remove text selection
            inputRef.current.setSelectionRange(0, 0);
            // Also clear any window selection
            window.getSelection()?.removeAllRanges();
        }
    }, [isEditing]);

    // Handle title change
    const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setTitle(e.target.value);
    };

    // Save the title
    const saveTitle = () => {
        const trimmedTitle = title.trim();

        if (trimmedTitle === '') {
            setTitle(card.title);
        } else if (trimmedTitle !== card.title) {
            // @ts-expect-error type issue
            onTitleUpdate?.(card.threadId, trimmedTitle);
        }
    };

    // Handle blur - only save if not clicking edit button
    const handleBlur = () => {
        // Small delay to check if edit button was clicked
        setTimeout(() => {
            if (!isClickingEditButton.current) {
                saveTitle();
                setIsEditing(false);
            }
            isClickingEditButton.current = false;
        }, 100);
    };

    // Handle key events
    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') {
            saveTitle();
            setIsEditing(false);
            inputRef.current?.blur();
        } else if (e.key === 'Escape') {
            setTitle(card.title);
            setIsEditing(false);
            inputRef.current?.blur();
        }
    };

    // Handle edit button click
    const handleEditClick = () => {
        isClickingEditButton.current = true;

        if (isEditing) {
            saveTitle();
            setIsEditing(false);
        } else {
            setIsEditing(true);
        }
    };

    // Prevent blur from firing before click
    const handleEditMouseDown = () => {
        isClickingEditButton.current = true;
    };

    // Helper function to prevent navigation
    const preventNavigation = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
    };

    return (
        <Link to={`/ai-chat/${card.threadId}`} >
            <div className="bg-white w-full md:w-[203px] 3xl:w-full relative rounded-[8px] px-2 py-2 border border-[#DDDDDD]">
                {/* Header */}
                <div className="flex items-center gap-2 mb-2">
                    <div className="flex items-center">
                        <svg className="shrink-0 w-7 h-7" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <g id="SVGRepo_bgCarrier" strokeWidth="0"></g>
                            <g id="SVGRepo_tracerCarrier" strokeLinecap="round" strokeLinejoin="round"></g>
                            <g id="SVGRepo_iconCarrier">
                                <path d="M12.1207 12.78C12.0507 12.77 11.9607 12.77 11.8807 12.78C10.1207 12.72 8.7207 11.28 8.7207 9.50998C8.7207 7.69998 10.1807 6.22998 12.0007 6.22998C13.8107 6.22998 15.2807 7.69998 15.2807 9.50998C15.2707 11.28 13.8807 12.72 12.1207 12.78Z" className="stroke-main-color" stroke="#292D32" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
                                <path d="M18.7398 19.3801C16.9598 21.0101 14.5998 22.0001 11.9998 22.0001C9.39977 22.0001 7.03977 21.0101 5.25977 19.3801C5.35977 18.4401 5.95977 17.5201 7.02977 16.8001C9.76977 14.9801 14.2498 14.9801 16.9698 16.8001C18.0398 17.5201 18.6398 18.4401 18.7398 19.3801Z" className="stroke-main-color" stroke="#292D32" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
                                <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" className="stroke-main-color" stroke="#292D32" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
                            </g>
                        </svg>
                    </div>

                    {card.status === 'rated' ? (
                        <span className="flex items-center gap-1 px-1.5 py-1 bg-[#F9B719]/10 text-[#000000] rounded-full text-[12px]">
                            <span> ⭐ {t(`rate.${card.rating}`)}</span>
                        </span>
                    ) : (
                        <button
                            onClick={(e) => {
                                preventNavigation(e);
                                dispatch(setChatRatePopup(true));
                                dispatch(setRateThreadid(card.threadId));
                            }}
                            type='button' className='rounded-full flex flex-row items-center gap-1.5 px-2.5 h-6 bg-[#068787]'>
                            <span className='text-[10px] font-normal text-white'>{t('rate')}</span>
                            <svg className={`${i18n.language === 'en' ? 'rotate-180' : ''}`} width="4" height="6" viewBox="0 0 4 6" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M0.399943 2.62507L0 3L3.20011 6L4 5.25013L1.60034 3L4 0.749867L3.20011 0L0.399943 2.62507Z" fill="white" />
                            </svg>
                        </button>
                    )}

                    {/* <button
                        type="button"
                        aria-label="Close"
                        onClick={(e) => {
                            preventNavigation(e);
                            onClose?.(card.id);
                        }}
                        className="mr-auto w-8 h-8 flex items-center justify-center rounded-full text-gray-400 hover:bg-gray-100 hover:text-gray-600 transition-all"
                    >
                        <svg className='w-5 h-5' width="13" height="13" viewBox="0 0 13 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M5.34274 4.72402C5.26069 4.64197 5.14941 4.59588 5.03338 4.59588C4.91735 4.59588 4.80607 4.64197 4.72402 4.72402C4.64197 4.80607 4.59588 4.91735 4.59588 5.03338C4.59588 5.14941 4.64197 5.26069 4.72402 5.34274L5.6521 6.27081L4.72402 7.19889C4.64197 7.28094 4.59588 7.39222 4.59588 7.50825C4.59588 7.62428 4.64197 7.73556 4.72402 7.81761C4.80607 7.89966 4.91735 7.94575 5.03338 7.94575C5.14941 7.94575 5.26069 7.89966 5.34274 7.81761L6.27081 6.88953L7.19889 7.81761C7.28094 7.89966 7.39222 7.94575 7.50825 7.94575C7.62428 7.94575 7.73556 7.89966 7.81761 7.81761C7.89966 7.73556 7.94575 7.62428 7.94575 7.50825C7.94575 7.39222 7.89966 7.28094 7.81761 7.19889L6.88953 6.27081L7.81761 5.34274C7.89966 5.26069 7.94575 5.14941 7.94575 5.03338C7.94575 4.91735 7.89966 4.80607 7.81761 4.72402C7.73556 4.64197 7.62428 4.59588 7.50825 4.59588C7.39222 4.59588 7.28094 4.64197 7.19889 4.72402L6.27081 5.6521L5.34274 4.72402Z" fill="black" fillOpacity="0.5" />
                            <path fillRule="evenodd" clipRule="evenodd" d="M1.83667 1.83667C-0.612222 4.28555 -0.612222 8.25608 1.83667 10.705C4.28555 13.1539 8.25608 13.1539 10.705 10.705C13.1539 8.25608 13.1539 4.28555 10.705 1.83667C8.25608 -0.612222 4.28555 -0.612222 1.83667 1.83667ZM2.45538 10.0862C1.44347 9.07433 0.874981 7.70188 0.874981 6.27081C0.874981 4.83975 1.44347 3.4673 2.45538 2.45538C3.4673 1.44347 4.83975 0.874981 6.27081 0.874981C7.70188 0.874981 9.07433 1.44347 10.0862 2.45538C11.0982 3.4673 11.6666 4.83975 11.6666 6.27081C11.6666 7.70188 11.0982 9.07433 10.0862 10.0862C9.07433 11.0982 7.70188 11.6666 6.27081 11.6666C4.83975 11.6666 3.4673 11.0982 2.45538 10.0862Z" fill="black" fillOpacity="0.5" />
                        </svg>
                    </button> */}
                </div>

                {/* Title Edit Section */}
                <div className='flex flex-row relative items-center justify-between w-full mb-1.5'>
                    <input
                        title='input change'
                        ref={inputRef}
                        disabled={!isEditing}
                        value={title}
                        onChange={handleTitleChange}
                        onBlur={handleBlur}
                        onKeyDown={handleKeyDown}
                        onClick={(e) => {
                            if (isEditing) {
                                preventNavigation(e);
                            }
                        }}
                        onMouseDown={(e) => {
                            if (isEditing) {
                                e.stopPropagation();
                            }
                        }}
                        type="text"
                        className={`text-[14px] text-[#027FBF] font-bold outline-0 border-0 w-[80%] transition-all ${isEditing
                            ? 'bg-blue-50 border border-blue-300 rounded px-1'
                            : 'bg-transparent'
                            }`}
                    />
                    <div
                        className='w-3 h-3 shrink-0 me-1 cursor-pointer'
                        onMouseDown={(e) => {
                            preventNavigation(e);
                            handleEditMouseDown();
                        }}
                        onClick={(e) => {
                            preventNavigation(e);
                            handleEditClick();
                        }}
                    >
                        <svg
                            className='shrink-0 w-4 h-4'
                            width="12"
                            height="12"
                            viewBox="0 0 12 12"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <path
                                fillRule="evenodd"
                                clipRule="evenodd"
                                d="M7.05017 1.19539C7.41675 0.836137 7.9103 0.636082 8.42356 0.638697C8.93682 0.641313 9.4283 0.846387 9.7912 1.20935C10.1541 1.57232 10.3591 2.06384 10.3616 2.5771C10.3641 3.09036 10.164 3.58387 9.80467 3.95039L6.00767 7.74739C5.79367 7.96139 5.66267 8.09239 5.51767 8.20589C5.34596 8.33965 5.1602 8.45432 4.96367 8.54789C4.79667 8.62739 4.62117 8.68588 4.33417 8.78138L2.99817 9.22688L2.67717 9.33388C2.53635 9.38093 2.3852 9.38781 2.24069 9.35374C2.09617 9.31968 1.96401 9.24602 1.85902 9.14103C1.75403 9.03605 1.68038 8.90388 1.64631 8.75937C1.61225 8.61486 1.61913 8.46371 1.66617 8.32289L2.21867 6.66588C2.31417 6.37889 2.37267 6.20339 2.45217 6.03639C2.54592 5.84001 2.66077 5.65442 2.79467 5.48288C2.90817 5.33739 3.03867 5.20639 3.25267 4.99289L7.05017 1.19539ZM2.98017 8.44239L2.55817 8.01938L2.92217 6.92689C3.02817 6.60889 3.07217 6.47939 3.12917 6.35939C3.19984 6.21172 3.28534 6.07339 3.38567 5.94439C3.46767 5.83939 3.56367 5.74239 3.80067 5.50489L6.74617 2.55989C6.89922 2.94226 7.12874 3.28935 7.42067 3.57989C7.71125 3.87163 8.05834 4.10098 8.44067 4.25389L5.49517 7.19888C5.25767 7.43639 5.16117 7.53238 5.05617 7.61388C4.92684 7.71455 4.7885 7.80022 4.64117 7.87088C4.52117 7.92789 4.39117 7.97189 4.07317 8.07789L2.98017 8.44239ZM9.03817 3.65589C8.96113 3.63889 8.88517 3.61735 8.81067 3.59139C8.48641 3.47869 8.19224 3.29329 7.95067 3.04939C7.70731 2.80738 7.522 2.51334 7.40867 2.18939C7.38253 2.1149 7.36083 2.03894 7.34367 1.96189L7.58017 1.72589C7.80605 1.5073 8.10879 1.38624 8.4231 1.38882C8.73742 1.3914 9.03813 1.5174 9.26039 1.73966C9.48265 1.96193 9.60866 2.26264 9.61124 2.57695C9.61381 2.89127 9.49276 3.19401 9.27417 3.41989L9.03817 3.65589ZM1.62517 10.9999C1.62517 10.9004 1.66468 10.805 1.73501 10.7347C1.80533 10.6644 1.90071 10.6249 2.00017 10.6249H10.0002V11.3749H2.00017C1.90071 11.3749 1.80533 11.3354 1.73501 11.265C1.66468 11.1947 1.62517 11.0993 1.62517 10.9999Z"
                                fill={isEditing ? "#027FBF" : "#7F7F7F"}
                            />
                        </svg>
                    </div>
                </div>

                {/* Body */}
                <div className="pr-2 bg-[#E5EAF0] rounded-b-[8px] py-1 border-t 3xl:border-t-2 border-dashed border-black/15">
                    <p className="text-[13px] text-[#3A3A3C] mb-1 leading-relaxed line-clamp-1">{card.lastMessagePreview}</p>
                    <p className="text-[11px] text-[#68686A]/60 -mt-0.5">{card.lastMessageTime}</p>
                </div>
            </div>
        </Link>
    );
};

export default Card;