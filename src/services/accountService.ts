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
};
