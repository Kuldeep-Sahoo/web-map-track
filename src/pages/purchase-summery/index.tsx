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

interface SalesRow {
  date: string;
  cashPurchase: number;
  cashPR: string;
  cashTotal: number;
  creditPurchase: number;
  creditPR: string;
  creditTotal: number;
  totalPurchase: number;
}

// 🔹 Generate 10–17 Dec like screenshot
const salesData: SalesRow[] = Array.from({ length: 8 }).map((_, i) => ({
  date: `${10 + i}-12-2024`,
  cashPurchase: 126.08,
  cashPR: "-",
  cashTotal: 126.08,
  creditPurchase: 126.08,
  creditPR: "-",
  creditTotal: 126.08,
  totalPurchase: 126.08,
}));

const PurchaseSummery = () => {
  const [fromDate, setFromDate] = React.useState<Date | undefined>(
    new Date(2024, 11, 10),
  );
  const [toDate, setToDate] = React.useState<Date | undefined>(
    new Date(2024, 11, 17),
  );

  const totals = salesData.reduce(
    (acc, row) => {
      acc.cashPurchase += row.cashPurchase;
      acc.cashTotal += row.cashTotal;
      acc.creditPurchase += row.creditPurchase;
      acc.creditTotal += row.creditTotal;
      acc.totalPurchase += row.totalPurchase;
      return acc;
    },
    {
      cashPurchase: 0,
      cashTotal: 0,
      creditPurchase: 0,
      creditTotal: 0,
      totalPurchase: 0,
    },
  );

  return (
    <div className="bg-gray-100 p-6 rounded-2xl">
      <Card className="shadow-sm border-0 rounded-xl">
        <CardContent className="p-6 space-y-6">
          {/* 🔹 FILTER BAR */}
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div className="flex items-center gap-4 flex-wrap">
              {/* Search */}
              <div className="relative w-72">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search..."
                  className="pl-9 rounded-lg border-gray-300 focus-visible:ring-[#00a8ad]"
                />
              </div>

              {/* FROM */}
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className={cn(
                      "w-40 justify-between rounded-lg border-gray-300",
                      !fromDate && "text-muted-foreground",
                    )}
                  >
                    {fromDate ? format(fromDate, "dd-MM-yyyy") : "From"}
                    <CalendarDaysIcon className="h-4 w-4 text-[#00a8ad]" />
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0">
                  <Calendar
                    mode="single"
                    selected={fromDate}
                    onSelect={setFromDate}
                  />
                </PopoverContent>
              </Popover>

              <span className="text-sm text-gray-500">To</span>

              {/* TO */}
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className={cn(
                      "w-40 justify-between rounded-lg border-gray-300",
                      !toDate && "text-muted-foreground",
                    )}
                  >
                    {toDate ? format(toDate, "dd-MM-yyyy") : "To"}
                    <CalendarDaysIcon className="h-4 w-4 text-[#00a8ad]" />
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0">
                  <Calendar
                    mode="single"
                    selected={toDate}
                    onSelect={setToDate}
                  />
                </PopoverContent>
              </Popover>
            </div>

            {/* Download */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button className="bg-[#00a8ad] hover:bg-[#00959a] text-white rounded-lg px-6">
                  <Download className="h-4 w-4 mr-2" />
                  Download
                  <ChevronDown className="h-4 w-4 ml-2" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem>Download Excel</DropdownMenuItem>
                <DropdownMenuItem>Download PDF</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          {/* 🔹 TABLE */}
          <div className="overflow-x-auto rounded-lg border border-gray-200">
            <Table>
              <TableHeader>
                <TableRow className="bg-[#00a8ad] hover:bg-[#00a8ad]">
                  {[
                    "Date",
                    "Cash Purchase",
                    "Cash P/R",
                    "Cash Total",
                    "Credit Purchase",
                    "Credit P/R",
                    "Credit Total",
                    "Total Purchase",
                  ].map((header) => (
                    <TableHead
                      key={header}
                      className="text-white text-center font-semibold border border-white"
                    >
                      {header}
                    </TableHead>
                  ))}
                </TableRow>
              </TableHeader>

              <TableBody>
                {salesData.map((row, index) => (
                  <TableRow key={index} className="hover:bg-gray-50">
                    <TableCell className="text-center border">
                      {row.date}
                    </TableCell>
                    <TableCell className="text-center border">
                      {row.cashPurchase.toFixed(2)}
                    </TableCell>
                    <TableCell className="text-center border">
                      {row.cashPR}
                    </TableCell>
                    <TableCell className="text-center border">
                      {row.cashTotal.toFixed(2)}
                    </TableCell>
                    <TableCell className="text-center border">
                      {row.creditPurchase.toFixed(2)}
                    </TableCell>
                    <TableCell className="text-center border">
                      {row.creditPR}
                    </TableCell>
                    <TableCell className="text-center border">
                      {row.creditTotal.toFixed(2)}
                    </TableCell>
                    <TableCell className="text-center border">
                      {row.totalPurchase.toFixed(2)}
                    </TableCell>
                  </TableRow>
                ))}

                {/* TOTAL ROW */}
                <TableRow className="bg-gray-100 font-semibold">
                  <TableCell className="text-red-400 border">Total</TableCell>
                  <TableCell className="text-center border">
                    {totals.cashPurchase.toFixed(2)}
                  </TableCell>
                  <TableCell className="border" />
                  <TableCell className="text-center border">
                    {totals.cashTotal.toFixed(2)}
                  </TableCell>
                  <TableCell className="text-center border">
                    {totals.creditPurchase.toFixed(2)}
                  </TableCell>
                  <TableCell className="border" />
                  <TableCell className="text-center border">
                    {totals.creditTotal.toFixed(2)}
                  </TableCell>
                  <TableCell className="text-center border">
                    {totals.totalPurchase.toFixed(2)}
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

export default PurchaseSummery;
