import type { AccountResponse } from "../../types/AccountTypes";
import type { recentTransactionResponse } from "../../types/TransactionType";
import AccountDetails from "./AccountDetails";
import RecentTransactions from "./RecentTransactions";
import styles from "./Accounts.module.css";

interface SelectedAccountSectionProps {
  account: AccountResponse;
  transactions: recentTransactionResponse;
  loading: boolean;
  error: string | null;
  onRetry: () => void;
}

const SelectedAccountSection = ({
  account,
  transactions,
  loading,
  error,
  onRetry,
}: SelectedAccountSectionProps) => (
  <section className={styles.selectedSection}>
    <AccountDetails account={account} />

    <RecentTransactions
      transactions={transactions}
      loading={loading}
      error={error}
      onRetry={onRetry}
    />
  </section>
);

export default SelectedAccountSection;
