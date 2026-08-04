import { useEffect, useState } from "react";

import {
  FaCapsules,
  FaBoxes,
  FaExclamationTriangle,
  FaCalendarTimes,
  FaMoneyBillWave,
} from "react-icons/fa";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";

import { Bar, Pie, Line } from "react-chartjs-2";

import API from "../api/medicineApi";
import BillAPI from "../api/billApi";

import type { Medicine } from "../types/medicine";
import type { Bill } from "../types/bill";
import type { Purchase } from "../types/purchase";
import PurchaseAPI from "../api/purchaseApi";
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
);
function Dashboard() {
  const [medicines, setMedicines] = useState<Medicine[]>([]);
  const [bills, setBills] = useState<Bill[]>([]);
  const [search, setSearch] = useState("");
  const [purchases, setPurchases] = useState<Purchase[]>([]);
    const fetchMedicines = async () => {
    try {
      const res = await API.get("/medicines");

      if (res.data.success) {
        setMedicines(res.data.data);
      }
    } catch (err) {
      console.log(err);
    }
  };

  const fetchBills = async () => {
    try {
      const res = await BillAPI.get("/bills");

      if (res.data.success) {
        setBills(res.data.data);
      }
    } catch (err) {
      console.log(err);
    }
  };
  const fetchPurchases = async () => {
  try {
    const response = await PurchaseAPI.get("/purchases");

    if (response.data.success) {
      setPurchases(response.data.data);
    }
  } catch (error) {
    console.error("Failed to fetch purchases:", error);
  }
};

  useEffect(() => {
  fetchMedicines();
  fetchBills();
  fetchPurchases();
}, []);
    // ===============================
  // Dashboard Statistics
  // ===============================

  const totalMedicines = medicines.length;

  const totalStock = medicines.reduce(
    (sum, medicine) => sum + medicine.stock,
    0
  );

  const lowStockMedicines = medicines.filter(
    (medicine) =>
      medicine.stock > 5 &&
      medicine.stock <= 20
  );

  const criticalStockMedicines = medicines.filter(
    (medicine) =>
      medicine.stock > 0 &&
      medicine.stock <= 5
  );

  const outOfStockMedicines = medicines.filter(
    (medicine) => medicine.stock === 0
  );

  const expiredMedicines = medicines.filter(
    (medicine) =>
      new Date(medicine.expiry) < new Date()
  );

  const expiringMedicines = medicines.filter(
    (medicine) => {
      const today = new Date();

      const expiry = new Date(
        medicine.expiry
      );

      const diff =
        expiry.getTime() -
        today.getTime();

      const days = Math.ceil(
        diff /
          (1000 * 60 * 60 * 24)
      );

      return days >= 0 && days <= 90;
    }
  );

  const totalSales = bills.reduce(
    (sum, bill: any) =>
      sum + Number(bill.total || 0),
    0
  );

  const totalPurchase = medicines.reduce(
    (sum, medicine) =>
      sum +
      medicine.purchasePrice *
        medicine.stock,
    0
  );

  const totalSelling = medicines.reduce(
    (sum, medicine) =>
      sum +
      medicine.sellingPrice *
        medicine.stock,
    0
  );

  const estimatedProfit =
    totalSelling - totalPurchase;

  const totalCustomers = new Set(
    bills.map(
      (bill: any) => bill.customerPhone
    )
  ).size;

  const today = new Date().toDateString();
const todaySales = bills
  .filter(
    (bill: any) =>
      new Date(
        bill.billDate
      ).toDateString() === today
  )
  .reduce(
    (sum: number, bill: any) =>
      sum + Number(bill.total),
    0
  );

  

  const profitPercentage =
    totalPurchase > 0
      ? (
          (estimatedProfit /
            totalPurchase) *
          100
        ).toFixed(2)
      : "0";

  const filteredMedicines =
    medicines.filter(
      (medicine) =>
        medicine.name
          .toLowerCase()
          .includes(
            search.toLowerCase()
          ) ||
        medicine.company
          .toLowerCase()
          .includes(
            search.toLowerCase()
          )
    );
      // ===============================
  // Medicine Sales Analysis
  // ===============================

  const medicineSales: Record<string, number> = {};

  bills.forEach((bill: any) => {
    if (!bill.items) return;

    bill.items.forEach((item: any) => {
      medicineSales[item.medicineName] =
        (medicineSales[item.medicineName] || 0) +
        item.quantity;
    });
  });

  const topMedicines = Object.entries(medicineSales)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);

  const fastMovingMedicines =
    topMedicines.filter(([, qty]) => qty >= 10);

  const slowMovingMedicines =
    topMedicines.filter(([, qty]) => qty < 10);

  const medicineChartData = {
    labels: topMedicines.map((m) => m[0]),

    datasets: [
      {
        label: "Quantity Sold",

        data: topMedicines.map((m) => m[1]),

        backgroundColor: [
          "#3B82F6",
          "#22C55E",
          "#F97316",
          "#A855F7",
          "#EF4444",
        ],
      },
    ],
  };

  // ===============================
  // Stock Distribution Chart
  // ===============================

  const stockChartData = {
    labels: [
      "Available",
      "Low Stock",
      "Critical",
      "Out Of Stock",
    ],

    datasets: [
      {
        data: [
          medicines.filter((m) => m.stock > 20).length,
          lowStockMedicines.length,
          criticalStockMedicines.length,
          outOfStockMedicines.length,
        ],

        backgroundColor: [
          "#22C55E",
          "#FACC15",
          "#F97316",
          "#EF4444",
        ],

        borderWidth: 1,
      },
    ],
  };

  // ===============================
  // Expiry Chart
  // ===============================

  const expiryChartData = {
    labels: [
      "Safe",
      "Expiring",
      "Expired",
    ],

    datasets: [
      {
        data: [
          medicines.length -
            expiringMedicines.length -
            expiredMedicines.length,

          expiringMedicines.length,

          expiredMedicines.length,
        ],

        backgroundColor: [
          "#22C55E",
          "#F97316",
          "#EF4444",
        ],

        borderWidth: 1,
      },
    ],
  };

  // ===============================
  // Recent Bills
  // ===============================

  const recentBills = [...bills]
    .sort(
      (a: any, b: any) =>
        new Date(
          b.billDate || b.date
        ).getTime() -
        new Date(
          a.billDate || a.date
        ).getTime()
    )
    .slice(0, 5);

  // ===============================
  // Top Customers
  // ===============================

  const customerPurchase: Record<string, number> = {};

  bills.forEach((bill: any) => {
    const name =
      bill.customerName || "Unknown";

    customerPurchase[name] =
      (customerPurchase[name] || 0) +
      Number(bill.total || 0);
  });

  const topCustomers = Object.entries(
    customerPurchase
  )
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);
      // ===============================
  // Monthly Sales
  // ===============================

  const monthlySales = Array(12).fill(0);

bills.forEach((bill: any) => {

  const date = new Date(
    bill.billDate
  );

  monthlySales[date.getMonth()] +=
    Number(bill.total);

});

  const monthlySalesData = {
    labels: [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
    ],

    datasets: [
      {
        label: "Sales (₹)",

        data: monthlySales,

        borderColor: "#3B82F6",

        backgroundColor:
          "rgba(59,130,246,0.20)",

        fill: true,

        tension: 0.4,
      },
    ],
  };

  // ===============================
// Sales vs Purchases
// ===============================

const totalPurchases = purchases.reduce(
  (sum: number, purchase: Purchase) =>
    sum + Number(purchase.total || 0),
  0
);

const comparisonChartData = {
  labels: [
    "Sales",
    "Purchases",
  ],

  datasets: [
    {
      label: "Amount (₹)",

      data: [
        totalSales,
        totalPurchases,
      ],

      backgroundColor: [
        "#22C55E",
        "#F97316",
      ],
    },
  ],
};
  // ===============================
  // Dashboard Cards
  // ===============================

  const cards = [
    {
      title: "Total Medicines",
      value: totalMedicines,
      icon: <FaCapsules />,
      color: "bg-blue-500",
    },
    {
      title: "Total Stock",
      value: totalStock,
      icon: <FaBoxes />,
      color: "bg-green-500",
    },
    {
      title: "Low Stock",
      value: lowStockMedicines.length,
      icon: <FaExclamationTriangle />,
      color: "bg-yellow-500",
    },
    {
      title: "Expired",
      value: expiredMedicines.length,
      icon: <FaCalendarTimes />,
      color: "bg-red-500",
    },
    {
      title: "Sales",
      value: `₹${totalSales.toFixed(2)}`,
      icon: <FaMoneyBillWave />,
      color: "bg-emerald-500",
    },
    {
      title: "Estimated Profit",
      value: `₹${estimatedProfit.toFixed(2)}`,
      icon: <FaMoneyBillWave />,
      color: "bg-purple-500",
    },
  ];
    return (
    <div className="space-y-6">

      {/* Search */}

      <input
        type="text"
        placeholder="Search medicines..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="
          w-full
          p-3
          border
          rounded-xl
          dark:bg-gray-800
          dark:text-white
        "
      />

      {/* Search Results */}

      <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-6">

        <h2 className="text-xl font-bold mb-4 dark:text-white">
          Search Results
        </h2>

        {filteredMedicines.length === 0 ? (

          <p className="text-gray-500 dark:text-gray-300">
            No medicines found.
          </p>

        ) : (

          filteredMedicines.map((medicine) => (

            <div
              key={medicine.id}
              className="flex justify-between border-b py-3"
            >

              <span className="dark:text-white">
                {medicine.name}
              </span>

              <span className="dark:text-gray-300">
                Stock : {medicine.stock}
              </span>

            </div>

          ))

        )}

      </div>

      {/* Alerts */}

      {expiringMedicines.length > 0 && (

        <div className="bg-orange-100 border border-orange-400 text-orange-700 p-4 rounded-xl">

          ⚠ {expiringMedicines.length} medicines are expiring within 90 days.

        </div>

      )}

      {expiredMedicines.length > 0 && (

        <div className="bg-red-100 border border-red-400 text-red-700 p-4 rounded-xl">

          🚨 {expiredMedicines.length} medicines are already expired.

        </div>

      )}

      {criticalStockMedicines.length > 0 && (

        <div className="bg-red-100 border border-red-400 text-red-700 p-4 rounded-xl">

          ⚠ {criticalStockMedicines.length} medicines are critically low in stock.

        </div>

      )}
            {/* Dashboard Cards */}

      <div
        className="
          grid
          grid-cols-1
          md:grid-cols-2
          xl:grid-cols-3
          gap-6
        "
      >
        {cards.map((card, index) => (
          <div
            key={index}
            className="
              bg-white
              dark:bg-gray-800
              rounded-2xl
              shadow-lg
              p-6
              hover:shadow-xl
              transition
            "
          >
            <div className="flex justify-between items-center">

              <div>

                <p className="text-gray-500 dark:text-gray-300">
                  {card.title}
                </p>

                <h2 className="text-3xl font-bold mt-2 dark:text-white">
                  {card.value}
                </h2>

              </div>

              <div
                className={`
                  ${card.color}
                  w-16
                  h-16
                  rounded-full
                  flex
                  items-center
                  justify-center
                  text-white
                  text-3xl
                `}
              >
                {card.icon}
              </div>

            </div>

          </div>
        ))}
      </div>

      {/* Top Selling Medicines */}

      <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-6">

        <h2 className="text-2xl font-bold mb-6 dark:text-white">
          🥇 Top Selling Medicines
        </h2>

        {topMedicines.length === 0 ? (

          <p className="text-gray-500 dark:text-gray-300">
            No sales available.
          </p>

        ) : (

          <div className="h-80">

            <Bar
              data={medicineChartData}
              options={{
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                  legend: {
                    display: false,
                  },
                },
              }}
            />

          </div>

        )}

      </div>
            {/* Stock & Expiry Charts */}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* Stock Distribution */}

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-6">

          <h2 className="text-xl font-bold mb-6 dark:text-white">
            📦 Stock Distribution
          </h2>

          <div className="h-80">

            <Pie
              data={stockChartData}
              options={{
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                  legend: {
                    position: "bottom",
                  },
                },
              }}
            />

          </div>

        </div>

        {/* Expiry Analysis */}

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-6">

          <h2 className="text-xl font-bold mb-6 dark:text-white">
            📅 Expiry Analysis
          </h2>

          <div className="h-80">

            <Pie
              data={expiryChartData}
              options={{
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                  legend: {
                    position: "bottom",
                  },
                },
              }}
            />

          </div>

        </div>

      </div>

      {/* Fast & Slow Moving Medicines */}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* Fast Moving */}

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-6">

          <h2 className="text-xl font-bold text-green-600 mb-5">
            🔥 Fast Moving Medicines
          </h2>

          {fastMovingMedicines.length === 0 ? (

            <p className="text-gray-500 dark:text-gray-300">
              No fast moving medicines.
            </p>

          ) : (

            fastMovingMedicines.map(([name, qty]) => (

              <div
                key={name}
                className="flex justify-between border-b py-3"
              >

                <span className="dark:text-white">
                  {name}
                </span>

                <span className="font-bold text-green-600">
                  {qty} Sold
                </span>

              </div>

            ))

          )}

        </div>

        {/* Slow Moving */}

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-6">

          <h2 className="text-xl font-bold text-orange-600 mb-5">
            🐢 Slow Moving Medicines
          </h2>

          {slowMovingMedicines.length === 0 ? (

            <p className="text-gray-500 dark:text-gray-300">
              No slow moving medicines.
            </p>

          ) : (

            slowMovingMedicines.map(([name, qty]) => (

              <div
                key={name}
                className="flex justify-between border-b py-3"
              >

                <span className="dark:text-white">
                  {name}
                </span>

                <span className="font-bold text-orange-600">
                  {qty} Sold
                </span>

              </div>

            ))

          )}

        </div>

      </div>
            {/* ===================== Business Overview ===================== */}

      <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-6">

        <h2 className="text-2xl font-bold mb-6 dark:text-white">
          📊 Business Overview
        </h2>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">

          <div>
            <p className="text-gray-500">Total Customers</p>
            <h3 className="text-3xl font-bold dark:text-white">
              {totalCustomers}
            </h3>
          </div>

          <div>
            <p className="text-gray-500">Today's Sales</p>
            <h3 className="text-3xl font-bold text-green-600">
              ₹{todaySales.toFixed(2)}
            </h3>
          </div>

          <div>
            <p className="text-gray-500">Total Purchase Value</p>
            <h3 className="text-3xl font-bold text-blue-600">
              ₹{totalPurchase.toFixed(2)}
            </h3>
          </div>

          <div>
            <p className="text-gray-500">Estimated Profit</p>
            <h3 className="text-3xl font-bold text-purple-600">
              ₹{estimatedProfit.toFixed(2)}
            </h3>

            <p className="text-sm text-gray-500 mt-2">
              {profitPercentage}% Margin
            </p>
          </div>

        </div>

      </div>

      {/* ===================== Recent Activities ===================== */}

      <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-6">

        <h2 className="text-2xl font-bold mb-6 dark:text-white">
          🧾 Recent Activities
        </h2>

        {recentBills.length === 0 ? (

          <p className="text-gray-500 dark:text-gray-300">
            No recent bills found.
          </p>

        ) : (

          recentBills.map((bill: any) => (

            <div
              key={bill.id}
              className="flex justify-between items-center border-b py-4"
            >

              <div>

                <h3 className="font-semibold dark:text-white">
                  {bill.customerName}
                </h3>

                <p className="text-sm text-gray-500">
                  {bill.customerPhone}
                </p>

              </div>

              <div className="text-right">

                <h3 className="font-bold text-green-600">
                  ₹{bill.total}
                </h3>

                <p className="text-sm text-gray-500">
  {new Date(
    bill.billDate
  ).toLocaleString()}
</p>
              </div>

            </div>

          ))

        )}

      </div>

      {/* ===================== Top Customers ===================== */}

      <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-6">

        <h2 className="text-2xl font-bold mb-6 dark:text-white">
          👥 Top Customers
        </h2>

        {topCustomers.length === 0 ? (

          <p className="text-gray-500 dark:text-gray-300">
            No customer data available.
          </p>

        ) : (

          topCustomers.map(([name, amount]) => (

            <div
              key={name}
              className="flex justify-between items-center border-b py-4"
            >

              <span className="font-medium dark:text-white">
                {name}
              </span>

              <span className="font-bold text-green-600">
                ₹{Number(amount).toFixed(2)}
              </span>

            </div>

          ))

        )}

      </div>
      {/* ===================== Monthly Sales Analysis ===================== */}

<div className="bg-white dark:bg-gray-800 rounded-xl shadow p-6">

  <h2 className="text-2xl font-bold mb-6 dark:text-white">
    📈 Monthly Sales Analysis
  </h2>

  <div className="h-80">

    <Line
      data={monthlySalesData}
      options={{
        responsive: true,
        maintainAspectRatio: false,
      }}
    />

  </div>

</div>
{/* ===================== Sales vs Purchases ===================== */}

<div className="bg-white dark:bg-gray-800 rounded-xl shadow p-6">

  <h2 className="text-2xl font-bold mb-6 dark:text-white">
    💰 Sales vs Purchases
  </h2>

  <div className="h-80">

    <Bar
      data={comparisonChartData}
      options={{
        responsive: true,
        maintainAspectRatio: false,
      }}
    />

  </div>

</div>
            {/* Stock Status Table */}

      <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-6">

        <h2 className="text-2xl font-bold mb-6 dark:text-white">
          📦 Current Stock Status
        </h2>

        <div className="overflow-x-auto">

          <table className="w-full">

            <thead>

              <tr className="border-b">

                <th className="text-left py-3">Medicine</th>
                <th className="text-left py-3">Company</th>
                <th className="text-center py-3">Stock</th>
                <th className="text-center py-3">Status</th>

              </tr>

            </thead>

            <tbody>

              {medicines
                .slice()
                .sort((a, b) => a.stock - b.stock)
                .slice(0, 10)
                .map((medicine) => (

                  <tr
                    key={medicine.id}
                    className="border-b hover:bg-gray-50 dark:hover:bg-gray-700"
                  >

                    <td className="py-3 dark:text-white">
                      {medicine.name}
                    </td>

                    <td className="py-3">
                      {medicine.company}
                    </td>

                    <td className="text-center py-3">
                      {medicine.stock}
                    </td>

                    <td className="text-center py-3">

                      {medicine.stock === 0 ? (

                        <span className="text-red-600 font-bold">
                          Out of Stock
                        </span>

                      ) : medicine.stock <= 5 ? (

                        <span className="text-orange-600 font-bold">
                          Critical
                        </span>

                      ) : medicine.stock <= 20 ? (

                        <span className="text-yellow-600 font-bold">
                          Low
                        </span>

                      ) : (

                        <span className="text-green-600 font-bold">
                          Available
                        </span>

                      )}

                    </td>

                  </tr>

                ))}
            </tbody>

          </table>

        </div>

      </div>

      {/* Footer */}

      <div className="text-center text-gray-500 dark:text-gray-400 py-4">
        MediFlow ERP Dashboard
      </div>

    </div>
  );
}

export default Dashboard;