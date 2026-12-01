import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, MotionConfig } from "motion/react";
import type { AccountResponse } from "../../../types/AccountTypes";
import { useAccounts } from "../../../hooks/useAccounts";
import { useAccountTransactions } from "../../../hooks/useAccountTransactions";
import AccountsHeader from "../../../components/accounts/AccountsHeader";
import AccountSummary from "../../../components/accounts/AccountSummary";
import AccountList from "../../../components/accounts/AccountList";
import SelectedAccountSection from "../../../components/accounts/SelectedAccountSection";
import AddAccountModal from "../../../components/accounts/AddAccountModal";
import styles from "./AccountsPage.module.css";

const AccountsPage = () => {
  const [showAddAccount, setShowAddAccount] = useState(false);
  const [selectedAccountNumber, setSelectedAccountNumber] = useState<
    string | null
  >(null);
  const navigate = useNavigate();

  const {
    accounts,
    accountLoading: loading,
    accountError: error,
    getMyAccounts,
    createAccount,
  } = useAccounts();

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

  const handleViewDetails = (account: AccountResponse) => {
    navigate(`/accounts/${encodeURIComponent(account.accountNumber)}`);
  };

  return (
    <MotionConfig reducedMotion="user">
      <motion.main
        className={styles.accountsPage}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        <AccountsHeader onAddAccount={() => setShowAddAccount(true)} />

        {showAddAccount && (
          <AddAccountModal
            onClose={() => setShowAddAccount(false)}
            onCreate={createAccount}
          />
        )}

        {loading && accounts.length === 0 ? (
          <div className={styles.pageMessage} role="status">
            Loading your accounts...
          </div>
        ) : error && accounts.length === 0 ? (
          <div className={styles.pageError} role="alert">
            <p>{error}</p>
            <button type="button" onClick={() => void getMyAccounts()}>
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
              onViewDetails={handleViewDetails}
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
      </motion.main>
    </MotionConfig>
  );
};

export default AccountsPage;
