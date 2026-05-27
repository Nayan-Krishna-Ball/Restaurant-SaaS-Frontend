import axios from "axios";
import { useEffect, useState } from "react";

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [res, setRes] = useState({});

  const token = localStorage.getItem("token");

  useEffect(() => {
    fetchResDetails();
    fetchOrders();
  }, []);

  const fetchResDetails = async () => {
    const res = await axios.get("http://localhost:5000/api/auth/me", {
      headers: {
        Authorization: "Bearer " + token,
      },
    });

    setRes(res.data.user);
  };

  const fetchOrders = async () => {
    const res = await axios.get("http://localhost:5000/api/public/get-orders", {
      headers: {
        Authorization: "Bearer " + token,
      },
    });

    setOrders(res.data.orders);
  };

  const updateStatus = async (id, status) => {
    await axios.patch(
      `http://localhost:5000/api/public/${id}`,
      { status },
      {
        headers: {
          Authorization: "Bearer " + token,
        },
      },
    );

    fetchOrders();
  };

  //  STATUS COLORS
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
      case "COMPLETED":
        return "bg-purple-100 text-purple-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  // PAYMENT COLORS
  const getPaymentColor = (status) => {
    switch (status) {
      case "UNPAID":
        return "bg-red-100 text-red-700";
      case "PAID_CASH":
        return "bg-green-100 text-green-700";
      case "PAID_SSL":
        return "bg-purple-100 text-purple-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      {/* HEADER */}
      <div className="bg-white p-5 rounded-xl shadow mb-6">
        <h1 className="text-2xl font-bold">🍽️ Live Orders</h1>

        <h2 className="text-gray-600 mt-1">
          Restaurant:{" "}
          <span className="font-semibold text-black">
            {res?.restaurantId?.name}
          </span>
        </h2>
      </div>

      {/* ORDERS */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {orders.map((order) => (
          <div
            key={order._id}
            className="bg-white rounded-2xl shadow-md hover:shadow-xl transition overflow-hidden border border-gray-100 flex flex-col"
          >
            {/* HEADER (fixed style) */}
            <div className="px-4 py-3 bg-gradient-to-r from-gray-50 to-gray-100 flex justify-between items-start">
              <div>
                <p className="text-xs text-gray-400">ORDER</p>
                <p className="font-bold text-sm">#{order._id.slice(-6)}</p>

                <p className="text-[11px] text-gray-400 mt-1">
                  {new Date(order.createdAt).toLocaleDateString()} •{" "}
                  {new Date(order.createdAt).toLocaleTimeString()}
                </p>
              </div>

              <span
                className={`px-2 py-1 text-[11px] rounded-full font-semibold ${getStatusColor(
                  order.status,
                )}`}
              >
                {order.status}
              </span>
            </div>

            {/* BODY */}
            <div className="p-4 flex-1 flex flex-col">
              {/* TABLE + PAYMENT */}
              <div className="flex justify-between items-center mb-3">
                <p className="text-gray-700 font-medium">
                  🪑 {order.tableName}
                </p>

                <span
                  className={`px-2 py-1 text-[11px] rounded-full font-semibold ${getPaymentColor(
                    order.paymentStatus,
                  )}`}
                >
                  {order.paymentStatus}
                </span>
              </div>

              {/* TOTAL */}
              <div className="bg-gray-50 rounded-xl p-3 mb-3">
                <p className="text-[11px] text-gray-400">TOTAL</p>
                <p className="text-lg font-bold">৳{order.total}</p>
              </div>

              {/* ITEMS (FIXED HEIGHT SCROLL → IMPORTANT FIX) */}
              <div className="flex-1">
                <p className="text-sm font-semibold mb-2">Items</p>

                <div className="space-y-2 max-h-36 overflow-y-auto pr-1">
                  {order.items.map((item) => (
                    <div
                      key={item._id}
                      className="flex justify-between items-center bg-gray-50 px-3 py-2 rounded-lg"
                    >
                      <span className="text-sm truncate max-w-[60%]">
                        {item.menuItemId.name}
                      </span>

                      <span className="text-xs font-semibold text-gray-700 whitespace-nowrap">
                        {item.quantity} × ৳{item.price}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* ACTIONS (fixed bottom, always stable) */}
              <div className="mt-4 grid grid-cols-3 gap-2">
                <button
                  onClick={() => updateStatus(order._id, "CONFIRMED")}
                  className="bg-blue-500 text-white text-xs py-2 rounded-lg hover:bg-blue-600 transition"
                >
                  Confirm
                </button>

                <button
                  onClick={() => updateStatus(order._id, "PREPARING")}
                  className="bg-orange-500 text-white text-xs py-2 rounded-lg hover:bg-orange-600 transition"
                >
                  Prep
                </button>

                <button
                  onClick={() => updateStatus(order._id, "READY")}
                  className="bg-green-500 text-white text-xs py-2 rounded-lg hover:bg-green-600 transition"
                >
                  Ready
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
