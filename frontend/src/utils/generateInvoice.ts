import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import type { Bill } from "../types/bill";

export function generateInvoice(bill: Bill) {
  const doc = new jsPDF();

  doc.setFontSize(20);
  doc.setTextColor(37, 99, 235);
doc.text(
  "MediFlow ERP Pharmacy",
  20,
  20
);

doc.setFontSize(11);

doc.text(
  "Address: Surat, Gujarat",
  20,
  30
);

doc.text(
  "Phone: +91 9876543210",
  20,
  37
);

doc.text(
  "GSTIN: 24ABCDE1234F1Z5",
  20,
  44
);
doc.setTextColor(0, 0, 0);
doc.text(
  `Invoice No: ${bill.invoiceNo}`,
  140,
  30
);

doc.text(
  `Date: ${bill.billDate}`,
  140,
  37
);

doc.text(
  `Customer: ${bill.customerName}`,
  140,
  44
);


  // doc.setFontSize(12);
  // doc.text("Medical Store Invoice", 14, 30);

  doc.text(
  `Phone: ${bill.customerPhone}`,
  140,
  51
);
doc.line(
  20,
  52,
  190,
  52
);
  autoTable(doc, {
   startY: 65,

    head: [["Medicine", "Qty", "Price", "Total" ]],
    body: bill.items.map((item) => [
      item.medicineName,
      item.quantity,
      `Rs. ${item.price}`,
      `Rs. ${item.total}`,
    ]),
  });

  const finalY = (doc as any).lastAutoTable.finalY;

  doc.setFontSize(14);

doc.text(
  `Grand Total: Rs. ${bill.total}`,
  130,
  finalY + 20
);

doc.setFontSize(11);

doc.text(
  "Thank You For Visiting!",
  20,
  finalY + 40
);

doc.text(
  "Get Well Soon 😊",
  20,
  finalY + 47
);

  doc.save(`${bill.invoiceNo}.pdf`);
}

