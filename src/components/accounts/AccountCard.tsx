import { ArrowUpRight, CheckCircle2, Wallet } from "lucide-react";
import type { AccountResponse } from "../../types/AccountTypes";
import styles from "./Accounts.module.css";

interface AccountCardProps {
  account: AccountResponse;
  selected: boolean;
  onSelect: (account: AccountResponse) => void;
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

const AccountCard = ({ account, selected, onSelect }: AccountCardProps) => {
  return (
    <button
      type="button"
      className={`${styles.accountCard} ${
        selected ? styles.selectedAccountCard : ""
      }`}
      onClick={() => onSelect(account)}
      aria-pressed={selected}
      aria-label={`Select ${account.accountType} account ending ${account.accountNumber.slice(-4)}`}
    >
      <div className={styles.accountCardTop}>
        <div className={styles.accountIcon}>
          <Wallet size={21} />
        </div>

        {selected ? (
          <CheckCircle2 size={20} className={styles.selectedIcon} />
        ) : (
          <ArrowUpRight size={20} className={styles.cardArrow} />
        )}
      </div>

      <p className={styles.accountType}>{account.accountType}</p>

      <p className={styles.accountNumber}>
        {maskAccountNumber(account.accountNumber)}
      </p>

      <div className={styles.accountCardBottom}>
        <div>
          <span>Available balance</span>
          <h3>{formatMoney(account.balance, account.currency)}</h3>
        </div>
      </div>
    </button>
  );
};

export default AccountCard;
