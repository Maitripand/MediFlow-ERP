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

  customerId?: number;

  customerName: string;
  customerPhone: string;

  items: BillItem[];

  subtotal?: number;

  discount?: number;
  discountAmount?: number;

  gst?: number;
  gstAmount?: number;

  paymentMethod?: string;

  total: number;        // MySQL column
  billDate: string;     // MySQL column
}