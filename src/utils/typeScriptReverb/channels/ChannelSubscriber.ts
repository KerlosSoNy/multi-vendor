import type { Channel } from "laravel-echo";
import { createChannel } from "./ChannelFactory";

// ─── Types ───────────────────────────────────────────────────────────────────

export interface SubscribeOptions {
  private?: boolean;
  presence?: boolean;
  events?: string | string[];
  onEvent?: (event: unknown) => void;
  onError?: (error: unknown) => void;
}

export interface SubscribeResult {
  channel: Channel;
  unsubscribe: () => void;
}

// ─── Function ────────────────────────────────────────────────────────────────

export function subscribe(
  echo: any,
  channelName: string,
  options: SubscribeOptions = {}
): SubscribeResult {
  const {
    private: isPrivate = false,
    presence: isPresence = false,
    events = "TestEvent",
    onEvent = () => {},
    onError = () => {},
  } = options;

  let channel = createChannel(echo, channelName, {
    private: isPrivate,
    presence: isPresence,
  }) as Channel;

  const eventList = Array.isArray(events) ? events : [events];
  eventList.forEach((eventName: string) => {
    channel = channel.listen(eventName, onEvent);
  });

  channel.error(onError);

  return {
    channel,
    unsubscribe: () => echo.leaveChannel(channelName),
  };
}