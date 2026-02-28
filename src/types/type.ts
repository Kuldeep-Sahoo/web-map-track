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

export type BillType = "Cash" | "Credit";

export interface SaleRow {
  id: number;
  date: string;
  bill: string;
  mobile: string;
  name: string;
  payType: BillType;
  billValue: number;
}

export interface ProductRow {
  id: number;
  product: string;
  image: string;
  pack: string;
  rate: number;
  qty: number;
  tab: number;
  mrp: number;
  discount: number;
  batch: string; // Added Batch
  exp: string; // Added Exp
  hsn: string; // Added HSN
  sgst: number; // Added SGST
  cgst: number; // Added CGST
}


export interface PurchaseEntry {
  id: number;
  entryNo: string;
  partyName: string;
  date: string;
  payType: BillType;
  amount: number;
  modified: string;
  modifiedBy: string;
}

export interface PurchaseProductRow {
  id: number;
  product: string;
  image: string;
  pack: string;
  batch: string;
  exp: string;
  qty: number;
  rate: number;
  free: number;
  mrp: number;
  hsn: string;
  gst: number;
  discount: number;
}

export interface ReportData {
  date: string;
  bill: string;
  pMobileNo: string;
  pName: string;
  payType: string;
  billValue: number;
  taxable: number;
  tax: number;
  taxFree: number;
}

export interface SummaryReportData {
  date: string;
  day: string;
  billing: string;
  billValue: number;
  salesAmount: number;
  tax: number;
  taxFree: number;
}

export interface GrossProfitReportData {
  date: string;
  day: string;
  salesAmount: number;
  cost: number;
  grossProfit: number;
  profitPercentage: string;
}

export interface GrossProfitDetailedReportData {
  date: string;
  bill: string;
  pMobileNo: string;
  pName: string;
  billValue: number;
  cost: number;
  grossProfit: number;
  profitPercentage: string;
}

export interface StockStatusReportData {
  description: string;
  batchNo: string;
  pack: string;
  purchasedQty: number;
  soldQty: number;
  stockLeft: number;
  leftStockValue: number;
}


export interface RowData {
  id: string;
  productName: string;
  productImage: string;
  pack: string;
  packSize: number;
  tab: number;
  batch: string;
  exp: string;
  mrpS: string;
  qty: number;
  mrp: string;
  dis: string;
  hsn: string;
  sgst: string;
  cgst: string;
  amount: string;
}