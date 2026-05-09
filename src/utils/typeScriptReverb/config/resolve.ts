import type { AuthConfig, BuildAuthConfigOptions } from "../auth/BroadcastingAuth";
import { DEFAULTS } from "./defaults";

// ─── Types ───────────────────────────────────────────────────────────────────

export interface ResolvedAuthOptions {
  headers: Record<string, string>;
  credentials: string;
}

export interface ResolvedConfig {
  broadcaster: string;
  key: string;
  forceTLS: boolean;
  enabledTransports: string[];
  wsHost?: string;
  wsPort?: number;
  wssPort?: number;
  cluster?: string;
  authEndpoint?: string;
  auth?: ResolvedAuthOptions;
  channelAuthorization?: {
    customHandler?: unknown;
  };
}

export interface ConfigOverrides {
  broadcaster?: string;
  key?: string;
  scheme?: string;
  forceTLS?: boolean;
  enabledTransports?: string[];
  wsHost?: string;
  wsPort?: number;
  wssPort?: number;
  cluster?: string;
  baseUrl?: string;
  auth?: string | BuildAuthConfigOptions | ResolvedAuthOptions & { endpoint?: string; authEndpoint?: string };
  authEndpoint?: string;
  authorizer?: unknown;
}

// ─── ENV ─────────────────────────────────────────────────────────────────────

const ENV: Record<string, string | undefined> =
  typeof import.meta !== "undefined" && import.meta.env
    ? (import.meta.env as Record<string, string | undefined>)
    : {};

// ─── Functions ────────────────────────────────────────────────────────────────

export function resolveConfig(overrides: ConfigOverrides = {}): ResolvedConfig {
  const broadcaster =
    overrides.broadcaster ?? ENV.VITE_BROADCASTER ?? DEFAULTS.broadcaster;
  const key =
    overrides.key ??
    ENV.VITE_REVERB_APP_KEY ??
    ENV.VITE_PUSHER_APP_KEY ??
    DEFAULTS.key;
  const scheme =
    overrides.scheme ?? ENV.VITE_REVERB_SCHEME ?? DEFAULTS.reverb.scheme;
  const forceTLS = overrides.forceTLS ?? scheme === "https";

  const config: ResolvedConfig = {
    broadcaster,
    key,
    forceTLS,
    enabledTransports: overrides.enabledTransports ?? DEFAULTS.enabledTransports,
  };

  if (broadcaster === "reverb") {
    config.wsHost =
      overrides.wsHost ?? ENV.VITE_REVERB_HOST ?? DEFAULTS.reverb.host;
    config.wsPort = Number(
      overrides.wsPort ?? ENV.VITE_REVERB_PORT ?? DEFAULTS.reverb.port
    );
    config.wssPort = Number(
      overrides.wssPort ?? ENV.VITE_REVERB_PORT ?? DEFAULTS.reverb.wssPort
    );
  } else if (broadcaster === "pusher") {
    config.cluster =
      overrides.cluster ??
      ENV.VITE_PUSHER_APP_CLUSTER ??
      DEFAULTS.pusher.cluster;
  }

  const authConfig = resolveAuthConfig(overrides, ENV);
  Object.assign(config, authConfig);

  if (overrides.authorizer) {
    config.channelAuthorization = {
      ...config.channelAuthorization,
      customHandler: overrides.authorizer,
    };
    delete config.authEndpoint;
    delete config.auth;
  }

  return config;
}

function resolveAuthConfig(
  overrides: ConfigOverrides,
  env: Record<string, string | undefined>
): Partial<ResolvedConfig> {
  const baseUrl = overrides.baseUrl ?? env.VITE_APP_URL ?? "";
  const defaultEndpoint = DEFAULTS.auth.endpoint;

  if (overrides.authEndpoint && overrides.auth) {
    return {
      authEndpoint: overrides.authEndpoint,
      auth: overrides.auth as ResolvedAuthOptions,
    };
  }

  const auth = overrides.auth ?? overrides.authEndpoint;
  const envEndpoint = env.VITE_AUTH_ENDPOINT;

  if (
    auth &&
    typeof auth === "object" &&
    "authEndpoint" in auth &&
    "auth" in auth
  ) {
    return {
      authEndpoint: (auth as AuthConfig).authEndpoint,
      auth: (auth as AuthConfig).auth as ResolvedAuthOptions,
    };
  }

  let authEndpoint: string;
  const authOptions: ResolvedAuthOptions = {
    headers: { ...DEFAULTS.auth.headers },
    credentials: DEFAULTS.auth.credentials,
  };

  if (!auth) {
    authEndpoint =
      envEndpoint ??
      (baseUrl
        ? `${baseUrl.replace(/\/$/, "")}${defaultEndpoint}`
        : defaultEndpoint);
  } else if (typeof auth === "string") {
    authEndpoint = auth.startsWith("http")
      ? auth
      : baseUrl
      ? `${baseUrl.replace(/\/$/, "")}${auth}`
      : auth;
  } else {
    const authObj = auth as ResolvedAuthOptions & {
      endpoint?: string;
      authEndpoint?: string;
    };
    authEndpoint =
      authObj.endpoint ??
      authObj.authEndpoint ??
      envEndpoint ??
      defaultEndpoint;

    const headers =
      (auth as AuthConfig).auth?.headers ??
      (authObj as any).headers as Record<string, string> | undefined;
    const credentials =
      (auth as AuthConfig).auth?.credentials ?? authObj.credentials;

    if (headers) authOptions.headers = { ...authOptions.headers, ...headers };
    if (credentials) authOptions.credentials = credentials;
  }

  return { authEndpoint, auth: authOptions };
}