export interface BillItem {
  medicineId: number;
  medicineName: string;
  quantity: number;
  price: number;
  total: number;
}

export interface Bill {
  id: number;
  invoiceNo: string;
  customerName: string;
  customerPhone: string;
  items: BillItem[];
  grandTotal: number;
  date: string;
}
