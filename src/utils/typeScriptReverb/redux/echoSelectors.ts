
// ─── Connection ───────────────────────────────────────────────────────────────

import type { RootState } from "../../redux/store";

export const selectIsConnected = (state: RootState) =>
  state.echo.isConnected;

export const selectConnectionState = (state: RootState) =>
  state.echo.connectionState;

export const selectSocketId = (state: RootState) =>
  state.echo.socketId;

// ─── Channels ─────────────────────────────────────────────────────────────────

export const selectIsSubscribed = (state: RootState) =>
  state.echo.isSubscribed;

export const selectSubscribedChannels = (state: RootState) =>
  state.echo.subscribedChannels;

export const selectIsChannelSubscribed = (channelName: string) =>
  (state: RootState) =>
    state.echo.subscribedChannels.includes(channelName);

// ─── Events ───────────────────────────────────────────────────────────────────

export const selectLastEvent = (state: RootState) =>
  state.echo.lastEvent;

export const selectLastEventByChannel = (channelName: string) =>
  (state: RootState) =>
    state.echo.lastEvent?.channelName === channelName
      ? state.echo.lastEvent
      : null;

export const selectLastEventByName = (eventName: string) =>
  (state: RootState) =>
    state.echo.lastEvent?.eventName === eventName
      ? state.echo.lastEvent
      : null;

// ─── Error ────────────────────────────────────────────────────────────────────

export const selectEchoError = (state: RootState) =>
  state.echo.error;