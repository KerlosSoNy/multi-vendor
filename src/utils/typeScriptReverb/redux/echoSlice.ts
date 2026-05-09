import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

// ─── Types ───────────────────────────────────────────────────────────────────

type ConnectionState = "idle" | "connecting" | "connected" | "disconnected";

interface EchoEvent {
  eventName: string;
  data: unknown;
  channelName: string;
  timestamp: number;
}

interface EchoState {
  connectionState: ConnectionState;
  isConnected: boolean;
  isSubscribed: boolean;
  socketId: string | null;
  lastEvent: EchoEvent | null;
  subscribedChannels: string[];
  error: string | null;
}

// ─── Initial State ────────────────────────────────────────────────────────────

const initialState: EchoState = {
  connectionState: "idle",
  isConnected: false,
  isSubscribed: false,
  socketId: null,
  lastEvent: null,
  subscribedChannels: [],
  error: null,
};

// ─── Slice ────────────────────────────────────────────────────────────────────

const echoSlice = createSlice({
  name: "echo",
  initialState,
  reducers: {
    setConnectionState(state, action: PayloadAction<ConnectionState>) {
      state.connectionState = action.payload;
      state.isConnected = action.payload === "connected";
      if (action.payload !== "connected") {
        state.socketId = null;
      }
    },
    setSocketId(state, action: PayloadAction<string | null>) {
      state.socketId = action.payload;
    },
    setError(state, action: PayloadAction<string | null>) {
      state.error = action.payload;
    },
    channelSubscribed(state, action: PayloadAction<string>) {
      if (!state.subscribedChannels.includes(action.payload)) {
        state.subscribedChannels.push(action.payload);
      }
      state.isSubscribed = true;
    },
    channelUnsubscribed(state, action: PayloadAction<string>) {
      state.subscribedChannels = state.subscribedChannels.filter(
        (ch) => ch !== action.payload
      );
      state.isSubscribed = state.subscribedChannels.length > 0;
    },
    eventReceived(state, action: PayloadAction<EchoEvent>) {
      state.lastEvent = action.payload;
    },
    resetEchoState() {
      return initialState;
    },
  },
});

export const {
  setConnectionState,
  setSocketId,
  setError,
  channelSubscribed,
  channelUnsubscribed,
  eventReceived,
  resetEchoState,
} = echoSlice.actions;

export default echoSlice.reducer;