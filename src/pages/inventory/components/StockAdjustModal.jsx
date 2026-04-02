import { useState } from "react";
import { mainAPI } from "../../../services/api";

const StockAdjustModal = ({ ingredient, onClose, refresh }) => {
  const [adjustAmount, setAdjustAmount] = useState("");

  const handleAdjust = async () => {
    await mainAPI.put(`/ingredients/${ingredient._id}/adjust`, {
      amount: Number(adjustAmount),
    });

    refresh();
    onClose();
  };

  return (
    <div style={styles.overlay}>
      <div style={styles.modal}>
        <h3>Adjust Stock - {ingredient.name}</h3>

        <p>Current Stock: {ingredient.currentStock}</p>

        <input
          type="number"
          placeholder="Enter + or - value"
          value={adjustAmount}
          onChange={(e) => setAdjustAmount(e.target.value)}
        />

        <div style={{ marginTop: "15px" }}>
          <button onClick={handleAdjust}>Save</button>
          <button onClick={onClose}>Cancel</button>
        </div>
      </div>
    </div>
  );
};

const styles = {
  overlay: {
    position: "fixed",
    inset: 0,
    background: "rgba(0,0,0,0.4)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  modal: {
    background: "#fff",
    padding: "20px",
    borderRadius: "8px",
    width: "300px",
  },
};

export default StockAdjustModal;