
export interface MessageContent {
  content: string;
  role: "user" | "assistant";
}

export interface ChatMessage {
  id: string;
  answer: MessageContent | null;
  question: MessageContent;
}

export interface ThreadStatus {
  status: string;
  isLoading: boolean;
  isFinished: boolean;
  error: string | null;
}

export interface ChatState {
  messages: ChatMessage[];
  currentMessageId: string | null;
  threadId: string | null;
  threadStatus: ThreadStatus;
  streamingContent: string;
  isStreaming: boolean;
}

export interface SubmitPayload {
  message: string;
  // images: File[];
  // audioFile: File | null;
  materialId?: string | null;
  threadId?: string;
}

export const StreamEventType = {
  CREATED: "THREAD_CREATED",
  QUEUED: "THREAD_QUEUED",
  IN_PROGRESS: "THREAD_IN_PROGRESS",
  CONNECTING: "THREAD_CONNECTING",
  STARTED: "THREAD_STARTED",
  MESSAGE_DELTA: "THREAD_MESSAGE_DELTA",
  MESSAGE_CREATED: "THREAD_MESSAGE_CREATED",
  COMPLETED: "THREAD_COMPLETED",
  FAILED: "THREAD_FAILED",
} as const;

export type StreamEventType = (typeof StreamEventType)[keyof typeof StreamEventType];

export interface StreamEvent {
  key:  StreamEventType;
  status?: string;
  chunk?: string;
  done?: boolean;
  error?: string;
}