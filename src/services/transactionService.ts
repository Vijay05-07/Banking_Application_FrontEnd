import api from "./api/axiosInstance";
import type {
  Transaction,
  TransactionPageResponse,
} from "../types/TransactionType";

const { transactionInstance } = api;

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
      return {
        content: response.data,
        totalPages: response.data.length === 0 ? 0 : 1,
        totalElements: response.data.length,
        number: page,
      };
    }

    return response.data;
  },
};
