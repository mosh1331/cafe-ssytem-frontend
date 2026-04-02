import { useState } from "react";
import { mainAPI } from "../../../services/api";
import { inventoryService } from "../../../services/inventory-service";

const IngredientForm = ({ refresh }) => {
  const [form, setForm] = useState({
    name: "",
    unit: "piece",
    currentStock: "",
    minimumStock: "",
    costPerUnit: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const submitData = {
      ...form,
      currentStock: Number(form.currentStock),
      minimumStock: Number(form.minimumStock),
      costPerUnit: Number(form.costPerUnit),
    }
    // await mainAPI.post("/ingredients", );
    await inventoryService.addIngredient(submitData)

    setForm({
      name: "",
      unit: "piece",
      currentStock: "",
      minimumStock: "",
      costPerUnit: "",
    });

    refresh();
  };

  return (
   <form
  onSubmit={handleSubmit}
  className="bg-white shadow-md rounded-xl p-4 mb-6 border border-gray-100"
>
  <div className="flex flex-wrap items-end gap-4">

    {/* Name */}
    <div className="flex-1 min-w-[160px]">
      <label className="block text-xs text-gray-500 mb-1">
        Name
      </label>
      <input
        type="text"
        placeholder="Tea Powder"
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
        className="w-full px-3 py-2 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400"
      />
    </div>

    {/* Unit */}
    <div className="w-28">
      <label className="block text-xs text-gray-500 mb-1">
        Unit
      </label>
      <select
        value={form.unit}
        onChange={(e) => setForm({ ...form, unit: e.target.value })}
        className="w-full px-3 py-2 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 bg-white"
      >
        <option value="kg">kg</option>
        <option value="gram">gram</option>
        <option value="litre">litre</option>
        <option value="ml">ml</option>
        <option value="piece">piece</option>
      </select>
    </div>

    {/* Current Stock */}
    <div className="w-32">
      <label className="block text-xs text-gray-500 mb-1">
        Current
      </label>
      <input
        type="number"
        placeholder="0"
        value={form.currentStock}
        onChange={(e) =>
          setForm({ ...form, currentStock: e.target.value })
        }
        className="w-full px-3 py-2 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400"
      />
    </div>

    {/* Minimum Stock */}
    <div className="w-32">
      <label className="block text-xs text-gray-500 mb-1">
        Min
      </label>
      <input
        type="number"
        placeholder="0"
        value={form.minimumStock}
        onChange={(e) =>
          setForm({ ...form, minimumStock: e.target.value })
        }
        className="w-full px-3 py-2 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400"
      />
    </div>

    {/* Cost */}
    <div className="w-36">
      <label className="block text-xs text-gray-500 mb-1">
        Cost
      </label>
      <input
        type="number"
        placeholder="₹0"
        value={form.costPerUnit}
        onChange={(e) =>
          setForm({ ...form, costPerUnit: e.target.value })
        }
        className="w-full px-3 py-2 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400"
      />
    </div>

    {/* Button */}
    <div>
      <button
        type="submit"
        className="px-5 py-2 bg-amber-600 hover:bg-amber-700 text-white text-sm font-medium rounded-lg shadow-sm transition"
      >
        Add
      </button>
    </div>

  </div>
</form>
  );
};

export default IngredientForm;