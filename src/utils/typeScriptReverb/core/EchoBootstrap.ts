import Echo from "laravel-echo";
import Pusher from "pusher-js";

// ─── Types ───────────────────────────────────────────────────────────────────

export interface EchoBootstrapOptions {
  exposeOnWindow?: boolean;
}

// Extend Window interface to allow Pusher and Echo
declare global {
  interface Window {
    Pusher: typeof Pusher;
    Echo: any;
  }
}

// ─── Function ────────────────────────────────────────────────────────────────

/**
 * Creates and configures the Laravel Echo instance.
 * Single Responsibility: Echo instance creation only.
 *
 * @param config - Resolved Echo configuration
 * @param options - Optional: { exposeOnWindow: true }
 * @returns Configured Echo instance
 */
export function createEcho(
  config: Record<string, unknown>,
  options: EchoBootstrapOptions = {}
): any {
  if (typeof window !== "undefined") {
    window.Pusher = Pusher;
  }

  // @ts-expect-error type missing
  const echo = new Echo(config);

  if (options.exposeOnWindow && typeof window !== "undefined") {
    window.Echo = echo;
  }

  return echo;
}