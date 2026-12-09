import { X, Bell, CheckCircle } from "lucide-react";
import {
  useEffect,
  useRef,
  type KeyboardEvent as ReactKeyboardEvent,
} from "react";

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
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const modalRef = useRef<HTMLElement>(null);

  useEffect(() => {
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  const handleModalKeyDown = (event: ReactKeyboardEvent<HTMLElement>) => {
    if (event.key !== "Tab") return;

    const focusableElements = modalRef.current?.querySelectorAll<HTMLElement>(
      'button:not([disabled]), a[href], input:not([disabled]), [tabindex]:not([tabindex="-1"])',
    );
    if (!focusableElements?.length) return;

    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];

    if (event.shiftKey && document.activeElement === firstElement) {
      event.preventDefault();
      lastElement.focus();
    } else if (!event.shiftKey && document.activeElement === lastElement) {
      event.preventDefault();
      firstElement.focus();
    }
  };

  return (
    <div className={styles.overlay} onClick={onClose}>
      <section
        className={styles.modal}
        ref={modalRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="notification-title"
        aria-describedby="notification-message"
        onClick={(event) => event.stopPropagation()}
        onKeyDown={handleModalKeyDown}
      >
        <div className={styles.header}>
          <div className={styles.headerTitle}>
            <Bell size={20} />
            <h2>Notification Details</h2>
          </div>

          <button
            ref={closeButtonRef}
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

          <p id="notification-message" className={styles.message}>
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