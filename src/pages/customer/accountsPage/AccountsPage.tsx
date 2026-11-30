import { useEffect, useState } from "react";
import type { AccountResponse } from "../../../types/AccountTypes";
import { useAccounts } from "../../../hooks/useAccounts";
import { useAccountTransactions } from "../../../hooks/useAccountTransactions";

import AccountsHeader from "../../../components/accounts/AccountsHeader";
import AccountSummary from "../../../components/accounts/AccountSummary";
import AccountList from "../../../components/accounts/AccountList";
import SelectedAccountSection from "../../../components/accounts/SelectedAccountSection";

import styles from "./AccountsPage.module.css";

const AccountsPage = () => {
  const {
    accounts,
    accountLoading: loading,
    accountError: error,
    getMyAccounts,
  } = useAccounts();

  const [selectedAccountNumber, setSelectedAccountNumber] = useState<
    string | null
  >(null);

  const selectedAccount =
    accounts.find(
      (account) => account.accountNumber === selectedAccountNumber,
    ) ??
    accounts[0] ??
    null;

  const {
    transactions,
    loading: transactionsLoading,
    error: transactionsError,
    page,
    totalPages,
    totalElements,
    setPage,
    retry,
  } = useAccountTransactions(selectedAccount?.accountNumber ?? null);

  useEffect(() => {
    void getMyAccounts();
  }, [getMyAccounts]);

  const handleSelectAccount = (account: AccountResponse) => {
    setSelectedAccountNumber(account.accountNumber);
    setPage(0);
  };

  const handleRetryAccounts = () => {
    void getMyAccounts();
  };

  return (
    <main className={styles.accountsPage}>
      <AccountsHeader />

      {loading && accounts.length === 0 ? (
        <div className={styles.pageMessage} role="status">
          Loading your accounts...
        </div>
      ) : error && accounts.length === 0 ? (
        <div className={styles.pageError} role="alert">
          <p>{error}</p>
          <button type="button" onClick={handleRetryAccounts}>
            Try again
          </button>
        </div>
      ) : accounts.length === 0 ? (
        <div className={styles.emptyState}>
          <h2>No accounts available</h2>
          <p>Your banking accounts will appear here once created.</p>
        </div>
      ) : (
        <>
          <AccountSummary accounts={accounts} />

          <AccountList
            accounts={accounts}
            selectedAccount={selectedAccount}
            onSelect={handleSelectAccount}
          />

          {selectedAccount && (
            <SelectedAccountSection
              account={selectedAccount}
              transactions={transactions}
              loading={transactionsLoading}
              error={transactionsError}
              page={page}
              totalPages={totalPages}
              totalElements={totalElements}
              onPageChange={setPage}
              onRetry={retry}
            />
          )}
        </>
      )}
    </main>
  );
};

export default AccountsPage;
