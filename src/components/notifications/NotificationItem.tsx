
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
      className={`${styles.notificationItem} ${
        notification.read ? styles.read : styles.unread
      }`}
    >
      <div className={styles.iconWrapper}>
        <Bell size={20} aria-hidden="true" />
      </div>

      <div
        className={`${styles.content} ${styles.clickableContent}`}
        role="button"
        tabIndex={0}
        onClick={() => onNotificationClick(notification)}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            onNotificationClick(notification);
          }
        }}
        aria-label={`View notification: ${notification.title}`}
      >
        <div className={styles.heading}>
          <h3>{notification.title}</h3>
          {!notification.read && (
            <span className={styles.unreadDot} aria-label="Unread" />
          )}
        </div>
        <p className={styles.message}>{notification.message}</p>
        <time className={styles.date} dateTime={notification.createdAt}>
          {formatDate(notification.createdAt)}
        </time>
      </div>

      {!notification.read && (
        <button
          type="button"
          className={styles.readButton}
          aria-label="Mark notification as read"
          onClick={() => onMarkAsRead(notification.id)}
        >
          <Check size={16} aria-hidden="true" />
        </button>
      )}
    </article>
  );
};

export default NotificationItem;
