import { useSelector } from "react-redux";
import { useState } from "react";
import { NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react"; // option

const Sidebar = ({ user }) => {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { name: "Dashboard", path: "/dashboard", roles: ["admin", "manager", "waiter"] },
    { name: "Billing", path: "/billing", roles: ["admin", "manager"] },
    { name: "POS", path: "/pos", roles: ["admin", "manager", "waiter"] },
    { name: "KOT", path: "/kot", roles: ["admin", "manager", "waiter"] },
    { name: "Menu", path: "/menu", roles: ["admin"] },
    { name: "Inventory", path: "/inventory", roles: ["admin", "manager"] },
    { name: "Reports", path: "/reports", roles: ["admin"] },
    { name: "Staff", path: "/staff", roles: ["admin"] },
  ];

  const filteredMenu = menuItems.filter((item) =>
    item.roles.includes(user?.role)
  );

  return (
    <>
      {/* ================= MOBILE TOP BAR ================= */}
      <div
        className={`
    fixed inset-y-0 left-0 z-50 w-72 bg-gray-900 text-white p-5
    transform transition-transform duration-300
    ${isOpen ? "translate-x-0" : "-translate-x-full"}
    lg:static lg:translate-x-0 lg:flex-shrink-0
  `}
      >
        <h2 className="text-lg font-bold">Beegum Cafe</h2>
        <button
          onClick={() => setIsOpen(true)}
          className="p-2"
        >
          <Menu size={26} />
        </button>
      </div>

      {/* ================= OVERLAY ================= */}
      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 bg-black bg-opacity-40 z-40 lg:hidden"
        />
      )}

      {/* ================= SIDEBAR ================= */}
      <div
        className={`
          fixed z-50 top-0 left-0 h-full w-72 bg-gray-900 text-white p-5
          transform transition-transform duration-300
          ${isOpen ? "translate-x-0" : "-translate-x-full"}
          lg:translate-x-0 lg:static lg:h-screen
        `}
      >
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-2xl font-bold tracking-wide">
            Beegum Cafe
          </h2>

          {/* Close button mobile */}
          <button
            onClick={() => setIsOpen(false)}
            className="lg:hidden"
          >
            <X size={26} />
          </button>
        </div>

        {/* Menu Links */}
        <nav className="space-y-3">
          {filteredMenu.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={() => setIsOpen(false)}
              className={({ isActive }) =>
                `
                block px-4 py-3 rounded-lg text-lg font-medium
                transition-all duration-200
                ${isActive
                  ? "bg-amber-500 text-white"
                  : "hover:bg-gray-700"
                }
              `
              }
            >
              {item.name}
            </NavLink>
          ))}
        </nav>

        {/* Bottom User Info */}
        <div className="absolute bottom-6 left-5 right-5 text-sm text-gray-400">
          Logged in as <span className="text-white font-semibold capitalize">{user?.role}</span>
        </div>
      </div>
    </>
  );
};

export default Sidebar;