import { CalendarDays, CreditCard, Wallet } from "lucide-react";
import type { AccountResponse } from "../../types/AccountTypes";
import styles from "./Accounts.module.css";

interface AccountDetailsProps {
  account: AccountResponse;
}

const formatDate = (date: string) => {
  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) return "Not available";

  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(parsedDate);
};

const AccountDetails = ({ account }: AccountDetailsProps) => (
  <section id="account-details" className={styles.detailsCard}>
    <div className={styles.sectionHeading}>
      <div>
        <h2>Account Details</h2>
        <p>Information about your selected account.</p>
      </div>
    </div>

    <div className={styles.detailRow}>
      <Wallet size={18} />
      <div>
        <span>Account Type</span>
        <strong>{account.accountType}</strong>
      </div>
    </div>

    <div className={styles.detailRow}>
      <CreditCard size={18} />
      <div>
        <span>Account Number</span>
        <strong>{account.accountNumber}</strong>
      </div>
    </div>

    <div className={styles.detailRow}>
      <CalendarDays size={18} />
      <div>
        <span>Created On</span>
        <strong>{formatDate(account.createdAt)}</strong>
      </div>
    </div>

    <div className={styles.detailRow}>
      <CalendarDays size={18} />
      <div>
        <span>Last Updated</span>
        <strong>{formatDate(account.updatedAt)}</strong>
      </div>
    </div>
  </section>
);

export default AccountDetails;
