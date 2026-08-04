export interface Medicine {
  id: number;
  
  name: string;
  category: string;
  company: string;
  batchNo: string;
  purchasePrice: number;
  sellingPrice: number;
  stock: number;
  expiry: string;
}

export interface MedicineFormData {
  name: string;
  category: string;
  company: string;
  batchNo: string;
  purchasePrice: number;
  sellingPrice: number;
  stock: number;
  expiry: string;
}


