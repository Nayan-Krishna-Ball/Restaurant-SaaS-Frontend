import { Link } from "react-router-dom";

export default function PaymentFailed() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-red-50 p-4">
      <div className="bg-white shadow-xl rounded-2xl p-8 max-w-md w-full text-center">
        <div className="text-6xl mb-4">❌</div>

        <h1 className="text-3xl font-bold text-red-600 mb-3">Payment Failed</h1>

        <p className="text-gray-600 mb-6">
          Your payment could not be completed. Please try again.
        </p>

        <Link
          to="/"
          className="block bg-red-600 text-white py-3 rounded-lg hover:bg-red-700 transition"
        >
          Try Again
        </Link>
      </div>
    </div>
  );
}
