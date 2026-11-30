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

  return {
    accounts,
    accountLoading,
    accountError,
    getMyAccounts,
  };
};
