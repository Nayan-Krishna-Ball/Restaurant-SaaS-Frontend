import { Link, useParams } from "react-router-dom";

export default function PaymentSuccess() {
  const { orderId } = useParams();

  return (
    <div className="min-h-screen flex items-center justify-center bg-green-50 p-4">
      <div className="bg-white shadow-xl rounded-2xl p-8 max-w-md w-full text-center">
        <div className="text-6xl mb-4">✅</div>

        <h1 className="text-3xl font-bold text-green-600 mb-3">
          Payment Successful
        </h1>

        <p className="text-gray-600 mb-4">Thank you for your payment.</p>

        <div className="bg-gray-100 p-3 rounded-lg mb-6">
          <p className="text-sm text-gray-500">Order ID</p>

          <p className="font-semibold break-all">{orderId}</p>
        </div>

        <Link
          to="/"
          className="block bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition"
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
}
