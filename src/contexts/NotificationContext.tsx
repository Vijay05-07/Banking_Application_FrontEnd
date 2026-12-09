import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type PropsWithChildren,
} from "react";
import { useSelector } from "react-redux";

import { useNotificationSSE } from "../hooks/useNotificationSSE";
import { NotificationContext } from "./notificationContextStore";
import { notificationService } from "../services/notificationService";
import tokenManager from "../services/tokenManager";
import type { NotificationResponse } from "../types/NotificationTypes";
import type { RootState } from "../store/store";

export const NotificationProvider = ({ children }: PropsWithChildren) => {
  const isAuthenticated = useSelector(
    (state: RootState) => state.auth.isAuthenticated,
  );
  const accessToken = isAuthenticated ? tokenManager.getAccessToken() : null;
  const [unreadCount, setUnreadCount] = useState(0);
  const [latestNotificationEvent, setLatestNotificationEvent] = useState<{
    notification: NotificationResponse;
    sessionVersion: number;
  } | null>(null);
  const [notificationVersion, setNotificationVersion] = useState(0);

  const refreshUnreadCount = useCallback(async () => {
    if (!isAuthenticated) return;

    try {
      const sessionVersion = tokenManager.getSessionVersion();
      const count = await notificationService.getUnreadCount();
      if (sessionVersion === tokenManager.getSessionVersion()) {
        setUnreadCount(count);
      }
    } catch (error) {
      console.error("Unable to fetch unread notification count:", error);
    }
  }, [isAuthenticated]);

  useEffect(() => {
    if (!isAuthenticated) return;

    let active = true;
    const sessionVersion = tokenManager.getSessionVersion();
    const loadUnreadCount = async () => {
      try {
        const count = await notificationService.getUnreadCount();
        if (active && sessionVersion === tokenManager.getSessionVersion()) {
          setUnreadCount(count);
        }
      } catch (error) {
        console.error("Unable to fetch unread notification count:", error);
      }
    };

    void loadUnreadCount();
    return () => {
      active = false;
    };
  }, [isAuthenticated]);

  const handleIncomingNotification = useCallback(
    (notification: NotificationResponse) => {
      setLatestNotificationEvent({
        notification,
        sessionVersion: tokenManager.getSessionVersion(),
      });
      setNotificationVersion((version) => version + 1);
      void refreshUnreadCount();
    },
    [refreshUnreadCount],
  );

  const dismissLatestNotification = useCallback(() => {
    setLatestNotificationEvent(null);
  }, []);

  const latestNotification =
    latestNotificationEvent?.sessionVersion === tokenManager.getSessionVersion()
      ? latestNotificationEvent.notification
      : null;

  useNotificationSSE({
    isAuthenticated,
    accessToken,
    onNotification: handleIncomingNotification,
  });

  const value = useMemo(
    () => ({
      unreadCount,
      latestNotification,
      notificationVersion,
      refreshUnreadCount,
      dismissLatestNotification,
    }),
    [
      unreadCount,
      latestNotification,
      notificationVersion,
      refreshUnreadCount,
      dismissLatestNotification,
    ],
  );

  return (
    <NotificationContext.Provider value={value}>
      {children}
    </NotificationContext.Provider>
  );
};
