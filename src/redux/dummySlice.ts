// import apiSlice from "../services/api"
import apiSlice from "../redux/services/apiSlice"
const extendedApi = apiSlice.injectEndpoints({
  endpoints: (build) => ({
    dummyList: build.query<{}, {}>({
      query: (data) => ({
        url: `dummy`,
        method: "post",
        data,
      }),
      providesTags: [],
    }),
    updateDummy: build.mutation<{}, {}>({
      query: (data) => ({
        url: "dummy",
        method: "post",
        data,
      }),
      invalidatesTags: [],
    }),
  }),
})

export const { useDummyListQuery, useUpdateDummyMutation } = extendedApi