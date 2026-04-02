import { useState } from "react";
import { motion } from "framer-motion";

const TransactionTable = ({ transactions, onEdit, role }) => {
  const [search, setSearch] = useState("");
  const [sortType, setSortType] = useState("latest");

  // 🔍 Filter
  let filtered = transactions.filter((t) =>
    t.category.toLowerCase().includes(search.toLowerCase())
  );

  // 🔽 Sort (avoid mutating original)
  let sorted = [...filtered];

  if (sortType === "high") {
    sorted.sort((a, b) => b.amount - a.amount);
  } else if (sortType === "low") {
    sorted.sort((a, b) => a.amount - b.amount);
  }

  return (
    <div className="bg-white dark:bg-gray-800 text-black dark:text-white p-5 rounded-2xl shadow-md transition">

      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between mb-4 gap-3">
        
        {/* Search */}
        <input
          type="text"
          placeholder="Search category..."
          className="border p-2 rounded-lg w-full md:w-1/2 
                     focus:outline-none focus:ring-2 focus:ring-indigo-400 
                     dark:bg-gray-700 dark:border-gray-600 dark:text-white"
          onChange={(e) => setSearch(e.target.value)}
        />

        {/* Sort */}
        <select
          className="border p-2 rounded-lg w-full md:w-1/4 
                     dark:bg-gray-700 dark:border-gray-600"
          onChange={(e) => setSortType(e.target.value)}
        >
          <option value="latest">Latest</option>
          <option value="high">Amount High → Low</option>
          <option value="low">Amount Low → High</option>
        </select>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left">

          <thead className="border-b text-gray-600 dark:text-gray-300">
            <tr>
              <th className="py-2">Date</th>
              <th>Category</th>
              <th>Type</th>
              <th className="text-right">Amount</th>
              {role === "admin" && <th>Action</th>}
            </tr>
          </thead>

          <tbody>
            {sorted.length === 0 ? (
              <tr>
                <td colSpan="5" className="text-center py-6 text-gray-400">
                  No transactions found 🪶
                </td>
              </tr>
            ) : (
              sorted.map((t) => (
                <motion.tr
                  key={t.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3 }}
                  className="border-b hover:bg-gray-50 dark:hover:bg-gray-700 transition"
                >
                  <td className="py-2">{t.date}</td>

                  <td className="font-medium">{t.category}</td>

                  <td>
                    <span
                      className={`px-2 py-1 rounded-full text-sm ${
                        t.type === "income"
                          ? "bg-green-100 text-green-600"
                          : "bg-red-100 text-red-600"
                      }`}
                    >
                      {t.type}
                    </span>
                  </td>

                  <td
                    className={`text-right font-semibold ${
                      t.type === "income"
                        ? "text-green-600"
                        : "text-red-600"
                    }`}
                  >
                    {t.type === "income" ? "+" : "-"}₹{t.amount}
                  </td>

                  {/* ✏️ Edit button */}
                  {role === "admin" && (
                    <td>
                      <button
                        onClick={() => onEdit(t)}
                        className="text-blue-500 hover:underline transition"
                      >
                        Edit
                      </button>
                    </td>
                  )}
                </motion.tr>
              ))
            )}
          </tbody>

        </table>
      </div>
    </div>
  );
};

export default TransactionTable;