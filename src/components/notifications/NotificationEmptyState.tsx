
import { Bell, BellOff, SearchX } from "lucide-react";

import styles from "./NotificationEmptyState.module.css";

interface NotificationEmptyStateProps {
  type?: "ALL" | "UNREAD" | "READ" | "SEARCH";
}

const emptyStateConfig = {
  ALL: {
    icon: Bell,
    title: "No notifications yet",
    message:
      "You don't have any notifications yet. We'll notify you when there is an update to your account.",
  },
  UNREAD: {
    icon: BellOff,
    title: "You're all caught up!",
    message:
      "You have no unread notifications. All your updates have been reviewed.",
  },
  READ: {
    icon: Bell,
    title: "No read notifications",
    message:
      "You haven't read any notifications yet.",
  },
  SEARCH: {
    icon: SearchX,
    title: "No results found",
    message:
      "We couldn't find any notifications matching your search. Try another keyword.",
  },
};

const NotificationEmptyState = ({
  type = "ALL",
}: NotificationEmptyStateProps) => {
  const config = emptyStateConfig[type];
  const EmptyIcon = config.icon;

  return (
    <div className={styles.emptyState}>
      <div className={styles.iconWrapper}>
        <EmptyIcon size={32} />
      </div>

      <h3>{config.title}</h3>

      <p>{config.message}</p>
    </div>
  );
};

export default NotificationEmptyState;
