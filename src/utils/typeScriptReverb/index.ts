import type { ConfigOverrides } from "./config/resolve";
import { EchoClient } from "./core";

export { resolveConfig, DEFAULTS } from "./config/index";
export {
  buildAuthConfig,
  withCsrfToken,
  withBearerToken,
  createBearerAuthorizer,
} from "./auth/index";
export { createChannel, subscribe } from "./channels/index";

// ─── Types ───────────────────────────────────────────────────────────────────

export interface CreateEchoClientOptions {
  [key: string]: unknown;
}

// ─── Function ────────────────────────────────────────────────────────────────

export function createEchoClient(
  config: ConfigOverrides = {},
  options: CreateEchoClientOptions = {}
): InstanceType<any> {
  return new EchoClient(config, options);
}