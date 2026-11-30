import type { AccountResponse } from "../../types/AccountTypes";
import type { Transaction } from "../../types/TransactionType";
import AccountDetails from "./AccountDetails";
import RecentTransactions from "./RecentTransactions";
import styles from "./Accounts.module.css";

interface SelectedAccountSectionProps {
  account: AccountResponse;
  transactions: Transaction[];
  loading: boolean;
  error: string | null;
  page: number;
  totalPages: number;
  totalElements: number;
  onPageChange: (page: number) => void;
  onRetry: () => void;
}

const SelectedAccountSection = ({
  account,
  transactions,
  loading,
  error,
  page,
  totalPages,
  totalElements,
  onPageChange,
  onRetry,
}: SelectedAccountSectionProps) => (
  <section className={styles.selectedSection}>
    <AccountDetails account={account} />

    <RecentTransactions
      transactions={transactions}
      loading={loading}
      error={error}
      page={page}
      totalPages={totalPages}
      totalElements={totalElements}
      onPageChange={onPageChange}
      onRetry={onRetry}
    />
  </section>
);

export default SelectedAccountSection;
