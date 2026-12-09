
import { Search, X } from "lucide-react";

import styles from "./NotificationFilters.module.css";

export type NotificationFilterType = "ALL" | "UNREAD" | "READ";

interface NotificationFiltersProps {
  activeFilter: NotificationFilterType;
  onFilterChange: (filter: NotificationFilterType) => void;
  search: string;
  onSearchChange: (value: string) => void;
}

const filters: NotificationFilterType[] = ["ALL", "UNREAD", "READ"];

const NotificationFilters = ({
  activeFilter,
  onFilterChange,
  search,
  onSearchChange,
}: NotificationFiltersProps) => {
  return (
    <div className={styles.notificationFilters}>
      <div
        className={styles.filterTabs}
        role="group"
        aria-label="Filter notifications"
      >
        {filters.map((filter) => (
          <button
            key={filter}
            type="button"
            className={`${styles.filterButton} ${
              activeFilter === filter ? styles.active : ""
            }`}
            onClick={() => onFilterChange(filter)}
            aria-pressed={activeFilter === filter}
          >
            {filter.charAt(0) + filter.slice(1).toLowerCase()}
          </button>
        ))}
      </div>

      <div className={styles.searchWrapper}>
        <Search size={18} className={styles.searchIcon} />

        <input
          type="search"
          placeholder="Search notifications..."
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          aria-label="Search notifications"
        />

        {search && (
          <button
            type="button"
            className={styles.clearButton}
            onClick={() => onSearchChange("")}
            aria-label="Clear search"
          >
            <X size={17} />
          </button>
        )}
      </div>
    </div>
  );
};

export default NotificationFilters;
