import apiSlice from "../../services/apiSlice"

export interface ProductRequest {
  ip_sku: string
  ip_name: string
  ip_generic_name: string
  ip_description: string
  ip_category: string
  ip_hsn_code: string
  ip_gst_percent: number
  ip_mrp: number
  ip_barcode: string
  ip_is_batch_required: boolean
  ip_is_expiry_required: boolean
  ip_product_code: string
  ip_manufacturer: string
  ip_unit_of_measure: string
  ip_pack_size: string
  ip_image_url: string
}

export interface ProductResponse {
  success: boolean
  data: {
    ip_product_id: number
    ip_sku: string
    ip_name: string
    ip_generic_name: string
    ip_description: string
    ip_category: string
    ip_hsn_code: string
    ip_gst_percent: string
    ip_mrp: string
    ip_selling_price: string | null
    ip_barcode: string
    ip_is_batch_required: boolean
    ip_is_expiry_required: boolean
    ip_created_at: string
    ip_updated_at: string
    ip_is_active: boolean
    ip_org_id: number
    ip_product_code: string
    ip_available_qn: string | null
    ip_threshold_qn: number
    ip_image_url: string
    ip_manufacturer: string
    ip_unit_of_measure: string
    ip_pack_size: string
  }
}

export interface FileUploadResponse {
  success: boolean
  message: string
  data: {
    key: string
  }
}

export interface SignedUrlResponse {
  success: boolean
  signed_url: string
}

export const productApi = apiSlice.injectEndpoints({
  endpoints: (builder: any) => ({
    createProduct: builder.mutation({
      query: (productData: ProductRequest) => ({
        url: "/products",
        method: "POST",
        data: productData,
      }),
    }),
    uploadFile: builder.mutation({
      query: (formData: FormData) => ({
        url: "/file/upload",
        method: "POST",
        data: formData,
      }),
    }),
    getSignedUrl: builder.query({
      query: (key: string) => ({
        url: `/file/getsignedurl`,
        method: "GET",
        params: { key },
      }),
    }),
  }),
})

export const {
  useCreateProductMutation,
  useUploadFileMutation,
  useGetSignedUrlQuery,
} = productApi
