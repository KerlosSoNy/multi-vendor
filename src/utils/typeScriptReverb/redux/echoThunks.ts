import type { AppDispatch } from "../../redux/store";
import {
  ECHO_CONNECT,
  ECHO_DISCONNECT,
  ECHO_SUBSCRIBE,
  ECHO_UNSUBSCRIBE,
} from "./echoMiddleware";

// ─── Connect ──────────────────────────────────────────────────────────────────

export const connectEcho = (token: string) => (dispatch: AppDispatch) => {
  dispatch({ type: ECHO_CONNECT, payload: token });
};

// ─── Disconnect ───────────────────────────────────────────────────────────────

export const disconnectEcho = () => (dispatch: AppDispatch) => {
  dispatch({ type: ECHO_DISCONNECT });
};

// ─── Subscribe to Channel ─────────────────────────────────────────────────────

export const subscribeToChannel =
  (channelName: string) => (dispatch: AppDispatch) => {
    dispatch({ type: ECHO_SUBSCRIBE, payload: channelName });
  };

// ─── Unsubscribe from Channel ─────────────────────────────────────────────────

export const unsubscribeFromChannel =
  (channelName: string) => (dispatch: AppDispatch) => {
    dispatch({ type: ECHO_UNSUBSCRIBE, payload: channelName });
  };