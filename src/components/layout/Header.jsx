import { useDispatch, useSelector } from "react-redux";
// import { logout } from "../../features/auth/authSlice";
// import { logoutUser } from "../../services/api";
import { useEffect, useState } from "react";

const Header = () => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);

  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleLogout = () => {
    // dispatch(logout());
    // logoutUser();
  };

  const formattedDate = time.toLocaleDateString("en-IN", {
    weekday: "long",
    year: "numeric",
    month: "short",
    day: "numeric",
  });

  const formattedTime = time.toLocaleTimeString("en-IN");

  return (
    <div
      style={{
        height: "70px",
        background: "#ffffff",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "0 25px",
        borderBottom: "1px solid #e5e7eb",
      }}
    >
      {/* Left Section */}
      <div>
        <h2 style={{ margin: 0 }}>Beegum Cafe Management</h2>
        <small style={{ color: "#6b7280" }}>
          {formattedDate} | {formattedTime}
        </small>
      </div>

      {/* Right Section */}
      <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
        {/* User Info */}
        <div style={{ textAlign: "right" }}>
          <strong>{user?.name}</strong>
          <br />
          <small style={{ color: "#6b7280", textTransform: "capitalize" }}>
            {user?.role}
          </small>
        </div>

        {/* Logout */}
        <button
          onClick={handleLogout}
          style={{
            padding: "8px 15px",
            background: "#ef4444",
            color: "#fff",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
          }}
        >
          Logout
        </button>
      </div>
    </div>
  );
};

export default Header;
