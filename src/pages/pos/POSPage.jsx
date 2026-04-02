import { useEffect, useState } from "react";
import { orderService } from "../../services/order-service";
import { menuService } from "../../services/menu-service";

/* =========================================
   DUMMY DATA
========================================= */

const tables = Array.from({ length: 10 }, (_, i) => i + 1);

const categories = ["All", "Beverages", "Snacks", "Meals"];

// const menuItems = [
//   { id: 1, name: "Cappuccino", price: 120, category: "Beverages" },
//   { id: 2, name: "Cold Coffee", price: 150, category: "Beverages" },
//   { id: 3, name: "French Fries", price: 180, category: "Snacks" },
//   { id: 4, name: "Chicken Sandwich", price: 220, category: "Snacks" },
//   { id: 5, name: "Veg Burger", price: 200, category: "Meals" },
//   { id: 6, name: "Grilled Chicken", price: 320, category: "Meals" },
// ];

/* =========================================
   POS COMPONENT
========================================= */

const POSPage = () => {
  const [selectedTable, setSelectedTable] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [cart, setCart] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [menuItems, setMenuItems] = useState([]);



  const fetchMenu = async () => {
    // const res = await mainAPI.get("/menu");
    const res = await menuService.getMenuItems()
    setMenuItems(res.data);
  };


  console.log(cart, 'cart')
  const placeOrder = async () => {
    if (!selectedTable || cart.length === 0) {
      alert("Select table and add items");
      return;
    }
    try {
      setIsSubmitting(true);
      const orderPayload = {
        tableNumber: selectedTable,
        items: cart.map((item) => ({
          menuItem: item._id, // must be actual Mongo _id later
          quantity: item.quantity,
        })),
      };
      // Simulate API delay
      await orderService.placeOrderAPi(orderPayload)

      alert("Order placed successfully!");

      // Reset cart & table
      setCart([]);
      setSelectedTable(null);

    } catch (error) {
      console.log(error, 'error on submiting order')
      alert("Something went wrong");
    } finally {
      setIsSubmitting(false);
    }
  };

  /* =========================
     ADD TO CART
  ========================= */
  const addToCart = (item) => {
    const existing = cart.find((i) => i._id === item._id);
    console.log(cart,'cart')
    console.log(item,'item')

    if (existing) {
      setCart(
        cart.map((i) =>
          i._id === item._id ? { ...i, quantity: i.quantity + 1 } : i
        )
      );
    } else {
      setCart([...cart, { ...item, quantity: 1 }]);
    }
  };

  /* =========================
     UPDATE QUANTITY
  ========================= */
  const updateQuantity = (id, type) => {
    setCart(
      cart
        .map((item) => {
          if (item.id === id) {
            const newQty =
              type === "inc" ? item.quantity + 1 : item.quantity - 1;

            return { ...item, quantity: newQty };
          }
          return item;
        })
        .filter((item) => item.quantity > 0)
    );
  };

  /* =========================
     CALCULATIONS
  ========================= */
  const subtotal = cart.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  const tax = subtotal * 0.05;
  const total = subtotal + tax;

  /* =========================
     FILTERED MENU
  ========================= */
  const filteredMenu =
    selectedCategory === "All"
      ? menuItems
      : menuItems.filter((item) => item.category === selectedCategory);


  useEffect(() => {
    fetchMenu()
  }, [])

  return (
    <div className="flex flex-col lg:flex-row h-[calc(100vh-64px)] bg-gray-100">

      {/* ================= LEFT PANEL ================= */}
      <div className="flex-1 p-4 overflow-y-auto">

        {/* Tables */}
        <h3 className="text-lg font-semibold mb-2">Select Table</h3>

        <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-2 mb-6">
          {tables.map((table) => (
            <button
              key={table}
              onClick={() => setSelectedTable(table)}
              className={`
            py-3 rounded-lg text-sm font-semibold transition
            ${selectedTable === table
                  ? "bg-green-500 text-white"
                  : "bg-gray-200 hover:bg-gray-300"
                }
          `}
            >
              T{table}
            </button>
          ))}
        </div>

        {/* Categories */}
        <div className="flex gap-2 overflow-x-auto mb-6 pb-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`
            px-4 py-2 rounded-full whitespace-nowrap text-sm font-medium
            ${selectedCategory === cat
                  ? "bg-blue-500 text-white"
                  : "bg-gray-200 hover:bg-gray-300"
                }
          `}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {filteredMenu.map((item) => {
            const existing = cart.find((i) => i._id === item._id);

            return (
              <div
                key={item.id}
                onClick={() => addToCart(item)}
                className={`
              p-4 rounded-xl shadow-sm cursor-pointer transition
              ${existing
                    ? "bg-amber-100 border-2 border-amber-400"
                    : "bg-white hover:shadow-md"
                  }
            `}
              >
                <h4 className="font-semibold text-sm md:text-base">
                  {item.name}
                </h4>
                <p className="text-amber-600 font-bold mt-2">
                  ₹ {item.price}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* ================= RIGHT PANEL (CART) ================= */}
      <div className="w-full lg:w-96 bg-white border-t lg:border-t-0 lg:border-l flex flex-col">

        <div className="p-4 border-b">
          <h3 className="text-lg font-semibold">Cart</h3>
        </div>

        <div className="flex-1 overflow-y-auto p-4">
          {cart.length === 0 && (
            <p className="text-gray-500">No items added</p>
          )}

          {cart.map((item) => (
            <div
              key={item.id}
              className="flex justify-between items-center mb-4"
            >
              <div>
                <p className="font-medium">{item.name}</p>
                <p className="text-sm text-gray-500">
                  ₹ {item.price}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => updateQuantity(item.id, "dec")}
                  className="w-8 h-8 bg-gray-200 rounded-full"
                >
                  -
                </button>

                <span className="font-semibold">
                  {item.quantity}
                </span>

                <button
                  onClick={() => updateQuantity(item.id, "inc")}
                  className="w-8 h-8 bg-gray-200 rounded-full"
                >
                  +
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Totals */}
        <div className="p-4 border-t space-y-2">
          <div className="flex justify-between text-sm">
            <span>Subtotal</span>
            <span>₹ {subtotal.toFixed(2)}</span>
          </div>

          <div className="flex justify-between text-sm">
            <span>Tax (5%)</span>
            <span>₹ {tax.toFixed(2)}</span>
          </div>

          <div className="flex justify-between font-bold text-lg">
            <span>Total</span>
            <span>₹ {total.toFixed(2)}</span>
          </div>

          <button
            onClick={placeOrder}
            className="w-full mt-4 bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg text-lg font-semibold transition"
          >
            {isSubmitting ? "Placing..." : "Place Order"}
          </button>
        </div>
      </div>
    </div>
  );
};

/* =========================================
   STYLES
========================================= */

const styles = {
  container: {
    display: "flex",
    gap: "20px",
  },
  leftPanel: {
    flex: 2,
  },
  rightPanel: {
    flex: 1,
    background: "#fff",
    padding: "20px",
    borderRadius: "8px",
  },
  tableGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(5, 1fr)",
    gap: "10px",
    marginBottom: "20px",
  },
  tableButton: {
    padding: "10px",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
  },
  categoryRow: {
    display: "flex",
    gap: "10px",
    marginBottom: "20px",
  },
  categoryButton: {
    padding: "8px 15px",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
  },
  menuGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: "15px",
  },
  menuCard: {
    background: "#ffffff",
    padding: "20px",
    borderRadius: "8px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
    cursor: "pointer",
  },
  cartItem: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "15px",
  },
  summary: {
    borderTop: "1px solid #ddd",
    paddingTop: "15px",
    marginTop: "20px",
  },
  placeOrderButton: {
    marginTop: "20px",
    width: "100%",
    padding: "12px",
    background: "#22c55e",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
  },
};

export default POSPage;