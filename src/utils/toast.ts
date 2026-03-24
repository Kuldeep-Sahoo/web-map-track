import { toast } from "sonner";

export const showToast = {
  success: (message: string) => {
    toast.success(message);
  },
  
  error: (message: string, error?: any) => {
    console.error("API Error:", error);
    toast.error(message);
  },
  
  info: (message: string) => {
    toast.info(message);
  },
  
  warning: (message: string) => {
    toast.warning(message);
  },
  
  loading: (message: string) => {
    return toast.loading(message);
  }
};

// Helper function to extract meaningful error messages
export const getErrorMessage = (error: any): string => {
  if (error?.data?.message) {
    return error.data.message;
  }
  
  if (error?.message) {
    return error.message;
  }
  
  if (error?.error) {
    return error.error;
  }
  
  if (typeof error === 'string') {
    return error;
  }
  
  // Handle network errors
  if (error?.status === 401) {
    return "Authentication failed. Please login again.";
  }
  
  if (error?.status === 403) {
    return "You don't have permission to perform this action.";
  }
  
  if (error?.status === 404) {
    return "Resource not found.";
  }
  
  if (error?.status === 500) {
    return "Server error. Please try again later.";
  }
  
  if (error?.status >= 500) {
    return "Server error. Please try again later.";
  }
  
  if (error?.status >= 400) {
    return "Request failed. Please check your input and try again.";
  }
  
  return "An unexpected error occurred. Please try again.";
};

// HOC for handling API errors in mutations
export const handleApiError = (error: any, customMessage?: string) => {
  const message = customMessage || getErrorMessage(error);
  showToast.error(message, error);
};

// HOC for handling API success
export const handleApiSuccess = (message: string) => {
  showToast.success(message);
};
