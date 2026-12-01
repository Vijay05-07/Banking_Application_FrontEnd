import { accountService } from "../services/accountService";
import type { AccountResponse } from "../types/AccountTypes";
import { useCallback, useState } from "react";

export const useAccounts = () => {
  const [accounts, setAccounts] = useState<AccountResponse[]>([]);
  const [accountLoading, setAccountLoading] = useState(true);
  const [accountError, setAccountError] = useState<string | null>(null);

  const getMyAccounts = useCallback(async (): Promise<void> => {
    try {
      setAccountLoading(true);
      setAccountError(null);

      const data = await accountService.myAccounts();
      setAccounts(data);
    } catch {
      setAccountError("Failed to fetch accounts");
    } finally {
      setAccountLoading(false);
    }
  }, []);

  const createAccount = useCallback(
    async (accountType: string, currency: string): Promise<void> => {
      try {
        setAccountLoading(true);
        setAccountError(null);
        const createdAccount = await accountService.createAccount(
          accountType,
          currency,
        );
        setAccounts((prevAccounts) => [...prevAccounts, createdAccount]);
      } catch {
        setAccountError("Failed to create account");
        throw new Error("Failed to create account");
      } finally {
        setAccountLoading(false);
      }
    },
    [],
  );

  const getAccountDetails = useCallback(
    async (account: AccountResponse): Promise<void> => {
      try {
        setAccountError(null);
        const accountDetails = await accountService.getAccountDetails(
          account.accountNumber,
        );
        setAccounts((prevAccounts) =>
          prevAccounts.map((item) =>
            item.accountNumber === accountDetails.accountNumber
              ? accountDetails
              : item,
          ),
        );
      } catch {
        setAccountError("Failed to fetch account details");
      }
    },
    [],
  );

  return {
    accounts,
    accountLoading,
    accountError,
    getMyAccounts,
    createAccount,
    getAccountDetails,
  };
};
