import { useMemo, useState } from "react";
import { Edit } from "lucide-react";
import {
  Table,
  TableHeader,
  TableBody,
  TableHead,
  TableRow,
  TableCell,
} from "@/components/ui/table";
import { useNavigate } from "react-router-dom";

/* ================= TYPES ================= */

type BillType = "Cash" | "Credit";

interface SaleRow {
  id: number;
  date: string; // yyyy-mm-dd
  bill: string;
  mobile: string;
  name: string;
  payType: BillType;
  billValue: number;
  modified: string;
  modifiedBy: string;
}

/* ================= DUMMY DATA ================= */

const dummyData: SaleRow[] = [
  {
    id: 1,
    date: "2024-12-10",
    bill: "A012972",
    mobile: "9438453565",
    name: "S.Mohanty",
    payType: "Cash",
    billValue: 51,
    modified: "1",
    modifiedBy: "Admin",
  },
  {
    id: 2,
    date: "2024-12-11",
    bill: "A012973",
    mobile: "9438453565",
    name: "Kuldeep",
    payType: "Cash",
    billValue: 51,
    modified: "1",
    modifiedBy: "User1",
  },
  {
    id: 3,
    date: "2024-12-12",
    bill: "A012974",
    mobile: "9999999999",
    name: "R.Panda",
    payType: "Credit",
    billValue: 120,
    modified: "2",
    modifiedBy: "User2",
  },
  {
    id: 4,
    date: "2024-12-14",
    bill: "A012975",
    mobile: "8888888888",
    name: "A.Sahoo",
    payType: "Cash",
    billValue: 75,
    modified: "-",
    modifiedBy: "Admin",
  },
];

/* ================= COMPONENT ================= */

const SaleModify = () => {
  /* -------- Filter States -------- */

  const [billNo, setBillNo] = useState("");
  const [fromDate, setFromDate] = useState("2024-12-10");
  const [toDate, setToDate] = useState("2024-12-14");
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [billType, setBillType] = useState<"All" | BillType>("All");

  const navigate = useNavigate();

  /* -------- Filtering Logic -------- */

  const filteredData = useMemo(() => {
    return dummyData.filter((row) => {
      const matchesBill =
        billNo === "" || row.bill.toLowerCase().includes(billNo.toLowerCase());

      const matchesName =
        name === "" || row.name.toLowerCase().includes(name.toLowerCase());

      const matchesMobile = mobile === "" || row.mobile.includes(mobile);

      const matchesType = billType === "All" || row.payType === billType;

      const matchesDate = row.date >= fromDate && row.date <= toDate;

      return (
        matchesBill &&
        matchesName &&
        matchesMobile &&
        matchesType &&
        matchesDate
      );
    });
  }, [billNo, name, mobile, billType, fromDate, toDate]);

  return (
    <div className="space-y-6">
      {/* 🔹 Filter Section */}
      <div className="p-4 rounded-xl border">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {/* Bill No */}
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-[#00a8ad]">
              Bill No :
            </label>
            <input
              value={billNo}
              onChange={(e) => setBillNo(e.target.value)}
              className="border rounded-md px-3 py-2 bg-white"
            />
          </div>

          {/* Date Range */}
          {/* <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-[#00a8ad]">
              Date Range :
            </label>
            <div className="flex items-center gap-2">
              <input
                type="date"
                value={fromDate}
                onChange={(e) => setFromDate(e.target.value)}
                className="border rounded-md px-3 py-2 bg-white"
              />
              <span>To</span>
              <input
                type="date"
                value={toDate}
                onChange={(e) => setToDate(e.target.value)}
                className="border rounded-md px-3 py-2 bg-white"
              />
            </div>
          </div> */}

          {/* P.Name */}
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-[#00a8ad]">
              P.Name :
            </label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="border rounded-md px-3 py-2 bg-white"
            />
          </div>

          {/* Filter (dummy only UI) */}
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-[#00a8ad]">
              Filter :
            </label>
            <select className="border rounded-md px-3 py-2 bg-white">
              <option>All Ledger</option>
            </select>
          </div>

          {/* Mobile No */}
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-[#00a8ad]">
              P.Mobile No :
            </label>
            <input
              value={mobile}
              onChange={(e) => setMobile(e.target.value)}
              className="border rounded-md px-3 py-2 bg-white"
            />
          </div>

          {/* Bill Type */}
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-[#00a8ad]">
              Bill Type :
            </label>
            <select
              value={billType}
              onChange={(e) => setBillType(e.target.value as "All" | BillType)}
              className="border rounded-md px-3 py-2 bg-white"
            >
              <option value="All">All</option>
              <option value="Cash">Cash</option>
              <option value="Credit">Credit</option>
            </select>
          </div>
        </div>
      </div>

      {/* 🔹 Table Section */}
      <div className="bg-white p-4 rounded-xl border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Date</TableHead>
              <TableHead>Bill</TableHead>
              <TableHead>P.Mobile No.</TableHead>
              <TableHead>P.Name</TableHead>
              <TableHead>Pay Type</TableHead>
              <TableHead>Bill Value</TableHead>
              <TableHead>Modified</TableHead>
              <TableHead>Modified By</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {filteredData.length > 0 ? (
              filteredData.map((row) => (
                <TableRow key={row.id}>
                  <TableCell>{row.date}</TableCell>
                  <TableCell className="">{row.bill}</TableCell>
                  <TableCell>{row.mobile}</TableCell>
                  <TableCell>{row.name}</TableCell>
                  <TableCell>{row.payType}</TableCell>
                  <TableCell>{row.billValue.toFixed(2)}</TableCell>
                  <TableCell>{row.modified}</TableCell>
                  <TableCell>{row.modifiedBy}</TableCell>
                  <TableCell
                    onClick={() =>
                      navigate(`/modifications/sale/edit?id=${row.id}`)
                    }
                  >
                    <Edit className="h-4 w-4 text-green-600 cursor-pointer" />
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={9} className="text-center py-6">
                  No Data Found
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};

export default SaleModify;
