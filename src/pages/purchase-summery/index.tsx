import React from "react";
import { format } from "date-fns";
import { Search, Download, ChevronDown, CalendarDaysIcon } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import DynamicListTable from "@/components/DynamicListTable";
import type { Column, PurchaseData } from "@/types/type";



// --- Helpers ---
const formatCurrency = (val: number) => (val === 0 ? "0.00" : val.toFixed(2));
const sumField = (data: PurchaseData[], key: keyof PurchaseData) =>
  data.reduce((sum, row) => sum + (row[key] as number), 0).toFixed(2);

// --- Columns ---
const columns: Column<PurchaseData>[] = [
  { header: "Date", accessor: "date" },
  {
    header: "Cash Purchase",
    accessor: "cashPurchase",
    cell: formatCurrency,
    footer: (data) => sumField(data, "cashPurchase"),
  },
  {
    header: "Cash P/R",
    accessor: "cashPR",
    cell: formatCurrency,
    footer: (data) => sumField(data, "cashPR"),
  },
  {
    header: "Cash Total",
    accessor: "cashTotal",
    cell: formatCurrency,
    footer: (data) => sumField(data, "cashTotal"),
  },
  {
    header: "Credit Purchase",
    accessor: "creditPurchase",
    cell: formatCurrency,
    footer: (data) => sumField(data, "creditPurchase"),
  },
  {
    header: "Credit P/R",
    accessor: "creditPR",
    cell: formatCurrency,
    footer: (data) => sumField(data, "creditPR"),
  },
  {
    header: "Credit Total",
    accessor: "creditTotal",
    cell: formatCurrency,
    footer: (data) => sumField(data, "creditTotal"),
  },
  {
    header: "Total Purchase",
    accessor: "totalPurchase",
    cell: (val) => (
      <span className="font-bold text-blue-600">{val.toFixed(2)}</span>
    ),
    footer: (data) => (
      <span className="font-bold text-blue-600">
        {sumField(data, "totalPurchase")}
      </span>
    ),
  },
];

const PurchaseSummery: React.FC = () => {
  const [fromDate, setFromDate] = React.useState<Date | undefined>(
    new Date(2024, 11, 10),
  );
  const [toDate, setToDate] = React.useState<Date | undefined>(
    new Date(2024, 11, 17),
  );

const data: PurchaseData[] = [
  {
    date: "10-12-2024",
    cashPurchase: 150.0,
    cashPR: 0.0,
    cashTotal: 150.0,
    creditPurchase: 200.5,
    creditPR: 10.0,
    creditTotal: 190.5,
    totalPurchase: 340.5,
  },
  {
    date: "11-12-2024",
    cashPurchase: 275.5,
    cashPR: 25.5,
    cashTotal: 250.0,
    creditPurchase: 400.0,
    creditPR: 0.0,
    creditTotal: 400.0,
    totalPurchase: 650.0,
  },
  {
    date: "12-12-2024",
    cashPurchase: 0.0,
    cashPR: 0.0,
    cashTotal: 0.0,
    creditPurchase: 1250.0,
    creditPR: 50.0,
    creditTotal: 1200.0,
    totalPurchase: 1200.0,
  },
  {
    date: "13-12-2024",
    cashPurchase: 540.0,
    cashPR: 40.0,
    cashTotal: 500.0,
    creditPurchase: 300.0,
    creditPR: 0.0,
    creditTotal: 300.0,
    totalPurchase: 800.0,
  },
  {
    date: "14-12-2024",
    cashPurchase: 920.75,
    cashPR: 0.0,
    cashTotal: 920.75,
    creditPurchase: 150.25,
    creditPR: 0.0,
    creditTotal: 150.25,
    totalPurchase: 1071.0,
  },
  {
    date: "15-12-2024",
    cashPurchase: 110.0,
    cashPR: 10.0,
    cashTotal: 100.0,
    creditPurchase: 850.0,
    creditPR: 50.0,
    creditTotal: 800.0,
    totalPurchase: 900.0,
  },
];

  return (
    <div className="bg-muted/40 p-6 rounded-xl">
      <Card className="border shadow-sm">
        <CardContent className="p-6 space-y-6">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div className="flex items-center gap-4 flex-wrap">
              <div className="relative w-64">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search Purchase..."
                  className="pl-9 rounded-lg border-gray-300 focus-visible:ring-[#00a8ad]"
                />
              </div>

              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className="w-40 justify-between text-left font-normal"
                  >
                    {fromDate ? format(fromDate, "dd-MM-yyyy") : "From date"}
                    <CalendarDaysIcon className="text-[#00a8ad] h-4 w-4" />
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0">
                  <Calendar
                    mode="single"
                    selected={fromDate}
                    onSelect={setFromDate}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>

              <span className="text-sm text-muted-foreground">To</span>

              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className="w-40 justify-between text-left font-normal"
                  >
                    {toDate ? format(toDate, "dd-MM-yyyy") : "To date"}
                    <CalendarDaysIcon className="text-[#00a8ad] h-4 w-4" />
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0">
                  <Calendar
                    mode="single"
                    selected={toDate}
                    onSelect={setToDate}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
            </div>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button className="bg-[#00a8ad] hover:bg-[#00959a] text-white gap-2">
                  <Download className="h-4 w-4" />
                  Download
                  <ChevronDown className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem>Download Excel</DropdownMenuItem>
                <DropdownMenuItem>Download PDF</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          <div className="rounded-md border overflow-x-auto">
            <DynamicListTable columns={columns} data={data} showFooter={true} />
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default PurchaseSummery;
