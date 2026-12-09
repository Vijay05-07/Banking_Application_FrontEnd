import { useCallback, useState } from "react";
import { transactionService } from "../services/transactionService";
import type {
  MonthlyTransactionAnalytics,
  TransactionSummary,
} from "../types/TransactionType";

export const useTransaction = () => {
  const [transactionSummary, setTransactionSummary] =
    useState<TransactionSummary | null>(null);
  const [monthlyTransactionAnalytics, setMonthlyTransactionAnalytics] =
    useState<MonthlyTransactionAnalytics[] | null>(null);
  const [transactionError, setTransactionError] = useState<string | null>(null);
  const [transactionLoading, setTransactionloading] = useState(false);

  const getMyTransactions = useCallback(async () => {
    try {
      setTransactionloading(true);
      setTransactionError(null);

      const data = await transactionService.transactionSummary();

      setTransactionSummary(data);

      return data;
    } catch (error) {
      setTransactionError("failed to fetch transaction");
      throw error;
    } finally {
      setTransactionloading(false);
    }
  }, []);

  const getMonthlyTransactionAnalytics = useCallback(async () => {
    try {
      setTransactionloading(true);
      setTransactionError(null);

      const data = await transactionService.monthlyTransactionAnalytics();

      return setMonthlyTransactionAnalytics(data);
    } catch (error) {
      setTransactionError("failed to fetch transaction");
      throw error;
    } finally {
      setTransactionloading(false);
    }
  }, []);

  return {
    transactionSummary,
    transactionError,
    transactionLoading,
    getMyTransactions,
    monthlyTransactionAnalytics,
    getMonthlyTransactionAnalytics,
  };
};
