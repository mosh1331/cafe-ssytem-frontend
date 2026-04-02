import { useEffect, useState } from "react";
import { mainAPI } from "../../services/api";
import IngredientList from "./components/IngredientList";
import StockAdjustModal from "./components/StockAdjustModal";
import IngredientForm from "./components/IngredientForm";
import { menuService } from "../../services/menu-service";

const InventoryPage = () => {
  const [ingredients, setIngredients] = useState([]);
  const [selectedIngredient, setSelectedIngredient] = useState(null);

  const fetchIngredients = async () => {
    try {
      const res = await menuService.getMenuIngredients()
      setIngredients(res.data);
    } catch (error) {
      console.log(error)
    }

  };

  useEffect(() => {
    fetchIngredients();
  }, []);

  return (
    <div>
      <h2>Inventory Management</h2>

      <IngredientForm refresh={fetchIngredients} />

      <IngredientList
        ingredients={ingredients}
        onAdjust={(ingredient) => setSelectedIngredient(ingredient)}
      />

      {selectedIngredient && (
        <StockAdjustModal
          ingredient={selectedIngredient}
          onClose={() => setSelectedIngredient(null)}
          refresh={fetchIngredients}
        />
      )}
    </div>
  );
};

export default InventoryPage;