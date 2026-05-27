import axios from "axios";
import { useEffect, useState } from "react";

export default function Menu() {
  const token = localStorage.getItem("token");

  const [categories, setCategories] = useState([]);

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [categoryId, setCategoryId] = useState("");

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/items/get-all-category",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      setCategories(res.data.categories);
    } catch (error) {
      console.log(error);
    }
  };

  const createMenuItem = async () => {
    try {
      await axios.post(
        "http://localhost:5000/api/items/menu",
        {
          name,
          price,
          categoryId,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      alert("Menu Item Created");

      setName("");
      setPrice("");
      setCategoryId("");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md">
        <h1 className="text-2xl font-bold mb-6 text-center">
          Create Menu Item
        </h1>

        {/* NAME */}
        <input
          placeholder="Food Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full p-3 border rounded-lg mb-3 focus:ring-2 focus:ring-green-400"
        />

        {/* PRICE */}
        <input
          type="number"
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          className="w-full p-3 border rounded-lg mb-3 focus:ring-2 focus:ring-green-400"
        />

        {/* CATEGORY */}
        <select
          value={categoryId}
          onChange={(e) => setCategoryId(e.target.value)}
          className="w-full p-3 border rounded-lg mb-4 focus:ring-2 focus:ring-green-400"
        >
          <option value="">Select Category</option>

          {categories.map((category) => (
            <option key={category._id} value={category._id}>
              {category.name}
            </option>
          ))}
        </select>

        {/* BUTTON */}
        <button
          onClick={createMenuItem}
          className="w-full bg-green-600 text-white p-3 rounded-lg hover:bg-green-700 transition"
        >
          Create Menu Item
        </button>
      </div>
    </div>
  );
}
