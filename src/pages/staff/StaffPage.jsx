import { useEffect, useState } from "react";
import { mainAPI } from "../../services/api";
import StaffList from "./components/StaffList";
import { authService } from "../../services/authService";
import StaffForm from "./components/StaffForm";

const StaffPage = () => {
  const [staff, setStaff] = useState([]);

  const fetchStaff = async () => {
    // const res = await mainAPI.get("/auth/users");
    const res = await authService.getUsers()
    setStaff(res.data);
  };

  useEffect(() => {
    fetchStaff();
  }, []);

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-2xl font-bold mb-6">Staff Management</h1>

      <StaffForm refresh={fetchStaff} />

      <StaffList staff={staff} refresh={fetchStaff} />
    </div>
  );
};

export default StaffPage;