import { useState, useCallback, useMemo } from "react";
import Billheader from "./components/Billheader";
import SalesTable from "./components/SalesTable";
import TotalBilling from "./components/TotalBilling";
import { generatePrintableBill } from "./utils/printUtility";

// Removed unused medicine image imports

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

export const createEmptyRow = (): RowData => ({
  id: Math.random().toString(36).substr(2, 9),
  productName: "",
  productImage: "",
  pack: "",
  packSize: 0,
  tab: 0,
  batch: "",
  exp: "",
  mrpS: "0.00",
  qty: 0,
  mrp: "0.00",
  dis: "10.00",
  hsn: "",
  sgst: "0.00",
  cgst: "0.00",
  amount: "0.00",
});

function Sale() {
  const [rows, setRows] = useState<RowData[]>(
    Array(5)
      .fill(null)
      .map(() => createEmptyRow()),
  );
  const [avgDiscount, setAvgDiscount] = useState("10.00");

  const calculateAmount = useCallback((row: RowData) => {
    const qty = row.qty || 0;
    const tab = row.tab || 0;
    const packSize = row.packSize || 1;
    const rate = parseFloat(row.mrpS) || 0;
    const discountPercent = parseFloat(row.dis) || 0;
    const sgstPercent = parseFloat(row.sgst) || 0;
    const cgstPercent = parseFloat(row.cgst) || 0;

    const totalUnits = qty * packSize + tab;
    const unitPrice = rate / packSize;
    const taxableAmount = totalUnits * unitPrice * (1 - discountPercent / 100);
    const finalAmount = taxableAmount * (1 + (sgstPercent + cgstPercent) / 100);

    return finalAmount.toFixed(2);
  }, []);

  const updateRow = useCallback(
    (id: string, updates: Partial<RowData>) => {
      setRows((prev) =>
        prev.map((row) => {
          if (row.id === id) {
            const updatedRow = { ...row, ...updates };
            updatedRow.amount = calculateAmount(updatedRow);
            return updatedRow;
          }
          return row;
        }),
      );
    },
    [calculateAmount],
  );

  const applyGlobalDiscount = (discount: string) => {
    setAvgDiscount(discount);
    setRows((prev) =>
      prev.map((row) => {
        if (!row.productName) return row;
        const updatedRow = { ...row, dis: discount };
        updatedRow.amount = calculateAmount(updatedRow);
        return updatedRow;
      }),
    );
  };

  const totals = useMemo(() => {
    let totalItems = 0;
    let totalQty = 0;
    let mrpValue = 0;
    let totalInvoice = 0;

    rows.forEach((row) => {
      if (row.productName) {
        totalItems += 1;
        totalQty += (row.qty || 0);
        // MRP Value calculation: Quantity * MRP (unit price from product data)
        mrpValue += (row.qty * parseFloat(row.mrp) || 0);
        totalInvoice += parseFloat(row.amount) || 0;
      }
    });

    return {
      totalItems,
      totalQty,
      mrpValue: mrpValue.toFixed(2),
      invoiceValue: totalInvoice.toFixed(2),
    };
  }, [rows]);

  const handlePrint = () => {
    generatePrintableBill(rows, totals, avgDiscount);
  };

  return (
    <div className="flex flex-col gap-6 max-w-350 mx-auto">
      <Billheader />
      <SalesTable
        rows={rows}
        setRows={setRows}
        avgDiscount={avgDiscount}
        updateRow={updateRow}
        applyGlobalDiscount={applyGlobalDiscount}
        handlePrint={handlePrint}
      />
      <TotalBilling
        Total_Items={totals.totalItems}
        Invoice_Value={totals.invoiceValue}
        Discount={avgDiscount + "%"}
        MRP_Value={totals.mrpValue}
        Total_Qty={totals.totalQty}
      />
    </div>
  );
}

export default Sale;
