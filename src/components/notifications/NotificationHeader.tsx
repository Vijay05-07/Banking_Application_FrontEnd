
import { Bell, CheckCheck } from "lucide-react";

import styles from "./NotificationHeader.module.css";

interface NotificationHeaderProps {
  unreadCount: number;
  onMarkAllAsRead: () => void;
}

const NotificationHeader = ({
  unreadCount,
  onMarkAllAsRead,
}: NotificationHeaderProps) => {
  return (
    <div className={styles.notificationHeader}>
      <div className={styles.content}>
        <div className={styles.icon}>
          <Bell size={24} />
        </div>

        <div>
          <h1>Notifications</h1>
          <p>
            Stay updated with your account activities and transactions.
          </p>
        </div>
      </div>

      <div className={styles.actions}>
        <span className={styles.count}>
          {unreadCount} unread
        </span>

        <button
          type="button"
          className={styles.markButton}
          onClick={onMarkAllAsRead}
          disabled={unreadCount === 0}
        >
          <CheckCheck size={17} />
          Mark all as read
        </button>
      </div>
    </div>
  );
};

export default NotificationHeader;
