import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Wallet, CalendarDays } from "lucide-react";
import { motion, MotionConfig } from "motion/react";

import { accountService } from "../../../services/accountService";
import type { AccountResponse } from "../../../types/AccountTypes";

import styles from "./AccountDetailsPage.module.css";

const AccountDetailsPage = () => {
  const { accountNumber } = useParams<{ accountNumber: string }>();
  const navigate = useNavigate();

  const [account, setAccount] = useState<AccountResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!accountNumber) return;
    let active = true;

    const fetchAccount = async () => {
      try {
        setLoading(true);
        setError(null);

        const data = await accountService.getAccountDetails(accountNumber);
        if (active) setAccount(data);
      } catch {
        if (active) setError("Unable to fetch account details.");
      } finally {
        if (active) setLoading(false);
      }
    };

    void fetchAccount();

    return () => {
      active = false;
    };
  }, [accountNumber]);

  const formatCurrency = (balance: number, currency: string) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency,
    }).format(balance);

  const formatDate = (date: string) =>
    new Date(date).toLocaleString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });

  if (loading && accountNumber) {
    return (
      <MotionConfig reducedMotion="user">
        <motion.main
          className={styles.page}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <div className={styles.message} role="status">
            Loading account details...
          </div>
        </motion.main>
      </MotionConfig>
    );
  }

  if (!accountNumber || error || !account) {
    return (
      <MotionConfig reducedMotion="user">
        <motion.main
          className={styles.page}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <div className={styles.message} role="alert">
            <p>
              {error ??
                (accountNumber
                  ? "Account not found."
                  : "Account number is missing.")}
            </p>
            <button type="button" onClick={() => navigate("/accounts")}>
              Back to Accounts
            </button>
          </div>
        </motion.main>
      </MotionConfig>
    );
  }

  return (
    <MotionConfig reducedMotion="user">
      <motion.main
        className={styles.page}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        <button
          type="button"
          className={styles.backButton}
          onClick={() => navigate("/accounts")}
        >
          <ArrowLeft size={17} />
          Back to Accounts
        </button>

        <header className={styles.header}>
          <div>
            <h1>Account Details</h1>
            <p>View your account information and balance.</p>
          </div>

          <span
            className={`${styles.status} ${
              account.accountStatus === "ACTIVE"
                ? styles.active
                : account.accountStatus === "BLOCKED"
                  ? styles.blocked
                  : styles.inactive
            }`}
          >
            {account.accountStatus}
          </span>
        </header>

        <section className={styles.accountCard}>
          <div className={styles.accountTop}>
            <div className={styles.accountIcon}>
              <Wallet size={25} />
            </div>

            <div>
              <span className={styles.label}>Account Type</span>
              <h2>{account.accountType} ACCOUNT</h2>
              <p>{account.accountNumber}</p>
            </div>
          </div>

          <div className={styles.balanceSection}>
            <span className={styles.label}>Available Balance</span>
            <h1>{formatCurrency(account.balance, account.currency)}</h1>
          </div>

          <div className={styles.detailsGrid}>
            <div>
              <span className={styles.label}>Account ID</span>
              <strong>{account.accountNumber}</strong>
            </div>

            <div>
              <span className={styles.label}>Customer ID</span>
              <strong>{account.customerId}</strong>
            </div>

            <div>
              <span className={styles.label}>Currency</span>
              <strong>{account.currency}</strong>
            </div>

            <div>
              <span className={styles.label}>Account Status</span>
              <strong>{account.accountStatus}</strong>
            </div>
          </div>
        </section>

        <section className={styles.dateCard}>
          <div>
            <CalendarDays size={20} />
            <div>
              <span className={styles.label}>Account Created</span>
              <strong>{formatDate(account.createdAt)}</strong>
            </div>
          </div>

          <div>
            <CalendarDays size={20} />
            <div>
              <span className={styles.label}>Last Updated</span>
              <strong>{formatDate(account.updatedAt)}</strong>
            </div>
          </div>
        </section>
      </motion.main>
    </MotionConfig>
  );
};

export default AccountDetailsPage;
