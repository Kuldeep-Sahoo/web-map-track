import { NavLink } from "react-router-dom";
import {
  LayoutGrid,
  ShoppingBag,
  PackagePlus,
  BookOpen,
  SlidersHorizontal,
  ClipboardList,
  UserRound,
  CheckSquare,
  Ticket,
  SearchCode,
  FileText,
} from "lucide-react";

const sidebarItems = [
  { name: "Dashboard", icon: LayoutGrid, path: "/" },
  { name: "Sale", icon: ShoppingBag, path: "/sale" },
  { name: "Purchase", icon: PackagePlus, path: "/purchase" },
  { name: "Day Book", icon: BookOpen, path: "/day-book" },
  { name: "Modifications", icon: SlidersHorizontal, path: "/modifications" },
  { name: "Sale Summary", icon: ClipboardList, path: "/sale-summary" },
  { name: "Purchase Summary", icon: ClipboardList, path: "/purchase-summary" },
  { name: "Ledger Account", icon: UserRound, path: "/ledger-account" },
  { name: "Status", icon: CheckSquare, path: "/status" },
  { name: "Bill Tagging", icon: Ticket, path: "/bill-tagging" },
  { name: "Analysis", icon: SearchCode, path: "/analysis" },
  { name: "Reports", icon: FileText, path: "/reports" },
];

const Sidebar = () => {
  return (
    <div className="w-64 h-screen bg-white border-r border-gray-100 flex flex-col py-6 overflow-y-auto">
      <div className="px-6 mb-8">
        <h1 className="text-2xl font-bold text-gray-800">Medisoft</h1>
      </div>
      <nav className="flex-1 space-y-1">
        {sidebarItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center px-6 py-3 text-sm font-medium transition-colors relative ${
                isActive
                  ? "text-[#00A99D] bg-cyan-50/50"
                  : "text-gray-600 hover:text-[#00A99D] hover:bg-cyan-50/30"
              }`
            }
          >
            {({ isActive }) => (
              <>
                {isActive && (
                  <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#00A99D] rounded-r-md" />
                )}
                <item.icon
                  className={`mr-4 w-5 h-5 ${
                    isActive ? "text-[#FF7F7F]" : "text-[#FF7F7F]"
                  }`}
                  strokeWidth={1.5}
                />
                <span>{item.name}</span>
              </>
            )}
          </NavLink>
        ))}
      </nav>
    </div>
  );
};

export default Sidebar;
