import { createContext, useState, useEffect } from "react";
import {
  fetchTransactions,
  addTransactionAPI,
  updateTransactionAPI
} from "../api/mockapi";

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [transactions, setTransactions] = useState([]);
  const [role, setRole] = useState("viewer");
  const [darkMode, setDarkMode] = useState(false);
  const [loading, setLoading] = useState(true);

  // 🔥 FETCH DATA FROM MOCK API
  useEffect(() => {
    const loadData = async () => {
      setLoading(true);

      const saved = localStorage.getItem("transactions");

      if (saved) {
        setTransactions(JSON.parse(saved));
      } else {
        const data = await fetchTransactions();
        setTransactions(data);
      }

      setLoading(false);
    };

    loadData();
  }, []);

  // 💾 persist
  useEffect(() => {
    if (transactions.length > 0) {
      localStorage.setItem("transactions", JSON.stringify(transactions));
    }
  }, [transactions]);

  // ➕ ADD
  const addTransaction = async (transaction) => {
    const newData = await addTransactionAPI(transaction);
    setTransactions((prev) => [...prev, newData]);
  };

  // ✏️ UPDATE
  const updateTransaction = async (transaction) => {
    const updated = await updateTransactionAPI(transaction);
    setTransactions((prev) =>
      prev.map((t) => (t.id === updated.id ? updated : t))
    );
  };

  return (
    <AppContext.Provider
      value={{
        transactions,
        setTransactions,
        addTransaction,
        updateTransaction,
        role,
        setRole,
        darkMode,
        setDarkMode,
        loading
      }}
    >
      {children}
    </AppContext.Provider>
  );
};