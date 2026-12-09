import { useCallback, useState } from "react";

import NotificationHeader from "../../../components/notifications/NotificationHeader";
import NotificationSummary from "../../../components/notifications/NotificationSummary";
import NotificationFilters, {
  type NotificationFilterType,
} from "../../../components/notifications/NotificationFilters";
import NotificationList from "../../../components/notifications/NotificationList";
import NotificationDetailsModal from "../../../components/notifications/NotificationDetailsModal";

import { useNotifications } from "../../../hooks/useNotifications";

import type { NotificationResponse } from "../../../types/NotificationTypes";

import styles from "./NotificationPage.module.css";

const NotificationPage = () => {
  const [activeFilter, setActiveFilter] =
    useState<NotificationFilterType>("ALL");

  const [selectedNotification, setSelectedNotification] =
    useState<NotificationResponse | null>(null);

  const {
    notifications,
    unreadCount,
    loading,
    error,
    page,
    setPage,
    totalPages,
    totalElements,
    search,
    setSearch,
    markAsRead,
    markAllAsRead,
    refreshNotifications,
  } = useNotifications(activeFilter);

  const handleFilterChange = (filter: NotificationFilterType) => {
    setActiveFilter(filter);
    setPage(0);
  };

  const handleNotificationClick = (notification: NotificationResponse) => {
    setSelectedNotification({
      ...notification,
      read: true,
    });

    if (!notification.read) {
      markAsRead(notification.id);
    }
  };

  const handleModalClose = useCallback(() => {
    setSelectedNotification(null);
  }, []);

  return (
    <main className={styles.notificationPage}>
      <NotificationHeader
        unreadCount={unreadCount}
        onMarkAllAsRead={markAllAsRead}
      />

      <NotificationSummary
        totalNotifications={totalElements}
        unreadCount={unreadCount}
      />

      <NotificationFilters
        activeFilter={activeFilter}
        onFilterChange={handleFilterChange}
        search={search}
        onSearchChange={setSearch}
      />

      {error && (
        <div className={styles.error} role="alert">
          <p>{error}</p>

          <button type="button" onClick={refreshNotifications}>
            Retry
          </button>
        </div>
      )}

      <section className={styles.content}>
        <NotificationList
          notifications={notifications}
          loading={loading}
          onMarkAsRead={markAsRead}
          onNotificationClick={handleNotificationClick}
          activeFilter={activeFilter}
          hasSearch={!!search}
        />

        {!loading && totalPages > 1 && (
          <div className={styles.pagination}>
            <button
              type="button"
              disabled={page === 0}
              onClick={() => setPage((prev) => prev - 1)}
            >
              Previous
            </button>

            <span>
              Page {page + 1} of {totalPages}
            </span>

            <button
              type="button"
              disabled={page >= totalPages - 1}
              onClick={() => setPage((prev) => prev + 1)}
            >
              Next
            </button>
          </div>
        )}
      </section>

      {selectedNotification && (
        <NotificationDetailsModal
          notification={selectedNotification}
          onClose={handleModalClose}
        />
      )}
    </main>
  );
};

export default NotificationPage;
