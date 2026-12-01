import { ArrowRight, ArrowUpRight, CheckCircle2, Wallet } from "lucide-react";
import type { AccountResponse } from "../../types/AccountTypes";
import styles from "./Accounts.module.css";

interface AccountCardProps {
  account: AccountResponse;
  selected: boolean;
  onSelect: (account: AccountResponse) => void;
  onViewDetails: (account: AccountResponse) => void;
}

const formatMoney = (amount: number, currency: string) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency,
    maximumFractionDigits: 2,
  }).format(amount);

const maskAccountNumber = (accountNumber: string) => {
  const lastFour = accountNumber.slice(-4);
  return `•••• •••• ${lastFour}`;
};

const AccountCard = ({
  account,
  selected,
  onSelect,
  onViewDetails,
}: AccountCardProps) => {
  return (
    <article
      className={`${styles.accountCard} ${
        selected ? styles.selectedAccountCard : ""
      }`}
    >
      <button
        type="button"
        className={styles.accountSelectButton}
        onClick={() => onSelect(account)}
        aria-pressed={selected}
        aria-label={`Select ${account.accountType} account ending ${account.accountNumber.slice(-4)}`}
      >
        <span className={styles.accountCardTop}>
          <span className={styles.accountIcon}>
            <Wallet size={21} />
          </span>

          {selected ? (
            <CheckCircle2 size={20} className={styles.selectedIcon} />
          ) : (
            <ArrowUpRight size={20} className={styles.cardArrow} />
          )}
        </span>

        <span className={styles.accountType}>{account.accountType}</span>
        <span className={styles.accountNumber}>
          {maskAccountNumber(account.accountNumber)}
        </span>

        <span className={styles.accountCardBottom}>
          <span>
            <span className={styles.balanceLabel}>Available balance</span>
            <strong>{formatMoney(account.balance, account.currency)}</strong>
          </span>
        </span>
      </button>
      <button
        type="button"
        className={styles.viewDetailsButton}
        onClick={(event) => {
          event.stopPropagation();
          onViewDetails(account);
        }}
      >
        View details
        <ArrowRight size={16} aria-hidden="true" />
      </button>
    </article>
  );
};

export default AccountCard;
