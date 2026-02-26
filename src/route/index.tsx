import { Routes, Route } from "react-router-dom";
import Layout from "./Layout.tsx";
import {
  Dashboard,
  
  DayBook,
  Modifications,
  SaleSummary,
  PurchaseSummary,
  LedgerAccount,
  Status,
  BillTagging,
  Analysis,
  Reports,
} from "../pages/PlaceholderPages";
import Sale from "../pages/sale/index.tsx";
import Purchase from "../pages/purchase/index.tsx"
import EditSale from "@/pages/modifications/sale-modification/index.tsx";
const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Dashboard />} />
        <Route path="sale" element={<Sale />} />
        <Route path="purchase" element={<Purchase />} />
        <Route path="day-book" element={<DayBook />} />
        <Route path="modifications" element={<Modifications />} />
        <Route path="modifications/sale/edit" element={<EditSale />} />
        <Route path="sale-summary" element={<SaleSummary />} />
        <Route path="purchase-summary" element={<PurchaseSummary />} />
        <Route path="ledger-account" element={<LedgerAccount />} />
        <Route path="status" element={<Status />} />
        <Route path="bill-tagging" element={<BillTagging />} />
        <Route path="analysis" element={<Analysis />} />
        <Route path="reports" element={<Reports />} />
      </Route>
    </Routes>
  );
};

export default AppRoutes;
