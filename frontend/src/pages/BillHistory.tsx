import { useEffect, useState } from "react";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";
import BillAPI from "../api/billApi";
import toast from "react-hot-toast";
interface BillItem {
  medicineName: string;
  quantity: number;
  price: number;
}
interface Bill {
  id: number;
  invoiceNo?: string;
  customerName: string;
  customerPhone: string;
  items: BillItem[];
  total: number;
  billDate: string;
  discount?: number;
  gst?: number;
  paymentMethod?: string;
}

function BillHistory() {
  const [bills, setBills] =
    useState<Bill[]>([]);

  const [search, setSearch] =
    useState("");
    const [selectedBill,setSelectedBill] =
useState<Bill | null>(null);
const fetchBills = async () => {
  try {
    const response = await BillAPI.get("/bills");

    if (response.data.success) {
      setBills(response.data.data);
    }
  } catch (error) {
    console.error(error);
    toast.error("Failed to load bills");
  }
};
  useEffect(() => {
  fetchBills();
}, []);

  const filteredBills =
  bills.filter(
    (bill) =>
      bill.customerName
        .toLowerCase()
        .includes(search.toLowerCase()) ||
      bill.customerPhone.includes(search) ||
      (bill.invoiceNo &&
        bill.invoiceNo
          .toLowerCase()
          .includes(search.toLowerCase()))
  );

  const handleDeleteBill = async (id: number) => {
  if (!window.confirm("Delete this bill?")) return;

  try {
    const response = await BillAPI.delete(`/bills/${id}`);

    if (response.data.success) {
      toast.success("Bill deleted successfully");
      fetchBills();
    }
  } catch (error) {
    console.error(error);
    toast.error("Failed to delete bill");
  }
};
  const handleDownloadPDF = (
    bill: Bill
  ) => {
    const doc =
      new jsPDF();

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
      `Date : ${bill.billDate}`,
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
body: (bill.items || []).map(
        (item) => [
          item.medicineName,
          item.quantity,
          `Rs.${item.price}`,
        ]
      ),
    });

    const finalY =
      (doc as any)
        .lastAutoTable
        ?.finalY || 100;

    
    doc.text(
  `Total : Rs. ${bill.total}`,
  20,
  finalY + 20
);  

    doc.save(
      `Invoice-${bill.id}.pdf`
    );
  };
const exportToExcel = () => {
  const worksheet =
  XLSX.utils.json_to_sheet(
    bills.map((bill) => ({
      InvoiceID: bill.id,
      Customer: bill.customerName,
      Phone: bill.customerPhone,
      Date: bill.billDate,
      Total: bill.total,
    }))
  );

  const workbook =
    XLSX.utils.book_new();

  XLSX.utils.book_append_sheet(
    workbook,
    worksheet,
    "Reports"
  );

  const excelBuffer =
    XLSX.write(workbook, {
      bookType: "xlsx",
      type: "array",
    });

  const data = new Blob(
    [excelBuffer],
    {
      type:
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8",
    }
  );

  saveAs(
    data,
    "Reports.xlsx"
  );
};
  

  return (
    <div className="space-y-6">

      <div className="flex justify-between items-center">

        <h1 className="text-3xl font-bold dark:text-white">
          Bill History
        </h1>

        <button
          onClick={
            exportToExcel
          }
          className="bg-green-600 text-white px-4 py-2 rounded-lg"
        >
          Export Excel
        </button>

      </div>

      <input
        type="text"
        placeholder="Search invoice, customer or phone..."
        value={search}
        onChange={(e) =>
          setSearch(
            e.target.value
          )
        }
        className="
          w-full
          border
          p-3
          rounded-lg
          dark:bg-gray-800
          dark:text-white
        "
      />

      <p className="text-gray-600 dark:text-gray-300">
        Bills Found :
        {" "}
        {
          filteredBills.length
        }
      </p>

      {filteredBills.length ===
      0 ? (
        <div
          className="
          bg-white
          dark:bg-gray-800
          rounded-xl
          shadow
          p-6
        "
        >
          <p className="dark:text-white">
            No bills found.
          </p>
        </div>
      ) : (
        filteredBills
          .slice()
          .reverse()
          .map(
            (bill) => (
              <div
                key={
                  bill.id
                }
                className="
                bg-white
                dark:bg-gray-800
                rounded-xl
                shadow
                p-6
              "
              >
                <h2 className="text-xl font-bold dark:text-white">
                  {
                    bill.customerName
                  }
                </h2>

                <p className="dark:text-gray-300">
                  Phone :
                  {" "}
                  {
                    bill.customerPhone
                  }
                </p>

                <p className="dark:text-gray-300">
                  Date :
                  {" "}
                  {
                    bill.billDate
                  }
                </p>

                <table className="w-full mt-4 border">

                  <thead>
                    <tr className="bg-gray-100 dark:bg-gray-700">

                      <th className="border p-2 dark:text-white">
                        Medicine
                      </th>

                      <th className="border p-2 dark:text-white">
                        Qty
                      </th>

                      <th className="border p-2 dark:text-white">
                        Price
                      </th>

                    </tr>
                  </thead>

                  <tbody>

                   {(bill.items || []).map(
                      (
                        item,
                        index
                      ) => (
                        <tr
                          key={
                            index
                          }
                        >
                          <td className="border p-2 dark:text-white">
                            {
                              item.medicineName
                            }
                          </td>

                          <td className="border p-2 dark:text-white">
                            {
                              item.quantity
                            }
                          </td>

                          <td className="border p-2 dark:text-white">
                            Rs.
                            {
                              item.price
                            }
                          </td>
                        </tr>
                      )
                    )}

                  </tbody>

                </table>

                <div className="flex justify-between items-center mt-4">

                  <h3 className="font-bold dark:text-white">
                    Total :Rs.{bill.total}
                  </h3>

                  <div className="flex gap-3">

                    <button
                      onClick={() =>
                        handleDownloadPDF(
                          bill
                        )
                      }
                      className="bg-green-600 text-white px-4 py-2 rounded"
                    >
                      Download PDF
                    </button>
<button
onClick={()=>setSelectedBill(bill)}
className="bg-blue-600 text-white px-4 py-2 rounded"
>
View Details
</button>
                    <button
                      onClick={() =>
                        handleDeleteBill(
                          bill.id
                        )
                      }
                      className="bg-red-600 text-white px-4 py-2 rounded"
                    >
                      Delete
                    </button>

                  </div>

                </div>
              </div>
            )
          )
      )}
      {selectedBill && (
<div className="
fixed inset-0
bg-black bg-opacity-50
flex justify-center items-center
z-50
">

<div className="
bg-white
dark:bg-gray-800
p-6
rounded-xl
w-96
">

<h2 className="text-xl font-bold">
Bill Details
</h2>

<p>
Invoice:
{selectedBill.invoiceNo || selectedBill.id}
</p>

<p>
Customer:
{selectedBill.customerName}
</p>

<p>
Phone:
{selectedBill.customerPhone}
</p>

<p>
Total:
₹{selectedBill.total}
</p>


<button
onClick={()=>setSelectedBill(null)}
className="
bg-red-600
text-white
px-4
py-2
rounded
mt-4
"
>
Close
</button>

</div>

</div>
)}
    </div>
  );
}

export default BillHistory;