import { Bell, BellRing } from "lucide-react";

import styles from "./NotificationSummary.module.css";

interface NotificationSummaryProps {
  totalNotifications: number;
  unreadCount: number;
}

const NotificationSummary = ({
  totalNotifications,
  unreadCount,
}: NotificationSummaryProps) => {
  const summaryItems = [
    {
      label: "Matching notifications",
      value: totalNotifications,
      icon: Bell,
    },
    {
      label: "Unread Notifications",
      value: unreadCount,
      icon: BellRing,
    },
  ];

  return (
    <div className={styles.summary}>
      {summaryItems.map((item) => {
        const Icon = item.icon;

        return (
          <div className={styles.card} key={item.label}>
            <div className={styles.icon}>
              <Icon size={22} />
            </div>

            <div className={styles.content}>
              <p>{item.label}</p>
              <h2>{item.value}</h2>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default NotificationSummary;
