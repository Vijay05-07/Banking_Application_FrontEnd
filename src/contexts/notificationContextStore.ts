import { createContext } from "react";

import type { NotificationResponse } from "../types/NotificationTypes";

export interface NotificationContextValue {
  unreadCount: number;
  latestNotification: NotificationResponse | null;
  notificationVersion: number;
  refreshUnreadCount: () => Promise<void>;
  dismissLatestNotification: () => void;
}

export const NotificationContext =
  createContext<NotificationContextValue | null>(null);
