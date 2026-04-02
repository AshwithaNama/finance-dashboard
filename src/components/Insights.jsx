const Insights = ({ transactions }) => {
  if (transactions.length === 0) {
    return <div className="bg-white p-4 rounded shadow">No insights yet</div>;
  }

  const expenses = transactions.filter(t => t.type === "expense");

  // 🔹 Category totals
  let categoryTotal = {};
  expenses.forEach(t => {
    categoryTotal[t.category] =
      (categoryTotal[t.category] || 0) + t.amount;
  });

  const top = Object.entries(categoryTotal).sort((a,b)=>b[1]-a[1])[0];

  // 🔹 Monthly expense totals
  let monthlyExpenses = {};

  expenses.forEach(t => {
    const month = t.date.slice(0, 7); // YYYY-MM
    monthlyExpenses[month] =
      (monthlyExpenses[month] || 0) + t.amount;
  });

  const months = Object.keys(monthlyExpenses).sort();

  const currentMonth = months[months.length - 1];
  const prevMonth = months[months.length - 2];

  const currentValue = monthlyExpenses[currentMonth] || 0;
  const prevValue = monthlyExpenses[prevMonth] || 0;

  const difference = currentValue - prevValue;

  return (
    <div className="bg-white text-black p-4 rounded-xl shadow space-y-2">
      <h3 className="font-bold text-lg">Insights</h3>

      {top && <p>💸 Highest spending: <b>{top[0]}</b></p>}

      <p>📊 Total expenses: ₹{expenses.reduce((s,t)=>s+t.amount,0)}</p>

      <p>📈 Transactions count: {transactions.length}</p>

      {/* 🔥 Monthly Comparison */}
      {months.length > 1 && (
        <p>
          📅 Monthly comparison:{" "}
          <b className={difference > 0 ? "text-red-500" : "text-green-500"}>
            {difference > 0 ? "+" : ""}₹{difference}
          </b>
        </p>
      )}

      {/* 🔥 Insight message */}
      {months.length > 1 && (
        <p>
          {difference > 0
            ? "📈 You spent more than last month"
            : "📉 You reduced spending compared to last month"}
        </p>
      )}
    </div>
  );
};

export default Insights;