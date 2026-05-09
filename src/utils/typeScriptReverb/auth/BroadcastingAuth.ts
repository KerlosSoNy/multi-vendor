// ─── Types ───────────────────────────────────────────────────────────────────

export type CredentialsMode = "include" | "same-origin" | "omit";

export interface BuildAuthConfigOptions {
  endpoint?: string;
  headers?: Record<string, string>;
  credentials?: CredentialsMode;
}

export interface AuthConfig {
  authEndpoint: string;
  auth: {
    headers: Record<string, string>;
    credentials: CredentialsMode;
  };
}

export interface AuthorizerOptions {
  socketId: string;
  channelName: string;
}

export interface ResponseData {
  status: number;
  statusText: string;
  body: string;
  parsed: unknown | null;
}

export interface DebugData {
  timestamp: string;
  request: {
    endpoint: string;
    method: string;
    channel_name: string;
    socket_id: string;
    headers: Record<string, string | undefined>;
  };
  response: ResponseData | { error: string } | null;
  success: boolean;
}

export interface CreateBearerAuthorizerOptions {
  headers?: Record<string, string>;
  onDebug?: (debug: DebugData) => void;
}

export type AuthorizerCallback = (error: Error | null, data: unknown) => void;
export type Authorizer = (
  options: AuthorizerOptions,
  callback: AuthorizerCallback
) => void;

// ─── Functions ────────────────────────────────────────────────────────────────

export function buildAuthConfig({
  endpoint,
  headers = {},
  credentials = "include",
}: BuildAuthConfigOptions = {}): AuthConfig {
  const authEndpoint = endpoint || "/broadcasting/auth";

  return {
    authEndpoint,
    auth: {
      headers: { ...headers },
      credentials,
    },
  };
}

export function withCsrfToken(
  endpoint: string,
  csrfToken: string
): AuthConfig {
  return buildAuthConfig({
    endpoint,
    headers: {
      "X-CSRF-TOKEN": csrfToken,
      Accept: "application/json",
    },
  });
}

export function withBearerToken(
  endpoint: string,
  token: string
): AuthConfig {
  return buildAuthConfig({
    endpoint,
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: "application/json",
    },
    credentials: "omit",
  });
}

export function createBearerAuthorizer(
  endpoint: string,
  token: string,
  {
    headers: extraHeaders = {},
    onDebug,
  }: CreateBearerAuthorizerOptions = {}
): Authorizer {
  return function customAuthorizer(
    options: AuthorizerOptions,
    callback: AuthorizerCallback
  ): void {
    const body = new URLSearchParams({
      socket_id: options.socketId,
      channel_name: options.channelName,
    }).toString();

    const headers: Record<string, string> = {
      Authorization: `Bearer ${token}`,
      Accept: "application/json",
      "Content-Type": "application/x-www-form-urlencoded",
      ...extraHeaders,
    };

    const debugData: DebugData = {
      timestamp: new Date().toISOString(),
      request: {
        endpoint,
        method: "POST",
        channel_name: options.channelName,
        socket_id: options.socketId,
        headers: {
          ...headers,
          Authorization: headers.Authorization ? "Bearer ***" : undefined,
        },
      },
      response: null,
      success: false,
    };

    fetch(endpoint, {
      method: "POST",
      headers,
      body,
      credentials: "omit",
    })
      .then(async (res: Response) => {
        const text = await res.text();

        const responseData: ResponseData = {
          status: res.status,
          statusText: res.statusText,
          body: text,
          parsed: (() => {
            try {
              return JSON.parse(text);
            } catch {
              return null;
            }
          })(),
        };

        debugData.response = responseData;
        debugData.success = res.ok;

        if (typeof onDebug === "function") onDebug(debugData);
        if (!res.ok) throw new Error(text || String(res.status));

        return JSON.parse(text) as unknown;
      })
      .then((data: unknown) => callback(null, data))
      .catch((err: Error) => {
        if (!debugData.response && typeof onDebug === "function") {
          debugData.response = { error: err.message };
          debugData.success = false;
          onDebug(debugData);
        }
        callback(err, null);
      });
  };
}