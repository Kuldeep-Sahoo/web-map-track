import { useMemo, useState } from "react";
import { Edit, Trash2, Plus, Minus, CalendarIcon } from "lucide-react";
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
  mrp: number;
  discount: number;
}

/* ================= DUMMY DATA ================= */

const dummySales: SaleRow[] = [
  {
    id: 1,
    date: "10-12-2024",
    bill: "A012972",
    mobile: "5865546575",
    name: "S.Mohanty",
    payType: "Cash",
    billValue: 1200,
  },
  {
    id: 2,
    date: "10-12-2024",
    bill: "A012972",
    mobile: "5865546575",
    name: "S.Mohanty",
    payType: "Cash",
    billValue: 1200,
  },
];

const dummyProducts: ProductRow[] = [
  {
    id: 1,
    product: "TELMISARTAN AVM TAB",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQXnJAbhL9nlViJJTfngOT2DCfU0HGibfJn3A&s",
    pack: "10's",
    rate: 50,
    qty: 2,
    mrp: 100,
    discount: 10,
  },
  {
    id: 2,
    product: "DOLOPAR 650",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQXnJAbhL9nlViJJTfngOT2DCfU0HGibfJn3A&s",
    pack: "10's",
    rate: 40,
    qty: 1,
    mrp: 40,
    discount: 0,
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

  const deleteProduct = (id: number) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
  };

  const calculateAmount = (p: ProductRow) => {
    const total = p.rate * p.qty;
    const discountAmt = (total * p.discount) / 100;
    return total - discountAmt;
  };

  const totalItems = products.length;
  const totalQty = products.reduce((a, b) => a + b.qty, 0);
  const totalMrp = products.reduce((a, b) => a + b.rate * b.qty, 0);
  const totalDiscount = products.reduce(
    (a, b) => a + (b.rate * b.qty * b.discount) / 100,
    0,
  );
  const invoiceValue = totalMrp - totalDiscount;

  /* ================= RETURN ================= */

  return (
    <div className="space-y-6">
      {/* ================= FILTER (ALWAYS VISIBLE) ================= */}
      <div className="p-4 rounded-xl border bg-white grid grid-cols-3 gap-6">
        <div className="flex gap-4 justify-between items-center">
          <label className="text-sm min-w-fit text-[#00a8ad] font-bold">
            Bill No :
          </label>
          <Input
            value={billNo}
            onChange={(e) => setBillNo(e.target.value)}
            className="border w-full px-3 py-2 rounded-md"
          />
        </div>

        <div className="flex gap-4 justify-between items-center">
          <label className="text-sm min-w-fit text-[#00a8ad] font-bold">
            P.Name :
          </label>
          <Input
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="border w-full px-3 py-2 rounded-md"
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
                  "flex-1 justify-between text-left font-medium h-10 bg-white border-gray-200 rounded-lg focus-visible:ring-[#00B4A5] hover:bg-white text-gray-700",
                )}
              >
                <CalendarIcon className="h-5 w-5 text-[#00B4A5]" />
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar
                mode="single"
                // selected={date}
                // onSelect={setDate}
                initialFocus
              />
            </PopoverContent>
          </Popover>
          <div>To: </div>
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant={"outline"}
                className={cn(
                  "flex-1 justify-between text-left font-medium h-10 bg-white border-gray-200 rounded-lg focus-visible:ring-[#00B4A5] hover:bg-white text-gray-700",
                )}
              >
                <CalendarIcon className="h-5 w-5 text-[#00B4A5]" />
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar
                mode="single"
                // selected={date}
                // onSelect={setDate}
                initialFocus
              />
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
            className="border w-full px-3 py-2 rounded-md"
          />
        </div>
      </div>

      {!selectedSale ? (
        /* ================= BILL LIST ================= */
        <div className="">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Date</TableHead>
                <TableHead>Bill</TableHead>
                <TableHead>Mobile</TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Bill Value</TableHead>
                <TableHead>Action</TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {filteredData.map((row) => (
                <TableRow key={row.id}>
                  <TableCell>{row.date}</TableCell>
                  <TableCell>{row.bill}</TableCell>
                  <TableCell>{row.mobile}</TableCell>
                  <TableCell>{row.name}</TableCell>
                  <TableCell>{row.billValue}</TableCell>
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
        /* ================= EDIT MODE ================= */
        <div className="space-y-6">
          {/* PRODUCT TABLE */}
          <div className="bg-white p-4 rounded-xl border">
            <h3 className="text-[#00a8ad] font-semibold mb-4">
              Sales History ({products.length})
            </h3>

            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead></TableHead>
                  <TableHead>Product</TableHead>
                  <TableHead>Pack</TableHead>
                  <TableHead>Rate</TableHead>
                  <TableHead>Qty</TableHead>
                  <TableHead>MRP</TableHead>
                  <TableHead>Dis%</TableHead>
                  <TableHead>Amount</TableHead>
                </TableRow>
              </TableHeader>

              <TableBody>
                {products.map((p) => (
                  <TableRow key={p.id}>
                    <TableCell>
                      <Trash2
                        className="h-4 w-4 text-red-500 cursor-pointer"
                        onClick={() => deleteProduct(p.id)}
                      />
                    </TableCell>

                    <TableCell className="flex items-center gap-2">
                      <img
                        src={p.image}
                        className="w-10 h-10 object-cover rounded"
                      />
                      {p.product}
                    </TableCell>

                    <TableCell>{p.pack}</TableCell>

                    <TableCell>
                      <input
                        type="number"
                        value={p.rate}
                        onChange={(e) =>
                          updateProduct(p.id, "rate", +e.target.value)
                        }
                        className="w-20 border px-2 py-1 rounded"
                      />
                    </TableCell>

                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Minus
                          className="h-4 w-4 cursor-pointer"
                          onClick={() =>
                            updateProduct(p.id, "qty", Math.max(1, p.qty - 1))
                          }
                        />
                        {p.qty}
                        <Plus
                          className="h-4 w-4 cursor-pointer"
                          onClick={() => updateProduct(p.id, "qty", p.qty + 1)}
                        />
                      </div>
                    </TableCell>

                    <TableCell>{p.mrp}</TableCell>

                    <TableCell>
                      <input
                        type="number"
                        value={p.discount}
                        onChange={(e) =>
                          updateProduct(p.id, "discount", +e.target.value)
                        }
                        className="w-16 border px-2 py-1 rounded"
                      />
                    </TableCell>

                    <TableCell>{calculateAmount(p).toFixed(2)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          {/* TOTAL BILLING */}
          <div className="bg-white p-4 rounded-xl border  items-center flex justify-between">
            <div className="flex justify-between items-center gap-6">
              <p className="text-red-400 font-semibold text-2xl">
                TOTAL BILLING
              </p>
              <div className="flex flex-col justify-center items-center mx-7">
                <p>Total Items: </p>
                <p className="font-bold">{totalItems}</p>
              </div>
              <div className="flex flex-col justify-center items-center mx-7">
                <p>Total Qty:</p>
                <p className="font-bold"> {totalQty}</p>
              </div>
              <div className="flex flex-col justify-center items-center mx-7">
                <p>M.R.P Value: </p>
                <p className="font-bold">{totalMrp.toFixed(2)}</p>
              </div>
              <div className="flex flex-col justify-center items-center mx-7">
                <p>Discount: </p>
                <p className="font-bold">{totalDiscount.toFixed(2)}</p>
              </div>
              <div className="flex flex-col justify-center items-center mx-7">
                <p>Invoice Value:</p>
                <p className="font-bold">{invoiceValue.toFixed(2)}</p>
              </div>
            </div>

            <button
              onClick={() => setSelectedSale(null)}
              className="bg-[#00a8ad] text-white px-6 py-2 rounded-lg w-fit"
            >
              Update
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default SaleModify;
