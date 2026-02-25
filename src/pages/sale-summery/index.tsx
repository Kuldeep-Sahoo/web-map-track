import React from "react";
import { format } from "date-fns";
import {
  Search,
  Download,
  ChevronDown,
  CalendarDaysIcon,
} from "lucide-react";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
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

const salesData: SalesRow[] = [
  {
    date: "10-12-2024",
    billing: "A012968 - A013000",
    cashSales: 126.08,
    cashSR: "-",
    cashTotal: 126.08,
    creditSales: 126.08,
    creditSR: "-",
    creditTotal: 126.08,
    total: 252.16,
    items: 47,
    avgItems: 2,
    qty: 296,
    avgQty: 10,
    bills: 30,
  },
  {
    date: "10-12-2024",
    billing: "A012968 - A013000",
    cashSales: 126.08,
    cashSR: "-",
    cashTotal: 126.08,
    creditSales: 126.08,
    creditSR: "-",
    creditTotal: 126.08,
    total: 252.16,
    items: 47,
    avgItems: 2,
    qty: 296,
    avgQty: 10,
    bills: 30,
  },
  {
    date: "10-12-2024",
    billing: "A012968 - A013000",
    cashSales: 126.08,
    cashSR: "-",
    cashTotal: 126.08,
    creditSales: 126.08,
    creditSR: "-",
    creditTotal: 126.08,
    total: 252.16,
    items: 47,
    avgItems: 2,
    qty: 296,
    avgQty: 10,
    bills: 30,
  },
  {
    date: "10-12-2024",
    billing: "A012968 - A013000",
    cashSales: 126.08,
    cashSR: "-",
    cashTotal: 126.08,
    creditSales: 126.08,
    creditSR: "-",
    creditTotal: 126.08,
    total: 252.16,
    items: 47,
    avgItems: 2,
    qty: 296,
    avgQty: 10,
    bills: 30,
  },
];

const SaleSummery: React.FC = () => {
  const [fromDate, setFromDate] = React.useState<Date | undefined>(new Date());
  const [toDate, setToDate] = React.useState<Date | undefined>(new Date());

  const totals = salesData.reduce(
    (acc, row) => {
      acc.cashSales += row.cashSales;
      acc.cashTotal += row.cashTotal;
      acc.creditSales += row.creditSales;
      acc.creditTotal += row.creditTotal;
      acc.total += row.total;
      acc.items += row.items;
      acc.qty += row.qty;
      acc.bills += row.bills;
      return acc;
    },
    {
      cashSales: 0,
      cashTotal: 0,
      creditSales: 0,
      creditTotal: 0,
      total: 0,
      items: 0,
      qty: 0,
      bills: 0,
    },
  );

  return (
    <div className="bg-muted/40 p-6 rounded-xl">
      <Card className="border shadow-sm">
        <CardContent className="p-6 space-y-6">
          {/* 🔹 FILTER BAR */}
          <div className="flex items-center justify-between flex-wrap gap-4">
            {/* LEFT */}
            <div className="flex items-center gap-4 flex-wrap">
              {/* Search */}
              <div className="relative w-64">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search..."
                  className="pl-9 rounded-lg border-gray-300 focus-visible:ring-[#00a8ad]"
                />{" "}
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
            </div>

            {/* RIGHT - Download Dropdown */}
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

          {/* 🔹 TABLE */}
          <div className="rounded-md border overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className=" bg-[#00a8ad] hover:bg-[#00a8ad]">
                  {[
                    "Date",
                    "Billing",
                    "Cash Sales",
                    "Cash S/R",
                    "Cash Total",
                    "Credit Sales",
                    "Credit S/R",
                    "Credit Total",
                    "Total",
                    "Items",
                    "Avg",
                    "Qty.",
                    "Avg",
                    "Bills",
                  ].map((header) => (
                    <TableHead
                      key={header}
                      className="border  border-white text-white text-center font-semibold whitespace-nowrap"
                    >
                      {header}
                    </TableHead>
                  ))}
                </TableRow>
              </TableHeader>

              <TableBody>
                {salesData.map((row, index) => (
                  <TableRow key={index}>
                    <TableCell className="border text-center">
                      {row.date}
                    </TableCell>
                    <TableCell className="border text-center">
                      {row.billing}
                    </TableCell>
                    <TableCell className="border text-center">
                      {row.cashSales.toFixed(2)}
                    </TableCell>
                    <TableCell className="border text-center">
                      {row.cashSR}
                    </TableCell>
                    <TableCell className="border text-center">
                      {row.cashTotal.toFixed(2)}
                    </TableCell>
                    <TableCell className="border text-center">
                      {row.creditSales.toFixed(2)}
                    </TableCell>
                    <TableCell className="border text-center">
                      {row.creditSR}
                    </TableCell>
                    <TableCell className="border text-center">
                      {row.creditTotal.toFixed(2)}
                    </TableCell>
                    <TableCell className="border text-center font-medium">
                      {row.total.toFixed(2)}
                    </TableCell>
                    <TableCell className="border text-center">
                      {row.items}
                    </TableCell>
                    <TableCell className="border text-center">
                      {row.avgItems}
                    </TableCell>
                    <TableCell className="border text-center">
                      {row.qty}
                    </TableCell>
                    <TableCell className="border text-center">
                      {row.avgQty}
                    </TableCell>
                    <TableCell className="border text-center">
                      {row.bills}
                    </TableCell>
                  </TableRow>
                ))}

                {/* TOTAL ROW */}
                <TableRow className="bg-muted font-semibold">
                  <TableCell className="border text-red-500">Total</TableCell>
                  <TableCell />
                  <TableCell className="border text-center">
                    {totals.cashSales.toFixed(2)}
                  </TableCell>
                  <TableCell />
                  <TableCell className="border text-center">
                    {totals.cashTotal.toFixed(2)}
                  </TableCell>
                  <TableCell className="border text-center">
                    {totals.creditSales.toFixed(2)}
                  </TableCell>
                  <TableCell />
                  <TableCell className="border text-center">
                    {totals.creditTotal.toFixed(2)}
                  </TableCell>
                  <TableCell className="border text-center">
                    {totals.total.toFixed(2)}
                  </TableCell>
                  <TableCell className="border text-center">
                    {totals.items}
                  </TableCell>
                  <TableCell className="border text-center">2</TableCell>
                  <TableCell className="border text-center">
                    {totals.qty}
                  </TableCell>
                  <TableCell className="border text-center">10</TableCell>
                  <TableCell className="border text-center">
                    {totals.bills}
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default SaleSummery;
