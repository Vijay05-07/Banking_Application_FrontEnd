import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, RefreshCw, Wallet } from "lucide-react";

import type { AccountResponse } from "../../../types/AccountTypes";
import styles from "../../../pages/customer/dashboard/Dashboard.module.css";

interface AccountsSectionProps {
  accounts: AccountResponse[];
  loading: boolean;
  error: string | null;
  onRetry: () => void | Promise<void>;
}

const formatMoney = (amount: number, currency: string): string => {
  if (!Number.isFinite(amount)) {
    return "—";
  }

  try {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency,
      maximumFractionDigits: 2,
    }).format(amount);
  } catch {
    return `${amount.toFixed(2)} ${currency}`;
  }
};

const maskAccountNumber = (accountNumber: string): string => {
  if (!accountNumber) return "••••";

  return `•••• ${accountNumber.slice(-4)}`;
};

const getStatusClass = (status?: string): string => {
  switch (status?.toUpperCase()) {
    case "ACTIVE":
      return styles.accountStatusActive;

    case "INACTIVE":
      return styles.accountStatusInactive;

    case "BLOCKED":
      return styles.accountStatusBlocked;

    case "CLOSED":
      return styles.accountStatusClosed;

    case "PENDING":
      return styles.accountStatusPending;

    default:
      return styles.accountStatusDefault;
  }
};

const formatStatus = (status?: string): string => {
  if (!status?.trim()) return "Unknown";

  const normalized = status.trim().toLowerCase();

  return normalized.charAt(0).toUpperCase() + normalized.slice(1);
};

const AccountsSection = ({
  accounts,
  loading,
  error,
  onRetry,
}: AccountsSectionProps) => {
  const [selectedAccountNumber, setSelectedAccountNumber] = useState<
    string | null
  >(null);

  const selectedIndex = accounts.findIndex(
    (account) => account.accountNumber === selectedAccountNumber,
  );
  const activeIndex = selectedIndex >= 0 ? selectedIndex : 0;

  const activeAccount = accounts[activeIndex] ?? null;

  const changeAccount = (direction: -1 | 1) => {
    if (accounts.length <= 1 || !activeAccount) return;

    const nextIndex =
      (activeIndex + direction + accounts.length) % accounts.length;

    setSelectedAccountNumber(accounts[nextIndex].accountNumber);
  };

  return (
    <article
      className={styles.transactionsCard}
      aria-labelledby="dashboard-accounts-heading"
    >
      <div className={styles.sectionCardHeader}>
        <div>
          <h2 id="dashboard-accounts-heading">My Accounts</h2>

          <p>Your bank accounts at a glance.</p>
        </div>

        <Link to="/accounts" className={styles.viewAllLink}>
          View all
          <ArrowRight size={15} aria-hidden="true" />
        </Link>
      </div>

      {loading ? (
        <div className={styles.accountLoading} role="status">
          <span className={styles.accountSkeleton} />

          <span className={styles.srOnly}>Loading your accounts...</span>
        </div>
      ) : error ? (
        <div className={styles.accountMessage} role="alert">
          <div className={styles.accountEmptyIcon}>
            <Wallet size={22} aria-hidden="true" />
          </div>

          <h3>Unable to load accounts</h3>

          <p>
            We couldn't retrieve your account information. Please try again.
          </p>

          <button
            type="button"
            onClick={() => void onRetry()}
            className={styles.accountRetryButton}
          >
            <RefreshCw size={15} aria-hidden="true" />
            Try again
          </button>
        </div>
      ) : accounts.length === 0 ? (
        <div className={styles.accountMessage}>
          <div className={styles.accountEmptyIcon}>
            <Wallet size={22} aria-hidden="true" />
          </div>

          <h3>No accounts available</h3>

          <p>Your bank accounts will appear here once they are available.</p>

          <Link to="/accounts" className={styles.viewAllLink}>
            Explore accounts
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>
      ) : activeAccount ? (
        <>
          <div className={styles.accountCarousel}>
            <Link
              to="/accounts"
              key={activeAccount.accountNumber}
              className={styles.dashboardAccountCard}
              aria-label={`View ${activeAccount.accountType} account ending in ${
                activeAccount.accountNumber?.slice(-4) ?? "unknown"
              }`}
            >
              <div className={styles.dashboardAccountTop}>
                <div className={styles.dashboardAccountBrand}>
                  <span className={styles.dashboardAccountIcon}>
                    <Wallet size={19} aria-hidden="true" />
                  </span>

                  <span>ORVEXABANK</span>
                </div>

                <span
                  className={`${styles.accountStatus} ${getStatusClass(
                    activeAccount.accountStatus,
                  )}`}
                >
                  {formatStatus(activeAccount.accountStatus)}
                </span>
              </div>

              <div className={styles.dashboardAccountBalance}>
                <span>Available balance</span>

                <strong>
                  {formatMoney(activeAccount.balance, activeAccount.currency)}
                </strong>
              </div>

              <div className={styles.dashboardAccountFooter}>
                <div>
                  <span>{activeAccount.accountType}</span>

                  <strong>
                    {maskAccountNumber(activeAccount.accountNumber)}
                  </strong>
                </div>

                <ArrowRight
                  size={18}
                  className={styles.dashboardAccountArrow}
                  aria-hidden="true"
                />
              </div>
            </Link>
          </div>

          {accounts.length > 1 && (
            <div
              className={styles.accountCarouselControls}
              role="group"
              aria-label="Account navigation"
            >
              <button
                type="button"
                onClick={() => changeAccount(-1)}
                aria-label="Show previous account"
              >
                <ArrowLeft size={17} aria-hidden="true" />
              </button>

              <span aria-live="polite" aria-atomic="true">
                {activeIndex + 1}
                <span> of </span>
                {accounts.length}
              </span>

              <button
                type="button"
                onClick={() => changeAccount(1)}
                aria-label="Show next account"
              >
                <ArrowRight size={17} aria-hidden="true" />
              </button>
            </div>
          )}
        </>
      ) : null}
    </article>
  );
};

export default AccountsSection;
