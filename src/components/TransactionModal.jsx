import { useState, useEffect } from "react";

const TransactionModal = ({ onClose, onSave, editData }) => {
  const [form, setForm] = useState({
    amount: "",
    category: "",
    type: "expense",
    date: ""
  });

  // 🔥 Pre-fill when editing
  useEffect(() => {
    if (editData) {
      setForm(editData);
    }
  }, [editData]);

  const handleSubmit = () => {
    onSave({
      ...form,
      id: editData ? editData.id : Date.now(),
      amount: Number(form.amount)
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center">
      <div className="bg-white p-6 rounded-xl w-80 space-y-3 shadow-xl">

        <h2 className="text-xl font-bold">
          {editData ? "Edit Transaction" : "Add Transaction"}
        </h2>

        <input
          value={form.amount}
          placeholder="Amount"
          className="border p-2 w-full"
          onChange={(e) => setForm({ ...form, amount: e.target.value })}
        />

        <input
          value={form.category}
          placeholder="Category"
          className="border p-2 w-full"
          onChange={(e) => setForm({ ...form, category: e.target.value })}
        />

        <select
          value={form.type}
          className="border p-2 w-full"
          onChange={(e) => setForm({ ...form, type: e.target.value })}
        >
          <option value="expense">Expense</option>
          <option value="income">Income</option>
        </select>

        <input
          value={form.date}
          type="date"
          className="border p-2 w-full"
          onChange={(e) => setForm({ ...form, date: e.target.value })}
        />

        <div className="flex justify-between">
          <button onClick={onClose}>Cancel</button>
          <button
            onClick={handleSubmit}
            className="bg-green-500 text-white px-3 py-1 rounded"
          >
            import { motion } from "framer-motion";


  <motion.div
    initial={{ scale: 0.8 }}
    animate={{ scale: 1 }}
    transition={{ duration: 0.3 }}
    className="bg-white dark:bg-gray-800 p-6 rounded-xl w-80"
  ></motion.div>
            Save
          </button>
        </div>

      </div>
    </div>
  );
};

export default TransactionModal;