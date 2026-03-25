import { NavLink } from "react-router-dom";
import {
  LayoutGrid,
  ShoppingBag,
  PackagePlus,
  // BookOpen,
  SlidersHorizontal,
  ClipboardList,
  // UserRound,
  // CheckSquare,
  // Ticket,
  // SearchCode,
  FileText,
} from "lucide-react";

const sidebarItems = [
  { name: "Dashboard", icon: LayoutGrid, path: "/" },
  { name: "Sale", icon: ShoppingBag, path: "/sale" },
  { name: "Purchase", icon: PackagePlus, path: "/purchase" },
  // { name: "Day Book", icon: BookOpen, path: "/day-book" },
  { name: "Modifications", icon: SlidersHorizontal, path: "/modifications" },
  { name: "Sale Summary", icon: ClipboardList, path: "/sale-summary" },
  { name: "Purchase Summary", icon: ClipboardList, path: "/purchase-summary" },
  // { name: "Ledger Account", icon: UserRound, path: "/ledger-account" },
  // { name: "Status", icon: CheckSquare, path: "/status" },
  // { name: "Bill Tagging", icon: Ticket, path: "/bill-tagging" },
  // { name: "Analysis", icon: SearchCode, path: "/analysis" },
  { name: "Reports", icon: FileText, path: "/reports" },
];

const Sidebar = () => {
  return (
    <div className="w-64 h-screen bg-white border-r border-gray-100 flex flex-col py-6 overflow-y-auto">
      <div className="px-6 mb-8">
        <h1 className="text-2xl font-bold text-gray-800 flex justify-center items-center gap-2">
          <svg
            width="29"
            height="30"
            viewBox="0 0 29 30"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              fill-rule="evenodd"
              clip-rule="evenodd"
              d="M12.3913 0.633692C13.0762 0.21915 13.8615 0 14.6622 0C15.4628 0 16.2481 0.21915 16.933 0.633692L18.5457 1.62011C20.8083 3.00315 23.3851 3.31111 25.9739 3.62144C26.8107 3.72198 27.6483 3.82173 28.4771 3.95869C28.4771 3.95869 28.4953 5.41061 28.4763 6.06928L28.3109 11.7305C28.1684 16.5858 26.0095 21.1893 22.3061 24.5349C20.5589 26.1127 18.7515 27.5385 16.675 28.7228C16.0629 29.0687 15.3768 29.2627 14.6742 29.2884C13.9717 29.3142 13.2732 29.171 12.6375 28.8709C10.2395 27.7309 8.11625 26.2853 6.17746 24.5349C2.47405 21.1893 0.315171 16.5858 0.173463 11.7305L0.0087963 6.08748C-0.0109954 5.41932 0.0087963 3.95869 0.0087963 3.95869C0.681713 3.87953 1.3673 3.81382 2.05842 3.74811C5.10871 3.45836 8.26034 3.15911 10.8459 1.57894L12.3913 0.633692ZM12.6517 12.667V7.12536H15.8184V12.667H21.36V15.8337H15.8184V21.3754H12.6517V15.8337H7.11005V12.667H12.6517Z"
              fill="#00A8AD"
            />
          </svg>
          <span>Medisoft</span>
        </h1>
      </div>
      <nav className="flex-1 space-y-1">
        {sidebarItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center px-6 py-5 text-sm font-medium transition-colors relative ${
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
