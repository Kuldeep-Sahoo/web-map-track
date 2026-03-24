import React, { useMemo, useState } from "react";
import {
  format,
  parse,
  isWithinInterval,
  startOfDay,
  endOfDay,
} from "date-fns";
import {
  Search,
  Download,
  ChevronDown,
  CalendarDaysIcon,
  X,
} from "lucide-react";
import { exportToExcel } from "@/pages/sale/utils/exportToExcel";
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
import { cn } from "@/lib/utils";
import DynamicListTable from "@/components/DynamicListTable";
import type { Column, SalesData } from "@/types/type";

const formatCurrency = (val: number) => val.toFixed(2);
const sumField = (data: SalesData[], key: keyof SalesData) =>
  data.reduce((sum, row) => sum + (row[key] as number), 0).toFixed(2);

const columns: Column<SalesData>[] = [
  { header: "Date", accessor: "date" },
  {
    header: "Cash Sales",
    accessor: "cashSales",
    cell: formatCurrency,
    footer: (data) => sumField(data, "cashSales"),
  },
  {
    header: "Cash S.R",
    accessor: "cashSR",
    cell: formatCurrency,
    footer: (data) => sumField(data, "cashSR"),
  },
  {
    header: "Cash Total",
    accessor: "cashTotal",
    cell: formatCurrency,
    footer: (data) => sumField(data, "cashTotal"),
  },
  {
    header: "Credit Sales",
    accessor: "creditSales",
    cell: formatCurrency,
    footer: (data) => sumField(data, "creditSales"),
  },
  {
    header: "Credit S.R",
    accessor: "creditSR",
    cell: formatCurrency,
    footer: (data) => sumField(data, "creditSR"),
  },
  {
    header: "Credit Total",
    accessor: "creditTotal",
    cell: formatCurrency,
    footer: (data) => sumField(data, "creditTotal"),
  },
  {
    header: "Total",
    accessor: "total",
    cell: (val) => (
      <span className="font-bold text-blue-600">{val.toFixed(2)}</span>
    ),
    footer: (data) => (
      <span className="font-bold text-blue-600">{sumField(data, "total")}</span>
    ),
  },
  {
    header: "Items",
    accessor: "items",
    footer: (data) => data.reduce((sum, row) => sum + row.items, 0),
  },
  { header: "Avg Items", accessor: "avgItems", cell: (val) => val.toFixed(2) },
  {
    header: "Qty",
    accessor: "qty",
    footer: (data) => data.reduce((sum, row) => sum + row.qty, 0),
  },
  { header: "Avg Qty", accessor: "avgQty", cell: (val) => val.toFixed(2) },
  {
    header: "Bills",
    accessor: "bills",
    footer: (data) => data.reduce((sum, row) => sum + row.bills, 0),
  },
];

const SaleSummery: React.FC = () => {
  // --- States ---
  const [searchTerm, setSearchTerm] = useState("");
  const [fromDate, setFromDate] = useState<Date | undefined>(undefined);
  const [toDate, setToDate] = useState<Date | undefined>(undefined);

  // --- Static Data ---
  const data: SalesData[] = [
    {
      date: "01-10-2026",
      cashSales: 500.5,
      cashSR: 0.0,
      cashTotal: 500.5,
      creditSales: 200.0,
      creditSR: 10.0,
      creditTotal: 190.0,
      total: 690.5,
      items: 5,
      avgItems: 2.5,
      qty: 10,
      avgQty: 5.0,
      bills: 2,
    },
    {
      date: "02-10-2026",
      cashSales: 1250.75,
      cashSR: 50.0,
      cashTotal: 1200.75,
      creditSales: 450.0,
      creditSR: 0.0,
      creditTotal: 450.0,
      total: 1650.75,
      items: 12,
      avgItems: 3.0,
      qty: 24,
      avgQty: 6.0,
      bills: 4,
    },
    {
      date: "03-10-2026",
      cashSales: 890.0,
      cashSR: 15.25,
      cashTotal: 874.75,
      creditSales: 0.0,
      creditSR: 0.0,
      creditTotal: 0.0,
      total: 874.75,
      items: 8,
      avgItems: 2.67,
      qty: 15,
      avgQty: 5.0,
      bills: 3,
    },
    {
      date: "04-10-2026",
      cashSales: 2100.0,
      cashSR: 0.0,
      cashTotal: 2100.0,
      creditSales: 1100.5,
      creditSR: 100.5,
      creditTotal: 1000.0,
      total: 3100.0,
      items: 20,
      avgItems: 4.0,
      qty: 45,
      avgQty: 9.0,
      bills: 5,
    },
    {
      date: "05-10-2026",
      cashSales: 420.25,
      cashSR: 20.25,
      cashTotal: 400.0,
      creditSales: 350.0,
      creditSR: 50.0,
      creditTotal: 300.0,
      total: 700.0,
      items: 4,
      avgItems: 2.0,
      qty: 8,
      avgQty: 4.0,
      bills: 2,
    },
    {
      date: "06-10-2026",
      cashSales: 1575.6,
      cashSR: 0.0,
      cashTotal: 1575.6,
      creditSales: 600.4,
      creditSR: 0.0,
      creditTotal: 600.4,
      total: 2176.0,
      items: 15,
      avgItems: 3.75,
      qty: 30,
      avgQty: 7.5,
      bills: 4,
    },
  ];

  const filteredData = useMemo(() => {
    return data.filter((item) => {
      const matchesSearch =
        item.date.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.total.toString().includes(searchTerm);

      let matchesDate = true;
      if (fromDate || toDate) {
        const itemDate = parse(item.date, "dd-MM-yyyy", new Date());

        const start = fromDate ? startOfDay(fromDate) : new Date(0);
        const end = toDate ? endOfDay(toDate) : new Date(8640000000000000);

        matchesDate = isWithinInterval(itemDate, { start, end });
      }

      return matchesSearch && matchesDate;
    });
  }, [searchTerm, fromDate, toDate]);

  const handleReset = () => {
    setSearchTerm("");
    setFromDate(undefined);
    setToDate(undefined);
  };
  const handleExcelDownload = () => {
    if (filteredData.length === 0) {
      alert("No data available to export");
      return;
    }

    const formattedData = filteredData.map((row) => ({
      Date: row.date,
      "Cash Sales": row.cashSales.toFixed(2),
      "Cash S.R": row.cashSR.toFixed(2),
      "Cash Total": row.cashTotal.toFixed(2),
      "Credit Sales": row.creditSales.toFixed(2),
      "Credit S.R": row.creditSR.toFixed(2),
      "Credit Total": row.creditTotal.toFixed(2),
      Total: row.total.toFixed(2),
      Items: row.items,
      "Avg Items": row.avgItems.toFixed(2),
      Qty: row.qty,
      "Avg Qty": row.avgQty.toFixed(2),
      Bills: row.bills,
    }));

    // Add footer totals row (like shadcn table footer)
    const totalsRow = {
      Date: "TOTAL",
      "Cash Sales": sumField(filteredData, "cashSales"),
      "Cash S.R": sumField(filteredData, "cashSR"),
      "Cash Total": sumField(filteredData, "cashTotal"),
      "Credit Sales": sumField(filteredData, "creditSales"),
      "Credit S.R": sumField(filteredData, "creditSR"),
      "Credit Total": sumField(filteredData, "creditTotal"),
      Total: sumField(filteredData, "total"),
      Items: filteredData.reduce((sum, row) => sum + row.items, 0),
      "Avg Items": "",
      Qty: filteredData.reduce((sum, row) => sum + row.qty, 0),
      "Avg Qty": "",
      Bills: filteredData.reduce((sum, row) => sum + row.bills, 0),
    };

    exportToExcel([...formattedData, totalsRow], "Sale-Summary");
  };

  return (
    <div className="bg-muted/40 p-6 rounded-xl">
      <Card className="border shadow-sm">
        <CardContent className="p-6 space-y-6">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div className="flex items-center gap-4 flex-wrap">
              {/* Search */}
              <div className="relative w-64">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search date or total..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-9 rounded-lg border-gray-300 focus-visible:ring-[#00a8ad]"
                />
              </div>

              {/* FROM DATE */}
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className={cn(
                      "w-40 justify-between text-left font-normal",
                      !fromDate && "text-muted-foreground",
                    )}
                  >
                    {fromDate ? format(fromDate, "dd-MM-yyyy") : "From date"}
                    <CalendarDaysIcon className="text-[#00a8ad] mr-2 h-4 w-4" />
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

              {/* TO DATE */}
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className={cn(
                      "w-40 justify-between text-left font-normal",
                      !toDate && "text-muted-foreground",
                    )}
                  >
                    {toDate ? format(toDate, "dd-MM-yyyy") : "To date"}
                    <CalendarDaysIcon className="text-[#00a8ad] mr-2 h-4 w-4" />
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

              {/* Reset Button */}
              {(searchTerm || fromDate || toDate) && (
                <Button
                  variant="ghost"
                  onClick={handleReset}
                  className="h-9 px-2 text-muted-foreground hover:text-destructive cursor-pointer"
                >
                  <X className="h-4 w-4 mr-1" />
                  Clear
                </Button>
              )}
            </div>

            {/* RIGHT - Download */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button className="bg-[#00a8ad] hover:bg-[#00959a] text-white gap-2">
                  <Download className="h-4 w-4" />
                  Download
                  <ChevronDown className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={handleExcelDownload}>Download Excel</DropdownMenuItem>
                <DropdownMenuItem>Download PDF</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          <div className="rounded-md border overflow-x-auto">
            <DynamicListTable
              columns={columns}
              data={filteredData}
              showFooter={true}
            />
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default SaleSummery;
// Note: The exportToExcel function is a utility that converts the provided data into an Excel file and triggers a download. The implementation of this function is not shown here, but it typically uses a library like SheetJS (xlsx) to create the Excel file on the client side.
