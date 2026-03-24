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
  }),
  overrideExisting: false,
});

export const { useLoginMutation } = loginApi;
