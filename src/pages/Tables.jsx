import axios from "axios";
import { useEffect, useState } from "react";

export default function Tables() {
  const [name, setName] = useState("");
  const [tables, setTables] = useState([]);
  const [loading, setLoading] = useState(false);

  const token = localStorage.getItem("token");

  useEffect(() => {
    fetchTables();
  }, []);

  const fetchTables = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/table/get-all-table",
        {
          headers: {
            Authorization: "Bearer " + token,
          },
        },
      );

      setTables(res.data.allTable);
    } catch (error) {
      console.log(error);
    }
  };

  const createTable = async () => {
    if (!name.trim()) return;

    try {
      setLoading(true);

      await axios.post(
        "http://localhost:5000/api/table/create-table",
        { name },
        {
          headers: {
            Authorization: "Bearer " + token,
          },
        },
      );

      setName("");
      fetchTables();
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const downloadQR = async (qrUrl, tableName) => {
    try {
      const response = await fetch(qrUrl);
      const blob = await response.blob();

      const url = window.URL.createObjectURL(blob);

      const a = document.createElement("a");

      a.href = url;
      a.download = `${tableName}.png`;

      document.body.appendChild(a);

      a.click();

      a.remove();

      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      {/* Create Table */}
      <div className="bg-white rounded-xl shadow p-6 mb-8 max-w-md mx-auto">
        <h1 className="text-2xl font-bold text-center mb-5">
          Create New Table
        </h1>

        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Table Name"
          className="w-full border p-3 rounded-lg mb-4"
        />

        <button
          disabled={loading}
          onClick={createTable}
          className="w-full bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700"
        >
          {loading ? "Creating..." : "Generate QR"}
        </button>
      </div>

      {/* Table List */}
      <h2 className="text-2xl font-bold mb-6">All Tables</h2>

      <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-6">
        {tables.map((table) => (
          <div
            key={table._id}
            className="bg-white rounded-xl shadow p-4 text-center"
          >
            <h3 className="font-bold text-lg mb-3">{table.name}</h3>

            <img
              src={table.qrImage}
              alt={table.name}
              className="w-48 h-48 mx-auto border rounded-lg"
            />

            <button
              onClick={() => downloadQR(table.qrImage, table.name)}
              className="mt-4 w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700"
            >
              Download QR
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
