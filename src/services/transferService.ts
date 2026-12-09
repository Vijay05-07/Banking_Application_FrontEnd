import type { TransferRequest } from "../types/TransferTypes";
import api from "./api/axiosInstance";

const { transactionInstance } = api;

export const transferService = {
  async initiateTransfer(transferRequest: TransferRequest): Promise<void> {
    await transactionInstance.post(
      "/api/v1/transactions/transfers",
      transferRequest,
    );
  },
};
