import api from "./api/axiosInstance";
import type {
  MonthlyTransactionAnalytics,
  recentTransactionResponse,
  Transaction,
  TransactionPageResponse,
  TransactionSummary,
} from "../types/TransactionType";

const { transactionInstance } = api;

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null;

const isTransaction = (value: unknown): value is Transaction => {
  if (!isRecord(value)) return false;

  return (
    (typeof value.id === "string" || typeof value.id === "number") &&
    typeof value.transactionType === "string" &&
    typeof value.amount === "number" &&
    typeof value.currency === "string" &&
    typeof value.status === "string" &&
    typeof value.createdAt === "string"
  );
};

const isRecentTransaction = (
  value: unknown,
): value is recentTransactionResponse[number] => {
  if (!isRecord(value)) return false;

  return (
    typeof value.reference === "string" &&
    typeof value.type === "string" &&
    typeof value.status === "string" &&
    typeof value.amount === "number" &&
    typeof value.currency === "string" &&
    typeof value.createdAt === "string" &&
    typeof value.updatedAt === "string" &&
    (value.sourceAccount === null || typeof value.sourceAccount === "string") &&
    (value.destinationAccount === null ||
      typeof value.destinationAccount === "string") &&
    (value.failureReason === null || typeof value.failureReason === "string")
  );
};

export const transactionService = {
  async myTransactions(): Promise<Transaction[]> {
    const response = await transactionInstance.get<Transaction[]>(
      "/api/v1/transaction/me",
    );

    return response.data;
  },

  async accountTransactions(
    accountNumber: string,
    page: number,
    size: number,
  ): Promise<TransactionPageResponse> {
    const response = await transactionInstance.get<
      TransactionPageResponse | Transaction[]
    >(`/api/v1/transactions/account/${encodeURIComponent(accountNumber)}`, {
      params: { page, size },
    });

    if (Array.isArray(response.data)) {
      if (!response.data.every(isTransaction)) {
        throw new Error("Invalid account transactions response.");
      }

      return {
        content: response.data,
        totalPages: response.data.length === 0 ? 0 : 1,
        totalElements: response.data.length,
        number: page,
      };
    }

    return response.data;
  },

  async recentTransactions(
    accountId: number,
  ): Promise<recentTransactionResponse> {
    const response = await transactionInstance.get<unknown>(
      `/transactions/recent/${accountId}`,
    );

    if (
      !Array.isArray(response.data) ||
      !response.data.every(isRecentTransaction)
    ) {
      throw new Error("Recent transactions API returned an invalid response.");
    }

    return response.data;
  },
  async transactionSummary(): Promise<TransactionSummary> {
    const response = await transactionInstance.get<TransactionSummary>(
      "transactions/current-month-summary",
    );
    return response.data;
  },

  async monthlyTransactionAnalytics(): Promise<MonthlyTransactionAnalytics[]> {
    const response = await transactionInstance.get<
      MonthlyTransactionAnalytics[]
    >("transactions/analytics/monthly");
    return response.data;
  },
};
