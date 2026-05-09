// hooks/useChat.ts

import { useCallback } from "react";
import {
  selectMessages,
  selectStreamingContent,
  selectIsStreaming,
  selectIsLoading,
  selectError,
} from '../Redux/chatSlice';
import { useAppDispatch, useAppSelector } from "../../../utils/redux/hook/hooks";
import type { SubmitPayload } from "./chat.types";

interface UseChatReturn {
  messages: ReturnType<typeof selectMessages>;
  streamingContent: string;
  isStreaming: boolean;
  isLoading: boolean;
  error: string | null;

  // Actions
  sendMessage: (payload: SubmitPayload) => Promise<void>;
}

export const useChat = (): UseChatReturn => {
  const dispatch = useAppDispatch();

  // Selectors
  const messages = useAppSelector(selectMessages);
  const streamingContent = useAppSelector(selectStreamingContent);
  const isStreaming = useAppSelector(selectIsStreaming);
  const isLoading = useAppSelector(selectIsLoading);
  const error = useAppSelector(selectError);

  // Actions
  const sendMessage = useCallback(
    async (payload: SubmitPayload) => {
      // @ts-expect-error type missing
      await dispatch(sendMessage(payload));
    },
    [dispatch]
  );


  return {
    // State
    messages,
    streamingContent,
    isStreaming,
    isLoading,
    error,

    // Actions
    sendMessage,
  };
};