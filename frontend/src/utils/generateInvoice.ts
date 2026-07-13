import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import type { Bill } from "../types/bill";

export function generateInvoice(bill: Bill) {
  const doc = new jsPDF();

  doc.setFontSize(20);
  doc.text("MediFlow ERP", 14, 20);

  doc.setFontSize(12);
  doc.text("Medical Store Invoice", 14, 30);

  doc.text(`Invoice No: ${bill.invoiceNo}`, 14, 42);
  doc.text(`Date: ${bill.date}`, 14, 50);

  doc.text(`Customer: ${bill.customerName}`, 14, 60);
  doc.text(`Phone: ${bill.customerPhone}`, 14, 68);

  autoTable(doc, {
    startY: 80,
    head: [["Medicine", "Qty", "Price", "Total"]],
    body: bill.items.map((item) => [
      item.medicineName,
      item.quantity,
      `₹${item.price}`,
      `₹${item.total}`,
    ]),
  });

  const finalY = (doc as any).lastAutoTable.finalY;

  doc.setFontSize(16);

  doc.text(
    `Grand Total : ₹${bill.grandTotal}`,
    14,
    finalY + 15
  );

  doc.save(`${bill.invoiceNo}.pdf`);
}
