import type { NotificationResponse } from "../types/NotificationTypes";

const apiBaseUrl = import.meta.env.DEV
  ? ""
  : (import.meta.env.VITE_API_BASE_URL ?? "");
const NOTIFICATION_STREAM_URL = `${apiBaseUrl.replace(/\/$/, "")}/notification/stream`;

interface SSECallbacks {
  onConnected?: () => void;
  onNotification: (notification: NotificationResponse) => void;
}

export const connectNotificationStream = async (
  accessToken: string,
  callbacks: SSECallbacks,
  signal: AbortSignal,
): Promise<void> => {
  const response = await fetch(NOTIFICATION_STREAM_URL, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      Accept: "text/event-stream",
    },
    signal,
  });

  if (!response.ok) {
    const error = new Error(
      `SSE connection failed: ${response.status}`,
    ) as Error & { status: number };

    error.status = response.status;
    throw error;
  }

  if (!response.body) {
    throw new Error("SSE response body is unavailable");
  }

  const reader = response.body.getReader();
  const decoder = new TextDecoder();

  let buffer = "";

  while (true) {
    const { value, done } = await reader.read();

    if (done) break;

    buffer += decoder.decode(value, { stream: true });

    const events = buffer.split(/\r?\n\r?\n/);
    buffer = events.pop() ?? "";

    for (const eventBlock of events) {
      const eventName = eventBlock
        .split(/\r?\n/)
        .find((line) => line.startsWith("event:"))
        ?.slice(6)
        .trim();

      const data = eventBlock
        .split(/\r?\n/)
        .filter((line) => line.startsWith("data:"))
        .map((line) => line.slice(5).trimStart())
        .join("\n");

      if (!data) continue;

      if (eventName === "connected") {
        callbacks.onConnected?.();
        continue;
      }

      if (eventName === "notification") {
        const notification = JSON.parse(data) as NotificationResponse;

        callbacks.onNotification(notification);
      }
    }
  }
};
