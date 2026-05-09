// ─── Types ───────────────────────────────────────────────────────────────────

export type BroadcasterType = "reverb" | "pusher";

export interface ReverbDefaults {
  host: string;
  port: number;
  wssPort: number;
  scheme: string;
}

export interface PusherDefaults {
  cluster: string;
}

export interface AuthDefaults {
  endpoint: string;
  baseUrl: string;
  headers: Record<string, string>;
  credentials: string;
}

export interface DefaultsConfig {
  broadcaster: BroadcasterType;
  key: string;
  forceTLS: boolean;
  enabledTransports: string[];
  reverb: ReverbDefaults;
  pusher: PusherDefaults;
  auth: AuthDefaults;
}

// ─── Defaults ────────────────────────────────────────────────────────────────

export const DEFAULTS: DefaultsConfig = {
  broadcaster: "reverb",
  key: "",
  forceTLS: false,
  enabledTransports: ["ws", "wss"],

  reverb: {
    host: "localhost",
    port: 80,
    wssPort: 443,
    scheme: "http",
  },

  pusher: {
    cluster: "mt1",
  },

  auth: {
    endpoint: "/broadcasting/auth",
    baseUrl: "",
    headers: {},
    credentials: "include",
  },
};