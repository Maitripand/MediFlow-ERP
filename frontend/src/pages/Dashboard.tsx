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
  Title,
  Tooltip,
  Legend,
} from "chart.js";

import { Line, Bar } from "react-chartjs-2";

import type { Medicine } from "../types/medicine";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend
);

function Dashboard() {
  const [medicines, setMedicines] = useState<Medicine[]>([]);

  useEffect(() => {
  const loadMedicines = () => {
    const savedMedicines =
      localStorage.getItem("medicines");

    if (savedMedicines) {
      setMedicines(
        JSON.parse(savedMedicines)
      );
    }
  };

  loadMedicines();

  const interval = setInterval(
    loadMedicines,
    1000
  );

  return () =>
    clearInterval(interval);
}, []);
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

const criticalStockMedicines =
  medicines.filter(
    (medicine) =>
      medicine.stock > 0 &&
      medicine.stock <= 5
  );

const outOfStockMedicines =
  medicines.filter(
    (medicine) =>
      medicine.stock === 0
  );
 useEffect(() => {
  if (
    criticalStockMedicines.length > 0
  ) {
    const alreadyShown =
      sessionStorage.getItem(
        "criticalAlert"
      );

    if (!alreadyShown) {
      alert(
        `${criticalStockMedicines.length} medicines are critically low in stock.`
      );

      sessionStorage.setItem(
        "criticalAlert",
        "true"
      );
    }
  } else {
    sessionStorage.removeItem(
      "criticalAlert"
    );
  }
}, [criticalStockMedicines.length]);
  const expiryAlert = medicines.filter(
  (medicine) => {
    const today = new Date();
    const expiryDate = new Date(
      medicine.expiry
    );

    const diff =
      expiryDate.getTime() -
      today.getTime();

    const days = Math.ceil(
      diff / (1000 * 60 * 60 * 24)
    );

    return days >= 0 && days <= 90;
  }
).length;
const expiredMedicines = medicines.filter(
  (medicine) =>
    new Date(medicine.expiry) < new Date()
).length;
const lossMedicines =
  medicines.filter(
    (m) =>
      m.sellingPrice <
      m.purchasePrice
  );
  const bills = JSON.parse(
  localStorage.getItem("bills") || "[]"
);


const totalProfit =
  bills.reduce(
    (
      total: number,
      bill: any
    ) => {

      const billProfit =
        bill.items.reduce(
          (
            sum: number,
            item: any
          ) => {

            const medicine =
              medicines.find(
                (m: any) =>
                  m.name ===
                  item.medicineName
              );

            if (!medicine)
              return sum;

            const cost =
              medicine.purchasePrice *
              item.quantity;

            const selling =
              item.price *
              item.quantity;

            return (
              sum +
              (
                selling -
                cost
              )
            );
          },
          0
        );

      return (
        total +
        billProfit
      );
    },
    0
  );
  const cards = [
    {
      title: "Total Medicines",
      value: totalMedicines,
      icon: <FaCapsules />,
    },
    {
      title: "Total Stock",
      value: totalStock,
      icon: <FaBoxes />,
    },
    {
  title: "Low Stock",
  value: lowStockMedicines.length,
  icon: <FaExclamationTriangle />,
},
{
  title: "Critical Stock",
  value:
    criticalStockMedicines.length,
  icon: <FaExclamationTriangle />,
},
{
  title: "Out Of Stock",
  value:
    outOfStockMedicines.length,
  icon: <FaExclamationTriangle />,
},
    {
      title: "Expiry Alert",
      value: expiryAlert,
      icon: <FaCalendarTimes />,
    },
    {
  title: "Expired Medicines",
  value: expiredMedicines,
  icon: <FaCalendarTimes />,
},
{
  title: "Loss Medicines",
  value:
    lossMedicines.length,
  icon:
    <FaExclamationTriangle />,
},
{
  title: "Profit / Loss",
  value: `₹${totalProfit}`,
  icon: <FaMoneyBillWave />,
},
  ];

  const lineData = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],

    datasets: [
      {
        label: "Monthly Sales",
        data: [12000, 18000, 16000, 24000, 28000, 34000],
        borderColor: "#2563eb",
        backgroundColor: "#2563eb",
        tension: 0.4,
      },
    ],
  };

  const barData = {
    labels: medicines.map((m) => m.name),

    datasets: [
      {
        label: "Current Stock",
        data: medicines.map((m) => m.stock),
        backgroundColor: "#2563eb",
      },
    ],
  };
  return (
    <div className="space-y-6">

      <h1 className="text-3xl font-bold">
        MediFlow ERP Dashboard
      </h1>
      {
  criticalStockMedicines.length > 0 && (
    <div className="bg-red-100 border border-red-400 text-red-700 p-4 rounded-lg">
      ⚠ {criticalStockMedicines.length} medicines are critically low in stock.
    </div>
  )
}

      {/* Dashboard Cards */}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">

        {cards.map((card, index) => (

          <div
            key={index}
            className="bg-white rounded-xl shadow p-6"
          >

            <div className="text-4xl text-blue-600">
              {card.icon}
            </div>

            <h2 className="mt-4 text-gray-500">
              {card.title}
            </h2>

            <p
  className={`text-3xl font-bold mt-2 ${
    card.title ===
    "Profit / Loss"
      ? totalProfit >= 0
        ? "text-green-600"
        : "text-red-600"
      : ""
  }`}
>
  {card.value}
</p>
          </div>

        ))}

      </div>



      {/* Charts */}

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

        <div className="bg-white rounded-xl shadow p-6">

          <h2 className="text-xl font-bold mb-4">
            Monthly Sales
          </h2>

          <Line data={lineData} />

        </div>



        <div className="bg-white rounded-xl shadow p-6">

          <h2 className="text-xl font-bold mb-4">
            Medicine Stock
          </h2>

          <Bar data={barData} />

        </div>

      </div>



      {/* Low Stock */}

      {/* Low Stock */}

<div className="bg-white rounded-xl shadow p-6">

  <h2 className="text-xl font-bold mb-4 text-yellow-600">
    Low Stock Medicines
  </h2>

  {lowStockMedicines.length === 0 ? (

    <p className="text-green-600">
      No low stock medicines.
    </p>

  ) : (

    lowStockMedicines.map((medicine) => (

      <div
        key={medicine.id}
        className="flex justify-between border-b py-3"
      >
        <span>
          {medicine.name}
        </span>

        <span className="font-semibold text-yellow-600">
          {medicine.stock}
        </span>

      </div>

    ))

  )}

</div>


{/* Critical Stock */}

<div className="bg-white rounded-xl shadow p-6">

  <h2 className="text-xl font-bold mb-4 text-red-600">
    Critical Stock Medicines
  </h2>

  {criticalStockMedicines.length === 0 ? (

    <p className="text-green-600">
      No critical stock medicines.
    </p>

  ) : (

    criticalStockMedicines.map((medicine) => (

      <div
        key={medicine.id}
        className="flex justify-between border-b py-3"
      >
        <span>
          {medicine.name}
        </span>

        <span className="font-bold text-red-600">
          {medicine.stock}
        </span>

      </div>

    ))

  )}

</div>


{/* Out Of Stock */}


<div className="bg-white rounded-xl shadow p-6">

  <h2 className="text-xl font-bold mb-4 text-gray-700">
    Out Of Stock Medicines
  </h2>

  {outOfStockMedicines.length === 0 ? (

    <p className="text-green-600">
      No medicines are out of stock.
    </p>

  ) : (

    outOfStockMedicines.map((medicine) => (

      <div
        key={medicine.id}
        className="flex justify-between border-b py-3"
      >
        <span>
          {medicine.name}
        </span>

        <span className="font-bold text-red-700">
          Out Of Stock
        </span>

      </div>

    ))

  )}

</div>




      {/* Expiring Medicines */}

      <div className="bg-white rounded-xl shadow p-6">

        <h2 className="text-xl font-bold mb-4">
          Expiring Medicines
        </h2>

        {

          medicines.filter(medicine => {

            const today = new Date();

            const expiry = new Date(medicine.expiry);

            const diff = expiry.getTime() - today.getTime();

            const days = Math.ceil(
              diff / (1000 * 60 * 60 * 24)
            );

            return days <= 90;

          }).length === 0

          ?

          <p className="text-green-600">
            No medicines expiring soon.
          </p>

          :

          medicines
            .filter(medicine => {

              const today = new Date();

              const expiry = new Date(medicine.expiry);

              const diff =
                expiry.getTime() - today.getTime();

              const days = Math.ceil(
                diff / (1000 * 60 * 60 * 24)
              );

              return days <= 90;

            })

            .map(medicine => (

              <div
                key={medicine.id}
                className="flex justify-between border-b py-3"
              >

                <span>

                  {medicine.name}

                </span>

                <span className="text-orange-600 font-semibold">

                  {medicine.expiry}

                </span>

              </div>

            ))

        }

      </div>

    </div>

  );

}

export default Dashboard;

