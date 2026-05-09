import type { Channel, PresenceChannel } from "laravel-echo";

// ─── Types ───────────────────────────────────────────────────────────────────

export type ChannelType = "public" | "private" | "presence";

export interface CreateChannelOptions {
  private?: boolean;
  presence?: boolean;
}

// ─── Function ────────────────────────────────────────────────────────────────

export function createChannel(
  echo: any,
  name: string,
  { private: isPrivate = false, presence: isPresence = false }: CreateChannelOptions = {}
): Channel | PresenceChannel {
  if (isPresence) {
    return echo.join(name);
  }
  if (isPrivate) {
    return echo.private(name);
  }
  return echo.channel(name);
}