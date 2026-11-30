import { useCallback, useEffect, useState } from "react";
import { transactionService } from "../services/transactionService";
import type { Transaction } from "../types/TransactionType";

export const useAccountTransactions = (accountNumber: string | null) => {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [totalElements, setTotalElements] = useState(0);

  const loadTransactions = useCallback(async () => {
    if (!accountNumber) {
      setTransactions([]);
      setTotalPages(0);
      setTotalElements(0);
      setError(null);
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError(null);
      const data = await transactionService.accountTransactions(
        accountNumber,
        page,
        10,
      );
      setTransactions(data.content ?? []);
      setTotalPages(data.totalPages ?? 0);
      setTotalElements(data.totalElements ?? data.content?.length ?? 0);
    } catch {
      setTransactions([]);
      setError("Failed to fetch transactions");
    } finally {
      setLoading(false);
    }
  }, [accountNumber, page]);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      void loadTransactions();
    }, 0);

    return () => window.clearTimeout(timeoutId);
  }, [loadTransactions]);

  const retry = useCallback(() => {
    void loadTransactions();
  }, [loadTransactions]);

  return {
    transactions,
    loading,
    error,
    page,
    totalPages,
    totalElements,
    setPage,
    retry,
  };
};
