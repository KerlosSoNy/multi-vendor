import { useEffect, useState } from "react"
import { useAppDispatch, useAppSelector } from "../../../utils/redux/hook/hooks"
import type { RootState } from "../../../utils/redux/store"
import { useSelector } from "react-redux"
import { HttpMethod, useApi } from "../../../utils/hooks/useApi"
import { sendMessage } from "../../../components/chat/Redux/chatSlice"
import { useTranslation } from "react-i18next"
import { useNavigate } from "react-router"

export function useAiChat() {
    const [message, setMessage] = useState("");
    const { i18n } = useTranslation();
    const [isLoading, setIsLoading] = useState(false);
    // Redux state
    const navigate = useNavigate();
    const dispatch = useAppDispatch();
    // Submit message handler
    const handleSubmit = async () => {
        setIsLoading(true);
        const payload = {
            message,
            locale: i18n.language,
            threadId: null,
            onThreadIdReceived: (threadId: any) => {
                navigate(`/ai-chat/${threadId}`);
            },
        };

        try {
            await dispatch(sendMessage(payload)).unwrap();
            setMessage("");
        } catch (err) {
            console.error("Failed to send message:", err);
        } finally {
            setIsLoading(false);
        }
    };

    // Selectors
    const Token = useSelector((state: RootState) => state?.tokenSlice.token)
    const isOpen = useAppSelector(state => state.rateChat.chatRate)

    const dispacth = useAppDispatch()

    const [isRecording, setIsRecording] = useState(false)

    const handleSend = (file: File) => {
        const formData = new FormData();
        formData.append('audio', file);
    };

    const handleRecordingComplete = (blob: Blob, url: string) => {
        console.log('Recording completed:', { blob, url });
    };

    const handleClose = () => {
        console.log('Recorder closed');
        setIsRecording(false);
    };

    const { fetchData, errors } = useApi({
        endPoint: 'ai-search/availability',
        method: HttpMethod.GET,
        fullResponse: true,
        withOutToast: true
    })

    useEffect(() => {
        if (Token && Token != "null") {
            fetchData()
        }
    }, [])

    return {
        errors,
        isRecording,
        setIsRecording,
        Token,
        dispacth,
        isOpen,
        handleSend,
        handleSubmit,
        message,
        setMessage,
        handleRecordingComplete,
        handleClose,
        isLoading
    }
}