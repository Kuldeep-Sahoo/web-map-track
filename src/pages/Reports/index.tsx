import React from "react";
import DynamicListTable from "@/components/DynamicListTable";
import { format } from "date-fns";
import type { Column, ReportData, SummaryReportData, GrossProfitReportData, GrossProfitDetailedReportData, StockStatusReportData } from "@/types/type";
import {
  ArrowLeft,
  CalendarDaysIcon,
  ChevronDown,
  Download,
  Search,
  SquarePen,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
// import { cn } from "@/lib/utils";
import { Calendar } from "@/components/ui/calendar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

function Reports() {
  const [fromDate, setFromDate] = React.useState<Date | undefined>(
    new Date("2024-12-10"),
  );
  const [toDate, setToDate] = React.useState<Date | undefined>(
    new Date("2024-12-17"),
  );
  const [selectedDate, setSelectedDate] = React.useState<string | null>(null);
  const [searchQuery, setSearchQuery] = React.useState("");

  const formatCurrency = (val: number) => val.toFixed(2);

  const summaryColumns: Column<SummaryReportData>[] = [
    {
      header: "Date",
      accessor: "date",
      cell: (val) => (
        <button
          onClick={() => setSelectedDate(val)}
          className="text-gray-800 underline hover:text-[#00a8ad] transition-colors"
        >
          {val}
        </button>
      ),
    },
    { header: "Day", accessor: "day" },
    { header: "Billing", accessor: "billing" },
    {
      header: "Bill Value",
      accessor: "billValue",
      cell: (val) => formatCurrency(val),
      footer: (data) => (
        <span className="font-bold">
          {data.reduce((sum, row) => sum + row.billValue, 0).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
        </span>
      ),
    },
    {
      header: "Sales Amount",
      accessor: "salesAmount",
      cell: (val) => formatCurrency(val),
      footer: (data) => (
        <span className="font-bold">
          {data.reduce((sum, row) => sum + row.salesAmount, 0).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
        </span>
      ),
    },
    {
      header: "Total Tax",
      accessor: "tax",
      cell: (val) => formatCurrency(val),
      footer: (data) => (
        <span className="font-bold">
          {data.reduce((sum, row) => sum + row.tax, 0).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
        </span>
      ),
    },
    {
      header: "Tax Free",
      accessor: "taxFree",
      cell: (val) => formatCurrency(val),
      footer: (data) => (
        <span className="font-bold">
          {data.reduce((sum, row) => sum + row.taxFree, 0).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
        </span>
      ),
    },
  ];

  // Custom footer for the first column of summary
  summaryColumns[0].footer = () => (
    <span className="text-[#F98C8E] font-bold text-left ml-4">
      Bill Total :
    </span>
  );

  const grossProfitColumns: Column<GrossProfitReportData>[] = [
    {
      header: "Date",
      accessor: "date",
      cell: (val) => (
        <button
          onClick={() => setSelectedDate(val)}
          className="text-gray-800 underline hover:text-[#00a8ad] transition-colors"
        >
          {val}
        </button>
      ),
    },
    { header: "Day", accessor: "day" },
    {
      header: "Sales Amount",
      accessor: "salesAmount",
      cell: (val) => formatCurrency(val),
      footer: (data) => (
        <span className="font-bold">
          {data.reduce((sum, row) => sum + row.salesAmount, 0).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
        </span>
      ),
    },
    {
      header: "Cost",
      accessor: "cost",
      cell: (val) => formatCurrency(val),
      footer: (data) => (
        <span className="font-bold">
          {data.reduce((sum, row) => sum + row.cost, 0).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
        </span>
      ),
    },
    {
      header: "Gross Profit",
      accessor: "grossProfit",
      cell: (val) => formatCurrency(val),
      footer: (data) => (
        <span className="font-bold">
          {data.reduce((sum, row) => sum + row.grossProfit, 0).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
        </span>
      ),
    },
    { header: "Profit %", accessor: "profitPercentage" },
  ];

  // Custom footer for Gross Profit
  grossProfitColumns[0].footer = () => (
    <span className="text-[#F98C8E] font-bold text-left ml-4">
      Bill Total :
    </span>
  );

  const grossProfitDetailedColumns: Column<GrossProfitDetailedReportData>[] = [
    { header: "Date", accessor: "date" },
    { header: "Bill", accessor: "bill" },
    { header: "P.Mobile No.", accessor: "pMobileNo" },
    { header: "P.Name", accessor: "pName" },
    {
      header: "Bill Value",
      accessor: "billValue",
      cell: (val) => formatCurrency(val),
      footer: (data) => (
        <span className="font-bold">
          {data.reduce((sum, row) => sum + row.billValue, 0).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
        </span>
      ),
    },
    {
      header: "Cost",
      accessor: "cost",
      cell: (val) => formatCurrency(val),
      footer: (data) => (
        <span className="font-bold">
          {data.reduce((sum, row) => sum + row.cost, 0).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
        </span>
      ),
    },
    {
      header: "Gross Profit",
      accessor: "grossProfit",
      cell: (val) => formatCurrency(val),
      footer: (data) => (
        <span className="font-bold">
          {data.reduce((sum, row) => sum + row.grossProfit, 0).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
        </span>
      ),
    },
    { header: "Profit %", accessor: "profitPercentage" },
  ];

  // Custom footer for Gross Profit Detailed
  grossProfitDetailedColumns[0].footer = () => (
    <span className="text-[#F98C8E] font-bold text-left ml-4">
      Bill Total :
    </span>
  );

  const stockStatusColumns: Column<StockStatusReportData>[] = [
    { header: "Description", accessor: "description" },
    { header: "Batch No.", accessor: "batchNo" },
    { header: "Pack", accessor: "pack" },
    {
      header: "Purchased Qty",
      accessor: "purchasedQty",
      footer: (data) => (
        <span className="font-bold">
          {data.reduce((sum, row) => sum + row.purchasedQty, 0)}
        </span>
      ),
    },
    {
      header: "Sold Qty",
      accessor: "soldQty",
      footer: (data) => (
        <span className="font-bold">
          {data.reduce((sum, row) => sum + row.soldQty, 0)}
        </span>
      ),
    },
    {
      header: "Stock Left",
      accessor: "stockLeft",
      footer: (data) => (
        <span className="font-bold">
          {data.reduce((sum, row) => sum + row.stockLeft, 0)}
        </span>
      ),
    },
    {
      header: "Left Stock Value",
      accessor: "leftStockValue",
      cell: (val) => formatCurrency(val),
      footer: (data) => (
        <span className="font-bold">
          {data.reduce((sum, row) => sum + row.leftStockValue, 0).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
        </span>
      ),
    },
  ];

  // Custom footer for Stock Status
  stockStatusColumns[0].footer = () => (
    <span className="text-[#F98C8E] font-bold text-left ml-4">
      Total :
    </span>
  );

  const detailedColumns: Column<ReportData>[] = [
    { header: "Date", accessor: "date" },
    { header: "Bill", accessor: "bill" },
    { header: "P.Mobile No.", accessor: "pMobileNo" },
    { header: "P.Name", accessor: "pName" },
    { header: "Pay Type", accessor: "payType" },
    {
      header: "Bill Value",
      accessor: "billValue",
      cell: (val) => formatCurrency(val),
      footer: (data) => (
        <span className="font-bold">
          {data.reduce((sum, row) => sum + row.billValue, 0).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
        </span>
      ),
    },
    {
      header: "Taxable",
      accessor: "taxable",
      cell: (val) => formatCurrency(val),
      footer: (data) => (
        <span className="font-bold">
          {data.reduce((sum, row) => sum + row.taxable, 0).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
        </span>
      ),
    },
    {
      header: "Tax",
      accessor: "tax",
      cell: (val) => formatCurrency(val),
      footer: (data) => (
        <span className="font-bold">
          {data.reduce((sum, row) => sum + row.tax, 0).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
        </span>
      ),
    },
    {
      header: "Tax Free",
      accessor: "taxFree",
      cell: (val) => formatCurrency(val),
      footer: (data) => (
        <span className="font-bold">
          {data.reduce((sum, row) => sum + row.taxFree, 0).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
        </span>
      ),
    },
  ];

  // Custom footer for the first column of detailed
  detailedColumns[0].footer = () => (
    <span className="text-[#F98C8E] font-bold text-left ml-4">
      Bill Total :
    </span>
  );

  const summaryData: SummaryReportData[] = Array(8)
    .fill(null)
    .map((_, i) => {
      const date = new Date(2024, 11, 10 + i);
      const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
      return {
        date: format(date, "dd-MM-yyyy"),
        day: days[date.getDay()],
        billing: `A0129${68 + i * 30} - A0130${0 + i * 30}`,
        billValue: 14803.72,
        salesAmount: 12863.07,
        tax: 2.64,
        taxFree: 0.00,
      };
    });

  const detailedData: ReportData[] = Array(8)
    .fill(null)
    .map((_, i) => ({
      date: selectedDate || "10-12-2024",
      bill: `A0129${72 + i}`,
      pMobileNo: "5865546575",
      pName: "S.Mohanty",
      payType: "Cash",
      billValue: 51.0,
      taxable: 47.92,
      tax: 2.64,
      taxFree: 0.0,
    }));

  const grossProfitData: GrossProfitReportData[] = Array(8)
    .fill(null)
    .map((_, i) => {
      const date = new Date(2024, 11, 10 + i);
      const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
      return {
        date: format(date, "dd-MM-yyyy"),
        day: days[date.getDay()],
        salesAmount: 14803.72,
        cost: 12863.07,
        grossProfit: 1940.65,
        profitPercentage: "15.09%",
      };
    });

  const grossProfitDetailedData: GrossProfitDetailedReportData[] = Array(8)
    .fill(null)
    .map((_, i) => ({
      date: selectedDate || "10-12-2024",
      bill: `A0129${72 + i}`,
      pMobileNo: "5865546575",
      pName: "S.Mohanty",
      billValue: 186.0,
      cost: 120.0,
      grossProfit: 66.0,
      profitPercentage: "15.09%",
    }));

  const stockStatusData: StockStatusReportData[] = [
    { description: "ALDIGESIC MR TAB", batchNo: "2728", pack: "15'S", purchasedQty: 20, soldQty: 18, stockLeft: 2, leftStockValue: 66.00 },
    { description: "AJADUO 25 TAB", batchNo: "4566", pack: "15'S", purchasedQty: 20, soldQty: 18, stockLeft: 2, leftStockValue: 66.00 },
    { description: "ABEVIA N TAB", batchNo: "3467", pack: "15'S", purchasedQty: 20, soldQty: 18, stockLeft: 2, leftStockValue: 66.00 },
    { description: "ABEVIA N TAB", batchNo: "9864", pack: "15'S", purchasedQty: 20, soldQty: 18, stockLeft: 2, leftStockValue: 66.00 },
    { description: "AEROSOL MASK ADULT", batchNo: "8675", pack: "15'S", purchasedQty: 20, soldQty: 18, stockLeft: 2, leftStockValue: 66.00 },
    { description: "AB PHYLAINE CAP", batchNo: "7669", pack: "15'S", purchasedQty: 20, soldQty: 18, stockLeft: 2, leftStockValue: 66.00 },
    { description: "AJADUO 50", batchNo: "4578", pack: "15'S", purchasedQty: 20, soldQty: 18, stockLeft: 2, leftStockValue: 66.00 },
    { description: "AKUMENTIS 25", batchNo: "0896", pack: "15'S", purchasedQty: 20, soldQty: 18, stockLeft: 2, leftStockValue: 66.00 },
  ];

  // 🔹 FILTERING LOGIC
  const filteredSummaryData = summaryData.filter((row) =>
    Object.values(row).some((val) =>
      String(val).toLowerCase().includes(searchQuery.toLowerCase()),
    ),
  );

  const filteredDetailedData = detailedData.filter((row) =>
    Object.values(row).some((val) =>
      String(val).toLowerCase().includes(searchQuery.toLowerCase()),
    ),
  );

  const filteredGrossProfitData = grossProfitData.filter((row) =>
    Object.values(row).some((val) =>
      String(val).toLowerCase().includes(searchQuery.toLowerCase()),
    ),
  );

  const filteredGrossProfitDetailedData = grossProfitDetailedData.filter((row) =>
    Object.values(row).some((val) =>
      String(val).toLowerCase().includes(searchQuery.toLowerCase()),
    ),
  );

  const filteredStockStatusData = stockStatusData.filter((row) =>
    Object.values(row).some((val) =>
      String(val).toLowerCase().includes(searchQuery.toLowerCase()),
    ),
  );

  return (
    <div className="flex flex-col gap-6 p-6">
      {/* 🔹 HEADER */}
      {/* <div>
        <h1 className="text-2xl font-bold text-[#00a8ad]">Reports</h1>
        <p className="text-sm font-semibold text-[#f59e0b]">Report Details</p>
      </div> */}

      <Tabs defaultValue="sale" className="w-full">
        {/* 🔹 TAB BUTTONS */}
        <TabsList className="bg-transparent h-auto p-0 flex gap-4 justify-start mb-8">
          <TabsTrigger
            value="sale"
            className="data-[state=active]:bg-[#00a8ad] data-[state=active]:text-white border-2 border-[#00a8ad] text-[#00a8ad] px-6 py-2 rounded-lg flex items-center gap-2 font-bold transition-all shadow-none"
          >
            <SquarePen className="h-5 w-5" />
            Sale Report
          </TabsTrigger>
          <TabsTrigger
            value="gross"
            className="data-[state=active]:bg-[#00a8ad] data-[state=active]:text-white border-2 border-[#00a8ad] text-[#00a8ad] px-6 py-2 rounded-lg flex items-center gap-2 font-bold transition-all shadow-none"
          >
            <SquarePen className="h-5 w-5" />
            Gross Profit
          </TabsTrigger>
          <TabsTrigger
            value="stock"
            className="data-[state=active]:bg-[#00a8ad] data-[state=active]:text-white border-2 border-[#00a8ad] text-[#00a8ad] px-6 py-2 rounded-lg flex items-center gap-2 font-bold transition-all shadow-none"
          >
            <SquarePen className="h-5 w-5" />
            Stock Status
          </TabsTrigger>
        </TabsList>

        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8">
          <div className="flex items-center justify-between flex-wrap gap-4 mb-8">
            <div className="flex items-center gap-4">
              {/* Back Arrow */}
              {selectedDate && (
                <button
                  onClick={() => setSelectedDate(null)}
                  className="text-[#F98C8E] hover:opacity-80 transition-opacity mr-2"
                >
                  <ArrowLeft className="h-6 w-6 stroke-[2.5]" />
                </button>
              )}

              {/* Search */}
              <div className="relative w-64">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9 rounded-full border-gray-200 bg-gray-50 focus-visible:ring-[#00a8ad]"
                />
              </div>

              {/* DATE RANGE */}
              <div className="flex items-center gap-3">
                <Popover>
                  <PopoverTrigger asChild>
                    <div className="flex items-center gap-2 border border-gray-200 rounded-lg px-3 py-2 bg-white cursor-pointer hover:bg-gray-50">
                      <span className="text-gray-700 text-sm font-medium">
                        {fromDate ? format(fromDate, "dd-MM-yyyy") : "From"}
                      </span>
                      <CalendarDaysIcon className="text-[#00a8ad] h-4 w-4" />
                    </div>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0">
                    <Calendar
                      mode="single"
                      selected={fromDate}
                      onSelect={setFromDate}
                    />
                  </PopoverContent>
                </Popover>

                <span className="text-sm font-medium text-gray-500">To</span>

                <Popover>
                  <PopoverTrigger asChild>
                    <div className="flex items-center gap-2 border border-gray-200 rounded-lg px-3 py-2 bg-white cursor-pointer hover:bg-gray-50">
                      <span className="text-gray-700 text-sm font-medium">
                        {toDate ? format(toDate, "dd-MM-yyyy") : "To"}
                      </span>
                      <CalendarDaysIcon className="text-[#00a8ad] h-4 w-4" />
                    </div>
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
            </div>

            {/* Download Button */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button className="bg-[#00a8ad] hover:bg-[#00959a] text-white rounded-lg flex items-center gap-2 px-4">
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

          {/* 🔹 TAB CONTENT (Same table for all) */}
          <TabsContent
            value="sale"
            className="m-0 border-none p-0 focus-visible:ring-0"
          >
            {selectedDate ? (
              <DynamicListTable
                columns={detailedColumns}
                data={filteredDetailedData}
                showFooter={true}
              />
            ) : (
              <DynamicListTable
                columns={summaryColumns}
                data={filteredSummaryData}
                showFooter={true}
              />
            )}
          </TabsContent>
          <TabsContent
            value="gross"
            className="m-0 border-none p-0 focus-visible:ring-0"
          >
            {selectedDate ? (
              <DynamicListTable
                columns={grossProfitDetailedColumns}
                data={filteredGrossProfitDetailedData}
                showFooter={true}
              />
            ) : (
              <DynamicListTable
                columns={grossProfitColumns}
                data={filteredGrossProfitData}
                showFooter={true}
              />
            )}
          </TabsContent>
          <TabsContent
            value="stock"
            className="m-0 border-none p-0 focus-visible:ring-0"
          >
            <DynamicListTable columns={stockStatusColumns} data={filteredStockStatusData} showFooter={true} />
          </TabsContent>
        </div>
      </Tabs>
    </div>
  );
}

export default Reports;
