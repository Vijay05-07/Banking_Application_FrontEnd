
import api from "./api/axiosInstance";

import type {
  NotificationPageMetadata,
  NotificationPageResponse,
  NotificationResponse,
  NotificationQueryParams,
} from "../types/NotificationTypes";

const { notificationInstance } = api;

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null;

const isNotificationResponse = (
  value: unknown
): value is NotificationResponse => {
  if (!isRecord(value)) return false;

  return (
    typeof value.id === "number" &&
    typeof value.notificationType === "string" &&
    typeof value.title === "string" &&
    typeof value.message === "string" &&
    typeof value.createdAt === "string" &&
    (typeof value.recipientEmail === "string" ||
      value.recipientEmail === null) &&
    typeof value.read === "boolean"
  );
};

const isNotificationPageMetadata = (
  value: unknown
): value is NotificationPageMetadata =>
  isRecord(value) &&
  typeof value.size === "number" &&
  typeof value.number === "number" &&
  typeof value.totalElements === "number" &&
  typeof value.totalPages === "number";

const normalizeNotificationPage = (
  value: unknown
): NotificationPageResponse | null => {
  if (!isRecord(value) || !Array.isArray(value.content)) return null;

  const content = value.content.filter(isNotificationResponse);
  if (content.length !== value.content.length) return null;

  const metadata = isRecord(value.page) ? value.page : value;
  if (!isNotificationPageMetadata(metadata)) return null;

  return {
    content,
    page: {
      size: metadata.size,
      number: metadata.number,
      totalElements: metadata.totalElements,
      totalPages: metadata.totalPages,
    },
  };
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

    const page = normalizeNotificationPage(response.data);
    if (!page) {
      throw new Error(
        "Notifications API returned an invalid paginated response."
      );
    }

    return page;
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
