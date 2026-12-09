import NotificationItem from "./NotificationItem";
import NotificationEmptyState from "./NotificationEmptyState";
import NotificationSkeleton from "./NotificationSkeleton";

import type { NotificationResponse } from "../../types/NotificationTypes";
import type { NotificationFilterType } from "./NotificationFilters";

import styles from "./NotificationList.module.css";

interface NotificationListProps {
  notifications: NotificationResponse[];
  loading: boolean;
  onMarkAsRead: (id: number) => void;
  onNotificationClick: (notification: NotificationResponse) => void;
  activeFilter: NotificationFilterType;
  hasSearch: boolean;
}

const NotificationList = ({
  notifications,
  loading,
  onMarkAsRead,
  onNotificationClick,
  activeFilter,
  hasSearch,
}: NotificationListProps) => {
  if (loading) {
    return <NotificationSkeleton />;
  }

  if (notifications.length === 0) {
    const emptyType = hasSearch ? "SEARCH" : activeFilter;

    return <NotificationEmptyState type={emptyType} />;
  }

  return (
    <div
      className={styles.notificationList}
      role="list"
      aria-label="Notifications"
    >
      {notifications.map((notification) => (
        <NotificationItem
          key={notification.id}
          notification={notification}
          onMarkAsRead={onMarkAsRead}
          onNotificationClick={onNotificationClick}
        />
      ))}
    </div>
  );
};

export default NotificationList;
