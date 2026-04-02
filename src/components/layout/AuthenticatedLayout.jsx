import { useState, useEffect } from "react";
import { Outlet, NavLink } from "react-router-dom";
import { useSelector } from "react-redux";
import { Menu, X } from "lucide-react";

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

const AuthenticatedLayout = () => {
  const { user } = useSelector((state) => state.auth);
  const [isOpen, setIsOpen] = useState(false);
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formattedDate = time.toLocaleDateString("en-IN", {
    weekday: "long",
    year: "numeric",
    month: "short",
    day: "numeric",
  });

  const formattedTime = time.toLocaleTimeString("en-IN");

  const filteredMenu = menuItems.filter((item) =>
    item.roles.includes(user?.role)
  );

  const handleLogout = () => {
    console.log("Logout");
  };

  return (
    <div className="flex h-screen bg-gray-100 overflow-hidden">

      {/* ================= DESKTOP SIDEBAR ================= */}
      <aside className="hidden md:flex md:flex-col w-64 bg-gray-900 text-white">
        <div className="p-6 text-xl font-bold border-b border-gray-700">
          Beegum Cafe
        </div>

        <nav className="flex-1 p-4 space-y-2">
          {filteredMenu.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `block px-4 py-3 rounded-lg text-lg transition
                ${
                  isActive
                    ? "bg-amber-500 text-white"
                    : "hover:bg-gray-700"
                }`
              }
            >
              {item.name}
            </NavLink>
          ))}
        </nav>

        {/* Desktop Logout */}
        <div className="p-4 border-t border-gray-700">
          <button
            onClick={handleLogout}
            className="w-full bg-red-500 hover:bg-red-600 py-2 rounded-lg"
          >
            Logout
          </button>
        </div>
      </aside>

      {/* ================= MOBILE DRAWER ================= */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-40 z-40 md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      <aside
        className={`fixed z-50 top-0 left-0 h-full w-64 bg-gray-900 text-white transform transition-transform duration-300 md:hidden
          ${isOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        <div className="flex justify-between items-center p-6 border-b border-gray-700">
          <h2 className="text-xl font-bold">Beegum Cafe</h2>
          <button onClick={() => setIsOpen(false)}>
            <X />
          </button>
        </div>

        <nav className="flex-1 p-4 space-y-2">
          {filteredMenu.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={() => setIsOpen(false)}
              className="block px-4 py-3 rounded-lg text-lg hover:bg-gray-700"
            >
              {item.name}
            </NavLink>
          ))}
        </nav>

        {/* Mobile Logout */}
        <div className="p-4 border-t border-gray-700">
          <button
            onClick={handleLogout}
            className="w-full bg-red-500 hover:bg-red-600 py-3 rounded-lg text-lg"
          >
            Logout
          </button>
        </div>
      </aside>

      {/* ================= MAIN CONTENT ================= */}
      <div className="flex flex-col flex-1 overflow-hidden">

        {/* HEADER (Mobile & Desktop) */}
        <header className="h-16 bg-white shadow flex items-center justify-between px-4 md:px-6">

          {/* Left side */}
          <div className="flex items-center gap-3">

            {/* Mobile menu button */}
            <button
              className="md:hidden"
              onClick={() => setIsOpen(true)}
            >
              <Menu size={26} />
            </button>

            <div>
              <h2 className="text-lg md:text-xl font-semibold">
                Beegum Cafe Management
              </h2>
              <p className="text-xs text-gray-500">
                {formattedDate} | {formattedTime}
              </p>
            </div>
          </div>

          {/* Right side */}
          <div className="text-right">
            <p className="font-semibold">{user?.name}</p>
            <p className="text-xs text-gray-500 capitalize">
              {user?.role}
            </p>
          </div>
        </header>

        {/* PAGE CONTENT */}
        <main className="flex-1 overflow-y-auto p-4 md:p-6">
          <Outlet />
        </main>

      </div>
    </div>
  );
};

export default AuthenticatedLayout;