export interface Purchase {
  id: number;
  supplierId: number;
  supplierName: string;
  medicineId: number;
  medicineName: string;
  quantity: number;
  purchasePrice: number;
  total: number;
  date: string;
}