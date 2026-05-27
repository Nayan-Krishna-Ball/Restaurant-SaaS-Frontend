import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

export default function Payment() {
  const { orderId } = useParams();
  const [order, setOrder] = useState(null);

  const navigate = useNavigate();
  useEffect(() => {
    fetchOrder();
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

  // CASH PAYMENT
  const cashPay = async () => {
    try {
      const res = await axios.patch(
        `http://localhost:5000/api/payment/cash-payment/${orderId}`,
      );

      alert("Cash payment confirmed!");
      if (res.data.success) {
        navigate(`/payment-success/${orderId}`);
      }
      fetchOrder();
    } catch (error) {
      console.log(error);
    }
  };

  // SSL PAYMENT (placeholder)
  const sslPay = async () => {
    try {
      const res = await axios.post(
        "http://localhost:5000/api/payment/ssl-payment",
        {
          orderId,
        },
      );

      alert("Go for online payment!");

      console.log(res.data.paymentUrl);

      window.location.href = res.data.paymentUrl;
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-md rounded-2xl shadow-lg p-6">
        {/* HEADER */}
        <h1 className="text-2xl font-bold text-center mb-4">💳 Payment Page</h1>

        <p className="text-gray-500 text-center mb-6">
          Complete your order payment
        </p>

        {/* ORDER INFO */}
        {order ? (
          <div className="space-y-4">
            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="text-sm text-gray-500">Order ID</p>
              <p className="font-semibold">{orderId.slice(-8)}</p>
            </div>

            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="text-sm text-gray-500">Total Amount</p>
              <p className="text-2xl font-bold text-green-600">
                ৳{order.total}
              </p>
            </div>

            {/* PAYMENT BUTTONS */}
            <div className="space-y-3 mt-4">
              <button
                onClick={sslPay}
                className="w-full bg-purple-600 text-white py-3 rounded-lg hover:bg-purple-700 transition cursor-pointer"
              >
                💳 Pay with SSL
              </button>

              <button
                onClick={cashPay}
                className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition cursor-pointer"
              >
                💵 Cash Payment
              </button>
            </div>

            {/* STATUS */}
            <div className="text-center mt-4">
              <p className="text-sm text-gray-500">Payment Status:</p>

              <span
                className={`px-3 py-1 rounded-full text-sm ${
                  order.paymentStatus === "PAID_CASH"
                    ? "bg-green-100 text-green-700"
                    : "bg-red-100 text-red-700"
                }`}
              >
                {order.paymentStatus}
              </span>
            </div>
          </div>
        ) : (
          <p className="text-center text-gray-500">Loading order...</p>
        )}
      </div>
    </div>
  );
}
