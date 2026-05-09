import { AnimatePresence, motion, } from "framer-motion";
import AiLayout from "../../layouts/AiLayout";
import VoiceRecorder from "../../components/chat/voice/VoiceRecorder";
import { Link } from "react-router";
import { useAiChat } from "./hook/useAiChat";
import { useTranslation } from "react-i18next";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { setInitialMessages } from "../../components/chat/Redux/chatSlice";

export default function AiChat() {
    const {
        isRecording,
        Token,
        errors,
        handleSend,
        handleRecordingComplete,
        handleClose,
        handleSubmit,
        message,
        isLoading,
        setMessage,
    } = useAiChat()
    const { t } = useTranslation();
    const dispatch = useDispatch<any>();
    useEffect(() => {
        dispatch(setInitialMessages({ messages: [], threadId: null, chatId: null }))
    }, [])
    return (
        <AiLayout error={errors?.message}>
            <div className="w-[95%] md:w-[565px] lg:w-[630px] xl:w-[972px]  !my-auto  flex flex-col items-center  relative z-10 mb-[35px]">
                <div className="flex flex-col items-center">
                    <img src="/images/chat/robot.png" alt="Robot" className="-mb-5 w-[71px] md:w-[92px] lg:w-[105px] h-[55px] md:h-[72px] lg:h-[82px]" />
                    <img src="/images/chat/singleLines.png" alt="Robot" className="min-h-[70px] mb-6" />
                </div>
                <span className="gradient-text font-bold text-[14px]">{t("ai.poweredBy")}</span>
                <span className="text-[18px] md:text-[32px] text-center font-medium text-[#222222] mt-[13px] md:mt-[23px]">{t("ai.title")}</span>
                <span className="max-w-[332px] md:max-w-none text-[12px] md:text-[16px] text-center font-normal text-[#222222] mt-[14px]">{t("ai.description")}</span>
                <div className="relative w-full xl:w-[700px] mt-[18px] md:mt-[35px] min-h-[87px] md:min-h-[52px]">
                    <AnimatePresence mode="wait">
                        {(!isRecording && Token && +(errors?.code) !== 400) ? (
                            <motion.div
                                key="input"
                                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                exit={{ opacity: 0, y: -20, scale: 0.95 }}
                                transition={{
                                    duration: 0.3,
                                    ease: [0.4, 0, 0.2, 1]
                                }}
                                className="w-full h-[87px] md:h-[52px] gap-4 rounded-[12px] border border-[#DCDCDC] md:rounded-full bg-white p-1.5 flex flex-col md:flex-row items-center"
                            >
                                <input
                                    onChange={(e) => setMessage(e.target.value)}
                                    onKeyDown={(e) => {
                                        if (e.key === "Enter") {
                                            handleSubmit();
                                        }
                                    }}
                                    value={message}
                                    autoComplete="off"
                                    placeholder={t("ai.inputPlaceholder")}
                                    className="w-full  outline-0 border-0 h-full text-[#475569] ms-[10px] text-[12px] md:text-[14px]"
                                    type="text"
                                    name="message"
                                />
                                <div className="flex flex-row w-fit justify-end">
                                    {/* <motion.button
                                        onClick={() => setIsRecording(true)}
                                        type="button"
                                        title="send voice"
                                        className="shrink-0  w-9 md:w-10 h-9 md:h-10 rounded-full border border-[#CBD5E1] flex items-center justify-center"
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
                                        type="button"
                                        onClick={handleSubmit}
                                        disabled={isLoading}
                                        title="send message"
                                        className={`px-4 h-9 md:h-[40px] flex items-center justify-center rounded-full text-[14px] font-bold text-white shrink-0 ms-2 ${isLoading ? "!cursor-not-allowed bg-[#FF743C]/30" : "bg-[#FF743C] "}`}
                                    >
                                        {isLoading && <div className="w-5 h-5 border-4 border-white border-t-transparent rounded-full animate-spin "></div>}
                                        {!isLoading && t("ai.sendButton")}
                                    </button>
                                </div>
                            </motion.div>
                        ) : Token && Token !== "null" && +(errors?.code) !== 400 ? (
                            <motion.div
                                key="recorder"
                                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                exit={{ opacity: 0, y: -20, scale: 0.95 }}
                                transition={{
                                    duration: 0.3,
                                    ease: [0.4, 0, 0.2, 1]
                                }}
                                className="w-full"
                            >
                                <VoiceRecorder
                                    onSend={handleSend}
                                    onRecordingComplete={handleRecordingComplete}
                                    onClose={handleClose}
                                />
                            </motion.div>
                        ) : +(errors?.code) !== 400 ? <motion.div
                            key=""
                            initial={{ opacity: 0, y: 20, scale: 0.95 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: -20, scale: 0.95 }}
                            transition={{
                                duration: 0.3,
                                ease: [0.4, 0, 0.2, 1]
                            }}
                            className="w-full text-center font-medium text-[16px] flex items-center justify-center"
                        >
                            <Link to="/login" className="rounded-full text-white border border-white/30 px-4 h-11 flex items-center w-fit bg-gradient-to-l from-main-color/50 to-second-color/50 backdrop-blur-2xl gap-2">
                                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M10.0003 8.33334C11.8413 8.33334 13.3337 6.84095 13.3337 5C13.3337 3.15906 11.8413 1.66667 10.0003 1.66667C8.15938 1.66667 6.66699 3.15906 6.66699 5C6.66699 6.84095 8.15938 8.33334 10.0003 8.33334Z" fill="#fff" />
                                    <path d="M16.6663 14.5833C16.6663 16.6542 16.6663 18.3333 9.99967 18.3333C3.33301 18.3333 3.33301 16.6542 3.33301 14.5833C3.33301 12.5125 6.31801 10.8333 9.99967 10.8333C13.6813 10.8333 16.6663 12.5125 16.6663 14.5833Z" fill="#fff" />
                                </svg>
                                <span>{t("auth.loginRequired")}</span>
                            </Link>
                        </motion.div> :
                            <motion.div
                                key=""
                                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                exit={{ opacity: 0, y: -20, scale: 0.95 }}
                                transition={{
                                    duration: 0.3,
                                    ease: [0.4, 0, 0.2, 1]
                                }}
                                className="w-full text-center font-medium text-[16px] flex items-center justify-center"
                            >
                                <span className="rounded-full text-white border border-white/30 px-4 h-11 flex items-center w-fit bg-gradient-to-l from-red-400/50 to-red-500/50 backdrop-blur-2xl gap-2">
                                    <span>{errors?.message}</span>
                                </span>
                            </motion.div>
                        }
                    </AnimatePresence>
                </div>
            </div>
        </AiLayout>
    );
}