import api from "./api/axiosInstance";
import type { AccountResponse } from "../types/AccountTypes";

const { accountInstance } = api;

export type { AccountResponse } from "../types/AccountTypes";

export const accountService = {
  async myAccounts(): Promise<AccountResponse[]> {
    const response = await accountInstance.get<AccountResponse[]>(
      "/api/v1/accounts/me",
    );

    return response.data;
  },

  async createAccount(
    accountType: string,
    currency: string,
  ): Promise<AccountResponse> {
    const response = await accountInstance.post<AccountResponse>(
      "/api/v1/accounts",
      { accountType, currency },
    );

    return response.data;
  },

  async getAccountDetails(accountNumber: string): Promise<AccountResponse> {
    const response = await accountInstance.get<AccountResponse>(
      `/api/v1/accounts/by-number/${encodeURIComponent(accountNumber)}`,
    );
    return response.data;
  },
};
