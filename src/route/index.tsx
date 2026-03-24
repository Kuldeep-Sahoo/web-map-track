import { Routes, Route, Navigate } from "react-router-dom";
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
import { useSelector, useDispatch } from "react-redux";
import { selectCurrentToken, setCredentials } from "../redux/feature/auth/authSlice";
import { useEffect } from "react";

const AppRoutes = () => {
  const token = useSelector(selectCurrentToken);
  const dispatch = useDispatch();

  // Sync with localStorage changes
  useEffect(() => {
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === 'token') {
        const storedToken = localStorage.getItem('token');
        const storedUser = localStorage.getItem('user');
        
        if (storedToken && storedUser) {
          try {
            const user = JSON.parse(storedUser);
            const refreshToken = localStorage.getItem('refreshToken');
            dispatch(setCredentials({ 
              user, 
              token: storedToken, 
              refreshToken: refreshToken || undefined 
            }));
          } catch (error) {
            console.error('Failed to parse user data:', error);
          }
        } else {
          // Token was removed, this will be handled by the existing logout logic
        }
      }
    };

    // Check initial state on mount
    const storedToken = localStorage.getItem('token');
    const storedUser = localStorage.getItem('user');
    if (storedToken && storedUser && !token) {
      try {
        const user = JSON.parse(storedUser);
        const refreshToken = localStorage.getItem('refreshToken');
        dispatch(setCredentials({ 
          user, 
          token: storedToken, 
          refreshToken: refreshToken || undefined 
        }));
      } catch (error) {
        console.error('Failed to parse stored user data:', error);
      }
    }

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, [dispatch, token]);
  
  return (
    <Routes>
      <Route 
        path="/" 
        element={token ? <Navigate to="/dashboard" replace /> : <Login />} 
      />
      <Route 
        path="/login" 
        element={token ? <Navigate to="/dashboard" replace /> : <Login />} 
      />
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
