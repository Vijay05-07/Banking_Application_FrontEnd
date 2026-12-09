import { Bell, Check } from "lucide-react";
import type { NotificationResponse } from "../../types/NotificationTypes";
import styles from "./NotificationItem.module.css";

interface NotificationItemProps {
  notification: NotificationResponse;
  onMarkAsRead: (id: number) => void;
  onNotificationClick: (notification: NotificationResponse) => void;
}

const formatDate = (date: string) => {
  const parsedDate = new Date(date);
  if (Number.isNaN(parsedDate.getTime())) return "Date unavailable";

  return new Intl.DateTimeFormat("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(parsedDate);
};

const NotificationItem = ({
  notification,
  onNotificationClick,
  onMarkAsRead,
}: NotificationItemProps) => {
  return (
    <article
      role="listitem"
      className={`${styles.notificationItem} ${
        notification.read ? styles.read : styles.unread
      }`}
    >
      <div className={styles.iconWrapper}>
        <Bell size={20} aria-hidden="true" />
      </div>

      <button
        type="button"
        className={`${styles.content} ${styles.clickableContent}`}
        onClick={() => onNotificationClick(notification)}
        aria-label={`Open notification: ${notification.title}`}
      >
        <div className={styles.heading}>
          <span className={styles.title}>{notification.title}</span>
          {!notification.read && (
            <span className={styles.unreadLabel}>New</span>
          )}
        </div>
        <p className={styles.message}>{notification.message}</p>
        <div className={styles.meta}>
          <span className={styles.type}>{notification.notificationType}</span>
          <time className={styles.date} dateTime={notification.createdAt}>
            {formatDate(notification.createdAt)}
          </time>
        </div>
      </button>

      {!notification.read && (
        <button
          type="button"
          className={styles.readButton}
          aria-label="Mark notification as read"
          onClick={() => onMarkAsRead(notification.id)}
          title="Mark as read"
        >
          <Check size={16} aria-hidden="true" />
        </button>
      )}
    </article>
  );
};

export default NotificationItem;
