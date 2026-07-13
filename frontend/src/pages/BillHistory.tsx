import { useEffect, useState } from "react";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
interface BillItem {
  medicineName: string;
  quantity: number;
  price: number;
}

interface Bill {
  id: number;
  customerName: string;
  customerPhone: string;
  items: BillItem[];
  total: number;
  date: string;
}

function BillHistory() {
  const [bills, setBills] = useState<Bill[]>([]);
const [search, setSearch] =
  useState("");
  useEffect(() => {
    const storedBills = JSON.parse(
      localStorage.getItem("bills") || "[]"
    );

    setBills(storedBills);
  }, []);
const handleDeleteBill = (
  id: number
) => {
  const confirmDelete =
    window.confirm(
      "Delete this bill?"
    );

  if (!confirmDelete) return;

  const updatedBills =
    bills.filter(
      (bill) =>
        bill.id !== id
    );

  setBills(updatedBills);

  localStorage.setItem(
    "bills",
    JSON.stringify(
      updatedBills
    )
  );
};
const filteredBills =
  bills.filter(
    (bill) =>
      bill.customerName
        .toLowerCase()
        .includes(
          search.toLowerCase()
        ) ||
      bill.customerPhone.includes(
        search
      )
  );
  <p className="text-gray-600">
  Bills Found:
  {filteredBills.length}
</p>
// import jsPDF from "jspdf";
// import autoTable from "jspdf-autotable";
const handleDownloadPDF = (
  bill: Bill
) => {
  const doc = new jsPDF();

  doc.setFontSize(18);

  doc.text(
    "MediFlow Pharmacy Invoice",
    20,
    20
  );

  doc.setFontSize(12);

  doc.text(
    `Customer : ${bill.customerName}`,
    20,
    35
  );

  doc.text(
    `Phone : ${bill.customerPhone}`,
    20,
    45
  );

  doc.text(
    `Date : ${bill.date}`,
    20,
    55
  );

  autoTable(doc, {
    startY: 70,
    head: [
      [
        "Medicine",
        "Qty",
        "Price",
      ],
    ],
    body: bill.items.map(
      (item) => [
        item.medicineName,
        item.quantity,
        `₹${item.price}`,
      ]
    ),
  });

  const finalY =
  (doc as any)
    .lastAutoTable
    ?.finalY || 100;

doc.text(
  `Total : ₹${bill.total}`,
  20,
  finalY + 20
);

  doc.save(
    `Invoice-${bill.id}.pdf`
  );
};
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">
        Bill History
      </h1>
<input
  type="text"
  placeholder="Search Customer..."
  value={search}
  onChange={(e) =>
    setSearch(
      e.target.value
    )
  }
  className="w-full border p-3 rounded-lg"
/>
      {bills.length === 0 ? (
        <div className="bg-white rounded-xl shadow p-6">
          <p>No bills generated yet.</p>
        </div>
      ) : (
       filteredBills .slice()
  .reverse()
   .map((bill) => (
          <div
            key={bill.id}
            className="bg-white rounded-xl shadow p-6 mb-4"
          >
            <h2 className="text-xl font-bold">
              {bill.customerName}
            </h2>

            <p>Phone: {bill.customerPhone}</p>

            <p>Date: {bill.date}</p>

            <table className="w-full mt-4 border">
              <thead>
                <tr className="bg-gray-100">
                  <th className="border p-2">Medicine</th>
                  <th className="border p-2">Qty</th>
                  <th className="border p-2">Price</th>
                </tr>
              </thead>

              <tbody>
                {bill.items.map((item, index) => (
                  <tr key={index}>
                    <td className="border p-2">
                      {item.medicineName}
                    </td>

                    <td className="border p-2">
                      {item.quantity}
                    </td>

                    <td className="border p-2">
                      ₹{item.price}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
{/* <div className="flex justify-between items-center mt-4">

<div className="flex justify-between items-center mt-4">

  <h3 className="font-bold">
    Total : ₹{bill.total}
  </h3>


  <button
    onClick={() =>
      handleDeleteBill(
        bill.id
      )
    }
    className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded"
  >
    Delete Bill
  </button>

</div>
  <button
    onClick={() =>
      handleDeleteBill(
        bill.id
      )
    }
    className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded"
  >
    Delete Bill
  </button>

</div> */}
      <div className="flex justify-between items-center mt-4">

  <h3 className="font-bold">
    Total : ₹{bill.total}
  </h3>

  <div className="flex gap-3">

    <button
      onClick={() =>
        handleDownloadPDF(
          bill
        )
      }
      className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded"
    >
      Download PDF
    </button>

    <button
      onClick={() =>
        handleDeleteBill(
          bill.id
        )
      }
      className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded"
    >
      Delete Bill
    </button>

  </div>

</div>  

          </div>
        ))
      )}
    </div>
  );
}

export default BillHistory;

