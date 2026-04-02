import { motion } from "framer-motion";

const SummaryCard = ({ title, value }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.05 }}
      transition={{ duration: 0.4 }}
      className="bg-white dark:bg-gray-800 dark:text-white p-5 rounded-2xl shadow-md"
    >
      <h3 className="text-gray-500 dark:text-gray-300">{title}</h3>
      <p className="text-3xl font-bold text-indigo-600">₹{value}</p>
    </motion.div>
  );
};

export default SummaryCard;