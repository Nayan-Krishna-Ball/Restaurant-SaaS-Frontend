import axios from "axios";
import { useState } from "react";

export default function Category() {
  const [name, setName] = useState("");

  const token = localStorage.getItem("token");

  const createCategory = async () => {
    try {
      const res = await axios.post(
        "http://localhost:5000/api/items/category",
        { name },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      alert("Category Created");
      setName("");
      console.log(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md">
        <h1 className="text-2xl font-bold mb-6 text-center">Create Category</h1>

        <input
          type="text"
          placeholder="Category Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full p-3 border rounded-lg mb-4 focus:ring-2 focus:ring-blue-400"
        />

        <button
          onClick={createCategory}
          className="w-full bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700 transition"
        >
          Create Category
        </button>
      </div>
    </div>
  );
}
