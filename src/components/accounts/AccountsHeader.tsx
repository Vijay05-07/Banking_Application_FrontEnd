import { Plus } from "lucide-react";
import styles from "./Accounts.module.css";

interface AccountsHeaderProps {
  onAddAccount?: () => void;
}

const AccountsHeader = ({ onAddAccount }: AccountsHeaderProps) => (
  <header className={styles.header}>
    <div>
      <span className={styles.headerEyebrow}>YOUR BANKING OVERVIEW</span>
      <h1>My Accounts</h1>
      <p>View and manage your banking accounts.</p>
    </div>

    {onAddAccount && (
      <button
        type="button"
        className={styles.primaryButton}
        onClick={onAddAccount}
      >
        <Plus size={17} aria-hidden="true" />
        Add Account
      </button>
    )}
  </header>
);

export default AccountsHeader;
