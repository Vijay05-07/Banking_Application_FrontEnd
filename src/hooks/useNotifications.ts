import { useState, useEffect, useCallback } from "react";

import { notificationService } from "../services/notificationService";
import { useNotificationContext } from "./useNotificationContext";

import type {
  NotificationFilter,
  NotificationResponse,
} from "../types/NotificationTypes";

export const useNotifications = (filter: NotificationFilter = "ALL") => {
  const { unreadCount, notificationVersion, refreshUnreadCount } =
    useNotificationContext();
  const [notifications, setNotifications] = useState<NotificationResponse[]>(
    [],
  );

  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const [page, setPage] = useState<number>(0);
  const [totalPages, setTotalPages] = useState<number>(0);
  const [totalElements, setTotalElements] = useState<number>(0);
  const [refreshVersion, setRefreshVersion] = useState<number>(0);

  const [search, setSearch] = useState<string>("");

  useEffect(() => {
    let active = true;

    const loadNotifications = async () => {
      try {
        setLoading(true);
        setError(null);

        const response = await notificationService.getAllNotifications({
          page,
          size: 10,
          query: search.trim() || undefined,
          filter,
          sortBy: "createdAt",
          direction: "desc",
        });

        if (!active) return;

        setNotifications(response.content);
        setTotalPages(response.page.totalPages);
        setTotalElements(response.page.totalElements);
        setError(null);
      } catch (err) {
        if (!active) return;

        console.error("Unable to fetch notifications:", err);
        setError("Unable to load notifications. Please try again later.");
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    loadNotifications();

    return () => {
      active = false;
    };
  }, [filter, notificationVersion, page, refreshVersion, search]);

  const markAsRead = async (notificationId: number) => {
    const notification = notifications.find(
      (item) => item.id === notificationId,
    );

    if (!notification || notification.read) return;

    try {
      await notificationService.markAsRead(notificationId);

      setNotifications((prev) =>
        prev.map((item) =>
          item.id === notificationId ? { ...item, read: true } : item,
        ),
      );

      setRefreshVersion((version) => version + 1);
      void refreshUnreadCount();
    } catch (err) {
      console.error("Unable to mark notification as read:", err);
      setError("Unable to update notification status.");
    }
  };

  const markAllAsRead = async () => {
    if (unreadCount === 0) return;

    try {
      await notificationService.markAllAsRead();

      setNotifications((prev) =>
        prev.map((item) => ({
          ...item,
          read: true,
        })),
      );

      setRefreshVersion((version) => version + 1);
      void refreshUnreadCount();
    } catch (err) {
      console.error("Unable to mark all notifications as read:", err);
      setError("Unable to update notification status.");
    }
  };

  const handleSearch = (value: string) => {
    setSearch(value);
    setPage(0);
  };

  const refreshNotifications = useCallback(() => {
    setRefreshVersion((version) => version + 1);
    void refreshUnreadCount();
  }, [refreshUnreadCount]);

  return {
    notifications,
    unreadCount,
    loading,
    error,

    page,
    setPage,
    totalPages,
    totalElements,

    search,
    setSearch: handleSearch,

    markAsRead,
    markAllAsRead,
    refreshNotifications,
  };
};
