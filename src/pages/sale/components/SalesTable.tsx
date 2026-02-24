import { AgGridReact } from "ag-grid-react";
import { RowNode } from "ag-grid-community";
import { useRef } from "react";
import {
  AllCommunityModule,
  ModuleRegistry,
  type ColDef,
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
  productName: string;
  productImage: string;
  pack: string;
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

const rowData: RowData[] = [
  {
    productName: "TELSARTAN AVM TAB",
    productImage: med1,
    pack: "10'S",
    tab: 10.0,
    batch: "3061",
    exp: "8/26",
    mrpS: "64.40",
    qty: 2,
    mrp: "64.40",
    dis: "10.00",
    hsn: "6.00",
    sgst: "6.00",
    cgst: "6.00",
    amount: "12.08",
  },
  {
    productName: "OTRIVIN ADVANCE",
    productImage: med2,
    pack: "10'S",
    tab: 10.0,
    batch: "3235",
    exp: "8/26",
    mrpS: "64.40",
    qty: 1,
    mrp: "64.40",
    dis: "10.00",
    hsn: "6.00",
    sgst: "6.00",
    cgst: "6.00",
    amount: "12.08",
  },
  {
    productName: "TELSARTAN LN 40",
    productImage: med3,
    pack: "10'S",
    tab: 10.0,
    batch: "9899",
    exp: "8/26",
    mrpS: "64.40",
    qty: 5,
    mrp: "64.40",
    dis: "10.00",
    hsn: "6.00",
    sgst: "6.00",
    cgst: "6.00",
    amount: "12.08",
  },
  {
    productName: "FAT METABOLISER",
    productImage: med4,
    pack: "10'S",
    tab: 10.0,
    batch: "7738",
    exp: "8/26",
    mrpS: "64.40",
    qty: 1,
    mrp: "64.40",
    dis: "10.00",
    hsn: "6.00",
    sgst: "6.00",
    cgst: "6.00",
    amount: "12.08",
  },
  {
    productName: "GARNIER VITAMIN C GEL",
    productImage: med5,
    pack: "10'S",
    tab: 10.0,
    batch: "2545",
    exp: "8/26",
    mrpS: "64.40",
    qty: 1,
    mrp: "64.40",
    dis: "10.00",
    hsn: "6.00",
    sgst: "6.00",
    cgst: "6.00",
    amount: "12.08",
  },
  {
    productName: "DOLOKIND PLUS",
    productImage: med5,
    pack: "10'S",
    tab: 10.0,
    batch: "4038",
    exp: "8/26",
    mrpS: "64.40",
    qty: 2,
    mrp: "64.40",
    dis: "10.00",
    hsn: "6.00",
    sgst: "6.00",
    cgst: "6.00",
    amount: "12.08",
  },
  {
    productName: "DOLOPAR 650 PARACETAMOL TAB",
    productImage: med6,
    pack: "10'S",
    tab: 10.0,
    batch: "4038",
    exp: "8/26",
    mrpS: "64.40",
    qty: 1,
    mrp: "64.40",
    dis: "10.00",
    hsn: "6.00",
    sgst: "6.00",
    cgst: "6.00",
    amount: "12.08",
  },
];

function SalesTable() {
  const gridRef = useRef<AgGridReact<any>>(null);
  const handleDelete = (row: RowData) => {
    gridRef.current?.api.applyTransaction({
      remove: [row],
    });

    console.log("row deleted", row);
  };
  const printAllData = () => {
    const rowData: RowData[] = [];

    gridRef.current?.api.forEachNode((node) => {
      rowData.push(node.data);
    });

    console.log("Full Table JSON:", JSON.stringify(rowData, null, 2));
  };
  const columnDefs: ColDef<RowData>[] = [
    {
      headerName: "Product",
      field: "productName",
      width: 300,
      cellRenderer: (params: any) => (
        <div className="flex items-center gap-3 h-full">
          <Trash2
            className="h-4 w-4 text-red-500 cursor-pointer"
            onClick={() => handleDelete(params.data)}
          />
          <div className="h-8 w-8 rounded bg-gray-100 p-1">
            <img
              src={params.data.productImage}
              className="h-full w-full object-contain"
              alt=""
            />
          </div>
          <span className="text-gray-700 font-medium underline underline-offset-2 cursor-pointer text-xs">
            {params.value}
          </span>
        </div>
      ),
    },
    { headerName: "Pack", field: "pack", width: 80 },
    { headerName: "Rate", field: "mrpS", width: 90 },
    {
      headerName: "Qty",
      field: "qty",
      width: 100,
      cellRenderer: (params: any) => (
        <div className="flex items-center gap-2 h-full justify-center">
          <Button
            variant="outline"
            size="icon"
            className="h-6 w-6 rounded-md border-orange-200 text-orange-400"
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
      cellRenderer: (params: any) => (
        <div className="flex items-center gap-2 h-full justify-center">
          <Button
            variant="outline"
            size="icon"
            className="h-6 w-6 rounded-md border-orange-200 text-orange-400"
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
          >
            <Plus className="h-3 w-3" />
          </Button>
        </div>
      ),
    },
    { headerName: "M.R.P./Qty", field: "mrp", width: 100 },
    { headerName: "Dis%", field: "dis", width: 80 },
    { headerName: "Batch", field: "batch", width: 90 },
    { headerName: "Exp.", field: "exp", width: 80 },
    { headerName: "HSN", field: "hsn", width: 80 },
    { headerName: "SGST", field: "sgst", width: 80 },
    { headerName: "CGST", field: "cgst", width: 80 },
    { headerName: "Amount", field: "amount", width: 100 },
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
            rowData={rowData}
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
            onClick={()=>{printAllData()}}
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
