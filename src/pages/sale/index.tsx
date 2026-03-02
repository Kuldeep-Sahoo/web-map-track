import { useState, useCallback, useMemo } from "react";
import Billheader from "./components/Billheader";
import SalesTable from "./components/SalesTable";
import TotalBilling from "@/components/TotalBilling";
import { generatePrintableBill } from "./utils/printUtility";

import type { RowData } from "@/types/type";
import { createEmptyRow } from "./components/SalesTable";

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
        totalQty += row.qty || 0;
        // MRP Value calculation: Quantity * MRP (unit price from product data)
        mrpValue += row.qty * parseFloat(row.mrp) || 0;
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

