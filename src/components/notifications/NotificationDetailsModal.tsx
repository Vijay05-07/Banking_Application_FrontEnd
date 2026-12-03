import { X, Bell, CheckCircle } from "lucide-react";

import type { NotificationResponse } from "../../types/NotificationTypes";

import styles from "./NotificationDetailsModal.module.css";

interface NotificationDetailsModalProps {
  notification: NotificationResponse;
  onClose: () => void;
}

const formatDate = (date: string) => {
  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return "Date unavailable";
  }

  return new Intl.DateTimeFormat("en-IN", {
    dateStyle: "full",
    timeStyle: "short",
  }).format(parsedDate);
};

const NotificationDetailsModal = ({
  notification,
  onClose,
}: NotificationDetailsModalProps) => {
  return (
    <div className={styles.overlay} onClick={onClose}>
      <section
        className={styles.modal}
        role="dialog"
        aria-modal="true"
        aria-labelledby="notification-title"
        onClick={(event) => event.stopPropagation()}
      >
        <div className={styles.header}>
          <div className={styles.headerTitle}>
            <Bell size={20} />
            <h2>Notification Details</h2>
          </div>

          <button
            type="button"
            className={styles.closeButton}
            onClick={onClose}
            aria-label="Close notification details"
          >
            <X size={20} />
          </button>
        </div>

        <div className={styles.body}>
          <span className={styles.type}>
            {notification.notificationType}
          </span>

          <h3 id="notification-title">
            {notification.title}
          </h3>

          <p className={styles.message}>
            {notification.message}
          </p>

          <div className={styles.metadata}>
            <span>Received</span>
            <time dateTime={notification.createdAt}>
              {formatDate(notification.createdAt)}
            </time>
          </div>

          <div className={styles.status}>
            <CheckCircle size={17} />
            <span>
              {notification.read ? "Read" : "Unread"}
            </span>
          </div>
        </div>

        <div className={styles.footer}>
          <button type="button" onClick={onClose}>
            Close
          </button>
        </div>
      </section>
    </div>
  );
};

export default NotificationDetailsModal;