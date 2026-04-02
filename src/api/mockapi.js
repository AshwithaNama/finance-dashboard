import { transactionsData } from "../data/mockData";

// simulate delay
const delay = (ms) => new Promise((res) => setTimeout(res, ms));

// GET transactions
export const fetchTransactions = async () => {
  await delay(500); // simulate network
  return transactionsData;
};

// ADD transaction
export const addTransactionAPI = async (transaction) => {
  await delay(300);
  return transaction;
};

// UPDATE transaction
export const updateTransactionAPI = async (transaction) => {
  await delay(300);
  return transaction;
};