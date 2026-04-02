# 💰 Finance Dashboard

An interactive and modern **Finance Dashboard** built using **React + Vite**, designed to visualize financial data through dynamic charts and clean UI.
This project focuses on performance, usability, and scalable frontend architecture.

---

## 📌 Overview

The Finance Dashboard provides a clear and intuitive way to track and analyze financial data.
It includes visual components like line charts and pie charts to represent trends and distributions effectively.

Whether you're analyzing expenses, revenue, or category-wise breakdowns, this dashboard simplifies decision-making with visual insights.

---

## 🚀 Features

* 📊 **Interactive Data Visualization**

  * Line charts for trends
  * Pie charts for category distribution

* ⚡ **High Performance**

  * Powered by Vite for fast builds and hot reload

* 🧩 **Reusable Components**

  * Modular React components for scalability

* 📱 **Responsive Design**

  * Works across desktop and mobile devices

* 🎨 **Clean UI**

  * Simple and user-friendly interface

* 📤 **Export Functionality** *(if implemented)*

  * Export data to CSV or JSON

* 🔍 **Filtering & Grouping** *(if implemented)*

  * Analyze specific datasets easily

---

## 🛠️ Tech Stack

| Technology   | Usage                     |
| ------------ | ------------------------- |
| React        | Frontend UI library       |
| Vite         | Build tool & dev server   |
| Recharts     | Data visualization        |
| Tailwind CSS | Styling (if used)         |
| JavaScript   | Core programming language |

---

## 📂 Project Structure

finance-dashboard/
│
├── public/                  # Static assets
│
├── src/
│   ├── components/          # Reusable components
│   │   ├── LineChartComp.jsx
│   │   ├── PieChartComp.jsx
│   │
│   ├── data/                # Static/mock data
│   │
│   ├── App.jsx              # Main app component
│   ├── main.jsx             # Entry point
│
├── package.json             # Dependencies & scripts
├── vite.config.js           # Vite configuration
└── README.md                # Project documentation

---

## ⚙️ Installation & Setup

Follow these steps to run the project locally:

### 1️⃣ Clone the Repository

git clone <your-repository-link>

cd finance-dashboard

### 2️⃣ Install Dependencies

npm install

### 3️⃣ Run Development Server

npm run dev

### 4️⃣ Open in Browser

http://localhost:5173

---

## 📊 Usage

* View financial trends using the **line chart**
* Analyze category distribution using the **pie chart**
* Modify dataset in `/src/data` to test different scenarios
* Extend components to add new visualizations

---

## 🧹 Troubleshooting

### ❌ EPERM Error (Windows)

Error:

EPERM: operation not permitted, rmdir node_modules/.vite/deps

### ✅ Solutions:

1. Delete `.vite` cache manually:

   * Go to `node_modules/.vite`
   * Delete the folder

2. Reinstall dependencies:

rm -rf node_modules package-lock.json
npm install

(Windows)

rd /s /q node_modules
del package-lock.json
npm install

3. Close background processes:

   * Stop running dev server
   * Close VS Code
   * End Node.js tasks

4. Avoid OneDrive folder:
   Move project to:
   C:\Projects\finance-dashboard

---

## 🌟 Future Enhancements

* 🔐 User authentication (Login/Signup)
* 🌙 Dark mode support
* 🌐 API integration for real-time data
* 📈 Advanced analytics & reports
* 📤 Export reports as PDF
* 🧠 AI-based insights (future scope)

---

## 🧪 Sample Code Snippet

### Line Chart Example

<LineChart data={data}>
  <XAxis dataKey="name" />
  <YAxis />
  <Tooltip />
  <Line type="monotone" dataKey="value" stroke="#6366F1" />
</LineChart>

---

### Pie Chart Example

<PieChart>
  <Pie data={data} dataKey="value" outerRadius={100}>
    {data.map((entry, index) => (
      <Cell key={index} fill={COLORS[index % COLORS.length]} />
    ))}
  </PieChart>

---

## 🤝 Contributing

Contributions are welcome!

Steps:

1. Fork the repository
2. Create a new branch
   git checkout -b feature-name
3. Commit changes
   git commit -m "Added new feature"
4. Push to branch
   git push origin feature-name
5. Open a Pull Request

---

## 📜 License

This project is licensed under the **MIT License**.

---

## 👩‍💻 Author

**Nama Ashwitha**

---

## 💡 Note

This project is ideal for:

* Beginners learning React & charts
* Portfolio projects
* Frontend interview preparation

---

✨ If you like this project, consider giving it a ⭐ on GitHub!
