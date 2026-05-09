import type { Middleware } from "@reduxjs/toolkit";
import {
  setConnectionState,
  setSocketId,
  setError,
  channelSubscribed,
  channelUnsubscribed,
  eventReceived,
  resetEchoState,
} from "./echoSlice";
import { createBearerAuthorizer, createEchoClient } from "../index";

// ─── Action Types ─────────────────────────────────────────────────────────────

export const ECHO_CONNECT = "echo/connect";
export const ECHO_DISCONNECT = "echo/disconnect";
export const ECHO_SUBSCRIBE = "echo/subscribeChannel";
export const ECHO_UNSUBSCRIBE = "echo/unsubscribeChannel";

// ─── Internal State ───────────────────────────────────────────────────────────

interface ChannelEntry {
  eventListeners: Map<string, Set<(eventName: string, data: unknown) => void>>;
  unsubscribe: () => void;
}

let echoClient: any | null = null;
let currentToken: string | null = null;
const channelRegistry = new Map<string, ChannelEntry>();

// ─── Helpers ──────────────────────────────────────────────────────────────────

function destroyClient(): void {
  try {
    channelRegistry.forEach((entry) => entry.unsubscribe());
    channelRegistry.clear();

    if (echoClient) {
      echoClient.leaveAll();

      const pusher = (echoClient?.echo?.connector as any)?.pusher;
      if (pusher) {
        pusher.unbind_all();
        pusher.connection.unbind_all();
        pusher.disconnect();
      }

      echoClient.echo.disconnect();
    }
  } catch (err) {
    console.error("[EchoMiddleware] Error during destroy:", err);
  } finally {
    echoClient = null;
    currentToken = null;
  }
}

// ─── Middleware ───────────────────────────────────────────────────────────────

export const echoMiddleware: Middleware = (store) => (next) => (action: any) => {
    const endpoint = import.meta.env.VITE_AUTH_ENDPOINT;

    // ─── CONNECT ───────────────────────────────────────────────────────────────
  if (action.type === ECHO_CONNECT) {
    const token: string = action.payload;

    if (!endpoint) {
      store.dispatch(setError("VITE_AUTH_ENDPOINT is not defined"));
      return next(action);
    }

    // Token changed → full reset
    if (echoClient && currentToken !== token) {
      console.warn("[EchoMiddleware] Token changed → reinitializing...");
      destroyClient();
      store.dispatch(resetEchoState());
    }

    // ✅ Don't create a new client if already exists
    if (echoClient) {
      console.warn("[EchoMiddleware] Client already exists — skipping");
      return next(action);
    }

    // if (!echoClient) 

      // ✅ Use createBearerAuthorizer for private channels
      const authorizer = createBearerAuthorizer(endpoint, token, {
        onDebug: (debug) => {
          console.log("[EchoMiddleware] 🔍 Auth Debug:", debug);
        },
      });

      console.log("[EchoMiddleware] Creating client with authorizer...");

      echoClient = createEchoClient({
        // ✅ Pass authorizer directly — resolveConfig will use customHandler
        authorizer,
      });

      currentToken = token;

      echoClient.onConnectionState({
        connecting: () => {
          console.log("[EchoMiddleware] Connecting...");
          store.dispatch(setConnectionState("connecting"));
        },
        connected: () => {
          const socketId = echoClient?.socketId ?? null;
          console.log("[EchoMiddleware] Connected ✅ socketId:", socketId);
          store.dispatch(setConnectionState("connected"));
          store.dispatch(setSocketId(socketId));
        },
        disconnected: () => {
          console.warn("[EchoMiddleware] Disconnected ⚠️");
          store.dispatch(setConnectionState("disconnected"));
          store.dispatch(setSocketId(null));
        },
        error: (err: unknown) => {
          console.error("[EchoMiddleware] Error ❌", err);
          store.dispatch(setConnectionState("disconnected"));
          store.dispatch(
            setError(err instanceof Error ? err.message : "Connection error")
          );
        },
      });

      // ✅ Check pusher state immediately after creation
      const pusher = (echoClient?.echo?.connector as any)?.pusher;
      console.log("[EchoMiddleware] Pusher instance:", pusher); // 🔍
      console.log("[EchoMiddleware] Pusher connection state:", pusher?.connection?.state); // 🔍

      if (pusher?.connection?.state === "connected") {
        store.dispatch(setConnectionState("connected"));
        store.dispatch(setSocketId(pusher.connection.socket_id ?? null));
      } else {
        store.dispatch(setConnectionState("connecting"));
      }
    // }
  }

  // ─── DISCONNECT ────────────────────────────────────────────────────────────
  if (action.type === ECHO_DISCONNECT) {
    destroyClient();
    store.dispatch(resetEchoState());
    console.log("[EchoMiddleware] Disconnected and state reset 🗑️");
  }

  // ─── SUBSCRIBE ─────────────────────────────────────────────────────────────
  if (action.type === ECHO_SUBSCRIBE) {
    const channelName: string = action.payload;

  if (!echoClient) {
    console.warn("[EchoMiddleware] No client — cannot subscribe");
    return next(action);
  }

  console.log("[EchoMiddleware] Subscribing to:", channelName); // 🔍
  console.log("[EchoMiddleware] Is private channel:", channelName.startsWith("private-")); // 🔍
    // Reuse existing channel
    if (!channelRegistry.has(channelName)) {
      const eventListeners = new Map<
        string,
        Set<(eventName: string, data: unknown) => void>
      >();

      echoClient.echo
        .private(channelName)
        .subscribed(() => {
          store.dispatch(channelSubscribed(channelName));
          console.log(`[EchoMiddleware] ✅ Subscribed to: ${channelName}`);
        })
        .error((err: unknown) => {
          store.dispatch(
            setError(
              `Channel error on ${channelName}: ${
                err instanceof Error ? err.message : String(err)
              }`
            )
          );
        })
        .listenToAll((eventName: string, data: unknown) => {
          // ✅ Dispatch to Redux — accessible anywhere
          store.dispatch(
            eventReceived({
              eventName,
              data,
              channelName,
              timestamp: Date.now(),
            })
          );

          // Fire local listeners if any
          eventListeners.get(eventName)?.forEach((cb) => cb(eventName, data));
          eventListeners.get("*")?.forEach((cb) => cb(eventName, data));
        });

      channelRegistry.set(channelName, {
        eventListeners,
        unsubscribe: () => {
          echoClient?.echo.leaveChannel(channelName);
          eventListeners.clear();
          channelRegistry.delete(channelName);
          store.dispatch(channelUnsubscribed(channelName));
          console.log(`[EchoMiddleware] Left channel: ${channelName}`);
        },
      });
    }
  }

  // ─── UNSUBSCRIBE ───────────────────────────────────────────────────────────
  if (action.type === ECHO_UNSUBSCRIBE) {
    const channelName: string = action.payload;
    const entry = channelRegistry.get(channelName);

    if (entry) {
      entry.unsubscribe();
    } else {
      console.warn(`[EchoMiddleware] Channel not found: ${channelName}`);
    }
  }

  return next(action);
};