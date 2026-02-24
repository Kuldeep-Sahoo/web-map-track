import { AgGridReact } from "ag-grid-react";
import { useRef, useState, useCallback } from "react";
import {
  AllCommunityModule,
  ModuleRegistry,
  type ColDef,
  type ICellRendererParams,
  type ICellEditorParams,
} from "ag-grid-community";
import { Trash2, Plus, Minus, Send, Printer, ChevronDown } from "lucide-react";
import { Button } from "../../../components/ui/button";
import med1 from "@/assets/medicines/0f259f54fb9c9bda7e97841670b16f151e62a199.png";
import med2 from "@/assets/medicines/23909577a53e32c3943883a524316a0312bf1c96.png";
import med3 from "@/assets/medicines/2a04902a529a4b341599357b5727e37ddcce41ff.png";
import med4 from "@/assets/medicines/67a58f71009dd94ea6367fefdc39ee0a2a31fb9e.png";
import med5 from "@/assets/medicines/af2266ee50d78375c1c8a67fc550e1d82125e6d7.png";
import med6 from "@/assets/medicines/f016adf7e1ceaedc028a66c1d7e68a6bc78013b5.png";
import med7 from "@/assets/medicines/f9fdcb0c8a59131c1029272b83a6b64cfba29334.png";

// Register all community modules
ModuleRegistry.registerModules([AllCommunityModule]);

interface RowData {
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

const PREDEFINED_PRODUCTS = [
  {
    productName: "TELSARTAN AVM TAB",
    productImage: med1,
    pack: "10",
    packSize: 10,
    rate: 50.0,
    mrp: 64.4,
    batch: "3061",
    exp: "8/26",
    hsn: "3004",
    sgst: "6.00",
    cgst: "6.00",
  },
  {
    productName: "OTRIVIN ADVANCE",
    productImage: med2,
    pack: "10",
    packSize: 10,
    rate: 45.0,
    mrp: 55.0,
    batch: "3235",
    exp: "8/26",
    hsn: "3004",
    sgst: "6.00",
    cgst: "6.00",
  },
  {
    productName: "TELSARTAN LN 40",
    productImage: med3,
    pack: "10",
    packSize: 10,
    rate: 60.0,
    mrp: 75.0,
    batch: "9899",
    exp: "8/26",
    hsn: "3004",
    sgst: "6.00",
    cgst: "6.00",
  },
  {
    productName: "FAT METABOLISER",
    productImage: med4,
    pack: "10",
    packSize: 10,
    rate: 120.0,
    mrp: 150.0,
    batch: "7738",
    exp: "8/26",
    hsn: "3004",
    sgst: "6.00",
    cgst: "6.00",
  },
  {
    productName: "GARNIER VITAMIN C GEL",
    productImage: med5,
    pack: "10",
    packSize: 10,
    rate: 80.0,
    mrp: 100.0,
    batch: "2545",
    exp: "8/26",
    hsn: "3004",
    sgst: "6.00",
    cgst: "6.00",
  },
  {
    productName: "DOLOKIND PLUS",
    productImage: med5,
    pack: "10",
    packSize: 10,
    rate: 35.0,
    mrp: 45.0,
    batch: "4038",
    exp: "8/26",
    hsn: "3004",
    sgst: "6.00",
    cgst: "6.00",
  },
  {
    productName: "DOLOPAR 650 PARACETAMOL TAB",
    productImage: med6,
    pack: "10",
    packSize: 10,
    rate: 25.0,
    mrp: 32.0,
    batch: "4038",
    exp: "8/26",
    hsn: "3004",
    sgst: "6.00",
    cgst: "6.00",
  },
];

const createEmptyRow = (): RowData => ({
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

function SalesTable() {
  const gridRef = useRef<AgGridReact<any>>(null);
  const [rows, setRows] = useState<RowData[]>(
    Array(5)
      .fill(null)
      .map(() => createEmptyRow()),
  );

  const handleDelete = (row: RowData) => {
    setRows((prev) => prev.filter((r) => r.id !== row.id));
  };

  const updateRow = useCallback((id: string, updates: Partial<RowData>) => {
    setRows((prev) =>
      prev.map((row) => {
        if (row.id === id) {
          const updatedRow = { ...row, ...updates };

          // Recalculate Amount
          const qty = updatedRow.qty || 0;
          const tab = updatedRow.tab || 0;
          const packSize = updatedRow.packSize || 1;
          const rate = parseFloat(updatedRow.mrpS) || 0;
          const discountPercent = parseFloat(updatedRow.dis) || 10;

          const totalUnits = qty + tab / packSize;
          const amount = totalUnits * rate * (1 - discountPercent / 100);
          updatedRow.amount = amount.toFixed(2);

          return updatedRow;
        }
        return row;
      }),
    );
  }, []);

  const handleProductSelect = useCallback(
    (id: string, productName: string) => {
      const product = PREDEFINED_PRODUCTS.find(
        (p) => p.productName === productName,
      );
      if (product) {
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
          qty: 0,
          tab: 0,
          dis: "10.00",
        });
      }
    },
    [updateRow],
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

  const printAllData = () => {
    console.log("Full Table JSON:", JSON.stringify(rows, null, 2));
  };

  const ProductSuggestionEditor = (params: ICellEditorParams) => {
    const [value, setValue] = useState(params.value || "");
    const [suggestions, setSuggestions] = useState<typeof PREDEFINED_PRODUCTS>(
      [],
    );
    const [selectedIndex, setSelectedIndex] = useState(0);

    const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const val = e.target.value;
      setValue(val);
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

    const handleSelect = (product: (typeof PREDEFINED_PRODUCTS)[0]) => {
      handleProductSelect(params.data.id, product.productName);
      params.stopEditing();
    };

    const onKeyDown = (e: React.KeyboardEvent) => {
      if (e.key === "ArrowDown") {
        setSelectedIndex((prev) => (prev + 1) % (suggestions.length || 1));
        e.preventDefault();
      } else if (e.key === "ArrowUp") {
        setSelectedIndex(
          (prev) =>
            (prev - 1 + (suggestions.length || 1)) % (suggestions.length || 1),
        );
        e.preventDefault();
      } else if (e.key === "Enter") {
        if (suggestions.length > 0) {
          handleSelect(suggestions[selectedIndex]);
          e.preventDefault();
        } else {
          params.stopEditing();
        }
      } else if (e.key === "Escape") {
        params.stopEditing(true);
      }
    };

    return (
      <div className="relative w-full bg-white h-full flex flex-col border border-teal-400 rounded-md">
        <input
          className="w-full h-full border-none outline-none px-2 text-xs py-2 bg-white"
          value={value}
          onChange={onChange}
          onKeyDown={onKeyDown}
          autoFocus
          placeholder="Type product name..."
        />
        {suggestions.length > 0 && (
          <div className="absolute top-full left-0 w-80 bg-white border border-gray-200 shadow-xl z-[9999] max-h-60 overflow-y-auto rounded-b-md">
            {suggestions.map((p, i) => (
              <div
                key={i}
                className={`px-3 py-2 cursor-pointer text-xs border-b border-gray-50 flex items-center gap-2 ${
                  i === selectedIndex ? "bg-[#E6F7F6]" : "hover:bg-gray-50"
                }`}
                onMouseEnter={() => setSelectedIndex(i)}
                onMouseDown={(e) => {
                  e.preventDefault();
                  handleSelect(p);
                }}
              >
                <div className="h-8 w-8 rounded bg-gray-50 flex-shrink-0 p-1">
                  <img
                    src={p.productImage}
                    className="h-full w-full object-contain"
                    alt=""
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
          </div>
        )}
      </div>
    );
  };

  const columnDefs: ColDef<RowData>[] = [
    {
      headerName: "Product",
      field: "productName",
      width: 300,
      editable: true,
      cellEditor: ProductSuggestionEditor,
      cellEditorPopup: true,
      cellEditorPopupPosition: "under",
      cellRenderer: (params: ICellRendererParams<RowData>) => (
        <div className="flex items-center gap-3 h-full">
          {params.data?.productName ? (
            <>
              <Trash2
                className="h-4 w-4 text-red-500 cursor-pointer flex-shrink-0"
                onClick={(e) => {
                  e.stopPropagation();
                  handleDelete(params.data!);
                }}
              />
              <div className="h-8 w-8 rounded bg-gray-100 p-1 flex-shrink-0">
                <img
                  src={params.data.productImage}
                  className="h-full w-full object-contain"
                  alt=""
                />
              </div>
              <span className="text-gray-700 font-medium underline underline-offset-2 cursor-pointer text-xs truncate">
                {params.value}
              </span>
            </>
          ) : (
            <div className="flex items-center gap-2 text-gray-400 italic cursor-pointer w-full h-full group">
              <div className="h-6 w-6 rounded border border-dashed border-gray-300 flex items-center justify-center group-hover:border-teal-400 group-hover:text-teal-400">
                <Plus className="h-3 w-3" />
              </div>
              <span className="text-xs">Add Product..</span>
            </div>
          )}
        </div>
      ),
    },
    { headerName: "Pack", field: "pack", width: 80 },
    { headerName: "Rate", field: "mrpS", width: 90 },
    {
      headerName: "Qty",
      field: "qty",
      width: 100,
      cellRenderer: (params: ICellRendererParams<RowData>) => (
        <div className="flex items-center gap-2 h-full justify-center">
          <Button
            variant="outline"
            size="icon"
            className="h-6 w-6 rounded-md border-orange-200 text-orange-400"
            onClick={(e) => {
              e.stopPropagation();
              decrementQty(params.data!.id);
            }}
          >
            <Minus className="h-3 w-3" />
          </Button>
          <span className="w-4 text-center font-bold text-gray-800">
            {params.value}
          </span>
          <Button
            variant="outline"
            size="icon"
            className="h-6 w-6 rounded-md border-orange-200 text-orange-400"
            onClick={(e) => {
              e.stopPropagation();
              incrementQty(params.data!.id);
            }}
          >
            <Plus className="h-3 w-3" />
          </Button>
        </div>
      ),
    },
    {
      headerName: "Tab",
      field: "tab",
      width: 100,
      cellRenderer: (params: ICellRendererParams<RowData>) => (
        <div className="flex items-center gap-2 h-full justify-center">
          <Button
            variant="outline"
            size="icon"
            className="h-6 w-6 rounded-md border-orange-200 text-orange-400"
            onClick={(e) => {
              e.stopPropagation();
              decrementTab(params.data!.id);
            }}
          >
            <Minus className="h-3 w-3" />
          </Button>
          <span className="w-4 text-center font-bold text-gray-800">
            {params.value}
          </span>
          <Button
            variant="outline"
            size="icon"
            className="h-6 w-6 rounded-md border-orange-200 text-orange-400"
            onClick={(e) => {
              e.stopPropagation();
              incrementTab(params.data!.id);
            }}
          >
            <Plus className="h-3 w-3" />
          </Button>
        </div>
      ),
    },
    { headerName: "M.R.P./Qty", field: "mrp", width: 100 },
    {
      headerName: "Dis%",
      field: "dis",
      width: 85,
      editable: true,
      cellRenderer: (params: ICellRendererParams<RowData>) => (
        <div className="flex items-center justify-between w-full h-full text-xs">
          <span>{params.value}</span>
          <ChevronDown className="h-3 w-3 text-gray-400" />
        </div>
      ),
    },
    { headerName: "Batch", field: "batch", width: 90 },
    { headerName: "Exp.", field: "exp", width: 80 },
    { headerName: "HSN", field: "hsn", width: 80 },
    { headerName: "SGST", field: "sgst", width: 80 },
    { headerName: "CGST", field: "cgst", width: 80 },
    {
      headerName: "Amount",
      field: "amount",
      width: 100,
      cellStyle: { fontWeight: "bold", color: "#00B4A5" },
    },
  ];

  const defaultColDef: ColDef = {
    sortable: false,
    filter: false,
    resizable: true,
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <span className="text-red-400 font-semibold text-sm underline decoration-dotted underline-offset-4">
          Sales History (15)
        </span>
      </div>

      <div className="bg-white  rounded-xl border border-gray-100 shadow-sm overflow-hidden p-1 hide-scrollbar">
        <div className="ag-theme-alpine" style={{ height: 400, width: "100%" }}>
          <style>
            {`
                .ag-header {
                    background-color: #00B4A5 !important;
                    color: white !important;
                    border: none !important;
                }
                .ag-header-cell-text {
                    font-weight: 600 !important;
                }
                .ag-row {
                    border-bottom: 1px solid #f3f4f6 !important;
                }
                .ag-cell {
                    display: flex;
                    align-items: center;
                    border: none !important;
                    font-size: 13px;
                }
                `}
          </style>
          <AgGridReact
            ref={gridRef}
            rowData={rows}
            columnDefs={columnDefs}
            defaultColDef={defaultColDef}
            headerHeight={48}
            rowHeight={56}
          />
        </div>
      </div>

      <div className="flex  items-center justify-between pt-2">
        <div className="flex gap-4">
          <Button className="bg-[#00B4A5] hover:bg-[#00B4A5]/90 text-white flex items-center gap-2 h-10 px-6 rounded-lg">
            <Send className="h-4 w-4" />
            Send eBill
            <div className="border-l border-white/30 h-6 mx-1"></div>
            <Minus className="h-4 w-4 rotate-90" />
          </Button>
          <Button
            variant="outline"
            className="border-[#00B4A5] text-[#00B4A5] hover:bg-[#00B4A5]/10 flex items-center gap-2 h-10 px-6 rounded-lg"
            onClick={() => {
              printAllData();
            }}
          >
            <Printer className="h-4 w-4" />
            Print Bill
          </Button>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-pink-400 font-bold text-sm tracking-wider">
            AVERAGE DISCOUNT % :
          </span>
          <div className="relative">
            <select className="h-8 border border-teal-200 rounded-md px-3 pr-8 text-teal-500 font-bold bg-white outline-none appearance-none">
              <option>10.0</option>
            </select>
            <ChevronDown className="absolute right-2 top-2 h-4 w-4 text-teal-400 pointer-events-none" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default SalesTable;
