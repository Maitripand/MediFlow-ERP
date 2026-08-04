// import { useEffect, useState } from "react";

// import {
//   FaCapsules,
//   FaBoxes,
//   FaExclamationTriangle,
//   FaCalendarTimes,
//   FaMoneyBillWave,
// } from "react-icons/fa";

// import {
//   Chart as ChartJS,
//   CategoryScale,
//   LinearScale,
//   PointElement,
//   LineElement,
//   BarElement,
//   ArcElement,
//   Title,
//   Tooltip,
//   Legend,
//   Filler,
// } from "chart.js";


// import { Bar,
//   Pie,
//   Line,} from "react-chartjs-2";

// import type { Medicine } from "../types/medicine";
// import type { Bill, BillItem } from "../types/bill";
// import type { Purchase } from "../types/purchase";
// import API from "../api/medicineApi";
// ChartJS.register(
//   CategoryScale,
//   LinearScale,
//   PointElement,
//   LineElement,
//   BarElement,
//    ArcElement,
//   Title,
//   Tooltip,
//   Legend,
//   Filler
// );

// function Dashboard() {
//   const [medicines, setMedicines] = useState<Medicine[]>([]);
// const [search, setSearch] =
//   useState("");
//   useEffect(() => {
//   const loadMedicines = () => {
//     const fetchMedicines = async () => {
//   try {
//     const res = await API.get("/medicines");

//     if (res.data.success) {
//       setMedicines(res.data.data);
//     }
//   } catch (error) {
//     console.error(error);
//   }
// };

// useEffect(() => {
//   fetchMedicines();
// }, []);
//   };

//   loadMedicines();

//   const interval = setInterval(
//     loadMedicines,
//     1000
//   );
//     const savedBills =
//     localStorage.getItem(
//       "bills"
//     );

//   if (savedBills) {

//     setBills(
//       JSON.parse(
//         savedBills
//       )
//     );

//   }


//   return () =>
//     clearInterval(interval);
// }, []);
// const [bills, setBills] =
//   useState<Bill[]>([]);
//   const totalMedicines = medicines.length;

//   const totalStock = medicines.reduce(
//     (sum, medicine) => sum + medicine.stock,
//     0
//   );
//   const lowStockMedicines = medicines.filter(
//   (medicine) =>
//     medicine.stock > 5 &&
//     medicine.stock <= 20
// );

// const criticalStockMedicines =
//   medicines.filter(
//     (medicine) =>
//       medicine.stock > 0 &&
//       medicine.stock <= 5
//   );

// const outOfStockMedicines =
//   medicines.filter(
//     (medicine) =>
//       medicine.stock === 0
//   );
  
//   const expiringMedicines =
//   medicines.filter(
//     (medicine: Medicine) => {

//       const today =
//         new Date();

//       const expiry =
//         new Date(
//           medicine.expiry
//         );

//       const diff =
//         expiry.getTime() -
//         today.getTime();

//       const days =
//         Math.ceil(
//           diff /
//           (1000 *
//             60 *
//             60 *
//             24)
//         );
//       return (
//         days >= 0 &&
//         days <= 90
//       );
//     }
//   );
//   const expiringMedicinesCount =
//   expiringMedicines.length;
//  useEffect(() => {
//   if (
//     criticalStockMedicines.length > 0
//   ) {
//     const alreadyShown =
//       sessionStorage.getItem(
//         "criticalAlert"
//       );

//     if (!alreadyShown) {
//       alert(
//         `${criticalStockMedicines.length} medicines are critically low in stock.`
//       );

//       sessionStorage.setItem(
//         "criticalAlert",
//         "true"
//       );
//     }
//   } else {
//     sessionStorage.removeItem(
//       "criticalAlert"
//     );
//   }
// }, [criticalStockMedicines.length]);
// const expiryAlert = medicines.filter(
//   (medicine) => {
//     const today = new Date();

//     const expiryDate = new Date(
//       medicine.expiry
//     );

//     const diff =
//       expiryDate.getTime() -
//       today.getTime();

//     const days = Math.ceil(
//       diff /
//         (1000 * 60 * 60 * 24)
//     );

//     return (
//       days >= 0 &&
//       days <= 90
//     );
//   }
// ).length;
// const purchases: Purchase[] = JSON.parse(
//   localStorage.getItem("purchases") || "[]"
// );

// const totalPurchases =
//   purchases.reduce(
//     (sum: number, purchase: any) =>
//       sum + purchase.total,
//     0
//   );
// const totalSales =
//   bills.reduce(
//     (
//       sum: number,
//       bill: Bill
//     ) =>
//       sum +
//       bill.grandTotal,
//     0
//   );
//   const totalPurchase = medicines.reduce(
//   (sum, medicine) =>
//     sum +
//     medicine.purchasePrice *
//       medicine.stock,
//   0
// );

// const totalSelling =
//   medicines.reduce(
//     (sum, medicine) =>
//       sum +
//       medicine.sellingPrice *
//         medicine.stock,
//     0
//   );

// const estimatedProfit =
//   totalSelling -
//   totalPurchase;

// const profitPercentage =
//   totalPurchase > 0
//     ? (
//         (estimatedProfit /
//           totalPurchase) *
//         100
//       ).toFixed(2)
//     : 0;
//     const profitChartData = {
//   labels: [
//     "Purchase",
//     "Selling",
//     "Profit",
//   ],

//   datasets: [
//     {
//       label: "Amount ₹",

//       data: [
//   totalPurchase,
//   totalSelling,
//   estimatedProfit,
// ],
//       backgroundColor: [
//         "#ef4444",
//         "#3b82f6",
//         "#22c55e",
//       ],
//     },
//   ],
// };
// <div
//   className="
//     bg-white
//     dark:bg-gray-800
//     rounded-xl
//     shadow
//     p-6
//     mt-6
//   "
// >
//   <h2
//     className="
//       text-xl
//       font-bold
//       mb-4
//       dark:text-white
//     "
//   >
//     Profit Analysis
//   </h2>

//   <div className="h-75">
//     <Bar
//       data={profitChartData}
//       options={{
//         responsive: true,
//         maintainAspectRatio:
//           false,
//       }}
//     />
//   </div>

//   <p
//     className="
//       mt-4
//       text-lg
//       font-bold
//       text-green-600
//     "
//   >
//     Profit Percentage :
//     {profitPercentage}%
//   </p>
// </div>
// const comparisonChartData = {
//   labels: [
//     "Sales",
//     "Purchases",
//   ],

//   datasets: [
//     {
//       label: "Amount (₹)",
//       data: [
//         totalSales,
//         totalPurchases,
//       ],
//       backgroundColor: [
//         "#22c55e",
//         "#f97316",
//       ],
//     },
//   ],
// };
// const expiredMedicines = medicines.filter(
//   (medicine) =>
//     new Date(medicine.expiry) < new Date()
// ).length;
// useEffect(() => {
//   if (expiryAlert > 0) {
//     const shown =
//       sessionStorage.getItem(
//         "expiryWarning"
//       );

//     if (!shown) {
//       alert(
//         `${expiryAlert} medicines will expire within 90 days.`
//       );

//       sessionStorage.setItem(
//         "expiryWarning",
//         "true"
//       );
//     }
//   } else {
//     sessionStorage.removeItem(
//       "expiryWarning"
//     );
//   }
// }, [expiryAlert]);

// useEffect(() => {
//   if (expiredMedicines > 0) {
//     const shown =
//       sessionStorage.getItem(
//         "expiredWarning"
//       );

//     if (!shown) {
//       alert(
//         `${expiredMedicines} medicines are already expired!`
//       );

//       sessionStorage.setItem(
//         "expiredWarning",
//         "true"
//       );
//     }
//   } else {
//     sessionStorage.removeItem(
//       "expiredWarning"
//     );
//   }
// }, [expiredMedicines]);
 
// const lossMedicines = bills.flatMap((bill) =>
//   bill.items.flatMap((item) => {
//     const medicine = medicines.find(
//       (m) => m.name === item.medicineName
//     );

//     if (!medicine) {
//       return [];
//     }

//     const loss =
//       (medicine.purchasePrice - item.price) *
//       item.quantity;

//     if (loss <= 0) {
//       return [];
//     }

//     return [
//       {
//         id: medicine.id,
//         name: medicine.name,
//         purchasePrice: medicine.purchasePrice,
//         sellingPrice: item.price,
//         quantity: item.quantity,
//         loss,
//       },
//     ];
//   })
// );
//   const stockChartData = {
//   labels: [
//     "Available",
//     "Low Stock",
//     "Out Of Stock",
//   ],

//   datasets: [
//     {
//       data: [

//         medicines.filter(
//           m => m.stock > 20
//         ).length,

//         lowStockMedicines.length,

//         outOfStockMedicines.length,

//       ],
//       backgroundColor: [
//         "#22c55e",
//         "#facc15",
//         "#ef4444",
//       ],
//     },
//   ],
// };
// const expiryChartData = {
//   labels: [
//     "Safe",
//     "Expiring",
//     "Expired",
//   ],

//   datasets: [
//     {
//       data: [

//         medicines.length
//         -
//         expiringMedicinesCount
//         -
//         expiredMedicines,

//         expiringMedicinesCount,

//         expiredMedicines,

//       ],
//         backgroundColor: [
//         "#22c55e",
//         "#f97316",
//         "#ef4444",
//       ],
//     },
//   ],
// };



// const totalProfit =
//   bills.reduce(
//     (
//       total: number,
//       bill: Bill
//     ) => {

//       const billProfit =
//         bill.items.reduce(
//           (
//             sum: number,
//            item: BillItem
//           ) => {

//             const medicine =
//               medicines.find(
//                 (m: Medicine) =>
//                   m.name ===
//                   item.medicineName
//               );

//             if (!medicine)
//               return sum;

//             const cost =
//               medicine.purchasePrice *
//               item.quantity;

//             const selling =
//               item.price *
//               item.quantity;

//             return (
//               sum +
//               (
//                 selling -
//                 cost
//               )
//             );
//           },
//           0
//         );

//       return (
//         total +
//         billProfit
//       );
//     },
//     0
//   );
  
// const totalCustomers =
//   new Set(
//     bills.map(
//       (bill) =>
//         bill.customerPhone
//     )
//   ).size;
//   const today =
//   new Date()
//     .toDateString();

// const todaySales =
//   bills
//     .filter(
//       (bill) =>
//         new Date(
//           bill.date
//         ).toDateString()
//         === today
//     )
//     .reduce(
//       (
//         sum,
//         bill
//       ) =>
//         sum +
//         bill.grandTotal,
//       0
//     );

//     const customerPurchase: Record<string, number> = {};

// bills.forEach((bill) => {
//   customerPurchase[bill.customerName] =
//     (customerPurchase[bill.customerName] || 0) +
//     bill.grandTotal;
// });

// const topCustomers = Object.entries(customerPurchase)
//   .sort((a, b) => b[1] - a[1])
//   .slice(0, 5);
//     const filteredMedicines =
//   medicines.filter(
//     (medicine) =>
//       medicine.name
//         .toLowerCase()
//         .includes(
//           search.toLowerCase()
//         ) ||
//       medicine.company
//         .toLowerCase()
//         .includes(
//           search.toLowerCase()
//         )
//   );
//   const supplierPurchase: Record<string, number> = {};

// purchases.forEach((purchase) => {
//   supplierPurchase[purchase.supplierName] =
//     (supplierPurchase[purchase.supplierName] || 0) +
//     purchase.total;
// });

// const topSuppliers = Object.entries(supplierPurchase)
//   .sort((a, b) => b[1] - a[1])
//   .slice(0, 5);
// const cards = [
//   {
//     title: "Total Medicines",
//     value: totalMedicines,
//     icon: <FaCapsules />,
//     color: "bg-blue-500",
//   },
//   {
//     title: "Total Stock",
//     value: totalStock,
//     icon: <FaBoxes />,
//     color: "bg-green-500",
//   },
//   {
//     title: "Low Stock",
//     value: lowStockMedicines.length,
//     icon: <FaExclamationTriangle />,
//     color: "bg-yellow-500",
//   },
//   {
//     title: "Expired Medicines",
//     value: expiredMedicines,
//     icon: <FaCalendarTimes />,
//     color: "bg-red-500",
//   },
//   {
//   title: "Profit / Loss",
//   value: `₹${totalProfit}`,
//   icon: <FaMoneyBillWave />,
//   color: "bg-purple-500",
// },
// {
//   title: "Expiry Alert",
//   value: expiryAlert,
//   icon: <FaCalendarTimes />,
//   color: "bg-orange-500",
// },
// {
//   title: "Loss Medicines",
//   value: lossMedicines.length,
//   icon: <FaExclamationTriangle />,
//   color: "bg-red-600",
// },
// {
//   title: "Total Customers",
//   value: totalCustomers,
//   icon: <FaCapsules />,
//   color: "bg-cyan-500",
// },
// {
//   title: "Today's Sales",
//   value: `₹${todaySales}`,
//   icon: <FaMoneyBillWave />,
//   color: "bg-emerald-500",
// },
// ];
// <div className="mt-6 bg-white dark:bg-gray-800 rounded-xl shadow p-6">

//   <h2 className="text-xl font-bold mb-4 dark:text-white">
//     Expiry Notifications
//   </h2>

//   {medicines
//     .filter((medicine) => {
//       const expiryDate =
//         new Date(medicine.expiry);

//       const today =
//         new Date();
// const days =
//     Math.ceil(
//       (
//         expiryDate.getTime() -
//         today.getTime()
//       ) /
//         (1000 *
//           60 *
//           60 *
//           24)
//     );

//       <span
//   className="
//     text-orange-500
//     font-bold
//   "
// >
//   {days < 0
//     ? "Expired"
//     : `${days} days left`}
// </span>

//       return days <= 90;
//     })
//     .map((medicine) => (
//       <div
//         key={medicine.id}
//         className="
//           flex
//           justify-between
//           border-b
//           py-3
//         "
//       >
//         <span className="dark:text-white">
//           {medicine.name}
//         </span>

//         <span className="text-orange-500 font-bold">
//           {medicine.expiry}
//         </span>
//       </div>
//     ))}
// </div>

// const monthlySales = Array(12).fill(0);

// bills.forEach((bill: Bill) => {
//   const billDate = new Date(bill.date);

//   const month =
//     billDate.getMonth();

//   monthlySales[month] +=
//     bill.grandTotal;
// });
  
//   const monthlyProfit =
//   Array(12).fill(0);

// bills.forEach((bill) => {
//   const month =
//     new Date(
//       bill.date
//     ).getMonth();

//   let billProfit = 0;

//   bill.items.forEach(
//     (item) => {
//       const medicine =
//         medicines.find(
//           (m) =>
//             m.name ===
//             item.medicineName
//         );

//       if (medicine) {
//         billProfit +=
//           (
//             item.price -
//             medicine.purchasePrice
//           ) *
//           item.quantity;
//       }
//     }
//   );

//   monthlyProfit[
//     month
//   ] += billProfit;
// });
// const profitTrendData = {
//   labels: [
//     "Jan",
//     "Feb",
//     "Mar",
//     "Apr",
//     "May",
//     "Jun",
//     "Jul",
//     "Aug",
//     "Sep",
//     "Oct",
//     "Nov",
//     "Dec",
//   ],

//   datasets: [
//     {
//       label:
//         "Monthly Profit",

//       data:
//         monthlyProfit,

//       borderColor:
//         "#8b5cf6",

//       backgroundColor:
//         "rgba(139,92,246,0.3)",

//       tension: 0.4,

//       fill: true,
//     },
//   ],
// };
// <div
//   className="
//     bg-white
//     dark:bg-gray-800
//     rounded-xl
//     shadow
//     p-6
//     mt-6
//   "
// >
//   <h2
//     className="
//       text-xl
//       font-bold
//       mb-4
//       dark:text-white
//     "
//   >
//     Monthly Profit Trend
//   </h2>

//   <div className="h-75">
//     <Line
//       data={
//         profitTrendData
//       }
//       options={{
//         responsive:
//           true,
//         maintainAspectRatio:
//           false,
//       }}
//     />
//   </div>
// </div>
//   const lineData = {
//   labels: [
//     "Jan",
//     "Feb",
//     "Mar",
//     "Apr",
//     "May",
//     "Jun",
//     "Jul",
//     "Aug",
//     "Sep",
//     "Oct",
//     "Nov",
//     "Dec",
//   ],

//   datasets: [
//     {
//       label: "Monthly Sales (₹)",
//       data: monthlySales,
//       borderColor:
//         "rgb(59,130,246)",
//       backgroundColor:
//         "rgba(59,130,246,0.2)",
//       tension: 0.4,
//       fill: true,
//     },
//   ],
// };

  
//   const barData = {
//   labels:
//     medicines
//       .slice(0, 8)
//       .map(
//         (medicine) =>
//           medicine.name
//       ),

//   datasets: [
//     {
//       label:
//         "Available Stock",

//       data:
//         medicines
//           .slice(0, 8)
//           .map(
//             (medicine) =>
//               medicine.stock
//           ),

//       backgroundColor:
//         "rgba(34,197,94,0.7)",
//     },
//   ],
// };
// const medicineSales: Record<
//   string,
//   number
// > = {};

// bills.forEach((bill) => {

//   bill.items.forEach((item) => {

//     medicineSales[
//       item.medicineName
//     ] =
//       (
//         medicineSales[
//           item.medicineName
//         ] || 0
//       ) +
//       item.quantity;

//   });

// });
// const topMedicines =
//   Object.entries(
//     medicineSales
//   )
//     .sort(
//       (a, b) =>
//         b[1] - a[1]
//     )
//     .slice(0, 5);
//     const fastMovingMedicines =
//   topMedicines.filter(
//     ([, quantity]) => quantity >= 10
//   );

// const slowMovingMedicines =
//   topMedicines.filter(
//     ([, quantity]) => quantity < 10
//   );
//     const medicineChartData = {
//   labels:
//     topMedicines.map(
//       (medicine) =>
//         medicine[0]
//     ),

//   datasets: [
//     {
//       label:
//         "Quantity Sold",

//       data:
//         topMedicines.map(
//           (medicine) =>
//             medicine[1]
//         ),

//       backgroundColor:
//         "rgba(99,102,241,0.7)",
//     },
//   ],
// };
//   return (
//     <div className="space-y-6">

//       <h1 className="text-3xl font-bold text-black dark:text-white">

//         MediFlow ERP Dashboard
//       </h1>
//       <input
//   type="text"
//   placeholder="Search medicines..."
//   value={search}
//   onChange={(e) =>
//     setSearch(
//       e.target.value
//     )
//   }
//   className="
//     w-full
//     p-3
//     border
//     rounded-xl
//     mb-6
//     dark:bg-gray-800
//     dark:text-white
//   "
// />
// <div
//   className="
//     bg-white
//     dark:bg-gray-800
//     rounded-xl
//     shadow
//     p-6
//     mb-6
//   "
// >
//   <h2 className="text-xl font-bold mb-4 dark:text-white">
//     Search Results
//   </h2>

//   {filteredMedicines.length === 0 ? (
//     <p className="dark:text-gray-300">
//       No medicines found.
//     </p>
//   ) : (
//     filteredMedicines.map(
//       (medicine) => (
//         <div
//           key={medicine.id}
//           className="
//             flex
//             justify-between
//             border-b
//             py-2
//           "
//         >
//           <span className="dark:text-white">
//             {medicine.name}
//           </span>

//           <span className="dark:text-gray-300">
//             Stock:
//             {medicine.stock}
//           </span>
//         </div>
//       )
//     )
//   )}
// </div>
//       {
//   expiryAlert > 0 && (
//     <div
//       className="
//       bg-orange-100
//       border
//       border-orange-400
//       text-orange-700
//       p-4
//       rounded-xl
//       shadow
//       "
//     >
//       ⚠
//       {expiryAlert}
//       medicines are
//       expiring within
//       90 days.
//     </div>
//   )
// }
// {
//   expiredMedicines > 0 && (
//     <div
//       className="
//       bg-red-100
//       border
//       border-red-400
//       text-red-700
//       p-4
//       rounded-xl
//       shadow
//       "
//     >
//       🚨
//       {expiredMedicines}
//       medicines are
//       already expired.
//     </div>
//   )
// }
//       {
//   criticalStockMedicines.length > 0 && (
//     <div className="bg-red-100 border border-red-400 text-red-700 p-4 rounded-lg">
//       ⚠ {criticalStockMedicines.length} medicines are critically low in stock.
//     </div>
//   )
// }

     
//     {cards.map((card, index) => (
//   <div
//     key={index}
//     className="
//       bg-white
//       dark:bg-gray-800
//       rounded-2xl
//       shadow-lg
//       hover:shadow-2xl
//       hover:-translate-y-1
//       transition-all
//       duration-300
//       p-6
//       border-l-4
//     "
//     style={{
//       borderLeftColor:
//         card.color === "bg-blue-500"
//           ? "#3B82F6"
//           : card.color === "bg-green-500"
//           ? "#22C55E"
//           : card.color === "bg-yellow-500"
//           ? "#EAB308"
//           : card.color === "bg-red-500"
//           ? "#EF4444"
//           : card.color === "bg-purple-500"
//           ? "#A855F7"
//           : card.color === "bg-orange-500"
//           ? "#F97316"
//           : card.color === "bg-red-600"
//           ? "#DC2626"
//           : card.color === "bg-cyan-500"
//           ? "#06B6D4"
//           : "#10B981"
//     }}
//   >
//     <div className="flex justify-between items-center">

//       <div>

//         <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
//           {card.title}
//         </p>

//         <h2
//           className={`text-3xl font-bold mt-2 ${
//             card.title === "Profit / Loss"
//               ? totalProfit >= 0
//                 ? "text-green-600"
//                 : "text-red-600"
//               : "text-gray-900 dark:text-white"
//           }`}
//         >
//           {card.value}
//         </h2>

//       </div>

//       <div
//         className={`${card.color} w-16 h-16 rounded-full flex items-center justify-center text-white text-3xl shadow-md`}
//       >
//         {card.icon}
//       </div>

//     </div>
//   </div>
// ))}  


// <div className="mt-8">

//   <div
//     className="
//       bg-white
//       dark:bg-gray-800
//       rounded-2xl
//       shadow-lg
//       hover:shadow-2xl
//       transition-all
//       duration-300
//       p-6
//     "
//   >

//     <div className="flex items-center justify-between mb-6">

//       <h2 className="text-2xl font-bold dark:text-white flex items-center gap-2">
//         🥇 Top Selling Medicines
//       </h2>

//       <span className="text-sm bg-green-100 text-green-700 px-3 py-1 rounded-full">
//         {topMedicines.length} Medicines
//       </span>

//     </div>

//     {topMedicines.length === 0 ? (

//       <div className="h-72 flex items-center justify-center">

//         <p className="text-gray-500 dark:text-gray-400 text-lg">
//           No sales data available.
//         </p>

//       </div>

//     ) : (

//       <div className="h-80">

//         <Bar
//           data={medicineChartData}
//           options={{
//             responsive: true,
//             maintainAspectRatio: false,
//             plugins: {
//               legend: {
//                 display: false,
//               },
//             },
//           }}
//         />

//       </div>

//     )}

//   </div>

// </div>
// <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">

//   {/* Fast Moving */}

//   <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-6">

//     <h2 className="text-xl font-bold text-green-600 mb-4">
//       🔥 Fast Moving Medicines
//     </h2>

//     {
//       fastMovingMedicines.length === 0
//       ? (
//         <p>No fast moving medicines.</p>
//       )
//       : (
//         fastMovingMedicines.map(([name, qty]) => (

//           <div
//             key={name}
//             className="flex justify-between border-b py-3"
//           >
//             <span>{name}</span>

//             <span className="font-bold text-green-600">
//               {qty} Sold
//             </span>

//           </div>

//         ))
//       )
//     }

//   </div>

//   {/* Slow Moving */}

//   <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-6">

//     <h2 className="text-xl font-bold text-orange-600 mb-4">
//       🐢 Slow Moving Medicines
//     </h2>

//     {
//       slowMovingMedicines.length === 0
//       ? (
//         <p>No slow moving medicines.</p>
//       )
//       : (
//         slowMovingMedicines.map(([name, qty]) => (

//           <div
//             key={name}
//             className="flex justify-between border-b py-3"
//           >
//             <span>{name}</span>

//             <span className="font-bold text-orange-600">
//               {qty} Sold
//             </span>

//           </div>

//         ))
//       )
//     }

//   </div>

// </div>
// <div className="mt-8">

//   <div
//     className="
//       bg-white
//       dark:bg-gray-800
//       rounded-2xl
//       shadow-lg
//       hover:shadow-2xl
//       transition-all
//       duration-300
//       p-6
//     "
//   >

//     <div className="flex justify-between items-center mb-6">

//       <h2 className="text-2xl font-bold dark:text-white flex items-center gap-2">
//         📉 Loss Medicines
//       </h2>

//       <span className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-sm">
//         {lossMedicines.length} Medicines
//       </span>

//     </div>

//     {lossMedicines.length === 0 ? (

//       <div className="text-center py-10">

//         <p className="text-green-600 text-lg font-semibold">
//           🎉 No Loss Medicines
//         </p>

//       </div>

//     ) : (

//       <div className="overflow-x-auto">

//         <table className="w-full">

//           <thead>

//             <tr className="border-b dark:border-gray-700">

//               <th className="text-left py-3 dark:text-white">
//                 Medicine
//               </th>

//               <th className="text-center py-3 dark:text-white">
//                 Purchase
//               </th>

//               <th className="text-center py-3 dark:text-white">
//                 Selling
//               </th>

//               <th className="text-center py-3 dark:text-white">
//                 Loss
//               </th>

//             </tr>

//           </thead>

//           {/* <tbody>

//             {lossMedicines.map((medicine) => (

//               <tr
//                 key={medicine.id}
//                 className="border-b dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700"
//               >

//                 <td className="py-3 dark:text-white">
//                   {medicine.name}
//                 </td>

//                 <td className="text-center dark:text-white">
//                   ₹{medicine.purchasePrice}
//                 </td>

//                 <td className="text-center dark:text-white">
//                   ₹{medicine.sellingPrice}
//                 </td>

//                 <td className="text-center font-bold text-red-600">
//                   ₹{medicine.purchasePrice - medicine.sellingPrice}
//                 </td>

//               </tr>

//             ))}

//           </tbody> */}

//           <tbody>
//   {lossMedicines.map((medicine) => (
//     <tr key={medicine.id}>
//       <td>{medicine.name}</td>

//       <td className="text-center">
//         ₹{medicine.purchasePrice}
//       </td>

//       <td className="text-center">
//         ₹{medicine.sellingPrice}
//       </td>

//       <td className="text-center">
//         {medicine.quantity}
//       </td>

//       <td className="text-center text-red-600 font-bold">
//         ₹{medicine.loss}
//       </td>
//     </tr>
//   ))}
// </tbody>

//         </table>

//       </div>

//     )}

//   </div>

// </div>
// {/* <div className="
// grid
// grid-cols-1
// lg:grid-cols-2
// gap-6
// mt-6
// ">

//   <div className="
//   bg-white dark:bg-gray-800 dark:bg-gray-800 
//   p-6
//   rounded-xl
//   shadow
//   ">
//     <h2 className="
//     text-xl
//     font-bold
//     mb-4
//     ">
//       Stock Distribution
//     </h2>

//     <Pie
//       data={stockChartData}
//     />
//   </div>

//   <div className="
//   bg-white dark:bg-gray-800 dark:bg-gray-800 
//   p-6
//   rounded-xl
//   shadow
//   ">
//     <h2 className="
//     text-xl
//     font-bold
//     mb-4
//     ">
//       Expiry Analysis
//     </h2>

//     <Pie
//       data={expiryChartData}
//     />
//   </div>

// </div> */}
// <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">

//   <div className="bg-white  dark:bg-gray-800  p-6 rounded-xl shadow h-100">

//     <h2 className="text-xl font-bold mb-4">
//       Stock Distribution
//     </h2>

//     <div className="h-70 flex items-center justify-center">

//       <Pie
//         data={stockChartData}
//         options={{
//           maintainAspectRatio: false,
//           radius: "60%",
//         }}
//       />

//     </div>

//   </div>

//   <div className="bg-white  dark:bg-gray-800  p-6 rounded-xl shadow h-100">

//     <h2 className="text-xl font-bold mb-4">
//       Expiry Analysis
//     </h2>

//     <div className="h-70 flex items-center justify-center">

//       <Pie
//         data={expiryChartData}
//         options={{
//           maintainAspectRatio: false,
//           radius: "60%",
//         }}
//       />

//     </div>

//   </div>

// </div>
//       {/* Charts */}

//       {/* <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

//         <div className="bg-white    dark:bg-gray-800 rounded-xl shadow p-6">

//           <h2 className="text-xl font-bold mb-4">
//             Monthly Sales
//           </h2>


//           <Line data={lineData} />
// <p className="mt-4 text-lg font-semibold">
//     Total Sales: ₹{totalSales}
//   </p>
//         </div>



//         <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-6">

//           <h2 className="text-xl font-bold mb-4">
//             Medicine Stock
//           </h2>

//           <Bar data={barData} />

//         </div>

//       </div> */}
//      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 mt-10">

//   {/* Monthly Sales */}
//   <div
//     className="
//       bg-white
//       dark:bg-gray-800
//       rounded-2xl
//       shadow-lg
//       hover:shadow-2xl
//       transition-all
//       duration-300
//       p-6
//     "
//   >
//     <h2 className="text-2xl font-bold mb-6 dark:text-white flex items-center gap-2">
//       📈 Monthly Sales Analysis
//     </h2>

//     <div className="h-80">
//       <Line
//         data={lineData}
//         options={{
//           responsive: true,
//           maintainAspectRatio: false,
//         }}
//       />
//     </div>

//     <div className="mt-6 border-t pt-4">

//       <p className="text-gray-500 dark:text-gray-400">
//         Total Sales
//       </p>

//       <h3 className="text-3xl font-bold text-green-600">
//         ₹{totalSales}
//       </h3>

//     </div>

//   </div>

//   {/* Medicine Stock */}
//   <div
//     className="
//       bg-white
//       dark:bg-gray-800
//       rounded-2xl
//       shadow-lg
//       hover:shadow-2xl
//       transition-all
//       duration-300
//       p-6
//     "
//   >
//     <h2 className="text-2xl font-bold mb-6 dark:text-white flex items-center gap-2">
//       📦 Medicine Stock Analysis
//     </h2>

//     <div className="h-80">
//       <Bar
//         data={barData}
//         options={{
//           responsive: true,
//           maintainAspectRatio: false,
//         }}
//       />
//     </div>

//   </div>

// </div> 
// <div className="bg-white  dark:bg-gray-800 rounded-xl shadow p-6 mt-6">

//   <h2 className="text-xl font-bold mb-4">
//     Sales vs Purchases
//   </h2>

//   <div className="h-75">
//     <Bar
//       data={comparisonChartData}
//       options={{
//         responsive: true,
//         maintainAspectRatio: false,
//       }}
//     />
//   </div>

// </div>


// <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

//       {/* Low Stock */}

//       {/* Low Stock */}

// <div className="bg-white  dark:bg-gray-800  rounded-xl shadow p-6">

//   <h2 className="text-xl font-bold mb-4 text-yellow-600">
//     Low Stock Medicines
//   </h2>

//   {lowStockMedicines.length === 0 ? (

//     <p className="text-green-600">
//       No low stock medicines.
//     </p>

//   ) : (

//     lowStockMedicines.map((medicine) => (

//       <div
//         key={medicine.id}
//         className="flex justify-between border-b py-3"
//       >
//         <span>
//           {medicine.name}
//         </span>

//         <span className="font-semibold text-yellow-600">
//           {medicine.stock}
//         </span>

//       </div>

//     ))

//   )}

// </div>


// {/* Critical Stock */}

// <div className="bg-white dark:bg-gray-800   rounded-xl shadow p-6">

//   <h2 className="text-xl font-bold mb-4 text-red-600">
//     Critical Stock Medicines
//   </h2>

//   {criticalStockMedicines.length === 0 ? (

//     <p className="text-green-600">
//       No critical stock medicines.
//     </p>

//   ) : (

//     criticalStockMedicines.map((medicine) => (

//       <div
//         key={medicine.id}
//         className="flex justify-between border-b py-3"
//       >
//         <span>
//           {medicine.name}
//         </span>

//         <span className="font-bold text-red-600">
//           {medicine.stock}
//         </span>

//       </div>

//     ))

//   )}

// </div>


// {/* Out Of Stock */}


// <div className="bg-white dark:bg-gray-800  rounded-xl shadow p-6">

//   <h2 className="text-xl font-bold mb-4 text-gray-700">
//     Out Of Stock Medicines
//   </h2>

//   {outOfStockMedicines.length === 0 ? (

//     <p className="text-green-600">
//       No medicines are out of stock.
//     </p>

//   ) : (

//     outOfStockMedicines.map((medicine) => (

//       <div
//         key={medicine.id}
//         className="flex justify-between border-b py-3"
//       >
//         <span>
//           {medicine.name}
//         </span>

//         <span className="font-bold text-red-700">
//           Out Of Stock
//         </span>

//       </div>

//     ))

//   )}

// </div>



// </div>
// <div className="bg-white dark:bg-gray-800  rounded-xl shadow p-6">

//   <h2 className="text-xl font-bold mb-6">
//     Business Overview
//   </h2>

//   <div className="
// grid
// grid-cols-1
// md:grid-cols-2
// xl:grid-cols-4
// gap-6
// ">
// <div>
//   <p className="text-gray-500 dark:text-gray-300 ">
//     Total Customers
//   </p>

//   <h3 className="text-3xl font-bold">
//     {totalCustomers}
//   </h3>
// </div>

// <div>
//   <p className="text-gray-500 dark:text-gray-300 ">
//     Today's Sales
//   </p>

//   <h3 className="text-3xl font-bold text-green-600">
//     ₹{todaySales}
//   </h3>
// </div>
//     <div>
//       <p className="text-gray-500 dark:text-gray-300 ">
//         Total Medicines
//       </p>

//       <h3 className="text-3xl font-bold">
//         {totalMedicines}
//       </h3>
//     </div>

//     <div>
//       <p className="text-gray-500 dark:text-gray-300 ">
//         Total Stock
//       </p>

//       <h3 className="text-3xl font-bold">
//         {totalStock}
//       </h3>
//     </div>

//     <div>
//       <p className="text-gray-500 dark:text-gray-300 ">
//         Profit / Loss
//       </p>

//       <h3
//         className={`text-3xl font-bold ${
//           totalProfit >= 0
//             ? "text-green-600"
//             : "text-red-600"
//         }`}
//       >
//         ₹{totalProfit}
//       </h3>
//     </div>

//   </div>

// </div>
// {/* Recent Activities */}

// <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-6">

//   <h2 className="text-xl font-bold mb-4">
//     Recent Activities
//   </h2>

//   {
//     bills.length === 0
//     ? (
//       <p className="text-gray-500 dark:text-gray-300 ">
//         No recent activities.
//       </p>
//     )
//     : (
//       bills
//         .slice()
//         .reverse()
//         .slice(0, 5)
//         .map((bill) => (

//           <div
//             key={bill.id}
//             className="flex justify-between border-b py-3"
//           >

//             <div>

//               <p className="font-semibold">
//                 Invoice :
//                 {bill.invoiceNo}
//               </p>

//               <p className="text-sm text-gray-500 dark:text-gray-300 ">
//                 Customer :
//                 {bill.customerName}
//               </p>

//             </div>

//             <div className="text-right">

//               <p className="font-bold text-green-600">
//                 ₹{bill.grandTotal}
//               </p>

//               <p className="text-sm text-gray-500 dark:text-gray-300 ">
//                 {new Date(
//   bill.date
// ).toLocaleString()}
//               </p>

//             </div>

//           </div>

//         ))
//     )
//   }

// </div>
// <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-6 mt-6">

//   <h2 className="text-xl font-bold mb-4">
//     👥 Top Customers
//   </h2>

//   {
//     topCustomers.length === 0 ? (
//       <p>No customer data available.</p>
//     ) : (
//       topCustomers.map(([name, amount]) => (

//         <div
//           key={name}
//           className="flex justify-between border-b py-3"
//         >

//           <span>{name}</span>

//           <span className="font-bold text-green-600">
//             ₹{amount}
//           </span>

//         </div>

//       ))
//     )
//   }

// </div>
// <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-6 mt-6">

//   <h2 className="text-xl font-bold mb-4">
//     🚚 Top Suppliers
//   </h2>

//   {
//     topSuppliers.length === 0 ? (
//       <p>No supplier data available.</p>
//     ) : (
//       topSuppliers.map(([name, amount]) => (

//         <div
//           key={name}
//           className="flex justify-between border-b py-3"
//         >
//           <span>{name}</span>

//           <span className="font-bold text-blue-600">
//             ₹{amount}
//           </span>

//         </div>

//       ))
//     )
//   }

// </div>
// {/* Expiring Medicines */}

// <div className="bg-white dark:bg-gray-800  rounded-xl shadow p-6">

//   <h2 className="text-xl font-bold mb-4">
//     Expiring Medicines
//   </h2>

//   {
//     expiringMedicines.length === 0
//     ? (
//       <p className="text-green-600">
//         No medicines expiring soon.
//       </p>
//     )
//     : (
//       expiringMedicines.map(
//         (medicine) => (

//           <div
//             key={medicine.id}
//             className="flex justify-between border-b py-3"
//           >

//             <span>
//               {medicine.name}
//             </span>

//             <span className="text-orange-600 font-semibold">
//               {medicine.expiry}
//             </span>

//           </div>

//         )
//       )
//     )
//   }

// </div>
      

//     </div>

//   );

// }

// export default Dashboard;

