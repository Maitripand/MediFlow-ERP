import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import type { Medicine } from "../types/medicine";

export const exportInventoryPDF = (
  medicines: Medicine[]
) => {

  const doc = new jsPDF();

  doc.setFontSize(20);

  doc.text(
    "MediFlow ERP Inventory Report",
    20,
    20
  );

  autoTable(doc, {
    startY: 35,

    head: [[
      "Medicine",
      "Company",
      "Category",
      "Stock",
      "Purchase",
      "Selling",
      "Expiry"
    ]],

    body: medicines.map(
      (medicine) => [

        medicine.name,
        medicine.company,
        medicine.category,
        medicine.stock,
        `₹${medicine.purchasePrice}`,
        `₹${medicine.sellingPrice}`,
        medicine.expiry,
      ]
    ),
  });

  doc.save(
    "Inventory_Report.pdf"
  );
};