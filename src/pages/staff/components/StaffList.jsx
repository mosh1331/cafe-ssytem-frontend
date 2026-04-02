import { mainAPI } from "../../../services/api";

const StaffList = ({ staff, refresh }) => {
  const toggleStatus = async (user) => {
    await mainAPI.put(`/auth/${user._id}`, {
      isActive: !user.isActive,
    });

    refresh();
  };

  const deleteStaff = async (id) => {
    await mainAPI.delete(`/auth/${id}`);
    refresh();
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow">
      <h2 className="text-lg font-semibold mb-4">
        Staff List
      </h2>

      <table className="w-full border-collapse">
        <thead>
          <tr className="bg-gray-100 text-left">
            <th className="p-3">Name</th>
            <th className="p-3">Role</th>
            <th className="p-3">Status</th>
            <th className="p-3">Actions</th>
          </tr>
        </thead>

        <tbody>
          {staff.map((user) => (
            <tr
              key={user._id}
              className="border-b hover:bg-gray-50"
            >
              <td className="p-3 font-medium">
                {user.username}
              </td>

              <td className="p-3 capitalize">
                {user.role}
              </td>

              <td className="p-3">
                <span
                  className={`px-3 py-1 rounded-full text-sm font-medium
                  ${
                    user.isActive
                      ? "bg-green-100 text-green-700"
                      : "bg-red-100 text-red-700"
                  }`}
                >
                  {user.isActive ? "Active" : "Inactive"}
                </span>
              </td>

              <td className="p-3 space-x-2">
                <button
                  onClick={() => toggleStatus(user)}
                  className="text-blue-600 hover:underline text-sm"
                >
                  Toggle
                </button>

                <button
                  onClick={() => deleteStaff(user._id)}
                  className="text-red-600 hover:underline text-sm"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {staff.length === 0 && (
        <p className="text-gray-500 mt-4">
          No staff members found
        </p>
      )}
    </div>
  );
};

export default StaffList;