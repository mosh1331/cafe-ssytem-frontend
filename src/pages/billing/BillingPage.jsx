import { useEffect, useState } from "react";
import { orderService } from "../../services/order-service";

const Billing = () => {
    const [orders, setOrders] = useState([]);
    const [selectedOrder, setSelectedOrder] = useState(null);
    const [paymentMethod, setPaymentMethod] = useState("cash");

    /* ================= Fetch Served Orders ================= */

    useEffect(() => {
        fetchOrders();
    }, []);

    const fetchOrders = async () => {
        const res = await orderService.getOrders({ status: 'served' })
        setOrders(res.data);
    };

    /* ================= Mark as Paid ================= */

    const handlePayment = async () => {
        if (!selectedOrder) return;

        // await mainAPI.put(`/orders/${selectedOrder._id}/status`, {
        //   status: "paid",
        //   paymentMethod,
        // });

        await orderService.updateOrderAPi(selectedOrder._i, {
            status: "paid",
            paymentMethod,
        })

        setSelectedOrder(null);
        fetchOrders();
    };

    /* ================= Calculations ================= */

    const subtotal =
        selectedOrder?.items.reduce(
            (sum, item) =>
                sum + item.quantity * item.menuItem?.price,
            0
        ) || 0;

    const tax = subtotal * 0.05; // 5% GST
    const total = subtotal + tax;

    return (
        <div className="h-screen bg-gray-100 p-6 flex gap-6">

            {/* ================= LEFT SIDE - ORDER LIST ================= */}
            <div className="w-1/3 bg-white rounded-xl shadow p-4 overflow-y-auto">
                <h2 className="text-xl font-bold mb-4">Ready for Billing</h2>

                {orders.length === 0 && (
                    <p className="text-gray-500">No served orders</p>
                )}

                {orders.map((order) => (
                    <div
                        key={order._id}
                        onClick={() => setSelectedOrder(order)}
                        className={`p-4 mb-3 rounded-lg cursor-pointer border transition
              ${selectedOrder?._id === order._id
                                ? "bg-amber-100 border-amber-400"
                                : "bg-gray-50 hover:bg-gray-100"
                            }`}
                    >
                        <div className="flex justify-between">
                            <span className="font-semibold">
                                Table {order.tableNumber}
                            </span>
                            <span className="text-sm text-gray-500">
                                ₹ {order.totalAmount}
                            </span>
                        </div>
                    </div>
                ))}
            </div>

            {/* ================= RIGHT SIDE - BILL DETAILS ================= */}
            <div className="flex-1 bg-white rounded-xl shadow p-6 flex flex-col">

                {!selectedOrder ? (
                    <div className="flex-1 flex items-center justify-center text-gray-400">
                        Select an order to generate bill
                    </div>
                ) : (
                    <>
                        <h2 className="text-2xl font-bold mb-6">
                            Table {selectedOrder.tableNumber} - Bill
                        </h2>

                        {/* Items */}
                        <div className="flex-1 overflow-y-auto">
                            {selectedOrder.items.map((item, index) => (
                                <div
                                    key={index}
                                    className="flex justify-between py-2 border-b"
                                >
                                    <div>
                                        <p className="font-medium">
                                            {item.menuItem?.name}
                                        </p>
                                        <p className="text-sm text-gray-500">
                                            {item.quantity} × ₹ {item.menuItem?.price}
                                        </p>
                                    </div>

                                    <div className="font-semibold">
                                        ₹{" "}
                                        {item.quantity *
                                            item.menuItem?.price}
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Totals */}
                        <div className="mt-6 border-t pt-4 space-y-2">
                            <div className="flex justify-between text-gray-600">
                                <span>Subtotal</span>
                                <span>₹ {subtotal.toFixed(2)}</span>
                            </div>

                            <div className="flex justify-between text-gray-600">
                                <span>GST (5%)</span>
                                <span>₹ {tax.toFixed(2)}</span>
                            </div>

                            <div className="flex justify-between text-lg font-bold">
                                <span>Total</span>
                                <span>₹ {total.toFixed(2)}</span>
                            </div>
                        </div>

                        {/* Payment Section */}
                        <div className="mt-6 space-y-4">
                            <select
                                className="w-full border rounded-lg p-3"
                                value={paymentMethod}
                                onChange={(e) =>
                                    setPaymentMethod(e.target.value)
                                }
                            >
                                <option value="cash">Cash</option>
                                <option value="card">Card</option>
                                <option value="upi">UPI</option>
                            </select>

                            <button
                                onClick={handlePayment}
                                className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg text-lg font-semibold"
                            >
                                Confirm Payment
                            </button>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
};

export default Billing;