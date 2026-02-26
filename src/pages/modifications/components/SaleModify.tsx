import { useMemo, useState } from "react";
import {
  Edit,
  Trash2,
  CalendarIcon,
  MinusCircle,
  PlusCircle,
  Send,
  Printer,
  ChevronDown,
} from "lucide-react";
import {
  Table,
  TableHeader,
  TableBody,
  TableHead,
  TableRow,
  TableCell,
} from "@/components/ui/CustomTable";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Calendar } from "@/components/ui/calendar";
import TotalBilling from "@/components/TotalBilling";

/* ================= TYPES ================= */

type BillType = "Cash" | "Credit";

interface SaleRow {
  id: number;
  date: string;
  bill: string;
  mobile: string;
  name: string;
  payType: BillType;
  billValue: number;
}

interface ProductRow {
  id: number;
  product: string;
  image: string;
  pack: string;
  rate: number;
  qty: number;
  tab: number; // Added Tab field
  mrp: number;
  discount: number;
  batch: string; // Added Batch
  exp: string; // Added Exp
  hsn: string; // Added HSN
  sgst: number; // Added SGST
  cgst: number; // Added CGST
}

/* ================= DUMMY DATA ================= */

const dummySales: SaleRow[] = [
  {
    id: 1,
    date: "10-12-2024",
    bill: "A011781",
    mobile: "323143",
    name: "Mishra Pharmaceutical",
    payType: "Cash",
    billValue: 1200,
  },
  {
    id: 2,
    date: "11-12-2024",
    bill: "A011782",
    mobile: "9876543210",
    name: "City Pharmacy",
    payType: "Credit",
    billValue: 850,
  },
];

const dummyProducts: ProductRow[] = [
  {
    id: 1,
    product: "TELSARTAN AVM TAB",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQXnJAbhL9nlViJJTfngOT2DCfU0HGibfJn3A&s",
    pack: "10'S",
    rate: 50.0,
    qty: 2,
    tab: 0,
    mrp: 100.0,
    discount: 10.0,
    batch: "3061",
    exp: "8/26",
    hsn: "6.00",
    sgst: 6.0,
    cgst: 6.0,
  },
  {
    id: 2,
    product: "OTRIVIN ADVANCE",
    image:
      "https://onemg.gumlet.io/l_watermark_346,w_480,h_480/a_ignore,w_480,h_480,c_fit,q_auto,f_auto/cropped/mp2w6x1g1j5w4j1w4j1w.jpg",
    pack: "10'S",
    rate: 50.0,
    qty: 1,
    tab: 0,
    mrp: 100.0,
    discount: 10.0,
    batch: "3235",
    exp: "8/26",
    hsn: "6.00",
    sgst: 6.0,
    cgst: 6.0,
  },
  {
    id: 3,
    product: "TELSARTAN LN 40",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQXnJAbhL9nlViJJTfngOT2DCfU0HGibfJn3A&s",
    pack: "10'S",
    rate: 50.0,
    qty: 5,
    tab: 0,
    mrp: 100.0,
    discount: 10.0,
    batch: "9899",
    exp: "8/26",
    hsn: "6.00",
    sgst: 6.0,
    cgst: 6.0,
  },
  {
    id: 4,
    product: "FAT METABOLISER",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQXnJAbhL9nlViJJTfngOT2DCfU0HGibfJn3A&s",
    pack: "10'S",
    rate: 50.0,
    qty: 1,
    tab: 0,
    mrp: 100.0,
    discount: 10.0,
    batch: "7738",
    exp: "8/26",
    hsn: "6.00",
    sgst: 6.0,
    cgst: 6.0,
  },
  {
    id: 5,
    product: "GARNIER VITAMIN C GEL",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQXnJAbhL9nlViJJTfngOT2DCfU0HGibfJn3A&s",
    pack: "10'S",
    rate: 50.0,
    qty: 1,
    tab: 0,
    mrp: 100.0,
    discount: 10.0,
    batch: "2545",
    exp: "8/26",
    hsn: "6.00",
    sgst: 6.0,
    cgst: 6.0,
  },
  {
    id: 6,
    product: "DOLOKIND PLUS",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQXnJAbhL9nlViJJTfngOT2DCfU0HGibfJn3A&s",
    pack: "10'S",
    rate: 50.0,
    qty: 0,
    tab: 6,
    mrp: 100.0,
    discount: 10.0,
    batch: "4038",
    exp: "8/26",
    hsn: "6.00",
    sgst: 6.0,
    cgst: 6.0,
  },
];

/* ================= COMPONENT ================= */

const SaleModify = () => {
  const [selectedSale, setSelectedSale] = useState<SaleRow | null>(null);
  const [products, setProducts] = useState<ProductRow[]>(dummyProducts);

  /* -------- FILTER STATES -------- */

  const [billNo, setBillNo] = useState("");
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");

  const filteredData = useMemo(() => {
    return dummySales.filter((row) => {
      return (
        (billNo === "" || row.bill.includes(billNo)) &&
        (name === "" || row.name.includes(name)) &&
        (mobile === "" || row.mobile.includes(mobile))
      );
    });
  }, [billNo, name, mobile]);

  /* ================= PRODUCT HANDLERS ================= */

  const updateProduct = (
    id: number,
    field: keyof ProductRow,
    value: number,
  ) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, [field]: value } : p)),
    );
  };

  const updateTab = (id: number, val: number) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, tab: val < 0 ? 0 : val } : p)),
    );
  };

  const deleteProduct = (id: number) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
  };

  const calculateAmount = (p: ProductRow) => {
    // Basic calculation logic: (Rate * Qty) - Discount + Tax (simplified for display)
    // Adjust formula based on your exact business logic
    const total = p.rate * (p.qty + (p.tab > 0 ? p.tab / 10 : 0)); // Assuming tab is partial pack
    const discountAmt = (total * p.discount) / 100;
    return total - discountAmt;
  };
  const totals = useMemo(() => {
    return products.reduce(
      (acc, p) => {
        const lineQty = p.qty + (p.tab > 0 ? p.tab / 10 : 0);
        const lineMrp = p.mrp * lineQty;
        const lineAmount = calculateAmount(p);
        const lineDiscount = lineMrp - lineAmount;

        return {
          Total_Items: acc.Total_Items + 1,
          Total_Qty: acc.Total_Qty + lineQty,
          MRP_Value: acc.MRP_Value + lineMrp,
          Discount: acc.Discount + lineDiscount,
          Invoice_Value: acc.Invoice_Value + lineAmount,
        };
      },
      {
        Total_Items: 0,
        Total_Qty: 0,
        MRP_Value: 0,
        Discount: 0,
        Invoice_Value: 0,
      },
    );
  }, [products]);

  /* ================= RETURN ================= */

  return (
    <div className="space-y-6 font-sans">
      {/* ================= FILTER (ALWAYS VISIBLE) ================= */}
      <div className="p-4 rounded-xl border bg-white grid grid-cols-3 gap-6 shadow-sm">
        <div className="flex gap-4 justify-between items-center">
          <label className="text-sm min-w-fit text-[#00a8ad] font-bold">
            Bill No :
          </label>
          <Input
            value={billNo}
            onChange={(e) => setBillNo(e.target.value)}
            className="border w-full px-3 py-2 rounded-md h-9"
          />
        </div>

        <div className="flex gap-4 justify-between items-center">
          <label className="text-sm min-w-fit text-[#00a8ad] font-bold">
            P.Name :
          </label>
          <Input
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="border w-full px-3 py-2 rounded-md h-9"
          />
        </div>
        <div className="flex items-center gap-4">
          <Label className="text-[#00B4A5] font-bold text-sm min-w-20">
            Date Range:
          </Label>
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant={"outline"}
                className={cn(
                  "flex-1 justify-between text-left font-medium h-9 bg-white border-gray-200 rounded-lg focus-visible:ring-[#00B4A5] hover:bg-white text-gray-700",
                )}
              >
                <span className="text-xs">10-12-2024</span>
                <CalendarIcon className="h-4 w-4 text-[#00B4A5]" />
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar mode="single" initialFocus />
            </PopoverContent>
          </Popover>
          <div className="text-sm">To</div>
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant={"outline"}
                className={cn(
                  "flex-1 justify-between text-left font-medium h-9 bg-white border-gray-200 rounded-lg focus-visible:ring-[#00B4A5] hover:bg-white text-gray-700",
                )}
              >
                <span className="text-xs">14-12-2024</span>
                <CalendarIcon className="h-4 w-4 text-[#00B4A5]" />
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar mode="single" initialFocus />
            </PopoverContent>
          </Popover>
        </div>

        <div className="flex gap-4 justify-between items-center">
          <label className="text-sm min-w-fit text-[#00a8ad] font-bold">
            P.Mobile No :
          </label>
          <Input
            value={mobile}
            onChange={(e) => setMobile(e.target.value)}
            className="border w-full px-3 py-2 rounded-md h-9"
          />
        </div>

        <div className="flex gap-4 justify-between items-center">
          <label className="text-sm min-w-fit text-[#00a8ad] font-bold">
            Bill Type :
          </label>
          <Button
            variant="outline"
            className="w-full justify-between h-9 text-gray-500 font-normal"
          >
            All <ChevronDown className="h-4 w-4 opacity-50" />
          </Button>
        </div>
      </div>

      {/* Search Button Area */}
      <div>
        <Button className="bg-[#00a8ad] hover:bg-[#008f94] text-white px-8">
          Search
        </Button>
      </div>

      {!selectedSale ? (
        /* ================= BILL LIST ================= */
        <div className="">
          <Table>
            <TableHeader>
              <TableRow className="">
                <TableHead className="">Date</TableHead>
                <TableHead className="">Bill No</TableHead>
                <TableHead className="">Mobile No</TableHead>
                <TableHead className="">Party Name</TableHead>
                <TableHead className="">Bill Value</TableHead>
                <TableHead className="">Action</TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {filteredData.map((row) => (
                <TableRow key={row.id}>
                  <TableCell>{row.date}</TableCell>
                  <TableCell className="text-blue-500 cursor-pointer hover:underline">
                    {row.bill}
                  </TableCell>
                  <TableCell>{row.mobile}</TableCell>
                  <TableCell>{row.name}</TableCell>
                  <TableCell>₹ {row.billValue}</TableCell>
                  <TableCell>
                    <Edit
                      className="h-4 w-4 text-green-600 cursor-pointer"
                      onClick={() => setSelectedSale(row)}
                    />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      ) : (
        /* ================= EDIT MODE (MATCHING SCREENSHOT) ================= */
        <div className="bg-white p-4 rounded-xl border shadow-sm space-y-4 mt-6">
          {/* Edit Mode Header / Title */}
          <div className="flex justify-between items-end">
            <h3 className="text-[#FF6B6B] font-semibold text-sm underline decoration-[#FF6B6B] underline-offset-4">
              Sales History ({products.length})
            </h3>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setSelectedSale(null)}
              className="text-xs text-gray-400 hover:text-gray-600"
            >
              Close
            </Button>
          </div>

          {/* Table Container */}
          <div className="">
            <Table>
              <TableHeader>
                <TableRow className="">
                  <TableHead className="">Product</TableHead>
                  <TableHead className="">Pack</TableHead>
                  <TableHead className="">Rate</TableHead>
                  <TableHead className=" w-32">Qty</TableHead>
                  <TableHead className=" w-32">Tab</TableHead>
                  <TableHead className="">M.R.P./Qty</TableHead>
                  <TableHead className="">Dis%</TableHead>
                  <TableHead className="">Batch</TableHead>
                  <TableHead className="">Exp.</TableHead>
                  <TableHead className="">HSN</TableHead>
                  <TableHead className="">SGST</TableHead>
                  <TableHead className="">CGST</TableHead>
                  <TableHead className="">Amount</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {products.map((row) => (
                  <TableRow
                    key={row.id}
                    className="text-center hover:bg-gray-50 border-b"
                  >
                    {/* Product Column with Image & Trash */}
                    <TableCell className="p-2">
                      <div className="flex items-center gap-3">
                        <Trash2
                          className="h-4 w-4 text-[#FF6B6B] cursor-pointer hover:text-red-700"
                          onClick={() => deleteProduct(row.id)}
                        />
                        <img
                          src={row.image}
                          alt="prod"
                          className="h-8 w-8 object-cover border bg-white"
                        />
                        <span className="text-xs font-bold underline decoration-gray-300 underline-offset-2 text-gray-700 whitespace-nowrap text-left">
                          {row.product}
                        </span>
                      </div>
                    </TableCell>

                    <TableCell className="text-xs text-gray-600">
                      {row.pack}
                    </TableCell>
                    <TableCell className="text-xs text-gray-600">
                      {row.rate.toFixed(2)}
                    </TableCell>

                    {/* Qty Control */}
                    <TableCell>
                      <div className="flex items-center justify-center gap-1 border rounded px-1 py-1 w-fit mx-auto bg-white">
                        <MinusCircle
                          className="h-4 w-4 text-orange-400 cursor-pointer hover:scale-110 transition"
                          onClick={() =>
                            row.qty > 0 &&
                            updateProduct(row.id, "qty", row.qty - 1)
                          }
                        />
                        <input
                          className="w-6 text-center text-xs outline-none font-bold text-gray-700"
                          value={row.qty}
                          readOnly
                        />
                        <PlusCircle
                          className="h-4 w-4 text-orange-400 cursor-pointer hover:scale-110 transition"
                          onClick={() =>
                            updateProduct(row.id, "qty", row.qty + 1)
                          }
                        />
                      </div>
                    </TableCell>

                    {/* Tab Control */}
                    <TableCell>
                      <div className="flex items-center justify-center gap-1 border rounded px-1 py-1 w-fit mx-auto bg-white">
                        <MinusCircle
                          className="h-4 w-4 text-orange-400 cursor-pointer hover:scale-110 transition"
                          onClick={() => updateTab(row.id, row.tab - 1)}
                        />
                        <input
                          className="w-6 text-center text-xs outline-none font-bold text-gray-700"
                          value={row.tab}
                          readOnly
                        />
                        <PlusCircle
                          className="h-4 w-4 text-orange-400 cursor-pointer hover:scale-110 transition"
                          onClick={() => updateTab(row.id, row.tab + 1)}
                        />
                      </div>
                    </TableCell>

                    <TableCell className="text-xs text-gray-600">
                      {row.mrp.toFixed(2)}
                    </TableCell>
                    <TableCell className="text-xs text-gray-600">
                      {row.discount.toFixed(2)}
                    </TableCell>
                    <TableCell className="text-xs text-gray-600">
                      {row.batch}
                    </TableCell>
                    <TableCell className="text-xs text-gray-600">
                      {row.exp}
                    </TableCell>
                    <TableCell className="text-xs text-gray-600">
                      {row.hsn}
                    </TableCell>
                    <TableCell className="text-xs text-gray-600">
                      {row.sgst.toFixed(2)}
                    </TableCell>
                    <TableCell className="text-xs text-gray-600">
                      {row.cgst.toFixed(2)}
                    </TableCell>
                    <TableCell className="text-xs font-semibold text-gray-700">
                      {calculateAmount(row).toFixed(2)}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          {/* Footer Actions */}
          <div className="flex justify-between items-center pt-4">
            <div className="flex gap-4">
              <Button className="bg-[#00a8ad] hover:bg-[#008f94] text-white rounded-md px-6 font-medium">
                <Send className="w-4 h-4 mr-2" /> Send eBill
                <ChevronDown className="w-4 h-4 ml-2 opacity-70" />
              </Button>
              <Button
                variant="outline"
                className="border-[#00a8ad] text-gray-700 hover:bg-[#00a8ad]/10 rounded-md px-6 font-medium"
              >
                <Printer className="w-4 h-4 mr-2 text-[#00a8ad]" /> Print Bill
              </Button>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-[#FF6B6B] font-bold text-sm uppercase tracking-wide">
                Average Discount % :
              </span>
              <div className="border border-[#00a8ad] rounded px-3 py-1 flex items-center gap-2 text-[#00a8ad] font-bold text-sm bg-white">
                10.0 <ChevronDown className="h-4 w-4" />
              </div>
            </div>
          </div>
          <TotalBilling
            Total_Items={totals.Total_Items}
            Total_Qty={totals.Total_Qty.toFixed(1)} // Format if you allow partial tabs
            MRP_Value={totals.MRP_Value.toFixed(2)}
            Discount={totals.Discount.toFixed(2)}
            Invoice_Value={totals.Invoice_Value.toFixed(2)}
          />
        </div>
      )}
    </div>
  );
};

export default SaleModify;
