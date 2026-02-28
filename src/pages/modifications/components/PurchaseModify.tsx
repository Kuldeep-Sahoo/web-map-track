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

// Matches the "Purchase List" screenshot columns
interface PurchaseEntry {
  id: number;
  entryNo: string;
  partyName: string;
  date: string;
  payType: BillType;
  amount: number;
  modified: string;
  modifiedBy: string;
}

interface ProductRow {
  id: number;
  product: string;
  image: string;
  pack: string;
  batch: string;
  exp: string;
  qty: number;
  rate: number;
  free: number;
  mrp: number;
  hsn: string;
  gst: number;
  discount: number;
}


const dummyPurchases: PurchaseEntry[] = [
  {
    id: 1,
    entryNo: "115290",
    partyName: "KYAL AGENCIES PVT LTD",
    date: "14-12-2024",
    payType: "Cash",
    amount: 7408.0,
    modified: "1",
    modifiedBy: "Admin",
  },
  {
    id: 2,
    entryNo: "115290",
    partyName: "KYAL AGENCIES PVT LTD",
    date: "13-12-2024",
    payType: "Cash",
    amount: 7408.0,
    modified: "1",
    modifiedBy: "Admin",
  },
  {
    id: 3,
    entryNo: "115290",
    partyName: "KYAL AGENCIES PVT LTD",
    date: "13-12-2024",
    payType: "Cash",
    amount: 7408.0,
    modified: "1",
    modifiedBy: "User1",
  },
  {
    id: 4,
    entryNo: "115290",
    partyName: "KYAL AGENCIES PVT LTD",
    date: "12-12-2024",
    payType: "Credit",
    amount: 7408.0,
    modified: "2",
    modifiedBy: "User2",
  },
  {
    id: 5,
    entryNo: "115290",
    partyName: "KYAL AGENCIES PVT LTD",
    date: "10-12-2024",
    payType: "Credit",
    amount: 7408.0,
    modified: "-",
    modifiedBy: "Admin",
  },
];

const dummyProducts: ProductRow[] = [
  {
    id: 1,
    product: "TELSARTAN AVM TAB",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQXnJAbhL9nlViJJTfngOT2DCfU0HGibfJn3A&s",
    pack: "10'S",
    batch: "3061",
    exp: "8/26",
    qty: 2,
    rate: 50.0,
    free: 5,
    mrp: 100.0,
    hsn: "3142",
    gst: 12.0,
    discount: 6.0,
  },
  {
    id: 2,
    product: "OTRIVIN ADVANCE",
    image:
      "https://onemg.gumlet.io/l_watermark_346,w_480,h_480/a_ignore,w_480,h_480,c_fit,q_auto,f_auto/cropped/mp2w6x1g1j5w4j1w4j1w.jpg",
    pack: "10'S",
    batch: "3235",
    exp: "8/26",
    qty: 1,
    rate: 50.0,
    free: 5,
    mrp: 100.0,
    hsn: "3142",
    gst: 12.0,
    discount: 6.0,
  },
  {
    id: 3,
    product: "TELSARTAN LN 40",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQXnJAbhL9nlViJJTfngOT2DCfU0HGibfJn3A&s",
    pack: "10'S",
    batch: "9899",
    exp: "8/26",
    qty: 5,
    rate: 50.0,
    free: 5,
    mrp: 100.0,
    hsn: "3142",
    gst: 12.0,
    discount: 6.0,
  },
  {
    id: 4,
    product: "FAT METABOLISER",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQXnJAbhL9nlViJJTfngOT2DCfU0HGibfJn3A&s",
    pack: "10'S",
    batch: "7738",
    exp: "8/26",
    qty: 1,
    rate: 50.0,
    free: 2,
    mrp: 100.0,
    hsn: "3142",
    gst: 12.0,
    discount: 6.0,
  },
  {
    id: 5,
    product: "GARNIER VITAMIN C GEL",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQXnJAbhL9nlViJJTfngOT2DCfU0HGibfJn3A&s",
    pack: "10'S",
    batch: "2545",
    exp: "8/26",
    qty: 1,
    rate: 50.0,
    free: 2,
    mrp: 100.0,
    hsn: "3142",
    gst: 12.0,
    discount: 6.0,
  },
  {
    id: 6,
    product: "DOLOKIND PLUS",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQXnJAbhL9nlViJJTfngOT2DCfU0HGibfJn3A&s",
    pack: "10'S",
    batch: "4038",
    exp: "8/26",
    qty: 0,
    rate: 50.0,
    free: 1,
    mrp: 100.0,
    hsn: "3142",
    gst: 12.0,
    discount: 6.0,
  },
];

/* ================= COMPONENT ================= */

const PurchaseModify = () => {
  const [selectedPurchase, setSelectedPurchase] =
    useState<PurchaseEntry | null>(null);
  const [products, setProducts] = useState<ProductRow[]>(dummyProducts);

  /* -------- FILTER STATES -------- */

  // CHANGED: Default name is empty so the list isn't filtered to 0 results initially
  const [entryNo, setEntryNo] = useState("115290");
  const [name, setName] = useState("");

  // Simple filter logic
  const filteredData = useMemo(() => {
    return dummyPurchases.filter((row) => {
      return (
        (entryNo === "" || row.entryNo.includes(entryNo)) &&
        (name === "" ||
          row.partyName.toLowerCase().includes(name.toLowerCase()))
      );
    });
  }, [entryNo, name]);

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

  const deleteProduct = (id: number) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
  };

  // const calculateAmount = (p: ProductRow) => {
  //   // Formula: (Rate * Qty) - DiscountAmt
  //   const total = p.rate * p.qty;
  //   const discountAmt = (total * p.discount) / 100;
  //   return total - discountAmt;
  // };

  /* ================= RETURN ================= */
  const totals = useMemo(() => {
    return products.reduce(
      (acc, p) => {
        const lineTotal = p.rate * p.qty;
        const discountAmt = (lineTotal * p.discount) / 100;
        const taxAmt = ((lineTotal - discountAmt) * p.gst) / 100;

        acc.Total_Items += 1;
        acc.Total_Qty += p.qty;
        acc.MRP_Value += p.mrp * p.qty;
        acc.Discount += discountAmt;
        acc.Invoice_Value += lineTotal - discountAmt + taxAmt;
        return acc;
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
  return (
    <div className="space-y-6 font-sans">
      {/* ================= FILTER SECTION ================= */}
      <div className="p-4 rounded-xl border bg-white grid grid-cols-3 gap-6 shadow-sm">
        {/* Entry No */}
        <div className="flex gap-4 justify-between items-center">
          <label className="text-sm min-w-fit text-[#00a8ad] font-bold">
            Entry No :
          </label>
          <Input
            value={entryNo}
            onChange={(e) => setEntryNo(e.target.value)}
            className="border w-full px-3 py-2 rounded-md h-9"
          />
        </div>

        {/* Date Range */}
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

        {/* Name */}
        <div className="flex gap-4 justify-between items-center">
          <label className="text-sm min-w-fit text-[#00a8ad] font-bold">
            Name :
          </label>
          <Input
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="border w-full px-3 py-2 rounded-md h-9"
          />
        </div>

        {/* Bill Type */}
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

      {/* Search Button */}
      <div>
        <Button className="bg-[#00a8ad] hover:bg-[#008f94] text-white px-8">
          Search
        </Button>
      </div>

      {!selectedPurchase ? (
        /* ================= LIST VIEW (MATCHING IMAGE 2) ================= */
        <div className="">
          <Table>
            <TableHeader>
              <TableRow className="">
                <TableHead className="">Entry No.</TableHead>
                <TableHead className="">Party Name</TableHead>
                <TableHead className="">Date</TableHead>
                <TableHead className="">Pay Type</TableHead>
                <TableHead className="">Amount</TableHead>
                <TableHead className="">Modified</TableHead>
                <TableHead className="">Modified By</TableHead>
                <TableHead className="">Actions</TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {filteredData.map((row) => (
                <TableRow key={row.id} className="border-b hover:bg-gray-50">
                  <TableCell className="">{row.entryNo}</TableCell>
                  <TableCell className="">{row.partyName}</TableCell>
                  <TableCell className="">{row.date}</TableCell>
                  <TableCell className="">{row.payType}</TableCell>
                  <TableCell className="py-3">
                    {row.amount.toFixed(2)}
                  </TableCell>
                  <TableCell className="">{row.modified}</TableCell>
                  <TableCell className="">{row.modifiedBy}</TableCell>
                  <TableCell className="py-3">
                    <div
                      className="h-8 w-8   flex items-center justify-center cursor-pointer hover:bg-green-50"
                      onClick={() => setSelectedPurchase(row)}
                    >
                      <Edit className="h-4 w-4 text-green-600" />
                    </div>
                  </TableCell>
                </TableRow>
              ))}
              {/* Empty rows to fill space if needed, like screenshot */}
              <TableRow className="h-10">
                <TableCell colSpan={8}></TableCell>
              </TableRow>
              <TableRow className="h-10">
                <TableCell colSpan={8}></TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </div>
      ) : (
        /* ================= DETAIL/EDIT VIEW (MATCHING IMAGE 1) ================= */
        <div className="bg-white p-4 rounded-xl border shadow-sm space-y-4 mt-6">
          {/* Header */}
          <div className="flex justify-between items-end">
            <h3 className="text-[#FF6B6B] font-semibold text-sm underline decoration-[#FF6B6B] underline-offset-4">
              Purchase History ({products.length})
            </h3>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setSelectedPurchase(null)}
              className="text-xs text-gray-400 hover:text-gray-600 cursor-pointer"
            >
              Close
            </Button>
          </div>

          {/* Table Container */}
          <div className="border rounded-md overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow className="bg-[#00a8ad] hover:bg-[#00a8ad] border-none">
                  <TableHead className="text-white font-medium text-center h-10">
                    Product
                  </TableHead>
                  <TableHead className="text-white font-medium text-center h-10">
                    Pack
                  </TableHead>
                  <TableHead className="text-white font-medium text-center h-10">
                    Batch
                  </TableHead>
                  <TableHead className="text-white font-medium text-center h-10">
                    Exp.
                  </TableHead>
                  <TableHead className="text-white font-medium text-center h-10 w-32">
                    Qty
                  </TableHead>
                  <TableHead className="text-white font-medium text-center h-10">
                    Rate
                  </TableHead>
                  <TableHead className="text-white font-medium text-center h-10">
                    Free
                  </TableHead>
                  <TableHead className="text-white font-medium text-center h-10">
                    M.R.P.
                  </TableHead>
                  <TableHead className="text-white font-medium text-center h-10">
                    HSN
                  </TableHead>
                  <TableHead className="text-white font-medium text-center h-10">
                    GST
                  </TableHead>
                  <TableHead className="text-white font-medium text-center h-10">
                    Dis%
                  </TableHead>
                  <TableHead className="text-white font-medium text-center h-10">
                    Amount
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {products.map((row) => (
                  <TableRow
                    key={row.id}
                    className="text-center hover:bg-gray-50 border-b"
                  >
                    {/* Product Name + Image + Trash */}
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
                      {row.batch}
                    </TableCell>
                    <TableCell className="text-xs text-gray-600">
                      {row.exp}
                    </TableCell>

                    {/* Qty Control (Orange) */}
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

                    <TableCell className="text-xs text-gray-600">
                      {row.rate.toFixed(2)}
                    </TableCell>
                    <TableCell className="text-xs text-gray-600">
                      {row.free}
                    </TableCell>
                    <TableCell className="text-xs text-gray-600">
                      {row.mrp.toFixed(2)}
                    </TableCell>
                    <TableCell className="text-xs text-gray-600">
                      {row.hsn}
                    </TableCell>
                    <TableCell className="text-xs text-gray-600">
                      {row.gst.toFixed(2)}
                    </TableCell>
                    <TableCell className="text-xs text-gray-600">
                      {row.discount.toFixed(2)}
                    </TableCell>

                    {/* Amount */}
                    <TableCell className="text-xs font-semibold text-gray-700">
                      12.08{" "}
                      {/* Hardcoded to match screenshot, or use {calculateAmount(row).toFixed(2)} */}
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

export default PurchaseModify;
