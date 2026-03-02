import React, { useState, useMemo, useRef } from "react";
import {
  PurchaseTable,
  createEmptyPurchaseRow,
} from "./components/PurchaseTable";
import TotalBilling  from "@/components/TotalBilling";
import { AddProductDialog } from "./components/AddProductDialog";
import type { RowData } from "@/types/type";
import { Button } from "@/components/ui/button";
import { Plus, Upload } from "lucide-react";
import { generatePrintableBill } from "../sale/utils/printUtility";

function PurchasePage() {
  const [rows, setRows] = useState<RowData[]>([createEmptyPurchaseRow()]);
  const [isAddProductOpen, setIsAddProductOpen] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const updateRow = (id: string, updates: Partial<RowData>) => {
    setRows((prev) =>
      prev.map((row) => (row.id === id ? { ...row, ...updates } : row)),
    );
  };

  const totals = useMemo(() => {
    let totalItems = 0;
    let totalQty = 0;
    let mrpValue = 0;
    let totalDiscount = 0;
    let invoiceValue = 0;

    rows.forEach((row) => {
      if (!row.productName) return;

      totalItems += 1;
      const qty = row.qty || 0;
      totalQty += qty;

      const rate = parseFloat(row.mrpS) || 0;
      const mrp = parseFloat(row.mrp) || 0;
      const discountPercent = parseFloat(row.dis) || 0;
      const gstPercent = parseFloat(row.gst) || 0;

      const rowMRPValue = qty * mrp;
      const baseAmount = qty * rate;
      const rowDiscount = baseAmount * (discountPercent / 100);
      const discountedAmount = baseAmount - rowDiscount;
      const taxAmount = discountedAmount * (gstPercent / 100);
      const rowInvoiceValue = discountedAmount + taxAmount;

      mrpValue += rowMRPValue;
      totalDiscount += rowDiscount;
      invoiceValue += rowInvoiceValue;
    });

    return {
      totalItems,
      totalQty,
      mrpValue: mrpValue.toFixed(2),
      discount: totalDiscount.toFixed(2),
      invoiceValue: invoiceValue.toFixed(2),
    };
  }, [rows]);

  // const handleSubmit = () => {
  //   console.log("Submitting purchase data:", rows);
  //   // Add submission logic here
  // };

  const handlePrint = () => {
    generatePrintableBill(rows, totals, "0.00");
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      alert(
        `File "${file.name}" uploaded successfully. Excel parsing logic will be implemented here.`,
      );
    }
  };

  return (
    <div className="p-6 bg-gray-50/30 min-h-screen">
      {/* Header Section */}
      <div className="flex justify-between items-center mb-6">
        {/* <div>
          <h1 className="text-2xl font-bold text-teal-600">Purchase</h1>
          <p className="text-sm text-gray-400">
            Purchase entry detail Information
          </p>
        </div> */}
        <div className="flex gap-3">
          <Button className="bg-[#00B4A5] hover:bg-[#00B4A5]/90 text-white flex items-center gap-2 px-4 py-2 rounded-lg font-bold">
            <Plus className="h-4 w-4" /> Purchase Entry
          </Button>
          <Button
            variant="outline"
            className="border-teal-500 text-teal-600 hover:bg-teal-50 hover:text-teal-700 px-4 py-2 rounded-lg font-bold"
            onClick={() => setIsAddProductOpen(true)}
          >
            Add Product
          </Button>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-6">
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center gap-8">
            <div>
              <span className="text-teal-600 font-bold mr-2">Bill No :</span>
              <span className="font-bold text-gray-800">A011781</span>
            </div>

            <input
              type="file"
              ref={fileInputRef}
              className="hidden"
              accept=".xlsx, .xls"
              onChange={handleFileUpload}
            />
            <div className="flex items-center gap-4">
              <div
                className="flex items-center gap-3 border border-gray-200 rounded-full p-1 pr-6 bg-white cursor-pointer hover:bg-gray-50 transition-colors shadow-sm"
                onClick={() => fileInputRef.current?.click()}
              >
                <div className="bg-[#FD8C8C] rounded-full p-2 flex items-center justify-center">
                  <Upload className="h-4 w-5 text-white" />
                </div>
                <span className="text-[#4B4B4B] font-bold text-xs tracking-tight leading-none">
                  Upload Files
                </span>
              </div>
              <span className="text-gray-400 text-lg font-medium leading-none">
                .xlsx / .xls
              </span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-x-12 gap-y-4 mb-6 max-w-4xl">
          <div className="flex items-center gap-4">
            <span className="text-teal-600 font-bold w-24">Name :</span>
            <input
              className="flex-1 bg-gray-50 border border-gray-100 rounded-lg px-3 py-2 text-sm outline-none focus:ring-1 focus:ring-teal-400"
              defaultValue="Mishra Pharmaceutical"
            />
          </div>
          <div className="flex items-center gap-4">
            <span className="text-teal-600 font-bold w-24">Date :</span>
            <input
              className="flex-1 bg-gray-50 border border-gray-100 rounded-lg px-3 py-2 text-sm outline-none focus:ring-1 focus:ring-teal-400"
              type="date"
              defaultValue="2024-12-10"
            />
          </div>
          <div className="flex items-center gap-4">
            <span className="text-teal-600 font-bold w-24">Party No. :</span>
            <input
              className="flex-1 bg-gray-50 border border-gray-100 rounded-lg px-3 py-2 text-sm outline-none focus:ring-1 focus:ring-teal-400"
              defaultValue="323143"
            />
          </div>
          <div className="flex items-center gap-4">
            <span className="text-teal-600 font-bold w-24">Type :</span>
            <div className="flex-1 relative">
              <select className="w-full bg-gray-50 border border-gray-100 rounded-lg px-3 py-2 text-sm outline-none appearance-none focus:ring-1 focus:ring-teal-400">
                <option>Local</option>
                <option>Interstate</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      <div className="mb-4">
        <span className="text-pink-400 font-semibold text-sm underline decoration-dotted underline-offset-4">
          Purchase History ({totals.totalItems})
        </span>
      </div>

      <PurchaseTable
        rows={rows}
        setRows={setRows}
        updateRow={updateRow}
        handlePrint={handlePrint}
      />

      <AddProductDialog
        open={isAddProductOpen}
        onOpenChange={setIsAddProductOpen}
      />
      {/* <TotalBilling
        totalItems={totals.totalItems}
        totalQty={totals.totalQty}
        mrpValue={totals.mrpValue}
        discount={totals.discount}
        invoiceValue={totals.invoiceValue}
        onSubmit={handleSubmit}
      /> */}
       <TotalBilling
        Total_Items={totals.totalItems}
        Invoice_Value={totals.invoiceValue}
        Discount={totals.discount +"%"}
        MRP_Value={totals.mrpValue}
        Total_Qty={totals.totalQty}
      />
    </div>
  );
}

export default PurchasePage;
