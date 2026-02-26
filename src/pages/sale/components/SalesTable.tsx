//used the shadcn table instead of aggrid for easy key access for back i have it oon note.
import * as React from "react";
import { useRef, useState, useCallback, useLayoutEffect } from "react";
import { createPortal } from "react-dom";
import {
  Trash2,
  Plus,
  Minus,
  Send,
  Printer,
  ChevronDown,
  MessageCircle,
  MessageSquare,
  Mail,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { cn } from "@/pages/sale/utils/utils";
import type { RowData, SalesTableProps } from "@/types/type";
import { PREDEFINED_PRODUCTS } from "@/mockdata";

export const createEmptyRow = (): RowData => ({
  id: Math.random().toString(36).substr(2, 9),
  productName: "",
  productImage: "",
  pack: "",
  packSize: 0,
  mrpS: "0.00",
  mrp: "0.00",
  batch: "",
  exp: "",
  hsn: "",
  sgst: "0.00",
  cgst: "0.00",
  qty: 0,
  tab: 0,
  dis: "10.00",
  amount: "0.00",
  free: "0",
  gst: "0.00",
});

// product suggestion component
const ProductSuggestionInput = ({
  value,
  onSelect,
  onCancel,
}: {
  value: string;
  onSelect: (product: (typeof PREDEFINED_PRODUCTS)[0]) => void;
  onCancel: () => void;
}) => {
  const [inputValue, setInputValue] = useState(value);
  const [suggestions, setSuggestions] = useState<typeof PREDEFINED_PRODUCTS>(
    [],
  );
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [portalCoords, setPortalCoords] = useState({
    top: 0,
    left: 0,
    width: 0,
  });
  //same as useeffect works but uselayout it fires synchronously after all DOM mutations. Use this to read layout from the DOM and synchronously re-render
  useLayoutEffect(() => {
    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      setPortalCoords({
        top: rect.bottom + window.scrollY,
        left: rect.left + window.scrollX,
        width: Math.max(rect.width, 320),
      });
    }
  }, [suggestions.length]);

  const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setInputValue(val);
    if (val.length > 0) {
      const filtered = PREDEFINED_PRODUCTS.filter((p) =>
        p.productName.toLowerCase().includes(val.toLowerCase()),
      );
      setSuggestions(filtered);
      setSelectedIndex(0);
    } else {
      setSuggestions([]);
    }
  };
  //coustom key press hanlders
  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Tab") {
      if (suggestions.length > 0 && suggestions[selectedIndex]) {
        onSelect(suggestions[selectedIndex]);
      } else {
        onCancel();
      }
    } else if (e.key === "ArrowDown") {
      if (suggestions.length > 0) {
        setSelectedIndex((prev) => (prev + 1) % suggestions.length);
        e.preventDefault();
      }
    } else if (e.key === "ArrowUp") {
      if (suggestions.length > 0) {
        setSelectedIndex(
          (prev) => (prev - 1 + suggestions.length) % suggestions.length,
        );
        e.preventDefault();
      }
    } else if (e.key === "Enter") {
      if (suggestions.length > 0 && suggestions[selectedIndex]) {
        e.preventDefault();
        onSelect(suggestions[selectedIndex]);
      } else {
        onCancel();
      }
    } else if (e.key === "Escape") {
      onCancel();
    }
  };

  const suggestionList =
    suggestions.length > 0
      ? createPortal(
        <div
          className="fixed bg-white border border-gray-200 shadow-2xl z-[99999] max-h-60 overflow-y-auto rounded-b-md hide-scrollbar"
          style={{
            top: `${portalCoords.top}px`,
            left: `${portalCoords.left}px`,
            width: `${portalCoords.width}px`,
          }}
        >
          {suggestions.map((p, i) => (
            <div
              key={i}
              className={cn(
                "px-3 py-2 cursor-pointer text-xs border-b border-gray-50 flex items-center gap-2",
                i === selectedIndex ? "bg-[#E6F7F6]" : "hover:bg-gray-50",
              )}
              onMouseEnter={() => setSelectedIndex(i)}
              onMouseDown={(e) => {
                e.preventDefault();
                onSelect(p);
              }}
            >
              <div className="h-8 w-8 rounded bg-gray-50 flex-shrink-0 p-1">
                <img
                  src={p.productImage}
                  className="h-full w-full object-contain"
                  alt=""
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="flex flex-col flex-1">
                <span className="font-semibold text-gray-700">
                  {p.productName}
                </span>
                <div className="flex justify-between text-[10px] text-gray-400">
                  <span>Pack: {p.pack}</span>
                  <span className="font-bold text-teal-600">
                    Rate: ₹{p.rate}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>,
        document.body,
      )
      : null;

  return (
    <div ref={containerRef} className="w-full h-full flex flex-col relative">
      <input
        ref={inputRef}
        className="w-full h-full border-none outline-none px-2 text-xs py-2 bg-white focus:ring-1 focus:ring-teal-400"
        value={inputValue}
        onChange={onChange}
        onKeyDown={onKeyDown}
        autoFocus
        placeholder="Type product name..."
      />
      {suggestionList}
    </div>
  );
};



function SalesTable({
  rows,
  setRows,
  avgDiscount,
  updateRow,
  applyGlobalDiscount,
  handlePrint,
}: SalesTableProps) {
  const [editingCell, setEditingCell] = useState<{
    rowId: string;
    field: keyof RowData;
  } | null>(null);
  const [ebillData, setEbillData] = useState({
    whatsapp: "8687567576",
    sms: "8687567576",
    email: "sujata.nayak@gmail.com",
  });

  const handleDelete = (id: string) => {
    setRows((prev) => prev.filter((r) => r.id !== id));
  };

  const handleProductSelect = useCallback(
    (id: string, product: (typeof PREDEFINED_PRODUCTS)[0]) => {
      updateRow(id, {
        productName: product.productName,
        productImage: product.productImage,
        pack: product.pack,
        packSize: product.packSize,
        mrpS: product.rate.toFixed(2),
        mrp: product.mrp.toFixed(2),
        batch: product.batch,
        exp: product.exp,
        hsn: product.hsn,
        sgst: product.sgst,
        cgst: product.cgst,
        qty: 1,
        tab: 0,
        dis: avgDiscount,
      });

      const rowIndex = rows.findIndex((r) => r.id === id);
      if (rowIndex === rows.length - 1) {
        setRows((prev) => [...prev, createEmptyRow()]);
      }
      setEditingCell(null);
    },
    [updateRow, avgDiscount, rows, setRows],
  );

  const incrementQty = (id: string) => {
    const row = rows.find((r) => r.id === id);
    if (row) updateRow(id, { qty: row.qty + 1 });
  };

  const decrementQty = (id: string) => {
    const row = rows.find((r) => r.id === id);
    if (row && row.qty > 0) updateRow(id, { qty: row.qty - 1 });
  };

  const incrementTab = (id: string) => {
    const row = rows.find((r) => r.id === id);
    if (row) updateRow(id, { tab: row.tab + 1 });
  };

  const decrementTab = (id: string) => {
    const row = rows.find((r) => r.id === id);
    if (row && row.tab > 0) updateRow(id, { tab: row.tab - 1 });
  };

  const calculateAmount = (row: RowData) => {
    const rate = parseFloat(row.mrpS) || 0;
    const qty = row.qty || 0;
    const tab = row.tab || 0;
    const packSize = row.packSize || 1;
    const discount = parseFloat(row.dis) || 0;

    const totalQty = qty + tab / packSize;
    const baseAmount = totalQty * rate;
    const discountedAmount = baseAmount * (1 - discount / 100);
    return discountedAmount.toFixed(2);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <span className="text-red-400 font-semibold text-sm underline decoration-dotted underline-offset-4">
          Sales History ({rows.filter((r) => r.productName).length})
        </span>
      </div>

      <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden p-1">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader className="bg-[#00B4A5] hover:bg-[#00B4A5]">
              <TableRow className="hover:bg-transparent border-none">
                <TableHead className="text-white font-semibold h-12">
                  Product
                </TableHead>
                <TableHead className="text-white font-semibold h-12">
                  Pack
                </TableHead>
                <TableHead className="text-white font-semibold h-12">
                  Rate
                </TableHead>
                <TableHead className="text-white font-semibold h-12 text-center">
                  Qty
                </TableHead>
                <TableHead className="text-white font-semibold h-12 text-center">
                  Tab
                </TableHead>
                <TableHead className="text-white font-semibold h-12">
                  M.R.P./Qty
                </TableHead>
                <TableHead className="text-white font-semibold h-12">
                  Dis%
                </TableHead>
                <TableHead className="text-white font-semibold h-12">
                  Batch
                </TableHead>
                <TableHead className="text-white font-semibold h-12">
                  Exp.
                </TableHead>
                <TableHead className="text-white font-semibold h-12">
                  HSN
                </TableHead>
                <TableHead className="text-white font-semibold h-12">
                  SGST
                </TableHead>
                <TableHead className="text-white font-semibold h-12">
                  CGST
                </TableHead>
                <TableHead className="text-white font-semibold h-12">
                  Amount
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {rows.map((row) => (
                <TableRow key={row.id} className="h-14 border-b border-gray-50">
                  <TableCell className="min-w-[300px]">
                    <div className="flex items-center gap-3 h-full">
                      {row.productName ? (
                        <>
                          <Trash2
                            className="h-4 w-4 text-red-500 cursor-pointer flex-shrink-0 hover:text-red-700"
                            onClick={() => handleDelete(row.id)}
                          />
                          <div className="h-8 w-8 rounded bg-gray-100 p-1 flex-shrink-0">
                            <img
                              src={row.productImage}
                              className="h-full w-full object-contain"
                              alt=""
                              referrerPolicy="no-referrer"
                            />
                          </div>
                          <span className="text-gray-700 font-medium underline underline-offset-2 cursor-pointer text-xs truncate">
                            {row.productName}
                          </span>
                        </>
                      ) : editingCell?.rowId === row.id &&
                        editingCell?.field === "productName" ? (
                        <ProductSuggestionInput
                          value=""
                          onSelect={(p) => handleProductSelect(row.id, p)}
                          onCancel={() => setEditingCell(null)}
                        />
                      ) : (
                        <div
                          className="flex items-center gap-2 text-gray-400 italic cursor-pointer w-full h-full group"
                          onClick={() =>
                            setEditingCell({
                              rowId: row.id,
                              field: "productName",
                            })
                          }
                        >
                          <div className="h-6 w-6 rounded border border-dashed border-gray-300 flex items-center justify-center group-hover:border-teal-400 group-hover:text-teal-400">
                            <Plus className="h-3 w-3" />
                          </div>
                          <span className="text-xs">Add Product..</span>
                        </div>
                      )}
                    </div>
                  </TableCell>
                  <TableCell className="w-20">
                    {row.pack ? `${row.pack}'S` : ""}
                  </TableCell>
                  <TableCell className="w-24">{row.mrpS}</TableCell>
                  <TableCell className="w-32">
                    <div className="flex items-center gap-2 justify-center">
                      <Button
                        variant="outline"
                        size="icon"
                        className="h-6 w-6 rounded-md border-orange-200 text-orange-400 p-0 hover:bg-orange-50"
                        onClick={() => decrementQty(row.id)}
                      >
                        <Minus className="h-3 w-3" />
                      </Button>
                      <span className="w-4 text-center font-bold text-gray-800">
                        {row.qty}
                      </span>
                      <Button
                        variant="outline"
                        size="icon"
                        className="h-6 w-6 rounded-md border-orange-200 text-orange-400 p-0 hover:bg-orange-50"
                        onClick={() => incrementQty(row.id)}
                      >
                        <Plus className="h-3 w-3" />
                      </Button>
                    </div>
                  </TableCell>
                  <TableCell className="w-32">
                    <div className="flex items-center gap-2 justify-center">
                      <Button
                        variant="outline"
                        size="icon"
                        className="h-6 w-6 rounded-md border-orange-200 text-orange-400 p-0 hover:bg-orange-50"
                        onClick={() => decrementTab(row.id)}
                      >
                        <Minus className="h-3 w-3" />
                      </Button>
                      <span className="w-4 text-center font-bold text-gray-800">
                        {row.tab}
                      </span>
                      <Button
                        variant="outline"
                        size="icon"
                        className="h-6 w-6 rounded-md border-orange-200 text-orange-400 p-0 hover:bg-orange-50"
                        onClick={() => incrementTab(row.id)}
                      >
                        <Plus className="h-3 w-3" />
                      </Button>
                    </div>
                  </TableCell>
                  <TableCell className="w-28">
                    {row.packSize && row.mrpS
                      ? (parseFloat(row.mrpS) / row.packSize).toFixed(2)
                      : "0.00"}
                  </TableCell>
                  <TableCell className="w-24">
                    <div className="relative">
                      <select
                        className="w-full bg-transparent outline-none appearance-none cursor-pointer pr-4 text-xs"
                        value={row.dis}
                        onChange={(e) =>
                          updateRow(row.id, { dis: e.target.value })
                        }
                      >
                        <option value="10.00">10.00</option>
                        <option value="12.00">12.00</option>
                        <option value="15.00">15.00</option>
                      </select>
                      <ChevronDown className="absolute right-0 top-1/2 -translate-y-1/2 h-3 w-3 text-gray-400 pointer-events-none" />
                    </div>
                  </TableCell>
                  <TableCell className="w-24">{row.batch}</TableCell>
                  <TableCell className="w-20">{row.exp}</TableCell>
                  <TableCell className="w-20">{row.hsn}</TableCell>
                  <TableCell className="w-20">{row.sgst}</TableCell>
                  <TableCell className="w-20">{row.cgst}</TableCell>
                  <TableCell className="w-28 font-bold text-[#00B4A5]">
                    {calculateAmount(row)}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>

      <div className="flex items-center justify-between pt-2">
        <div className="flex gap-4">
          <Popover>
            <PopoverTrigger asChild>
              <Button className="bg-[#00B4A5] hover:bg-[#00B4A5]/90 text-white flex items-center gap-2 h-10 px-6 rounded-lg">
                <Send className="h-4 w-4" /> Send eBill
                <div className="border-l border-white/30 h-6 mx-1"></div>
                <ChevronDown className="h-4 w-4" />
              </Button>
            </PopoverTrigger>
            <PopoverContent
              className="w-96 p-6 pb-4 bg-white rounded-2xl shadow-2xl border-none"
              align="start"
              side="top"
              sideOffset={10}
            >
              <div className="space-y-6">
                {/* WhatsApp */}
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2 w-32">
                    <MessageCircle className="h-6 w-6 text-[#00B4A5] fill-[#00B4A5]/10" />
                    <span className="text-[#00B4A5] font-bold">WhatsApp</span>
                  </div>
                  <Input
                    value={ebillData.whatsapp}
                    onChange={(e) =>
                      setEbillData((prev) => ({
                        ...prev,
                        whatsapp: e.target.value,
                      }))
                    }
                    className="flex-1 h-11 rounded-xl border-gray-200 focus-visible:ring-teal-400"
                  />
                </div>

                {/* SMS */}
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2 w-32">
                    <MessageSquare className="h-6 w-6 text-[#00B4A5] fill-[#00B4A5]/10" />
                    <span className="text-[#00B4A5] font-bold">SMS</span>
                  </div>
                  <Input
                    value={ebillData.sms}
                    onChange={(e) =>
                      setEbillData((prev) => ({ ...prev, sms: e.target.value }))
                    }
                    className="flex-1 h-11 rounded-xl border-gray-200 focus-visible:ring-teal-400"
                  />
                </div>

                {/* Email */}
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2 w-32">
                    <Mail className="h-6 w-6 text-[#00B4A5] fill-[#00B4A5]/10" />
                    <span className="text-[#00B4A5] font-bold">E-mail</span>
                  </div>
                  <Input
                    value={ebillData.email}
                    onChange={(e) =>
                      setEbillData((prev) => ({
                        ...prev,
                        email: e.target.value,
                      }))
                    }
                    className="flex-1 h-11 rounded-xl border-gray-200 focus-visible:ring-teal-400"
                  />
                </div>

                <div className="pt-2">
                  <Button className="bg-[#00B4A5] hover:bg-[#00B4A5]/90 text-white h-11 px-8 rounded-xl text-lg font-medium">
                    Send
                  </Button>
                </div>
              </div>
            </PopoverContent>
          </Popover>
          <Button
            variant="outline"
            className="border-[#00B4A5] text-[#00B4A5] hover:bg-[#00B4A5]/10 flex items-center gap-2 h-10 px-6 rounded-lg"
            onClick={handlePrint}
          >
            <Printer className="h-4 w-4" /> Print Bill
          </Button>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-pink-400 font-bold text-sm tracking-wider">
            AVERAGE DISCOUNT % :
          </span>
          <div className="relative">
            <select
              className="h-8 border border-teal-200 rounded-md px-3 pr-8 text-teal-500 font-bold bg-white outline-none appearance-none cursor-pointer"
              value={avgDiscount}
              onChange={(e) => applyGlobalDiscount(e.target.value)}
            >
              <option value="10.00">10.0</option>
              <option value="12.00">12.0</option>
              <option value="15.00">15.0</option>
            </select>
            <ChevronDown className="absolute right-2 top-2 h-4 w-4 text-teal-400 pointer-events-none" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default SalesTable;
