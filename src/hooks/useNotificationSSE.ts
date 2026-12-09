import { useEffect } from "react";

import { connectNotificationStream } from "../services/notificationStream";

import type { NotificationResponse } from "../types/NotificationTypes";

interface UseNotificationSSEProps {
  isAuthenticated: boolean;
  accessToken: string | null;
  onNotification: (notification: NotificationResponse) => void;
}

export const useNotificationSSE = ({
  isAuthenticated,
  accessToken,
  onNotification,
}: UseNotificationSSEProps) => {
  useEffect(() => {
    if (!isAuthenticated || !accessToken) {
      return;
    }

    const controller = new AbortController();

    let retryTimeout: ReturnType<typeof setTimeout> | undefined;
    let retryDelay = 2000;
    let active = true;

    const startConnection = async () => {
      try {
        await connectNotificationStream(
          accessToken,
          {
            onConnected: () => {
              console.log("Notification SSE connected");
              retryDelay = 2000;
            },

            onNotification,
          },
          controller.signal,
        );

        if (active && !controller.signal.aborted) {
          scheduleReconnect();
        }
      } catch (error) {
        if (!active || controller.signal.aborted) {
          return;
        }

        const status = (error as { status?: number }).status;

        if (status === 401 || status === 403) {
          console.error("SSE authentication failed");
          return;
        }

        console.error("SSE connection error:", error);
        scheduleReconnect();
      }
    };

    const scheduleReconnect = () => {
      retryTimeout = setTimeout(() => {
        startConnection();
      }, retryDelay);

      retryDelay = Math.min(retryDelay * 2, 30000);
    };

    startConnection();

    return () => {
      active = false;
      controller.abort();

      if (retryTimeout) {
        clearTimeout(retryTimeout);
      }

      console.log("Notification SSE disconnected");
    };
  }, [isAuthenticated, accessToken, onNotification]);
};
