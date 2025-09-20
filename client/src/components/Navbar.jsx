import { NavLink, useNavigate } from "react-router-dom";
import { Box, ChartColumn, LogOut, ShoppingCart, UserPen } from "lucide-react";
import axiosInstance from "../utils/axiosInstance";
import { Auth } from "../context/AuthContext";

const Navbar = () => {
  const { user, setUser } = Auth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await axiosInstance.get("v1/auth/logout");
      navigate("/login"); // logout ke baad login page
      setUser(null);
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  const navItems = [
    { label: "Point of Sale", icon: ShoppingCart, to: "/" },
    { label: "Product", icon: Box, to: "/product" },
    { label: "Invoice", icon: Box, to: "/invoices" },
    { label: "Sales History", icon: ChartColumn, to: "/saleHistory" },
    { label: "Profile Update", icon: UserPen, to: "/update" },
  ];
  if (user?.role === "admin") {
    return;
  }
  return (
    <div className={`bg-blue-900 h-[100vh] min-w-[20%] text-white p-5`}>
      <h1 className="text-xl font-bold">POS System</h1>

      <div className="mt-7 flex flex-col gap-y-3">
        {navItems.map(({ label, icon: Icon, to }) => (
          <NavLink
            key={label}
            to={to}
            className={({ isActive }) =>
              `pl-2.5 py-3 flex space-x-2 items-center rounded-sm hover:bg-blue-800 transition ${
                isActive ? "bg-blue-700 font-semibold" : ""
              }`
            }
          >
            <Icon className="w-5 h-5" />
            <span className="text-[17px]">{label}</span>
          </NavLink>
        ))}

        {/* 🔐 Logout Button */}
        <button
          onClick={handleLogout}
          className="pl-2.5 py-3 flex space-x-2 items-center rounded-sm hover:bg-blue-800 transition"
        >
          <LogOut className="w-5 h-5" />
          <span className="text-[17px]">Logout</span>
        </button>
      </div>
    </div>
  );
};

export default Navbar;
