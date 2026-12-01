import type { AccountResponse } from "../../types/AccountTypes";
import AccountCard from "./AccountCard";
import styles from "./Accounts.module.css";

interface AccountListProps {
  accounts: AccountResponse[];
  selectedAccount: AccountResponse | null;
  onSelect: (account: AccountResponse) => void;
  onViewDetails: (account: AccountResponse) => void;
}

const AccountList = ({
  accounts,
  selectedAccount,
  onSelect,
  onViewDetails,
}: AccountListProps) => {
  return (
    <section className={styles.section}>
      <div className={styles.sectionHeading}>
        <div>
          <h2>Your Accounts</h2>
          <p>Select an account to view its details and transactions.</p>
        </div>
        <span>{accounts.length} accounts</span>
      </div>

      <div className={styles.accountGrid}>
        {accounts.map((account) => (
          <AccountCard
            key={account.accountNumber}
            account={account}
            selected={selectedAccount?.accountNumber === account.accountNumber}
            onSelect={onSelect}
            onViewDetails={onViewDetails}
          />
        ))}
      </div>
    </section>
  );
};

export default AccountList;
