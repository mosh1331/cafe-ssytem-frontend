import { useState } from "react";
import { authService } from "../../../services/authService";

const StaffForm = ({ refresh }) => {
  const [form, setForm] = useState({
    username: "",
    password: "",
    role: "waiter",
  });

  const handleSubmit = async (e) => {
    try {
      e.preventDefault();
      await authService.registerStaff(form)

      setForm({
        username: "",
        password: "",
        role: "waiter",
      });

      refresh();
    } catch (error) {
      console.log(error, 'error')
    }
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow mb-8">
      <h2 className="text-lg font-semibold mb-4">Create Staff</h2>

      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-4 gap-4"
      >
        <input
          type="text"
          placeholder="Name"
          className="border p-2 rounded"
          value={form.username}
          onChange={(e) =>
            setForm({ ...form, username: e.target.value })
          }
          required
        />

        <input
          type="password"
          placeholder="Password"
          className="border p-2 rounded"
          value={form.password}
          onChange={(e) =>
            setForm({ ...form, password: e.target.value })
          }
          required
        />

        <select
          className="border p-2 rounded"
          value={form.role}
          onChange={(e) =>
            setForm({ ...form, role: e.target.value })
          }
        >
          <option value="admin">Admin</option>
          <option value="manager">Manager</option>
          <option value="cashier">Cashier</option>
          <option value="waiter">Waiter</option>
          <option value="kitchen">Kitchen</option>
        </select>

        <button
          type="submit"
          className="col-span-4 bg-amber-600 hover:bg-amber-700 text-white py-2 rounded font-semibold"
        >
          Create Staff
        </button>
      </form>
    </div>
  );
};

export default StaffForm;