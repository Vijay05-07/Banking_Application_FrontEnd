import { Bell, Menu, Search, X } from "lucide-react";
import { useEffect } from "react";
import { Link } from "react-router-dom";

import { useNotificationContext } from "../../hooks/useNotificationContext";
import styles from "./Header.module.css";

type HeaderProps = {
  onMenuClick: () => void;
};

const Header = ({ onMenuClick }: HeaderProps) => {
  const { unreadCount, latestNotification, dismissLatestNotification } =
    useNotificationContext();

  useEffect(() => {
    if (!latestNotification) return;

    const timeout = window.setTimeout(dismissLatestNotification, 8000);
    return () => window.clearTimeout(timeout);
  }, [latestNotification, dismissLatestNotification]);

  return (
    <header className={styles.dashboardHeader}>
      <button
        type="button"
        className={styles.menuButton}
        onClick={onMenuClick}
        aria-label="Open navigation"
        aria-controls="dashboard-sidebar"
      >
        <Menu size={21} />
      </button>

      <div className={styles.headerSearch}>
        <Search size={19} />
        <input
          type="search"
          placeholder="Search anything..."
          aria-label="Search"
        />
      </div>

      <div className={styles.headerActions}>
        <Link
          to="/notifications"
          className={styles.notificationButton}
          aria-label={`Notifications, ${unreadCount} unread`}
        >
          <Bell size={21} />
          {unreadCount > 0 && (
            <span className={styles.notificationBadge} aria-hidden="true">
              {unreadCount > 99 ? "99+" : unreadCount}
            </span>
          )}
        </Link>

        <div className={styles.headerProfile}>
          <div className={styles.profileAvatar}>V</div>

          <div className={styles.profileInfo}>
            <span className={styles.profileName}>Customer</span>

            <span className={styles.profileRole}>Personal Account</span>
          </div>
        </div>
      </div>

      {latestNotification && (
        <div className={styles.notificationToast} role="status">
          <Link
            to="/notifications"
            className={styles.notificationToastContent}
            onClick={dismissLatestNotification}
          >
            <span className={styles.notificationToastLabel}>
              New notification
            </span>
            <strong>{latestNotification.title}</strong>
            <span>{latestNotification.message}</span>
          </Link>
          <button
            type="button"
            className={styles.notificationToastClose}
            onClick={dismissLatestNotification}
            aria-label="Dismiss new notification"
          >
            <X size={17} />
          </button>
        </div>
      )}
    </header>
  );
};

export default Header;
