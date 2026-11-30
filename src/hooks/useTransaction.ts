import { useCallback, useState } from "react";
import { transactionService } from "../services/transactionService";
import type { Transaction } from "../types/TransactionType";

export const useTransaction = () => {
  const [transactions, setTransaction] = useState<Transaction[]>([]);
  const [transactionError, setTransactionError] = useState<string | null>(null);
  const [transactionLoading, setTransactionloading] = useState(false);

  const getMyTransactions = useCallback(async () => {
    try {
      setTransactionloading(true);
      setTransactionError(null);

      const data = await transactionService.myTransactions();

      setTransaction(data);

      return data;
    } catch (error) {
      setTransactionError("failed to fetch transaction");
      throw error;
    } finally {
      setTransactionloading(false);
    }
  }, []);

  return {
    transactions,
    transactionError,
    transactionLoading,
    getMyTransactions,
  };
};
