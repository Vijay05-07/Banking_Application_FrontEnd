
import api from "./api/axiosInstance";

import type {
  NotificationPageResponse,
  NotificationResponse,
  NotificationQueryParams,
} from "../types/NotificationTypes";

const { notificationInstance } = api;

const isNotificationResponse = (
  value: unknown
): value is NotificationResponse => {
  if (typeof value !== "object" || value === null) return false;

  const notification = value as Record<string, unknown>;
  return (
    typeof notification.id === "number" &&
    typeof notification.notificationType === "string" &&
    typeof notification.title === "string" &&
    typeof notification.message === "string" &&
    typeof notification.createdAt === "string" &&
    (typeof notification.recipientEmail === "string" ||
      notification.recipientEmail === null) &&
    typeof notification.read === "boolean"
  );
};

const isNotificationPageResponse = (
  value: unknown
): value is NotificationPageResponse => {
  if (typeof value !== "object" || value === null) return false;

  const page = value as Record<string, unknown>;
  if (typeof page.page !== "object" || page.page === null) return false;

  const pagination = page.page as Record<string, unknown>;
  return (
    Array.isArray(page.content) &&
    page.content.every(isNotificationResponse) &&
    typeof pagination.size === "number" &&
    typeof pagination.number === "number" &&
    typeof pagination.totalElements === "number" &&
    typeof pagination.totalPages === "number"
  );
};

export const notificationService = {
  async getAllNotifications(
    params: NotificationQueryParams = {}
  ): Promise<NotificationPageResponse> {
    const response = await notificationInstance.get<unknown>(
      "/notification/getAll",
      {
        params: {
          page: 0,
          size: 10,
          sortBy: "createdAt",
          direction: "desc",
          ...params,
        },
      }
    );

    if (!isNotificationPageResponse(response.data)) {
      throw new Error(
        "Notifications API returned an invalid paginated response."
      );
    }

    return response.data;
  },

  async getNotificationById(
    notificationId: number
  ): Promise<NotificationResponse> {
    const response = await notificationInstance.get<NotificationResponse>(
      `/notification/get/${notificationId}`
    );

    return response.data;
  },

  async markAsRead(notificationId: number): Promise<void> {
    await notificationInstance.patch(
      `/notification/markAsRead/${notificationId}`
    );
  },

  async markAllAsRead(): Promise<void> {
    await notificationInstance.patch("/notification/markAllRead");
  },


  async getUnreadCount(): Promise<number> {
    const response = await notificationInstance.get<number>(
      "/notification/getUnreadCount"
    );

    return response.data;
  },
};
