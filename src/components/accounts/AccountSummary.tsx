import { Wallet, CreditCard, TrendingUp } from "lucide-react";
import type { AccountResponse } from "../../types/AccountTypes";
import styles from "./Accounts.module.css";

interface AccountSummaryProps {
  accounts: AccountResponse[];
}

const formatMoney = (amount: number, currency: string) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency,
    maximumFractionDigits: 2,
  }).format(amount);

const AccountSummary = ({ accounts }: AccountSummaryProps) => {
  const accountCount = accounts.length;

  const balances = accounts.reduce<Record<string, number>>(
    (totals, account) => {
      const currency = account.currency;
      totals[currency] = (totals[currency] ?? 0) + account.balance;
      return totals;
    },
    {},
  );

  return (
    <section className={styles.summaryGrid} aria-label="Account summary">
      <article className={styles.summaryCard}>
        <div className={styles.summaryIcon}>
          <Wallet size={21} />
        </div>
        <p>Total Accounts</p>
        <h2>{accountCount}</h2>
        <span>Active banking accounts</span>
      </article>

      <article className={styles.summaryCard}>
        <div className={styles.summaryIcon}>
          <CreditCard size={21} />
        </div>
        <p>Account Balances</p>
        {Object.entries(balances).length > 0 ? (
          Object.entries(balances).map(([currency, amount]) => (
            <h2 className={styles.balanceValue} key={currency}>
              {formatMoney(amount, currency)}
            </h2>
          ))
        ) : (
          <h2>—</h2>
        )}
        <span>Combined by currency</span>
      </article>

      <article className={styles.summaryCard}>
        <div className={styles.summaryIcon}>
          <TrendingUp size={21} />
        </div>
        <p>Account Types</p>
        <h2>{new Set(accounts.map((account) => account.accountType)).size}</h2>
        <span>Different account types</span>
      </article>
    </section>
  );
};

export default AccountSummary;
