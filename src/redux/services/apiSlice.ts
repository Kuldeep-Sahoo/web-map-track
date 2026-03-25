import { createApi } from "@reduxjs/toolkit/query/react"
import type { BaseQueryFn } from "@reduxjs/toolkit/query"
import type { AxiosRequestConfig, AxiosError } from "axios"
import axiosInstance from "@/axios/globalConfig"
import { logout, setCredentials } from "../feature/auth/authSlice"
import { showToast } from "@/utils/toast"

const axiosBaseQuery =
  (): BaseQueryFn<
    {
      url: string;
      method: AxiosRequestConfig["method"];
      data?: AxiosRequestConfig["data"];
      params?: AxiosRequestConfig["params"];
      headers?: AxiosRequestConfig["headers"];
    },
    unknown,
    unknown
  > =>
  async ({ url, method, data, params, headers }, { getState, dispatch }) => {
    const token = (getState() as any).auth?.token;
    const refreshToken = (getState() as any).auth?.refreshToken;
    const authHeaders = token ? { Authorization: `Bearer ${token}` } : {};
    
    try {
      const finalHeaders: any = { ...authHeaders, ...headers };
      
      // Override global application/json when sending FormData
      // Removing the Content-Type header entirely lets the browser automatically set it with the multipart boundary
      if (data instanceof FormData) {
        delete finalHeaders["Content-Type"];
      }

      const response = await axiosInstance({
        url: url,
        method,
        data,
        params,
        headers: finalHeaders,
      });
      return { data: response.data };
    } catch (axiosError) {
      const err = axiosError as AxiosError;

      // Handle 401 Unauthorized responses
      if (err.response?.status === 401) {
        // Try to refresh the token if we have a refresh token
        if (refreshToken) {
          try {
            console.log('Attempting to refresh token...');
            const refreshResponse = await axiosInstance({
              url: "auth/refresh",
              method: "POST",
              data: { refreshToken },
            });

            if (refreshResponse.data.success && refreshResponse.data.token) {
              const newToken = refreshResponse.data.token;
              const user = (getState() as any).auth?.user;
              
              // Update Redux store with new token
              dispatch(setCredentials({
                user,
                token: newToken,
                refreshToken
              }));

              console.log('Token refreshed successfully, retrying original request...');
              
              // Retry the original request with the new token
              const retryResponse = await axiosInstance({
                url: url,
                method,
                data,
                params,
                headers: { ...headers, Authorization: `Bearer ${newToken}` },
              });
              return { data: retryResponse.data };
            }
          } catch (refreshError) {
            console.error('Token refresh failed:', refreshError);
          }
        }
        
        // If refresh failed or no refresh token, logout user
        console.log('Unauthorized access detected - logging out user');
        showToast.warning("Session expired. Please login again.");
        dispatch(logout());
      }

      return {
        error: {
          status: err.response?.status,
          data: err.response?.data || err.message,
        },
      };
    }
  };

const apiSlice = createApi({
  reducerPath: "api",
  baseQuery: axiosBaseQuery(),
  tagTypes: ["stock","updatedStock", "Orders", "OrderDetails", "Users", "UserDetail", "UserProfiles", "UserOrders", "Products"],
  endpoints: () => ({}),
})

export default apiSlice

