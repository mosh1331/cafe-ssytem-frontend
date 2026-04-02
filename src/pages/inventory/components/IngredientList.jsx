const IngredientList = ({ ingredients, onAdjust }) => {
  return (
    <div className="bg-white shadow-md rounded-xl border border-gray-100 p-6">
      <h3 className="text-xl font-semibold text-gray-800 mb-4">
        Ingredients
      </h3>

      <div className="overflow-x-auto">
        <table className="min-w-full text-sm text-left">
          <thead>
            <tr className="bg-gray-50 text-gray-600 uppercase text-xs tracking-wider">
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Unit</th>
              <th className="px-4 py-3">Stock</th>
              <th className="px-4 py-3">Min Stock</th>
              <th className="px-4 py-3">Cost</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3 text-center">Action</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100">
            {ingredients.map((ing) => {
              const isLow = ing.currentStock <= ing.minimumStock;

              return (
                <tr
                  key={ing._id}
                  className="hover:bg-amber-50 transition"
                >
                  <td className="px-4 py-3 font-medium text-gray-800">
                    {ing.name}
                  </td>

                  <td className="px-4 py-3 text-gray-600">
                    {ing.unit}
                  </td>

                  <td className="px-4 py-3 text-gray-700">
                    {ing.currentStock}
                  </td>

                  <td className="px-4 py-3 text-gray-500">
                    {ing.minimumStock}
                  </td>

                  <td className="px-4 py-3 text-gray-700 font-medium">
                    ₹ {ing.costPerUnit}
                  </td>

                  {/* Status Badge */}
                  <td className="px-4 py-3">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${isLow
                          ? "bg-red-100 text-red-600"
                          : "bg-green-100 text-green-600"
                        }`}
                    >
                      {isLow ? "Low Stock" : "In Stock"}
                    </span>
                  </td>

                  {/* Action Button */}
                  <td className="px-4 py-3 text-center">
                    <button
                      onClick={() => onAdjust(ing)}
                      className="px-4 py-1.5 text-xs font-medium bg-amber-600 hover:bg-amber-700 text-white rounded-lg shadow-sm transition"
                    >
                      Adjust
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default IngredientList;