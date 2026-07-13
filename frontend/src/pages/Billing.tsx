// import { useEffect, useMemo, useState } from "react";
// import type { Medicine } from "../types/medicine";
// import type { Bill } from "../types/bill";
// interface CartItem {
//   medicine: Medicine;
//   quantity: number;
//   total: number;
// }
// function Billing() {
//   const [medicines, setMedicines] = useState<Medicine[]>([]);

//   const [customerName, setCustomerName] = useState("");
//   const [customerPhone, setCustomerPhone] = useState("");

//   const [selectedMedicine, setSelectedMedicine] = useState("");
//   const [quantity, setQuantity] = useState(1);
// const [bills, setBills] = useState<Bill[]>([]);
// const [cart, setCart] = useState<CartItem[]>([]);
//   useEffect(() => {
//   const savedMedicines = localStorage.getItem("medicines");

//   if (savedMedicines) {
//     setMedicines(JSON.parse(savedMedicines));
//   }

//   const savedBills = localStorage.getItem("bills");

//   if (savedBills) {
//     setBills(JSON.parse(savedBills));
//   }
// }, []);

//   const medicine = medicines.find(
//     (m) => m.id === Number(selectedMedicine)
//   );
  
//   const grandTotal = useMemo(() => {
//   return cart.reduce(
//     (sum, item) => sum + item.total,
//     0
//   );
// }, [cart]);
//     // if (!medicine) return 0;

//   //   return medicine.sellingPrice * quantity;
//   // }, [medicine, quantity]);
//   const handleAddToBill = () => {
//   if (!medicine) {
//     alert("Please select a medicine.");
//     return;
//   }

//   if (quantity <= 0) {
//     alert("Invalid quantity.");
//     return;
//   }

//   if (quantity > medicine.stock) {
//     alert("Insufficient stock.");
//     return;
//   }

//   const item: CartItem = {
//     medicine,
//     quantity,
//     total: medicine.sellingPrice * quantity,
//   };

//   setCart((prev) => [...prev, item]);

//   setSelectedMedicine("");
//   setQuantity(1);
// };

//   const handleGenerateBill = () => {
//   if (!medicine) {
//     alert("Please select a medicine.");
//     return;
//   }

//   if (!customerName.trim()) {
//     alert("Please enter customer name.");
//     return;
//   }

//   if (!customerPhone.trim()) {
//     alert("Please enter phone number.");
//     return;
//   }

//   if (quantity <= 0) {
//     alert("Invalid quantity.");
//     return;
//   }

//   if (quantity > medicine.stock) {
//     alert("Insufficient stock.");
//     return;
//   }

//   const newBill: Bill = {
//     id: Date.now(),
//     invoiceNo: `INV-${Date.now()}`,
//     customerName,
//     customerPhone,
//     items: [
//       {
//         medicineId: medicine.id,
//         medicineName: medicine.name,
//         quantity,
//         price: medicine.sellingPrice,
//         total,
//       },
//     ],
//     grandTotal: total,
//     date: new Date().toLocaleString(),
//   };

//   const updatedBills = [...bills, newBill];
// const updatedMedicines = medicines.map((m) =>
//   m.id === medicine.id
//     ? {
//         ...m,
//         stock: m.stock - quantity,
//       }
//     : m
// );

// setMedicines(updatedMedicines);

// localStorage.setItem(
//   "medicines",
//   JSON.stringify(updatedMedicines)
// );
//   setBills(updatedBills);

//   localStorage.setItem(
//     "bills",
//     JSON.stringify(updatedBills)
//   );
// setCustomerName("");
// setCustomerPhone("");
// setSelectedMedicine("");
// setQuantity(1);
//   alert("Bill generated successfully.");
// };
//   return (
//     <div className="space-y-6">
//       <h1 className="text-3xl font-bold">
//         Billing Management
//       </h1>

//       <div className="bg-white rounded-xl shadow p-6">

//         <div className="grid grid-cols-2 gap-6">

//           <div>
//             <label className="block mb-2 font-medium">
//               Customer Name
//             </label>

//             <input
//               type="text"
//               value={customerName}
//               onChange={(e) =>
//                 setCustomerName(e.target.value)
//               }
//               className="w-full border rounded-lg p-3"
//             />
//           </div>

//           <div>
//             <label className="block mb-2 font-medium">
//               Phone Number
//             </label>

//             <input
//               type="text"
//               value={customerPhone}
//               onChange={(e) =>
//                 setCustomerPhone(e.target.value)
//               }
//               className="w-full border rounded-lg p-3"
//             />
//           </div>

//           <div>
//             <label className="block mb-2 font-medium">
//               Medicine
//             </label>

//             <select
//               value={selectedMedicine}
//               onChange={(e) =>
//                 setSelectedMedicine(e.target.value)
//               }
//               className="w-full border rounded-lg p-3"
//             >
//               <option value="">
//                 Select Medicine
//               </option>

//               {medicines.map((medicine) => (
//                 <option
//                   key={medicine.id}
//                   value={medicine.id}
//                 >
//                   {medicine.name}
//                 </option>
//               ))}
//             </select>
//           </div>

//           <div>
//             <label className="block mb-2 font-medium">
//               Quantity
//             </label>

//             <input
//               type="number"
//               min={1}
//               value={quantity}
//               onChange={(e) =>
//                 setQuantity(Number(e.target.value))
//               }
//               className="w-full border rounded-lg p-3"
//             />
//           </div>

//         </div>

//         <div className="mt-8 border-t pt-6">

//           <h2 className="text-xl font-semibold mb-4">
//             Bill Summary
//           </h2>

//           {medicine ? (
//             <div className="space-y-2">

//               <p>
//                 <strong>Medicine:</strong> {medicine.name}
//               </p>

//               <p>
//                 <strong>Price:</strong> ₹{medicine.sellingPrice}
//               </p>

//               <p>
//                 <strong>Quantity:</strong> {quantity}
//               </p>

//               <p className="text-2xl font-bold text-blue-600">
//                 Total : ₹{total}
//               </p>

//             </div>
//           ) : (
//             <p className="text-gray-500">
//               Select a medicine to generate the bill.
//             </p>
//           )}

//         </div>

//         <div className="mt-8">

//           <button
//   onClick={handleGenerateBill}
//   className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg"
// >
//             Generate Bill
//           </button>

//         </div>

//       </div>
//     </div>
//   );
// }

// export default Billing;
import { useEffect, useState } from "react";
import type { Medicine } from "../types/medicine";
import type { Bill, BillItem } from "../types/bill";
import { generateInvoice } from "../utils/generateInvoice";
interface CartItem {
  medicine: Medicine;
  quantity: number;
}

function Billing() {
  const [medicines, setMedicines] = useState<Medicine[]>([]);
  const [bills, setBills] = useState<Bill[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);

  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");

  const [selectedMedicine, setSelectedMedicine] = useState("");
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    const savedMedicines = localStorage.getItem("medicines");

    if (savedMedicines) {
      setMedicines(JSON.parse(savedMedicines));
    }

    const savedBills = localStorage.getItem("bills");

    if (savedBills) {
      setBills(JSON.parse(savedBills));
    }
  }, []);

  const selectedMedicineData = medicines.find(
    (medicine) =>
      medicine.id === Number(selectedMedicine)
  );

  const grandTotal = cart.reduce(
    (sum, item) =>
      sum +
      item.medicine.sellingPrice *
        item.quantity,
    0
  );

  const handleAddToBill = () => {
    if (!selectedMedicineData) {
      alert("Please select medicine");
      return;
    }

    if (quantity <= 0) {
      alert("Invalid quantity");
      return;
    }
    const today = new Date();
const expiryDate = new Date(
  selectedMedicineData.expiry
);

if (expiryDate < today) {
  alert(
    "This medicine is expired and cannot be sold."
  );
  return;
}

    if (
      quantity >
      selectedMedicineData.stock
    ) {
      alert("Insufficient stock");
      return;
    }

    const existing = cart.find(
      (item) =>
        item.medicine.id ===
        selectedMedicineData.id
    );

    if (existing) {
      setCart(
        cart.map((item) =>
          item.medicine.id ===
          selectedMedicineData.id
            ? {
                ...item,
                quantity:
                  item.quantity + quantity,
              }
            : item
        )
      );
    } else {
      setCart([
        ...cart,
        {
          medicine: selectedMedicineData,
          quantity,
        },
      ]);
    }

    setSelectedMedicine("");
    setQuantity(1);
  };
    const handleRemoveItem = (medicineId: number) => {
    setCart(
      cart.filter(
        (item) => item.medicine.id !== medicineId
      )
    );
  };

  const handleGenerateBill = () => {
    if (!customerName.trim()) {
      alert("Please enter customer name");
      return;
    }

    if (!customerPhone.trim()) {
      alert("Please enter customer phone");
      return;
    }

    if (cart.length === 0) {
      alert("Please add at least one medicine");
      return;
    }

    const billItems: BillItem[] = cart.map((item) => ({
      medicineId: item.medicine.id,
      medicineName: item.medicine.name,
      quantity: item.quantity,
      price: item.medicine.sellingPrice,
      total:
        item.medicine.sellingPrice *
        item.quantity,
    }));

    const newBill: Bill = {
      id: Date.now(),
      invoiceNo: `INV-${Date.now()}`,
      customerName,
      customerPhone,
      items: billItems,
      grandTotal,
      date: new Date().toLocaleString(),
    };
    
// const existingBills =
//   JSON.parse(localStorage.getItem("bills") || "[]");

// existingBills.push(newBill);

// localStorage.setItem(
//   "bills",
//   JSON.stringify(existingBills)
// );
    const updatedBills = [...bills, newBill];

    setBills(updatedBills);

    localStorage.setItem(
      "bills",
      JSON.stringify(updatedBills)
    );
generateInvoice(newBill);
    const updatedMedicines = medicines.map(
      (medicine) => {
        const soldItem = cart.find(
          (item) =>
            item.medicine.id === medicine.id
        );

        if (!soldItem) return medicine;

        return {
          ...medicine,
          stock:
            medicine.stock - soldItem.quantity,
        };
      }
    );

    setMedicines(updatedMedicines);

    localStorage.setItem(
      "medicines",
      JSON.stringify(updatedMedicines)
    );

    setCustomerName("");
    setCustomerPhone("");
    setSelectedMedicine("");
    setQuantity(1);
    setCart([]);

    alert("Bill generated successfully.");
  };

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">
        Billing Management
      </h1>

      <div className="bg-white rounded-xl shadow p-6">

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          <div>
            <label className="block mb-2 font-medium">
              Customer Name
            </label>

            <input
              type="text"
              value={customerName}
              onChange={(e) =>
                setCustomerName(e.target.value)
              }
              className="w-full border rounded-lg p-3"
            />
          </div>

          <div>
            <label className="block mb-2 font-medium">
              Phone Number
            </label>

            <input
              type="text"
              value={customerPhone}
              onChange={(e) =>
                setCustomerPhone(e.target.value)
              }
              className="w-full border rounded-lg p-3"
            />
          </div>

          <div>
            <label className="block mb-2 font-medium">
              Medicine
            </label>

            <select
              value={selectedMedicine}
              onChange={(e) =>
                setSelectedMedicine(e.target.value)
              }
              className="w-full border rounded-lg p-3"
            >
              <option value="">
                Select Medicine
              </option>

              {medicines.map((medicine) => (
               <option
  key={medicine.id}
  value={medicine.id}
  disabled={
    medicine.stock === 0 ||
    new Date(medicine.expiry) < new Date()
  }
>
  {medicine.name}
  {medicine.stock === 0
    ? " (Out of Stock)"
    : new Date(medicine.expiry) < new Date()
    ? " (Expired)"
    : ` (${medicine.stock} left)`}
</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block mb-2 font-medium">
              Quantity
            </label>

            <input
              type="number"
              min={1}
              value={quantity}
              onChange={(e) =>
                setQuantity(Number(e.target.value))
              }
              className="w-full border rounded-lg p-3"
            />
          </div>

          <div className="md:col-span-2">
            <button
              onClick={handleAddToBill}
              className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg"
            >
              Add To Bill
            </button>
          </div>

        </div>
                <div className="mt-8 border-t pt-6">
          <h2 className="text-xl font-bold mb-4">
            Bill Items
          </h2>

          {cart.length === 0 ? (
            <p className="text-gray-500">
              No medicines added.
            </p>
          ) : (
            <table className="w-full border border-gray-300">
              <thead className="bg-blue-600 text-white">
                <tr>
                  <th className="p-3">Medicine</th>
                  <th className="p-3">Quantity</th>
                  <th className="p-3">Price</th>
                  <th className="p-3">Total</th>
                  <th className="p-3">Action</th>
                </tr>
              </thead>

              <tbody>
                {cart.map((item) => (
                  <tr
                    key={item.medicine.id}
                    className="border-b"
                  >
                    <td className="p-3">
                      {item.medicine.name}
                    </td>

                    <td className="p-3">
                      {item.quantity}
                    </td>

                    <td className="p-3">
                      ₹{item.medicine.sellingPrice}
                    </td>

                    <td className="p-3">
                      ₹
                      {item.medicine.sellingPrice *
                        item.quantity}
                    </td>

                    <td className="p-3">
                      <button
                        onClick={() =>
                          handleRemoveItem(
                            item.medicine.id
                          )
                        }
                        className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded"
                      >
                        Remove
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          <div className="mt-6 flex justify-between items-center">
            <h2 className="text-2xl font-bold text-blue-600">
              Grand Total : ₹{grandTotal}
            </h2>

            <button
              onClick={handleGenerateBill}
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg"
            >
              Generate Bill
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}

export default Billing;
