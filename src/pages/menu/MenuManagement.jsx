import { useEffect, useState } from "react";
import { menuService } from "../../services/menu-service";
import axios from "axios";

const MenuManagement = () => {
  const [menuItems, setMenuItems] = useState([]);
  const [ingredients, setIngredients] = useState([]);
  const [categories, setCategories] = useState([]);

  const [form, setForm] = useState({
    name: "",
    price: "",
    category: "",
    ingredients: [],
  });

  const [selectedIngredient, setSelectedIngredient] = useState("");
  const [ingredientQty, setIngredientQty] = useState("");

  /* ================= Load Data ================= */

  useEffect(() => {
    fetchMenu();
    fetchIngredients();
    fetchCategories();
  }, []);

  const fetchMenu = async () => {
    // const res = await mainAPI.get("/menu");
    const res = await menuService.getMenuItems()
    setMenuItems(res.data);
  };

  const fetchIngredients = async () => {
    // const res = await mainAPI.get("/ingredients");
    const res = await menuService.getMenuIngredients()
    console.log(res, 'res ingredients')
    setIngredients(res.data);
  };

  const fetchCategories = async () => {
    // const res = await mainAPI.get("/categories");
    const res = await menuService.getMenuCategories()
    console.log(res, 'res categories')
    setCategories(res.data);
  };

  /* ================= Add Ingredient ================= */

  const addIngredient = () => {
    if (!selectedIngredient || !ingredientQty) return;

    setForm({
      ...form,
      ingredients: [
        ...form.ingredients,
        {
          ingredient: selectedIngredient,
          quantity: Number(ingredientQty),
        },
      ],
    });

    setSelectedIngredient("");
    setIngredientQty("");
  };

  /* ================= Submit ================= */

  const handleSubmit = async (e) => {
    e.preventDefault();

    // await mainAPI.post("/menu", {
    //   ...form,
    //   price: Number(form.price),
    // });

    const res = await menuService.createMenuItem({
      ...form,
      price: Number(form.price),
    })

    console.log(res, 'res create menu')

    setForm({
      name: "",
      price: "",
      category: "",
      ingredients: [],
    });

    fetchMenu();
  };


  return (
    <div>
      <h2 >Menu Management</h2>

      {/* ================= Create Form ================= */}
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-md rounded-xl p-4 mb-6 border border-gray-100"
      >
        <div className="flex flex-wrap items-end gap-4">

          {/* Menu Name */}
          <div className="flex-1 min-w-[180px]">
            <label className="block text-xs text-gray-500 mb-1">
              Menu Name
            </label>
            <input
              type="text"
              placeholder="Masala Chai"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400"
            />
          </div>

          {/* Price */}
          <div className="w-32">
            <label className="block text-xs text-gray-500 mb-1">
              Price
            </label>
            <input
              type="number"
              placeholder="₹0"
              value={form.price}
              onChange={(e) => setForm({ ...form, price: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400"
            />
          </div>

          {/* Category */}
          <div className="w-44">
            <label className="block text-xs text-gray-500 mb-1">
              Category
            </label>
            <select
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-gray-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-amber-400"
            >
              <option value="">Select</option>
              {categories.map((cat) => (
                <option key={cat._id} value={cat._id}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>

        </div>

        {/* Ingredient Add Section */}
        <div className="flex flex-wrap items-end gap-4 mt-4 border-t pt-4">

          <div className="w-48">
            <label className="block text-xs text-gray-500 mb-1">
              Ingredient
            </label>
            <select
              value={selectedIngredient}
              onChange={(e) => setSelectedIngredient(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-gray-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-amber-400"
            >
              <option value="">Select</option>
              {ingredients.map((ing) => (
                <option key={ing._id} value={ing._id}>
                  {ing.name}
                </option>
              ))}
            </select>
          </div>

          <div className="w-24">
            <label className="block text-xs text-gray-500 mb-1">
              Qty
            </label>
            <input
              type="number"
              placeholder="0"
              value={ingredientQty}
              onChange={(e) => setIngredientQty(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400"
            />
          </div>

          <div>
            <button
              type="button"
              onClick={addIngredient}
              className="px-4 py-2 text-xs font-medium bg-gray-800 hover:bg-black text-white rounded-lg transition"
            >
              Add
            </button>
          </div>
        </div>

        {/* Selected Ingredients List */}
        {form.ingredients.length > 0 && (
          <div className="mt-4 bg-gray-50 rounded-lg p-3 text-sm">
            <ul className="space-y-1">
              {form.ingredients.map((ing, index) => (
                <li key={index} className="flex justify-between text-gray-700">
                  <span>
                    {
                      ingredients.find((i) => i._id === ing.ingredient)?.name
                    }
                  </span>
                  <span className="font-medium">
                    {ing.quantity}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Submit */}
        <div className="mt-4 text-right">
          <button
            type="submit"
            className="px-6 py-2 bg-amber-600 hover:bg-amber-700 text-white text-sm font-semibold rounded-lg shadow-sm transition"
          >
            Create Menu Item
          </button>
        </div>
      </form>

      {/* ================= List Menu ================= */}
      {/* <h3>Existing Menu Items</h3> */}

      <div className="bg-white shadow-md rounded-xl border border-gray-100 p-6">
        <h3 className="text-xl font-semibold text-gray-800 mb-4">
          Menu Items
        </h3>

        <div className="overflow-x-auto">
          <table className="min-w-full text-sm text-left">
            <thead>
              <tr className="bg-gray-50 text-gray-600 uppercase text-xs tracking-wider">
                <th className="px-4 py-3">Name</th>
                <th className="px-4 py-3">Price</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3">Ingredients</th>
                <th className="px-4 py-3">Cost</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {menuItems.map((item) => {
                const totalCost = item.ingredients.reduce(
                  (sum, ing) => sum + (ing.totalCost || 0),
                  0
                );
                return (
                  <tr
                    key={item._id}
                    className="hover:bg-amber-50 transition"
                  >
                    {/* Name */}
                    <td className="px-4 py-3 font-medium text-gray-800">
                      {item.name}
                    </td>

                    {/* Price */}
                    <td className="px-4 py-3 font-semibold text-amber-600">
                      ₹ {item.price}
                    </td>

                    {/* Category */}
                    <td className="px-4 py-3 text-gray-600">
                      {item.category?.name}
                    </td>

                    {/* Ingredients */}
                    <td className="px-4 py-3">
                      <div className="flex flex-wrap gap-2">
                        {item.ingredients.map((ing, i) => (
                          <span
                            key={i}
                            className="px-2 py-1 text-xs bg-gray-100 text-gray-700 rounded-md"
                          >
                            {ing.name} ({ing.quantityUsed} {ing.unit})
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="bold text-[tomato]"> ₹ {totalCost.toFixed(2)}</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default MenuManagement;