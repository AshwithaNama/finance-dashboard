import { useContext, useState } from "react";
import { AppContext } from "./context/AppContext";
import SummaryCard from "./components/SummaryCard";
import TransactionTable from "./components/TransactionTable";
import RoleSwitcher from "./components/RoleSwitcher";
import Insights from "./components/Insights";
import { LineChartComp, PieChartComp } from "./components/Charts";
import TransactionModal from "./components/TransactionModal";

function App() {
  const { transactions, setTransactions, role, setRole, darkMode, setDarkMode } = useContext(AppContext);

  const [showModal, setShowModal] = useState(false);
  const [editData, setEditData] = useState(null);

  const income = transactions
    .filter((t) => t.type === "income")
    .reduce((a, b) => a + b.amount, 0);

  const expense = transactions
    .filter((t) => t.type === "expense")
    .reduce((a, b) => a + b.amount, 0);

  const balance = income - expense;

  // ADD + EDIT
 const { addTransaction, updateTransaction } = useContext(AppContext);

const handleSave = (newTransaction) => {
  if (editData) {
    updateTransaction(newTransaction);
    setEditData(null);
  } else {
    addTransaction(newTransaction);
  }
};
const { loading } = useContext(AppContext);

if (loading) {
  return <p className="text-center mt-10">Loading data...</p>;
}

  // EDIT
  const handleEdit = (transaction) => {
    setEditData(transaction);
    setShowModal(true);
  };

  return (
    <div className={darkMode ? "dark" : ""}>
      
      <div className="min-h-screen w-full bg-gray-100 dark:bg-gray-900 text-black dark:text-white relative">

        {/* 🌙 TOP RIGHT TOGGLE */}
        <div className="absolute top-4 right-6">
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="px-4 py-2 rounded-full shadow-md 
                       bg-gray-800 text-white 
                       dark:bg-yellow-400 dark:text-black 
                       transition"
          >
            {darkMode ? "☀ Light" : "🌙 Dark"}
          </button>
        </div>

        {/* MAIN CONTENT */}
        <div className="flex justify-center p-6">

          <div className="w-full max-w-7xl">

            <h1 className="text-3xl font-bold mb-6 text-gray-800 dark:text-white">
              💰 Finance Dashboard
            </h1>

            <div className="flex justify-end mb-4">
              <RoleSwitcher role={role} setRole={setRole} />
            </div>

            {/* Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <SummaryCard title="Balance" value={balance} />
              <SummaryCard title="Income" value={income} />
              <SummaryCard title="Expenses" value={expense} />
            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
              <LineChartComp data={transactions} />
              <PieChartComp data={transactions} />
            </div>

            {/* Insights */}
            <div className="mt-6">
              <Insights transactions={transactions} />
            </div>

            {/* Table */}
            <div className="mt-6">
              <TransactionTable
                transactions={transactions}
                onEdit={handleEdit}
                role={role}
              />
            </div>

            {/* Add Button */}
            {role === "admin" && (
              <button
                onClick={() => {
                  setEditData(null);
                  setShowModal(true);
                }}
                className="mt-4 bg-indigo-600 text-white px-4 py-2 rounded-xl shadow hover:bg-indigo-700"
              >
                + Add Transaction
              </button>
            )}

            {/* Modal */}
            {showModal && (
              <TransactionModal
                onClose={() => {
                  setShowModal(false);
                  setEditData(null);
                }}
                onSave={handleSave}
                editData={editData}
              />
            )}

          </div>
        </div>

      </div>
    </div>
  );
}

export default App;