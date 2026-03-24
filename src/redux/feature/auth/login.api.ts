import apiSlice from "../../services/apiSlice";

export const loginApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    login: builder.mutation({
      query: (credentials) => ({
        url: "auth/login",
        method: "POST",
        data: credentials,
      }),
    }),
    getCurrentUser: builder.query({
      query: () => ({
        url: "auth/me",
        method: "GET",
      }),
    }),
    refreshToken: builder.mutation({
      query: () => ({
        url: "auth/refresh",
        method: "POST",
      }),
    }),
  }),
  overrideExisting: false,
});

export const { useLoginMutation, useGetCurrentUserQuery, useRefreshTokenMutation } = loginApi;
