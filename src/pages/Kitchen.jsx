import axios from "axios";
import { useEffect, useState } from "react";

export default function Kitchen() {
  const [orders, setOrders] = useState([]);
  const token = localStorage.getItem("token");

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    const res = await axios.get("http://localhost:5000/api/public/get-orders", {
      headers: {
        Authorization: "Bearer " + token,
      },
    });

    setOrders(res.data.orders);
  };

  // STATUS COLOR
  const getStatusColor = (status) => {
    switch (status) {
      case "PENDING":
        return "bg-yellow-100 text-yellow-700";
      case "CONFIRMED":
        return "bg-blue-100 text-blue-700";
      case "PREPARING":
        return "bg-orange-100 text-orange-700";
      case "READY":
        return "bg-green-100 text-green-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      {/* HEADER */}
      <div className="bg-white p-5 rounded-xl shadow mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold">🔥 Kitchen Screen</h1>
        <span className="text-sm text-gray-500">Live Order Monitoring</span>
      </div>

      {/* ORDERS GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {orders.map((order) => (
          <div
            key={order._id}
            className="bg-white rounded-2xl shadow-md p-5 border hover:shadow-xl transition"
          >
            {/* ORDER HEADER */}
            <div className="flex justify-between items-center mb-3">
              <div>
                <h2 className="font-bold text-lg">
                  Order #{order._id.slice(-6)}
                </h2>

                <p className="text-xs text-gray-500">
                  Table: 🪑 {order.tableName}
                </p>
              </div>

              <span
                className={`px-3 py-1 text-xs rounded-full ${getStatusColor(
                  order.status,
                )}`}
              >
                {order.status}
              </span>
            </div>

            {/* TIME */}
            <p className="text-xs text-gray-400 mb-3">
              {new Date(order.createdAt).toLocaleString()}
            </p>

            {/* ITEMS */}
            <div className="bg-gray-50 p-3 rounded-lg">
              <h3 className="font-semibold mb-2 text-sm">Items</h3>

              <div className="space-y-2">
                {order.items.map((i) => (
                  <div
                    key={i._id}
                    className="flex justify-between text-sm border-b pb-1"
                  >
                    <span>
                      {i.menuItemId?.name || "Item"} × {i.quantity}
                    </span>

                    <span className="font-medium">৳{i.price * i.quantity}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* TOTAL */}
            <div className="mt-3 flex justify-between font-bold">
              <span>Total</span>
              <span>৳{order.total}</span>
            </div>

            {/* ACTION STATUS */}
            <div className="mt-4">
              {order.status === "PENDING" && (
                <div className="text-yellow-600 font-semibold text-sm">
                  ⏳ Waiting for confirmation
                </div>
              )}

              {order.status === "PREPARING" && (
                <div className="text-orange-600 font-semibold text-sm">
                  👨‍🍳 Cooking in progress
                </div>
              )}

              {order.status === "READY" && (
                <div className="text-green-600 font-semibold text-sm">
                  ✅ Ready to serve
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
