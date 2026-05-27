import axios from "axios";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import OrderTracker from "../components/OrderTracker";

export default function CustomerMenu() {
  const [data, setData] = useState(null);
  const [cart, setCart] = useState([]);

  const { token } = useParams();

  useEffect(() => {
    fetchMenu();
  }, [token]);

  const fetchMenu = async () => {
    try {
      const res = await axios.get(
        `http://localhost:5000/api/public/qr/${token}`,
      );

      setData(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  // ADD TO CART
  const addToCart = (item) => {
    const exist = cart.find((i) => i.menuItemId === item._id);

    if (exist) {
      setCart(
        cart.map((i) =>
          i.menuItemId === item._id ? { ...i, quantity: i.quantity + 1 } : i,
        ),
      );
    } else {
      setCart([
        ...cart,
        {
          menuItemId: item._id,
          name: item.name,
          price: item.price,
          quantity: 1,
        },
      ]);
    }
  };

  // REMOVE ITEM
  const removeFromCart = (id) => {
    setCart(cart.filter((i) => i.menuItemId !== id));
  };

  // TOTAL
  const getTotal = () =>
    cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  // PLACE ORDER
  const placeOrder = async () => {
    try {
      const res = await axios.post("http://localhost:5000/api/public/order", {
        tableToken: token,
        items: cart,
      });

      const orderId = res.data.order._id;

      //set this order id in local storage for track order customer side

      localStorage.setItem("activeOrder", orderId);

      setCart([]);

      // OPEN PAYMENT PAGE
      window.open(`/payment/${orderId}`, "_blank");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <>
      <div className="min-h-screen bg-gray-100 p-6">
        {/* HEADER */}
        <div className="bg-white p-5 rounded-xl shadow mb-6">
          <h1 className="text-2xl font-bold">🍽️ Restaurant Menu</h1>
          <p className="text-gray-500">Order your favorite food</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* MENU */}
          <div className="bg-white p-5 rounded-xl shadow">
            <h2 className="text-xl font-bold mb-4">Menu Items</h2>

            <div className="space-y-3">
              {data?.menu?.map((item) => (
                <div
                  key={item._id}
                  className="flex justify-between items-center border-b pb-2"
                >
                  <div>
                    <p className="font-semibold">{item.name}</p>
                    <p className="text-gray-500">৳{item.price}</p>
                  </div>

                  <button
                    onClick={() => addToCart(item)}
                    className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600"
                  >
                    Add
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* CART */}
          <div className="bg-white p-5 rounded-xl shadow">
            <h2 className="text-xl font-bold mb-4">🛒 Cart</h2>

            {cart.length === 0 && (
              <p className="text-gray-500">No items added</p>
            )}

            <div className="space-y-3">
              {cart.map((item) => (
                <div
                  key={item.menuItemId}
                  className="flex justify-between items-center border-b pb-2"
                >
                  <div>
                    <p className="font-semibold">{item.name}</p>
                    <p className="text-sm text-gray-500">
                      {item.quantity} × ৳{item.price}
                    </p>
                  </div>

                  <button
                    onClick={() => removeFromCart(item.menuItemId)}
                    className="text-red-500 hover:text-red-700"
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>

            {/* TOTAL */}
            <div className="mt-5 border-t pt-3">
              <h3 className="text-lg font-bold">Total: ৳{getTotal()}</h3>

              <button
                onClick={placeOrder}
                disabled={!cart.length}
                className="w-full mt-3 bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700 disabled:bg-gray-300"
              >
                Place Order
              </button>
            </div>
          </div>
        </div>
      </div>
      <OrderTracker />
    </>
  );
}
