import type { Channel } from "laravel-echo";
import { resolveConfig } from "../config/index";
import { subscribe, type SubscribeOptions } from "../channels/index";
import type { ConfigOverrides, ResolvedConfig } from "../config/resolve";
import { createEcho, type EchoBootstrapOptions } from "./EchoBootstrap";

// ─── Types ───────────────────────────────────────────────────────────────────

export interface SubscriptionEntry {
  channel: Channel;
  unsubscribe: () => void;
}

export interface ConnectionStateCallbacks {
  connecting?: () => void;
  connected?: () => void;
  disconnected?: () => void;
  error?: (error: unknown) => void;
}

interface PusherConnection {
  socket_id: string;
  bind: (event: string, callback: () => void) => void;
}

interface PusherConnector {
  connection: PusherConnection;
}

interface EchoConnector {
  pusher: PusherConnector;
}

// ─── Class ───────────────────────────────────────────────────────────────────

/**
 * Echo client for Laravel broadcasting.
 */
export class EchoClient {
  private _config: ResolvedConfig;
  private _echo: any;
  private _subscriptions: Map<string, SubscriptionEntry>;

  /**
   * @param configOverrides - Override resolved config
   * @param options - { exposeOnWindow: boolean }
   */
  constructor(
    configOverrides: ConfigOverrides = {},
    options: EchoBootstrapOptions = {}
  ) {
    this._config = resolveConfig(configOverrides);
    this._echo = createEcho(
      this._config as any,
      options
    );
    this._subscriptions = new Map<string, SubscriptionEntry>();
  }

  /** Raw Echo instance */
  get echo(): any {
    return this._echo;
  }

  /** Socket ID when connected */
  get socketId(): string | null {
    return (
      (this._echo?.connector as EchoConnector)?.pusher?.connection
        ?.socket_id ?? null
    );
  }

  /**
   * Subscribe to a channel.
   *
   * @param channelName - Channel name (e.g. orders.1, test-channel)
   * @param options - Subscribe options
   * @returns { channel, unsubscribe }
   */
  subscribe(
    channelName: string,
    options: SubscribeOptions = {}
  ): SubscriptionEntry {
    const { channel, unsubscribe } = subscribe(
      this._echo,
      channelName,
      options
    );
    this._subscriptions.set(channelName, { channel, unsubscribe });
    return { channel, unsubscribe };
  }

  /**
   * Leave a specific channel.
   * @param channelName - Channel name to leave
   */
  leave(channelName: string): void {
    const sub = this._subscriptions.get(channelName);
    if (sub) {
      sub.unsubscribe();
      this._subscriptions.delete(channelName);
    } else {
      this._echo.leaveChannel(channelName);
    }
  }

  /**
   * Leave all subscribed channels.
   */
  leaveAll(): void {
    for (const [, { unsubscribe }] of this._subscriptions) {
      unsubscribe();
    }
    this._subscriptions.clear();
  }

  /**
   * Bind to connection state changes.
   *
   * @param callbacks - { connecting, connected, disconnected, error }
   */
  onConnectionState(callbacks: ConnectionStateCallbacks = {}): void {
    const pusher = (this._echo?.connector as EchoConnector)?.pusher;
    if (!pusher?.connection) return;

    if (callbacks.connecting) {
      pusher.connection.bind("connecting", callbacks.connecting);
    }
    if (callbacks.connected) {
      pusher.connection.bind("connected", callbacks.connected);
    }
    if (callbacks.disconnected) {
      pusher.connection.bind("disconnected", callbacks.disconnected);
    }
    if (callbacks.error) {
      pusher.connection.bind("error", callbacks.error as () => void);
    }
  }
}