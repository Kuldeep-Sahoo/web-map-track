// apiSlice.ts example
import { createApi } from "@reduxjs/toolkit/query/react"
import type { BaseQueryFn } from "@reduxjs/toolkit/query"
import type { AxiosRequestConfig, AxiosError } from "axios"
import axiosInstance from "@/axios/globalConfig"
// import { logout } from "../features/auth/authSlice"
// import { showToast } from "@/utils/toast"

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
  tagTypes: ["stock","updatedStock", "Orders", "OrderDetails", "Users", "UserDetail", "UserProfiles", "UserOrders"],
  endpoints: () => ({}),
})

export default apiSlice

