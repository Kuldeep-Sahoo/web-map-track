import { useLocation } from "react-router-dom";
import { Search, Bell, ChevronDown, LogOut } from "lucide-react";
import { Input } from "../components/ui/input";
import { Button } from "../components/ui/button";
import { useDispatch } from "react-redux";
import { logout } from "../redux/feature/auth/authSlice";
import { useState } from "react";
import { useGetCurrentUserQuery } from "../redux/feature/auth/login.api";
import userImage from "../assets/7717a1a0969941eaefb8d887a3d2861b4ba349fe.png";
const routeBranding: Record<string, { title: string; subtitle: string }> = {
  "/": { title: "Dashboard", subtitle: "Overview and Statistics" },
  "/sale": { title: "Sale", subtitle: "Sale entry detail Information" },
  "/purchase": {
    title: "Purchase",
    subtitle: "Purchase entry detail Information",
  },
  "/day-book": { title: "Day Book", subtitle: "Daily transaction logs" },
  "/modifications": {
    title: "Modifications",
    subtitle: "Stock and entry modifications",
  },
  "/sale-summary": {
    title: "Sale Summary",
    subtitle: "Consolidated sale reports",
  },
  "/purchase-summary": {
    title: "Purchase Summary",
    subtitle: "Consolidated purchase reports",
  },
  "/ledger-account": {
    title: "Ledger Account",
    subtitle: "Account ledger details",
  },
  "/status": { title: "Status", subtitle: "System and inventory status" },
  "/bill-tagging": {
    title: "Bill Tagging",
    subtitle: "Tagging and categorization",
  },
  "/analysis": { title: "Analysis", subtitle: "Data analysis and insights" },
  "/reports": { title: "Reports", subtitle: "Generated system reports" },
};

const Navbar = () => {
  const location = useLocation();
  const path = location.pathname;
  const branding = routeBranding[path] || routeBranding["/"];
  const dispatch = useDispatch();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
  const { data: currentUserData, isLoading } = useGetCurrentUserQuery(undefined, {
    skip: !token
  });
  const currentUser = currentUserData?.user;

  const handleLogout = () => {
    dispatch(logout());
    setIsDropdownOpen(false);
  };

  return (
    <nav className="flex items-center justify-between py-4 px-6 bg-white sticky top-0 z-10">
      {/* Branding Section */}
      <div className="flex flex-col">
        <h1 className="text-2xl font-semibold text-[#00B4A5]">
          {branding.title}
        </h1>
        <p className="text-sm text-orange-400 font-medium">
          {branding.subtitle}
        </p>
      </div>

      {/* Right Section: Search, Notification, Login/Profile */}
      <div className="flex items-center gap-4">
        {/* Search Bar */}
        <div className="relative w-64">
          <span className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
            <Search className="h-4 w-4 text-gray-400" />
          </span>
          <Input
            type="text"
            placeholder="Search"
            className="pl-10 h-10 bg-gray-50 border-none shadow-none focus-visible:ring-1 focus-visible:ring-gray-200 rounded-lg placeholder:text-gray-400"
          />
        </div>

        {/* Notification Icon */}
        <Button
          variant="ghost"
          size="icon"
          className="bg-gray-50 hover:bg-gray-100 rounded-lg h-10 w-10 border-none"
        >
          <Bell className="h-5 w-5 text-gray-600" />
        </Button>

        {/* User Profile Section */}
        <div className="relative">
          <div 
            className="flex items-center gap-3 bg-gray-50 px-3 py-1.5 rounded-lg border border-gray-100 cursor-pointer hover:bg-gray-100 transition-colors"
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
          >
            <div className="h-8 w-8 rounded-lg overflow-hidden bg-gray-200">
              {/* Replace with actual image in production */}
              <img
                src={userImage}
                alt="User"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="flex flex-col -space-y-1">
              <span className="text-sm font-semibold text-gray-800">
                {isLoading ? 'Loading...' : currentUser?.um_username || 'Guest'}
              </span>
              <span className="text-[10px] text-gray-500 font-medium">
                {isLoading ? '...' : currentUser?.um_email || 'User'}
                
              </span>
            </div>
            <ChevronDown className="h-4 w-4 text-gray-400 ml-1" />
          </div>

          {/* Dropdown Menu */}
          {isDropdownOpen && (
            <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-50">
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors"
              >
                <LogOut className="h-4 w-4" />
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
