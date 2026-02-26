// Types and Helper Functions
export interface RowData {
  id: string;
  productName: string;
  productImage: string;
  pack: string;
  packSize: number;
  mrpS: string;
  mrp: string;
  batch: string;
  exp: string;
  hsn: string;
  sgst: string;
  cgst: string;
  qty: number;
  tab: number;
  dis: string;
  amount: string;
  free: string;
  gst: string;
}
export interface SalesRow {
  date: string;
  billing: string;
  cashSales: number;
  cashSR: string;
  cashTotal: number;
  creditSales: number;
  creditSR: string;
  creditTotal: number;
  total: number;
  items: number;
  avgItems: number;
  qty: number;
  avgQty: number;
  bills: number;
}
export interface SalesTableProps {
  rows: RowData[];
  setRows: React.Dispatch<React.SetStateAction<RowData[]>>;
  avgDiscount: string;
  updateRow: (id: string, updates: Partial<RowData>) => void;
  applyGlobalDiscount: (discount: string) => void;
  handlePrint: () => void;
}

export interface PurchaseTableProps {
  rows: RowData[];
  setRows: React.Dispatch<React.SetStateAction<RowData[]>>;
  updateRow: (id: string, updates: Partial<RowData>) => void;
  handlePrint: () => void;
}
// Define the shape of a Column using Generics (T)
export interface Column<T> {
  header: string;
  accessor: keyof T | "custom"; // Key of the data object, or "custom" for computed columns
  cell?: (value: any, row: T) => React.ReactNode;
  footer?: (data: T[]) => React.ReactNode;
}

export interface DynamicListTableProps<T> {
  columns: Column<T>[];
  data: T[];
  showFooter?: boolean;
}
export interface SalesData {
  date: string;
  cashSales: number;
  cashSR: number;
  cashTotal: number;
  creditSales: number;
  creditSR: number;
  creditTotal: number;
  total: number;
  items: number;
  avgItems: number;
  qty: number;
  avgQty: number;
  bills: number;
}

export interface PurchaseData {
  date: string;
  cashPurchase: number;
  cashPR: number; // Purchase Return
  cashTotal: number;
  creditPurchase: number;
  creditPR: number; // Purchase Return
  creditTotal: number;
  totalPurchase: number;
}