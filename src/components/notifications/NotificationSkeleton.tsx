
import styles from "./NotificationSkeleton.module.css";

const NotificationSkeleton = () => {
  return (
    <div className={styles.skeletonList}>
      {Array.from({ length: 5 }).map((_, index) => (
        <div className={styles.skeletonItem} key={index}>
          <div className={styles.skeletonIcon} />

          <div className={styles.skeletonContent}>
            <div className={styles.skeletonTitle} />
            <div className={styles.skeletonMessage} />
            <div className={styles.skeletonDate} />
          </div>

          <div className={styles.skeletonAction} />
        </div>
      ))}
    </div>
  );
};

export default NotificationSkeleton;
