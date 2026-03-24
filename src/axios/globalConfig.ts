import { setCredentials, logout } from "@/redux/feature/auth/authSlice";
import { toast } from "sonner";
import { showToast } from "@/utils/toast";
import type { Store } from "@reduxjs/toolkit";
import axios, { type AxiosRequestConfig } from "axios";

const baseUrl = import.meta.env.VITE_SERVER_URL || "http://localhost:8080/";
if (!import.meta.env.VITE_SERVER_URL) {
  console.warn(
    "VITE_SERVER_URL not set, using default: http://localhost:8080/",
  );
}

const axiosInstance = axios.create({
  baseURL: baseUrl,
  headers: {
    "Content-Type": "application/json",
  },
});

export default axiosInstance;

// Add a request interceptor
export const setupInterceptors = (store: Store) => {
  axiosInstance.interceptors.request.use(
    async function (config) {
      const auth = (store.getState() as any).auth;
      const accessToken = auth?.token;
      if (accessToken) {
        config.headers.Authorization = `Bearer ${accessToken}`;
      }

      // If data is FormData, remove the Content-Type header so the browser
      // can generate the correct multipart/form-data boundary
      if (config.data instanceof FormData) {
        delete config.headers["Content-Type"];
      }

      return config;
    },
    function (error) {
      // Do something with request error
      return Promise.reject(error);
    },
  );

  // Function to refresh the access token
  async function refreshAccessToken(refreshToken: string): Promise<
    | {
        newAccessToken: string;
        newRefreshToken: string;
      }
    | undefined
  > {
    try {
      // Set Authorization header with the refresh token
      axios.defaults.headers.common["Authorization"] = `Bearer ${refreshToken}`;

      // Make a POST request to refresh the access token
      const response = await axios.post(`${baseUrl}api/auth/refreshToken`, {
        refreshToken,
      });

      // toast.success("Refresh token was called")
      // console.log("Refresh token was called")

      // Extract the new access token and refresh token from the response
      const newAccessToken = response.data.data.accessToken;
      const newRefreshToken = response.data.data.refreshToken;

      // Update the default Authorization header with the new access token
      axiosInstance.defaults.headers.common["Authorization"] =
        `Bearer ${newAccessToken}`;

      // Also update the global Axios default headers with the new access token
      axios.defaults.headers.common["Authorization"] =
        `Bearer ${newAccessToken}`;

      // Return the new access token and refresh token
      return { newAccessToken, newRefreshToken };
    } catch (error) {
      // refresh token is probably invalid/expired
      store.dispatch(logout());
      // throw error // Handle the error appropriately in your application
    }
  }

  // Create a list to hold the request queue
  const refreshAndRetryQueue: RetryQueueItem[] = [];

  // Flag to prevent multiple token refresh requests
  let isRefreshing = false;

  // Flag to prevent multiple network error toasts
  let hasShownNetworkError = false;

  // Add a response interceptor
  axiosInstance.interceptors.response.use(
    async (response) => response,
    async (error) => {
      const originalRequest: AxiosRequestConfig = error.config;

      if (error.response && error.response.status === 401) {
        // Check if we already have a refresh token
        const auth = (store.getState() as any).auth;
        const refreshToken = auth?.refreshToken;
        
        // If no refresh token, logout immediately
        if (!refreshToken) {
          console.log("No refresh token available, logging out");
          showToast.warning("Session expired. Please login again.");
          store.dispatch(logout());
          return Promise.reject(error);
        }
        
        if (!isRefreshing) {
          // Set isRefreshing flag to prevent multiple token refresh requests
          isRefreshing = true;
          try {
            // Refresh the access token
            const newToken = await refreshAccessToken(refreshToken);
            if (!newToken) throw new Error("Invalid token");

            // Dispatch action to update the token in Redux store
            store.dispatch(
              setCredentials({
                user: auth.user,
                token: newToken.newAccessToken,
                refreshToken: newToken.newRefreshToken,
              }),
            );

            // Retry all requests in the queue with the new token
            refreshAndRetryQueue.forEach(({ config, resolve, reject }) => {
              axiosInstance
                .request(config)
                .then((response) => resolve(response))
                .catch((err) => reject(err));
            });

            // Clear the queue after retrying requests
            refreshAndRetryQueue.length = 0;

            // Retry the original request
            return axiosInstance(originalRequest);
          } catch (refreshError) {
            // Handle token refresh error - logout user
            console.log("Token refresh failed, logging out user");
            showToast.warning("Session expired. Please login again.");
            store.dispatch(logout());
            
            // Reject all queued requests
            refreshAndRetryQueue.forEach(({ reject }) => {
              reject(refreshError);
            });
            refreshAndRetryQueue.length = 0;
            
            throw refreshError;
          } finally {
            // Reset isRefreshing flag after token refresh is complete
            isRefreshing = false;
          }
        }

        // Add the original request to the queue if token is being refreshed
        return new Promise<void>((resolve, reject) => {
          refreshAndRetryQueue.push({
            config: originalRequest,
            resolve,
            reject,
          });
        });
      } else if (error && error.code === "ERR_NETWORK") {
        // Only show network error toast once
        if (!hasShownNetworkError) {
          hasShownNetworkError = true;
          toast.error(
            "Connection problems ! Please check your internet connection",
            {
              style: { backgroundColor: "#fcdede", color: "#dd1a1a" },
            },
          );

          // Reset the flag after 5 seconds to allow showing the error again if needed
          setTimeout(() => {
            hasShownNetworkError = false;
          }, 5000);
        }
      } else {
        console.log(error);
        // toast.error(`${error.message}`, {
        //   style: { backgroundColor: "#fcdede", color: "#dd1a1a" },
        // });
      }

      // console.log(error.code);
      // httpErrorHandler(error)
      // Return a Promise rejection if the status code is not 401
      return Promise.reject(error);
    },
  );
};

// Define the structure of a retry queue item
interface RetryQueueItem {
  resolve: (value?: any) => void;
  reject: (error?: any) => void;
  config: AxiosRequestConfig;
}
