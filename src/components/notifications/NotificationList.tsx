
import NotificationItem from "./NotificationItem";
import NotificationEmptyState from "./NotificationEmptyState";

import type { NotificationResponse } from "../../types/NotificationTypes";
import type { NotificationFilterType } from "./NotificationFilters";

import styles from "./NotificationList.module.css";
import NotificationSkeleton from "./NotificationSkeleton";

interface NotificationListProps {
  notifications: NotificationResponse[];
  loading: boolean;
  onMarkAsRead: (id: number) => void;
  activeFilter: NotificationFilterType;
  hasSearch: boolean;
}

const NotificationList = ({
  notifications,
  loading,
  onMarkAsRead,
  activeFilter,
  hasSearch,
}: NotificationListProps) => {
  if (loading) {
    return <NotificationSkeleton />;
  }

  if (notifications.length === 0) {
    const emptyType = hasSearch
      ? "SEARCH"
      : activeFilter;

    return <NotificationEmptyState type={emptyType} />;
  }

  return (
    <div className={styles.notificationList}>
      {notifications.map((notification) => (
        <NotificationItem
          key={notification.id}
          notification={notification}
          onMarkAsRead={onMarkAsRead}
        />
      ))}
    </div>
  );
};

export default NotificationList;
