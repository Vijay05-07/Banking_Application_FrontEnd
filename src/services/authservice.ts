import api from "./api/axiosInstance";
import type { LoginRequest, LoginResponse, RegisterRequest } from "../types/AuthTypes";
import tokenManager from "./tokenManager";

const { axiosInstance, restoreSession: restoreAccessSession } = api;



export const authService = {
  async restoreSession(): Promise<void> {
    await restoreAccessSession();
  },

  async login(credentials: LoginRequest): Promise<LoginResponse> {
    const response = await axiosInstance.post<LoginResponse>(
      "/auth/login",
      credentials,
      { withCredentials: true },
    );

    const data = response.data;

    tokenManager.startSession(data.accessToken);

    return data;
  },

  async logout(): Promise<void> {
    tokenManager.clearTokens();

    try {
      await axiosInstance.post("/auth/logout", {}, { withCredentials: true });
    } finally {
      tokenManager.clearTokens();
    }
  },

  async register(data: RegisterRequest) {
    const response = await axiosInstance.post("/auth/public/register", data);

    return response.data;
  },
};
