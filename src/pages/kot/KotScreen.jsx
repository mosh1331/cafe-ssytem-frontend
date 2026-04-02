import { useEffect, useState } from "react";
import { orderService } from "../../services/order-service";
import socket from "../../app/socket";


const KOT = () => {
  const [orders, setOrders] = useState([]);

  /* Load existing active orders */
  useEffect(() => {
    const fetchOrders = async () => {
      const res = await orderService.getOrders({ status: null })
      console.log(res, 'res orders')
      setOrders(res.data);
    };

    fetchOrders();
  }, []);

  /* Socket listeners */
  useEffect(() => {
    const handleNewOrder = (order) => {
      setOrders((prev) => [order, ...prev]);
    };

    const handleUpdatedOrder = (updatedOrder) => {
      setOrders((prev) =>
        prev.map((o) =>
          o._id === updatedOrder._id ? updatedOrder : o
        )
      );
    };

    socket.on("new-order", handleNewOrder);
    socket.on("order-updated", handleUpdatedOrder);

    return () => {
      socket.off("new-order", handleNewOrder);
      socket.off("order-updated", handleUpdatedOrder);
    };
  }, []);

  const updateStatus = async (id, status) => {
    const res = await orderService.updateOrderAPi(id, { status })
    console.log(res, 'response update')
    // await mainAPI.patch(`/orders/${id}/status`, { status });
  };

  return (
    <div className="h-[calc(100vh-64px)] bg-gray-100 p-4 overflow-hidden">

      <div className="flex gap-4 h-full overflow-x-auto">

        {["pending", "preparing", "ready", "served"].map((status) => (

          <div
            key={status}
            className="flex-shrink-0 w-80 md:w-96 bg-white rounded-xl shadow flex flex-col"
          >

            {/* COLUMN HEADER */}
            <div
              className={`p-4 text-white font-bold text-lg text-center rounded-t-xl
            ${status === "pending"
                  ? "bg-red-500"
                  : status === "preparing"
                    ? "bg-amber-500"
                    : status === "ready"
                      ? "bg-green-500"
                      : "bg-gray-700"
                }
          `}
            >
              {status.toUpperCase()}
            </div>

            {/* COLUMN BODY */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">

              {orders
                .filter((o) => o.status === status)
                .map((order) => {

                  const minutesPassed = Math.floor(
                    (new Date() - new Date(order.createdAt)) / 60000
                  );

                  const isUrgent = minutesPassed > 10;

                  return (
                    <div
                      key={order._id}
                      className={`
                    bg-white rounded-xl p-5 shadow-md transition
                    ${isUrgent ? "border-2 border-red-500 bg-red-50" : ""}
                  `}
                    >
                      {/* Header */}
                      <div className="flex justify-between items-center mb-3">
                        <h2 className="text-xl font-bold">
                          Table {order.tableNumber}
                        </h2>

                        <span
                          className={`font-semibold text-sm
                        ${isUrgent ? "text-red-600" : "text-gray-500"}
                      `}
                        >
                          {minutesPassed} mins
                        </span>
                      </div>

                      {/* Items */}
                      <ul className="space-y-2 mb-4">
                        {order.items.map((item, index) => (
                          <li
                            key={index}
                            className="text-base font-medium border-b pb-1"
                          >
                            {item.quantity} × {item.menuItem?.name}
                          </li>
                        ))}
                      </ul>

                      {/* Buttons */}
                      {status === "pending" && (
                        <button
                          onClick={() =>
                            updateStatus(order._id, "preparing")
                          }
                          className="w-full py-3 bg-amber-500 hover:bg-amber-600 text-white text-lg font-bold rounded-lg transition"
                        >
                          START
                        </button>
                      )}

                      {status === "preparing" && (
                        <button
                          onClick={() =>
                            updateStatus(order._id, "ready")
                          }
                          className="w-full py-3 bg-green-500 hover:bg-green-600 text-white text-lg font-bold rounded-lg transition"
                        >
                          READY
                        </button>
                      )}

                      {status === "ready" && (
                        <button
                          onClick={() =>
                            updateStatus(order._id, "served")
                          }
                          className="w-full py-3 bg-blue-500 hover:bg-blue-600 text-white text-lg font-bold rounded-lg transition"
                        >
                          SERVED
                        </button>
                      )}

                    </div>
                  );
                })}

            </div>
          </div>
        ))}

      </div>
    </div>
  );
};

export default KOT;

const styles = {
  wrapper: {
    display: "flex",
    gap: "20px",
    height: "100vh",
    padding: "15px",
    background: "#f3f4f6",
  },

  column: {
    flex: 1,
    background: "#ffffff",
    borderRadius: "12px",
    display: "flex",
    flexDirection: "column",
    overflow: "hidden",
  },

  columnHeader: (status) => ({
    padding: "15px",
    fontSize: "20px",
    fontWeight: "bold",
    textAlign: "center",
    color: "#fff",
    background:
      status === "pending"
        ? "#ef4444"
        : status === "preparing"
          ? "#f59e0b"
          : "#22c55e",
  }),

  columnBody: {
    padding: "15px",
    overflowY: "auto",
  },

  card: {
    background: "#ffffff",
    borderRadius: "12px",
    padding: "18px",
    marginBottom: "18px",
    boxShadow: "0 6px 20px rgba(0,0,0,0.08)",
    transition: "all 0.3s ease",
  },

  urgentCard: {
    border: "2px solid #dc2626",
    background: "#fff7f7",
  },

  cardHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "10px",
  },

  tableTitle: {
    fontSize: "22px",
    fontWeight: "bold",
    margin: 0,
  },

  timer: {
    fontSize: "16px",
    fontWeight: "600",
  },

  itemList: {
    listStyle: "none",
    padding: 0,
    marginBottom: "15px",
  },

  item: {
    fontSize: "18px",
    padding: "6px 0",
    borderBottom: "1px solid #eee",
  },

  primaryBtn: {
    width: "100%",
    padding: "14px",
    fontSize: "18px",
    fontWeight: "bold",
    border: "none",
    borderRadius: "8px",
    background: "#f59e0b",
    color: "#fff",
    cursor: "pointer",
  },

  successBtn: {
    width: "100%",
    padding: "14px",
    fontSize: "18px",
    fontWeight: "bold",
    border: "none",
    borderRadius: "8px",
    background: "#22c55e",
    color: "#fff",
    cursor: "pointer",
  },
};