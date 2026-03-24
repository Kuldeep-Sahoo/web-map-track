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
} from "../pages/PlaceholderPages";
import Sale from "../pages/sale/index.tsx";
import Purchase from "../pages/purchase/index.tsx";
import Reports from "../pages/Reports/index.tsx";
import Login from "../pages/Login/index.tsx";
import ProtectedRoute from "../components/ProtectedRoute";

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route element={<ProtectedRoute />}>
        <Route element={<Layout />}>
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="sale" element={<Sale />} />
          <Route path="purchase" element={<Purchase />} />
          <Route path="day-book" element={<DayBook />} />
          <Route path="modifications" element={<Modifications />} />
          <Route path="sale-summary" element={<SaleSummary />} />
          <Route path="purchase-summary" element={<PurchaseSummary />} />
          <Route path="ledger-account" element={<LedgerAccount />} />
          <Route path="status" element={<Status />} />
          <Route path="bill-tagging" element={<BillTagging />} />
          <Route path="analysis" element={<Analysis />} />
          <Route path="reports" element={<Reports />} />
        </Route>
      </Route>
    </Routes>
  );
};

export default AppRoutes;
