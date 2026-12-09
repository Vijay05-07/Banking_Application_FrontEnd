import {
  ArrowDownLeft,
  ArrowUpRight,
  RefreshCw,
  ReceiptText,
} from "lucide-react";

import type { recentTransactionResponse } from "../../types/TransactionType";
import styles from "./Accounts.module.css";

interface RecentTransactionsProps {
  transactions: recentTransactionResponse;
  loading: boolean;
  error: string | null;
  onRetry: () => void;
}

const formatMoney = (amount: number, currency: string) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency,
  }).format(amount);

const formatDate = (date: string) => {
  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) return "—";

  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(parsedDate);
};

const RecentTransactions = ({
  transactions,
  loading,
  error,
  onRetry,
}: RecentTransactionsProps) => {
  return (
    <section className={styles.transactionsCard}>
      <div className={styles.sectionHeading}>
        <div>
          <h2>Recent Transactions</h2>
          <p>Your latest account activity.</p>
        </div>

        <span className={styles.transactionCount}>
          {transactions?.length ?? 0} transactions
        </span>
      </div>

      {loading ? (
        <div className={styles.transactionState}>
          <div className={styles.loadingSpinner} />
          <p>Loading transactions...</p>
        </div>
      ) : error ? (
        <div className={styles.transactionState} role="alert">
          <p>{error}</p>
          <button type="button" onClick={onRetry} className={styles.textButton}>
            <RefreshCw size={15} />
            Try again
          </button>
        </div>
      ) : !transactions?.length ? (
        <div className={styles.transactionState}>
          <ReceiptText size={34} />
          <h3>No transactions yet</h3>
          <p>Your account transactions will appear here.</p>
        </div>
      ) : (
        <div className={styles.transactionList}>
          {transactions.map((transaction) => {
            const isCredit = transaction.type === "DEPOSIT";

            const status = transaction.status;

            return (
              <article
                className={styles.transactionRow}
                key={transaction.reference}
              >
                <div
                  className={`${styles.transactionIcon} ${
                    isCredit ? styles.creditIcon : styles.debitIcon
                  }`}
                >
                  {isCredit ? (
                    <ArrowDownLeft size={20} />
                  ) : (
                    <ArrowUpRight size={20} />
                  )}
                </div>

                <div className={styles.transactionInfo}>
                  <strong>{transaction.type}</strong>

                  <span>{formatDate(transaction.createdAt)}</span>

                  <span
                    className={`${styles.transactionStatus} ${
                      status === "COMPLETED"
                        ? styles.statusCompleted
                        : status === "FAILED"
                          ? styles.statusFailed
                          : styles.statusPending
                    }`}
                  >
                    {status.replaceAll("_", " ")}
                  </span>

                  {transaction.failureReason && (
                    <span className={styles.failureReason}>
                      {transaction.failureReason}
                    </span>
                  )}
                </div>

                <strong
                  className={
                    isCredit ? styles.creditAmount : styles.debitAmount
                  }
                >
                  {isCredit ? "+" : "−"}
                  {formatMoney(transaction.amount, transaction.currency)}
                </strong>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
};

export default RecentTransactions;
