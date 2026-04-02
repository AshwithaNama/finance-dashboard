import {
  LineChart, Line, XAxis, YAxis, Tooltip,
  PieChart, Pie, Cell, ResponsiveContainer, CartesianGrid
} from "recharts";
import { motion } from "framer-motion";

const COLORS = ["#6366F1", "#22C55E", "#EF4444", "#F59E0B", "#06B6D4"];

/* 📈 LINE CHART */
export const LineChartComp = ({ data }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5 }}
    className="bg-white dark:bg-gray-800 text-black dark:text-white p-4 rounded-xl shadow"
  >
    <h3 className="mb-2 font-semibold">Balance Trend</h3>

    <ResponsiveContainer width="100%" height={250}>
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" />

        <XAxis dataKey="date" />
        <YAxis />
        <Tooltip />

        <Line
          type="monotone"
          dataKey="amount"
          stroke="#6366F1"
          strokeWidth={3}
          dot={{ r: 4 }}
          activeDot={{ r: 6 }}
        />
      </LineChart>
    </ResponsiveContainer>
  </motion.div>
);


/* 🥧 PIE CHART */
export const PieChartComp = ({ data }) => {
  const categoryData = Object.values(
    data.reduce((acc, item) => {
      if (item.type === "expense") {
        acc[item.category] = acc[item.category] || {
          name: item.category,
          value: 0
        };
        acc[item.category].value += item.amount;
      }
      return acc;
    }, {})
  );

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="bg-white dark:bg-gray-800 text-black dark:text-white p-4 rounded-xl shadow"
    >
      <h3 className="mb-2 font-semibold">Spending Breakdown</h3>

      <ResponsiveContainer width="100%" height={250}>
        <PieChart>
          <Pie
            data={categoryData}
            dataKey="value"
            outerRadius={80}
            label
          >
            {categoryData.map((entry, index) => (
              <Cell
                key={index}
                fill={COLORS[index % COLORS.length]}
              />
            ))}
          </Pie>

          <Tooltip />
        </PieChart>
      </ResponsiveContainer>
    </motion.div>
  );
};