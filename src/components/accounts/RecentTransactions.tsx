import { ArrowDownLeft, ArrowUpRight, RefreshCw } from "lucide-react";
import type { Transaction } from "../../types/TransactionType";
import styles from "./Accounts.module.css";

interface RecentTransactionsProps {
  transactions: Transaction[];
  loading: boolean;
  error: string | null;
  page: number;
  totalPages: number;
  totalElements: number;
  onPageChange: (page: number) => void;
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
    dateStyle: "medium",
    timeStyle: "short",
  }).format(parsedDate);
};

const RecentTransactions = ({
  transactions,
  loading,
  error,
  page,
  totalPages,
  totalElements,
  onPageChange,
  onRetry,
}: RecentTransactionsProps) => {
  return (
    <section className={styles.transactionsCard}>
      <div className={styles.sectionHeading}>
        <div>
          <h2>Recent Transactions</h2>
          <p>Transactions for the selected account.</p>
        </div>
        <span>{totalElements} total</span>
      </div>

      {loading ? (
        <p className={styles.message} role="status">
          Loading transactions...
        </p>
      ) : error ? (
        <div className={styles.message} role="alert">
          <p>{error}</p>
          <button type="button" onClick={onRetry} className={styles.textButton}>
            <RefreshCw size={15} /> Try again
          </button>
        </div>
      ) : transactions.length === 0 ? (
        <p className={styles.message}>
          No transactions found for this account.
        </p>
      ) : (
        <>
          <div className={styles.transactionList}>
            {transactions.map((transaction) => {
              const isCredit =
                transaction.transactionType.toUpperCase() === "CREDIT" ||
                transaction.transactionType.toUpperCase() === "DEPOSIT";

              return (
                <article className={styles.transactionRow} key={transaction.id}>
                  <div
                    className={`${styles.transactionIcon} ${
                      isCredit ? styles.creditIcon : styles.debitIcon
                    }`}
                  >
                    {isCredit ? (
                      <ArrowDownLeft size={19} />
                    ) : (
                      <ArrowUpRight size={19} />
                    )}
                  </div>

                  <div className={styles.transactionInfo}>
                    <strong>
                      {transaction.description || transaction.transactionType}
                    </strong>
                    <span>{formatDate(transaction.createdAt)}</span>
                    <span className={styles.transactionStatus}>
                      {transaction.status}
                    </span>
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

          {totalPages > 1 && (
            <div className={styles.pagination}>
              <button
                type="button"
                disabled={page === 0}
                onClick={() => onPageChange(page - 1)}
              >
                Previous
              </button>

              <span>
                Page {page + 1} of {totalPages}
              </span>

              <button
                type="button"
                disabled={page >= totalPages - 1}
                onClick={() => onPageChange(page + 1)}
              >
                Next
              </button>
            </div>
          )}
        </>
      )}
    </section>
  );
};

export default RecentTransactions;
