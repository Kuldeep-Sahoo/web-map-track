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