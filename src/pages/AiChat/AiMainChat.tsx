import { motion, } from "framer-motion";
import ChatContainer from '../../components/chat/chat/ChatContainer'
import { useAppDispatch, useAppSelector } from "../../utils/redux/hook/hooks";
import { setChatRatePopup, setRateThreadid } from "../../utils/redux/slices/chatRateSlice";
import AiLayout from "../../layouts/AiLayout";
import { selectIsLoading, selectMessages, selectThreadId, sendMessage, setInitialMessages } from "../../components/chat/Redux/chatSlice";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useParams } from "react-router";
import axiosInstance from "../../utils/axios/axsionInstance";

export default function AiMainChat() {
    const [message, setMessage] = useState("");
    const { i18n, t } = useTranslation();
    const { id } = useParams();

    const [data, setData] = useState<any>(null);
    // Redux state
    const dispatch = useAppDispatch();
    const isRate = useAppSelector(state => state.rateChat.chatRate)
    const status = useAppSelector(state => state.rateChat.status)
    const messages = useAppSelector(selectMessages);
    const threadId = useAppSelector(selectThreadId);
    const loading = useAppSelector(selectIsLoading)
    const handleSubmit = async () => {
        const payload = {
            message,
            locale: i18n.language,
            threadId: id || threadId,
        };

        try {
            await dispatch(sendMessage(payload)).unwrap();
            setMessage("");
        } catch (err) {
            console.error("Failed to send message:", err);
        }
    };

    useEffect(() => {
        if (id) {
            axiosInstance.post(`/${import.meta.env.VITE_API_APP_TYPE}/${import.meta.env.VITE_API_VERSION}/ai-search/chat/history`, {
                thread_id: id
            }).then((response) => {
                setData(response?.data?.data);
                dispatch(setInitialMessages({
                    messages: response.data.data.ai_chat_messages,
                    threadId: id,
                    chatId: response.data.data.id,
                }));
            }).catch((error) => {
                console.error("Failed to fetch old chat history:", error);
            })
        }
    }, [id])
    useEffect(() => {
        if (!isRate) {
            if (status === 'completed') {
                if (id === data?.thread_id) {
                    setData((prevData: any) => ({
                        ...prevData,
                        status: 'completed'
                    }));
                }
            }
        }
    }, [isRate])
    return (
        <AiLayout >
            <div className="
                    max-w-[98%] md:max-w-full lg:w-[976px] 3xl:w-[1500px]
                    mt-14 xl:mt-10
                    bg-linear-to-b from-[#FFFFFF] to-[#FFFFFF]/30
                    border border-[#CBD5E1]
                    backdrop-blur-[34px]
                    relative
                    flex flex-col
                    flex-1
                    min-h-0
                    overflow-hidden 
                    z-10
                    rounded-[14px]
                    2xl:ms-7
                    p-[10px]
                ">
                <img className="w-full h-[150px] md:h-[238px] absolute top-0 left-0" alt="top bg" src="/images/chat/topChat.png" />
                <div className="h-10 shrink-0 md:h-[66px] w-full relative z-2 bg-linear-to-r from-[#FF743C] to-[#0280BF] rounded-[14px] flex row items-center justify-between px-3 md:px-6">
                    <span className="text-[14px] md:text-[16px] font-medium text-white">{data?.customName || data?.initialQuery || t("chat.newConversation")}</span>
                    {data?.status !== "completed" && <button onClick={() => {
                        dispatch(setChatRatePopup(true))
                        dispatch(setRateThreadid(id || threadId));
                    }} className="h-7 md:h-[34px] px-3 flex flex-row items-center justify-center gap-1 rounded-[10px] bg-[#FFDF1D]/30">
                        <svg className="w-4 md:w-6 h-4 md:h-6" width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M11.9999 18.9542L7.31288 21.4182C6.30289 21.9492 5.12288 21.0922 5.31488 19.9672L6.20988 14.7472L2.41788 11.0492C1.59988 10.2532 2.05088 8.86516 3.17988 8.69916L8.42188 7.93916L10.7649 3.18916C11.2699 2.16416 12.7289 2.16416 13.2349 3.18916L15.5779 7.93916L20.8199 8.69916C21.9489 8.86416 22.3999 10.2512 21.5829 11.0492L17.7899 14.7472L18.6849 19.9672C18.8769 21.0922 17.6969 21.9502 16.6869 21.4182L11.9999 18.9542Z" fill="url(#paint0_linear_124_2528)" />
                            <defs>
                                <linearGradient id="paint0_linear_124_2528" x1="11.9999" y1="2.42016" x2="11.9999" y2="21.5802" gradientUnits="userSpaceOnUse">
                                    <stop stopColor="#FFE61C" />
                                    <stop offset="1" stopColor="#FFA929" />
                                </linearGradient>
                            </defs>
                        </svg>
                        <span className="text-[14px] md:text-[16px] font-medium text-white">{t("chat.rateConversation")}</span>
                    </button>}
                </div>
                <ChatContainer key={messages.length} messages={messages} />
                {data?.status !== "completed"
                    && <motion.div
                        key="input"
                        initial={{ opacity: 0, y: 20, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -20, scale: 0.95 }}
                        transition={{
                            duration: 0.3,
                            ease: [0.4, 0, 0.2, 1]
                        }}
                        className="w-full h-[52px] rounded-full bg-white border border-[#DCDCDC] mt-[22px] p-1.5 flex flex-row items-center"
                    >
                        <input
                            onChange={(e) => setMessage(e.target.value)}
                            value={message}
                            onKeyDown={(e) => {
                                if (e.key === "Enter") {
                                    handleSubmit();
                                }
                            }}
                            disabled={loading}
                            autoComplete="off"
                            placeholder={t("chat.inputPlaceholder")}
                            className={`w-full  outline-0 border-0 h-full text-[#475569] ms-[10px] ${loading ? "pointer-events-none" : ""}`}
                            type="text"
                            name="message"
                        />
                        {/* <motion.button
                        // onClick={() => setIsRecording(false)}
                        type="button"
                        title="send voice"
                        className="shrink-0 w-10 h-10 rounded-full border border-[#CBD5E1] flex items-center justify-center"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <g clipPath="url(#clip0_124_1369)">
                                <path d="M17.2602 5.93992L17.0552 6.41159C17.0231 6.4884 16.9691 6.554 16.8998 6.60015C16.8306 6.6463 16.7492 6.67092 16.666 6.67092C16.5828 6.67092 16.5014 6.6463 16.4322 6.60015C16.3629 6.554 16.3089 6.4884 16.2768 6.41159L16.0718 5.93992C15.7114 5.10553 15.0513 4.43652 14.2218 4.06492L13.5893 3.78242C13.5126 3.74713 13.4476 3.69057 13.402 3.61945C13.3565 3.54833 13.3323 3.46564 13.3323 3.38117C13.3323 3.29671 13.3565 3.21402 13.402 3.1429C13.4476 3.07178 13.5126 3.01522 13.5893 2.97992L14.1868 2.71409C15.0372 2.33191 15.7086 1.63816 16.0627 0.775758L16.2743 0.266591C16.3053 0.187719 16.3593 0.120006 16.4293 0.0722786C16.4993 0.0245511 16.5821 -0.000976563 16.6668 -0.000976562C16.7516 -0.000976562 16.8343 0.0245511 16.9044 0.0722786C16.9744 0.120006 17.0284 0.187719 17.0593 0.266591L17.2702 0.774924C17.6239 1.63749 18.295 2.33154 19.1452 2.71409L19.7435 2.98076C19.82 3.01616 19.8848 3.07271 19.9302 3.14374C19.9756 3.21476 19.9997 3.2973 19.9997 3.38159C19.9997 3.46589 19.9756 3.54842 19.9302 3.61945C19.8848 3.69047 19.82 3.74702 19.7435 3.78242L19.1102 4.06409C18.2809 4.43606 17.6211 5.10536 17.261 5.93992M7.08268 4.99992H5.41601V14.9999H7.08268V4.99992ZM3.33268 8.33326H1.66602V11.6666H3.33268V8.33326ZM10.8327 1.66659H9.16601V18.3333H10.8327V1.66659ZM14.5827 6.66659H12.916V14.9999H14.5827V6.66659ZM18.3327 8.33326H16.666V11.6666H18.3327V8.33326Z" fill="#475569" />
                            </g>
                            <defs>
                                <clipPath id="clip0_124_1369">
                                    <rect width="20" height="20" fill="white" />
                                </clipPath>
                            </defs>
                        </svg>
                    </motion.button> */}
                        <button
                            onClick={handleSubmit}
                            disabled={loading}
                            type="button"
                            title="send message"
                            className={`px-4 h-full flex items-center justify-center bg-[#FF743C] rounded-full text-[14px] font-bold text-white shrink-0 ms-2 ${loading ? "opacity-50" : "hover:bg-[#e65c1b]"}`}
                        >
                            {t("chat.sendButton")}
                        </button>
                    </motion.div>
                }
            </div>
        </AiLayout >
    )
}
