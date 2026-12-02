import axios, { AxiosError, type AxiosInstance } from "axios";
import tokenManager from "../tokenManager";

declare module "axios" {
  export interface InternalAxiosRequestConfig {
    _retry?: boolean;
    _sessionVersion?: number;
  }
}
function createApi(baseURL: string | undefined) {
  const requestTimeout = 15000;
  const axiosInstance = axios.create({
    baseURL,
    withCredentials: true,
    timeout: requestTimeout,
    headers: {
      "Content-Type": "application/json",
    },
  });

  const refreshClient = axios.create({
    baseURL,
    withCredentials: true,
    timeout: requestTimeout,
    headers: {
      "Content-Type": "application/json",
    },
  });

  const accountInstance = axios.create({
    baseURL,
    withCredentials: true,
    timeout: requestTimeout,
    headers: {
      "Content-Type": "application/json",
    },
  });

  const transactionInstance = axios.create({
    baseURL,
    withCredentials: true,
    timeout: requestTimeout,
    headers: {
      "Content-Type": "application/json",
    },
  });

  const notificationInstance = axios.create({
    baseURL,
    withCredentials: true,
    timeout: requestTimeout,
    headers: {
      "Content-Type": "application/json",
    },
  });

  let refreshPromise: {
    sessionVersion: number;
    promise: Promise<string>;
  } | null = null;

  let isRedirecting = false;

  async function refreshAccessToken(sessionVersion: number): Promise<string> {
    const response = await refreshClient.post<unknown>("/auth/refresh", {});

    if (sessionVersion !== tokenManager.getSessionVersion()) {
      throw new Error("Authentication session has ended");
    }

    const payload = response.data;
    const newAccessToken =
      typeof payload === "object" &&
      payload !== null &&
      "accessToken" in payload
        ? payload.accessToken
        : undefined;

    if (typeof newAccessToken !== "string" || !newAccessToken.trim()) {
      throw new Error("Refresh response did not contain a valid accessToken");
    }

    tokenManager.setAccessToken(newAccessToken);

    return newAccessToken;
  }

  function restoreSession(): Promise<string> {
    const sessionVersion = tokenManager.getSessionVersion();

    if (!refreshPromise || refreshPromise.sessionVersion !== sessionVersion) {
      const promise = refreshAccessToken(sessionVersion).finally(() => {
        if (refreshPromise?.promise === promise) {
          refreshPromise = null;
        }
      });
      refreshPromise = { sessionVersion, promise };
    }

    return refreshPromise.promise;
  }

  const isPublicAuthRequest = (url: string | undefined) => {
    const path = url?.split("?")[0];
    return (
      path === "/auth/login" ||
      path === "/auth/logout" ||
      path === "/auth/public/register"
    );
  };

  const attachAuthInterceptors = (instance: AxiosInstance) => {
    instance.interceptors.request.use((config) => {
      const accessToken = tokenManager.getAccessToken();
      config._sessionVersion = tokenManager.getSessionVersion();

      if (accessToken) {
        config.headers.Authorization = `Bearer ${accessToken}`;
      }

      return config;
    });

    instance.interceptors.response.use(
      (response) => response,
      async (error: AxiosError) => {
        if (import.meta.env.DEV) {
          console.error("API request failed", {
            status: error.response?.status,
            url: error.config?.url,
            method: error.config?.method,
            message: error.message,
          });
        }

        const originalRequest = error.config;

        if (
          error.response?.status !== 401 ||
          !originalRequest ||
          originalRequest._retry ||
          originalRequest._sessionVersion !==
            tokenManager.getSessionVersion() ||
          !tokenManager.getAccessToken() ||
          isPublicAuthRequest(originalRequest.url)
        ) {
          return Promise.reject(error);
        }

        originalRequest._retry = true;
        const sessionVersion = tokenManager.getSessionVersion();

        try {
          const newAccessToken = await restoreSession();
          originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
          return instance(originalRequest);
        } catch (refreshError) {
          if (sessionVersion === tokenManager.getSessionVersion()) {
            tokenManager.clearTokens();

            if (!isRedirecting) {
              isRedirecting = true;
              window.location.href = "/login";
            }
          }

          return Promise.reject(refreshError);
        }
      },
    );
  };

  [axiosInstance, accountInstance, transactionInstance, notificationInstance].forEach(
    attachAuthInterceptors,
  );

  return {
    accountInstance,
    axiosInstance,
    restoreSession,
    transactionInstance,
    notificationInstance,
  };
}
const api = createApi(
  import.meta.env.DEV ? "" : import.meta.env.VITE_API_BASE_URL,
);

export default api;
