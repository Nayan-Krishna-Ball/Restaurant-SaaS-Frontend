import axios from "axios";
import { useEffect, useState } from "react";

export default function OrderTracker() {
  const [open, setOpen] = useState(false);
  const [order, setOrder] = useState(null);

  const orderId = localStorage.getItem("activeOrder");

  useEffect(() => {
    if (!orderId) return;

    fetchOrder();

    const interval = setInterval(() => {
      fetchOrder();
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const fetchOrder = async () => {
    try {
      const res = await axios.get(
        `http://localhost:5000/api/public/get-single-order/${orderId}`,
      );

      setOrder(res.data.order);
    } catch (error) {
      console.log(error);
    }
  };

  if (!orderId) return null;

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-6 right-6 bg-blue-600 text-white px-5 py-3 rounded-full shadow-lg hover:bg-blue-700"
      >
        🛒 Track Order
      </button>

      {/* Modal */}
      {open && order && (
        <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">
          <div className="bg-white w-full max-w-lg rounded-2xl p-6 relative">
            <button
              onClick={() => setOpen(false)}
              className="absolute top-3 right-4 text-xl"
            >
              ✖
            </button>

            <h2 className="text-2xl font-bold mb-4">Order Status</h2>

            <p>
              Order ID:
              <span className="font-semibold">#{order._id.slice(-6)}</span>
            </p>

            <p className="mt-2">
              Table:
              <span className="font-semibold">{order.tableName}</span>
            </p>

            <p className="mt-2">
              Payment:
              <span className="font-semibold">{order.paymentStatus}</span>
            </p>

            <p className="mt-2">
              Total:
              <span className="font-semibold">৳{order.total}</span>
            </p>

            {/* Timeline */}
            <div className="mt-6">
              <h3 className="font-semibold mb-3">Progress</h3>

              <div className="flex justify-between text-sm">
                <div
                  className={
                    order.status === "PENDING"
                      ? "text-yellow-600 font-bold"
                      : "text-green-600"
                  }
                >
                  Placed
                </div>

                <div
                  className={
                    order.status === "CONFIRMED"
                      ? "text-blue-600 font-bold"
                      : ""
                  }
                >
                  Confirmed
                </div>

                <div
                  className={
                    order.status === "PREPARING"
                      ? "text-orange-600 font-bold"
                      : ""
                  }
                >
                  Cooking
                </div>

                <div
                  className={
                    order.status === "READY" ? "text-green-600 font-bold" : ""
                  }
                >
                  Ready
                </div>
              </div>
            </div>

            {/* Items */}
            <div className="mt-5 border rounded-lg">
              {order.items.map((item) => (
                <div
                  key={item._id}
                  className="flex justify-between p-3 border-b"
                >
                  <span>{item.menuItemId.name}</span>

                  <span>
                    {item.quantity} × ৳{item.price}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
