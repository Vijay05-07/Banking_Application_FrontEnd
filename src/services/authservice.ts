import api from "./api/axiosInstance";
import tokenManager from "./tokenManager";

const { axiosInstance, restoreSession: restoreAccessSession } = api;

export interface LoginRequest {
  loginId: string;
  password: string;
}

export interface LoginResponse {
  accessToken: string;
  tokenType: string;
  expiresIn: number;
}

export interface RegisterRequest {
  userName: string;
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  phoneNumber: number;
}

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
