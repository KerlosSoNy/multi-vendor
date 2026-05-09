import { createSlice, createAsyncThunk, type PayloadAction } from "@reduxjs/toolkit";
import { getDecryptedToken } from "../../../utils/functions/bufferedEncryptedToken";

// ============ Types ============
interface ExtractedProduct {
  id: number;
  name: string;
  nameAr?: string;
  price: number;
  currency: string;
  description: string;
  size?: string;
  type?: string;
  category?: string;
}

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  created_at_date?: string;
  created_at_time?: string;
  products_count?: number;
 suggested_products?: ExtractedProduct[]; // 👈 Now uses our extracted products
  extracted_products?: ExtractedProduct[]; }

// API response message format (what you receive from outside)
interface ApiMessage {
  role: "user" | "assistant";
  content: string;
  created_at_date?: string;
  created_at_time?: string;
  products_count?: number;
  suggested_products?: any[];
}

interface ChatState {
  messages: Message[];
  streamingContent: string;
  streamingStatus: string;
  isStreaming: boolean;
  isLoading: boolean;
  error: string | null;
  threadId: string | null;
  chatId: number | null;
}

interface SubmitPayload {
  message: string;
  locale?: string;
  threadId?: string | null;
  onThreadIdReceived?: (threadId: string) => void;
}

// 👇 NEW: Payload for setting initial messages
interface SetInitialMessagesPayload {
  messages: ApiMessage[];
  threadId?: string | null;
  chatId?: number | null;
}

interface StreamEvent {
  done: boolean;
  type: string;
  status?: string;
  thread_id?: string;
  chat_id?: number;
  content?: string;
  chunk?: string;
  text?: string;
  message?: string;
  error?: string;

  results?: any[];
  results_count?: number;
}

// ============ Initial State ============
const initialState: ChatState = {
  messages: [],
  streamingContent: "",
  streamingStatus: "",
  isStreaming: false,
  isLoading: false,
  error: null,
  threadId: null,
  chatId: null,
};

// ============ Helper Functions ============
const generateMessageId = (): string =>
  `msg-${Date.now()}-${Math.random().toString(36).slice(2)}`;

// 👇 Convert API message to our format
const convertApiMessage = (apiMsg: ApiMessage, index: number): Message => ({
  id: `msg-history-${index}-${Date.now()}`,
  role: apiMsg.role,
  content: apiMsg.content,
  created_at_date: apiMsg.created_at_date,
  created_at_time: apiMsg.created_at_time,
  products_count: apiMsg.products_count,
  suggested_products: apiMsg.suggested_products,
});

let abortController: AbortController | null = null;

// ============ Async Thunks ============
export const sendMessage = createAsyncThunk<
  {
    content: string;
    threadId: string | null;
    chatId: number | null;
    suggested_products?: ExtractedProduct[];
    productsCount?: number;
  },
  SubmitPayload,
  { rejectValue: string; state: { chat: ChatState } }
>("chat/sendMessage", async (payload, { dispatch, getState, rejectWithValue }) => {
  const { message, locale = "en", onThreadIdReceived } = payload;

  if (!message.trim()) {
    return rejectWithValue("Please type something");
  }

  if (abortController) {
    abortController.abort();
  }
  abortController = new AbortController();

  dispatch(chatSlice.actions.addMessage({
    id: generateMessageId(),
    role: "user",
    content: message.trim(),
    created_at_date: new Date().toISOString().split('T')[0],
    created_at_time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }).toLowerCase(),
  }));

  const existingThreadId = payload.threadId || getState().chat.threadId;

  const formData = new FormData();
  formData.append("message", message.trim());
  if(payload.threadId !== null){
    formData.append("thread_id", existingThreadId || "");
  }

  let accumulatedContent = "";
  let threadId: string | null = null;
  let chatId: number | null = null;
  let hasNavigated = false;
  let extractedProducts: ExtractedProduct[] = [];
  let productsCount = 0;
  const token = await getDecryptedToken();

  try {
    const response = await fetch(
      `${import.meta.env.VITE_BASE_URL}/api/${import.meta.env.VITE_API_APP_TYPE}/${import.meta.env.VITE_API_VERSION}/ai-search/chat`,
      {
        method: "POST",
        body: formData,
        headers: {
          "Accept-Language": locale,
          "X-Api-Key": import.meta.env.VITE_API_KEY,
          "Platform-Api-Key": import.meta.env.VITE_PLATFORM_API_KEY,
          Authorization: `Bearer ${token || ""}`,
          Accept: "application/json",
        },
        signal: abortController.signal,
      }
    );

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const reader = response.body?.getReader();
    if (!reader) {
      throw new Error("Response body is not readable");
    }

    dispatch(chatSlice.actions.startStreaming());

    const decoder = new TextDecoder();
    let buffer = "";

    while (true) {
      const { value, done } = await reader.read();

      if (done) break;

      const chunk = decoder.decode(value, { stream: true });
      buffer += chunk;

      const lines = buffer.split("\n");
      buffer = lines.pop() || "";

      for (const line of lines) {
        const trimmedLine = line.trim();
        if (!trimmedLine) continue;

        const jsonStr = trimmedLine.startsWith("data:")
          ? trimmedLine.slice(5).trim()
          : trimmedLine;

        if (!jsonStr) continue;

        try {
          const event: StreamEvent = JSON.parse(jsonStr);

          if (event.thread_id && !hasNavigated) {
            threadId = event.thread_id;
            dispatch(chatSlice.actions.setThreadId(event.thread_id));

            if (onThreadIdReceived) {
              onThreadIdReceived(event.thread_id);
              hasNavigated = true;
            }
          }

          if (event.chat_id) {
            chatId = event.chat_id;
            dispatch(chatSlice.actions.setChatId(event.chat_id));
          }

          switch (event.type) {
            case "status":
              dispatch(chatSlice.actions.setStreamingStatus(event.status || ""));
              break;

            case "content":
            case "message":
            case "delta":
            case "chunk": {
              const textContent = event.content || event.chunk || event.text || event.message || "";
              if (textContent) {
                accumulatedContent += textContent;
                dispatch(chatSlice.actions.appendStreamContent(textContent));
              }
              break;
            }
            case "complete": {
              if (event.results?.length) {
                extractedProducts = event.results;
                productsCount = event.results.length;
              }
              break;
}
            case "error":
              throw new Error(event.error || "Stream error");
          }
        } catch (parseError) {
          console.warn("⚠️ Failed to parse line:", jsonStr, parseError);
        }
      }
    }
    return {
    content: accumulatedContent,
    threadId,
    chatId,
    suggested_products:extractedProducts,
    productsCount,
};
  } catch (error) {
    if ((error as Error).name === "AbortError") {
      return { content: accumulatedContent, threadId, chatId };
    }
    return rejectWithValue((error as Error).message);
  } finally {
    abortController = null;
  }
});

export const mapResultToExtractedProduct = (item: any): ExtractedProduct => ({
  id: item.product_id,
  name: item.product_name,
  price: item.price,
  currency: item.currency,
  description: item.description,
  category: item.category,
});

export const cancelStream = createAsyncThunk("chat/cancelStream", async (_, { dispatch }) => {
  if (abortController) {
    abortController.abort();
    abortController = null;
  }
  dispatch(chatSlice.actions.finishStreaming());
});

// ============ Slice ============
const chatSlice = createSlice({
  name: "chat",
  initialState,
  reducers: {
    setInitialMessages: (state, action: PayloadAction<SetInitialMessagesPayload>) => {
      const { messages, threadId, chatId } = action.payload;

      // Convert API messages to our format
      state.messages = messages.map((msg, index) => convertApiMessage(msg, index));

      // Set threadId if provided
      if (threadId) {
        state.threadId = threadId;
      }

      // Set chatId if provided
      if (chatId) {
        state.chatId = chatId;
      }

    },

    addMessage: (state, action: PayloadAction<Message>) => {
      state.messages.push(action.payload);
    },

    setThreadId: (state, action: PayloadAction<string>) => {
      state.threadId = action.payload;
    },

    setChatId: (state, action: PayloadAction<number>) => {
      state.chatId = action.payload;
    },

    startStreaming: (state) => {
      state.isStreaming = true;
      state.streamingContent = "";
      state.streamingStatus = "";
    },

    setStreamingStatus: (state, action: PayloadAction<string>) => {
      state.streamingStatus = action.payload;
    },

    appendStreamContent: (state, action: PayloadAction<string>) => {
      state.streamingContent += action.payload;
    },

    finishStreaming: (state) => {
      if (state.streamingContent) {
        state.messages.push({
          id: generateMessageId(),
          role: "assistant",
          content: state.streamingContent,
          created_at_date: new Date().toISOString().split('T')[0],
          created_at_time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }).toLowerCase(),
        });
      }
      state.streamingContent = "";
      state.streamingStatus = "";
      state.isStreaming = false;
    },

    clearChat: () => initialState,
  },

  extraReducers: (builder) => {
    builder
      .addCase(sendMessage.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
.addCase(sendMessage.fulfilled, (state, action) => {
  state.isLoading = false;
  state.isStreaming = false;

  if (action.payload.threadId) {
    state.threadId = action.payload.threadId;
  }
  if (action.payload.chatId) {
    state.chatId = action.payload.chatId;
  }

  const assistantMessage = {
    id: generateMessageId(),
    role: "assistant" as const,
    content: state.streamingContent || action.payload.content || "",
    created_at_date: new Date().toISOString().split("T")[0],
    created_at_time: new Date()
      .toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" })
      .toLowerCase(),

    // ✅ ADD THESE TWO LINES
    products_count: action.payload.productsCount ?? 0,
    suggested_products: action.payload.suggested_products ?? [],
  };

  state.messages.push(assistantMessage);

  state.streamingContent = "";
  state.streamingStatus = "";
})
      .addCase(sendMessage.rejected, (state, action) => {
        state.isLoading = false;
        state.isStreaming = false;
        state.error = action.payload || "Something went wrong";
        state.streamingStatus = "";
      });
  },
});

// ============ Exports ============
export const {
  addMessage,
  setInitialMessages,
  setThreadId,
  setChatId,
  clearChat,
} = chatSlice.actions;

export default chatSlice.reducer;

// ============ Selectors ============
export const selectMessages = (state: { chat: ChatState }) => state.chat.messages;
export const selectStreamingContent = (state: { chat: ChatState }) => state.chat.streamingContent;
export const selectStreamingStatus = (state: { chat: ChatState }) => state.chat.streamingStatus;
export const selectIsStreaming = (state: { chat: ChatState }) => state.chat.isStreaming;
export const selectIsLoading = (state: { chat: ChatState }) => state.chat.isLoading;
export const selectError = (state: { chat: ChatState }) => state.chat.error;
export const selectThreadId = (state: { chat: ChatState }) => state.chat.threadId;
export const selectChatId = (state: { chat: ChatState }) => state.chat.chatId;