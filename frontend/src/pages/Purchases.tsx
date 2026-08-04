import { useEffect, useState } from "react";
import toast from "react-hot-toast";

import PurchaseAPI from "../api/purchaseApi";
import API from "../api/medicineApi";
import SupplierAPI from "../api/supplierApi";

import type { Supplier } from "../types/supplier";
import type { Medicine } from "../types/medicine";
import type { Purchase } from "../types/purchase";

function Purchases() {
  const [suppliers, setSuppliers] = useState<Supplier[]>([]);
  const [medicines, setMedicines] = useState<Medicine[]>([]);
  const [, setPurchases] = useState<Purchase[]>([]);

  const [supplierId, setSupplierId] = useState("");
  const [medicineId, setMedicineId] = useState("");

  const [newMedicine, setNewMedicine] = useState(false);

  const [medicineName, setMedicineName] = useState("");
  const [category, setCategory] = useState("");
  const [company, setCompany] = useState("");
  const [batchNo, setBatchNo] = useState("");
  const [expiry, setExpiry] = useState("");

  const [quantity, setQuantity] = useState(1);
  const [purchasePrice, setPurchasePrice] = useState(0);
  const [sellingPrice, setSellingPrice] = useState(0);

  const fetchData = async () => {
    try {
      const [purchaseRes, medicineRes, supplierRes] =
        await Promise.all([
          PurchaseAPI.get("/purchases"),
          API.get("/medicines"),
          SupplierAPI.get("/suppliers"),
        ]);

      if (purchaseRes.data.success) {
        setPurchases(purchaseRes.data.data);
      }

      if (medicineRes.data.success) {
        setMedicines(medicineRes.data.data);
      }

      if (supplierRes.data.success) {
        setSuppliers(supplierRes.data.data);
      }
    } catch (error) {
      console.error(error);
      toast.error("Failed to load data");
    }
  };

  useEffect(() => {
    fetchData();
  }, []);
    const handleAddPurchase = async () => {
  const supplier = suppliers.find(
    (s) => s.id === Number(supplierId)
  );

  if (!supplier) {
    toast.error("Select Supplier");
    return;
  }

  let selectedMedicine: Medicine;

  // ==========================
  // NEW MEDICINE
  // ==========================
  if (newMedicine) {
    if (
      !medicineName ||
      !category ||
      !company ||
      !batchNo ||
      !expiry
    ) {
      toast.error("Fill all medicine details");
      return;
    }

    if (sellingPrice <= purchasePrice) {
      toast.error(
        "Selling price should be greater than purchase price."
      );
      return;
    }

    try {
      const medicineResponse = await API.post("/medicines", {
        name: medicineName,
        category,
        company,
        batchNo,
        purchasePrice,
        sellingPrice,
        stock: quantity,
        expiry,
      });

      if (!medicineResponse.data.success) {
        toast.error("Failed to add medicine");
        return;
      }

      selectedMedicine = {
  id: medicineResponse.data.data.id,
  name: medicineName,
  category,
  company,
  batchNo,
  purchasePrice,
  sellingPrice,
  stock: quantity,
  expiry,
};
    } catch (error) {
      console.error(error);
      toast.error("Failed to add medicine");
      return;
    }
  }

  // ==========================
  // EXISTING MEDICINE
  // ==========================
  else {
    const medicine = medicines.find(
      (m) => m.id === Number(medicineId)
    );

    if (!medicine) {
      toast.error("Select Medicine");
      return;
    }

    selectedMedicine = medicine;
  }
console.log("FINAL PURCHASE DATA", {
  supplierId: supplier.id,
  supplierName: supplier.name,
  medicineId: selectedMedicine.id,
  medicineName: selectedMedicine.name,
  quantity,
  purchasePrice,
  total: quantity * purchasePrice,
});
  // ==========================
  // SAVE PURCHASE
  // ==========================
  try {
  const purchaseResponse = await PurchaseAPI.post("/purchases", {
    supplierId: supplier.id,
    supplierName: supplier.name,
    medicineId: selectedMedicine.id,
    medicineName: selectedMedicine.name,
    quantity,
    purchasePrice,
    total: quantity * purchasePrice,
    isNewMedicine: newMedicine,
  });

  if (purchaseResponse.data.success) {
    toast.success("Purchase Added Successfully");

    await fetchData();

    // Reset Form
    setSupplierId("");
    setMedicineId("");
    setNewMedicine(false);

    setMedicineName("");
    setCategory("");
    setCompany("");
    setBatchNo("");
    setExpiry("");

    setQuantity(1);
    setPurchasePrice(0);
    setSellingPrice(0);
  }
} catch
   (error) {
    console.error(error);
    toast.error("Failed to add purchase");
  }
};
      return (
  <div className="space-y-6">
    <h1 className="text-3xl font-bold">
      Purchase Management
    </h1>

    <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-6">

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

        {/* Supplier */}
        <select
          value={supplierId}
          onChange={(e) =>
            setSupplierId(e.target.value)
          }
          className="border p-3 rounded-lg"
        >
          <option value="">
            Select Supplier
          </option>

          {suppliers.map((supplier) => (
            <option
              key={supplier.id}
              value={supplier.id}
            >
              {supplier.name}
            </option>
          ))}
        </select>

        {/* Existing / New Medicine */}
        <div className="flex gap-3">
          <button
            type="button"
            onClick={() => setNewMedicine(false)}
            className={`px-4 py-2 rounded ${
              !newMedicine
                ? "bg-blue-600 text-white"
                : "bg-gray-200"
            }`}
          >
            Existing Medicine
          </button>

          <button
            type="button"
            onClick={() => setNewMedicine(true)}
            className={`px-4 py-2 rounded ${
              newMedicine
                ? "bg-green-600 text-white"
                : "bg-gray-200"
            }`}
          >
            New Medicine
          </button>
        </div>

        {/* Existing Medicine */}
        {!newMedicine && (
          <select
            value={medicineId}
            onChange={(e) =>
              setMedicineId(e.target.value)
            }
            className="border p-3 rounded-lg"
          >
            <option value="">
              Select Medicine
            </option>

            {medicines.map((medicine) => (
              <option
                key={medicine.id}
                value={medicine.id}
              >
                {medicine.name}
              </option>
            ))}
          </select>
        )}
        {/* New Medicine */}
        {newMedicine && (
          <>
            <input
              type="text"
              placeholder="Medicine Name"
              value={medicineName}
              onChange={(e) =>
                setMedicineName(e.target.value)
              }
              className="border p-3 rounded-lg"
            />

            <input
              type="text"
              placeholder="Category"
              value={category}
              onChange={(e) =>
                setCategory(e.target.value)
              }
              className="border p-3 rounded-lg"
            />

            <input
              type="text"
              placeholder="Company"
              value={company}
              onChange={(e) =>
                setCompany(e.target.value)
              }
              className="border p-3 rounded-lg"
            />

            <input
              type="text"
              placeholder="Batch No"
              value={batchNo}
              onChange={(e) =>
                setBatchNo(e.target.value)
              }
              className="border p-3 rounded-lg"
            />

            <input
              type="date"
              value={expiry}
              onChange={(e) =>
                setExpiry(e.target.value)
              }
              className="border p-3 rounded-lg"
            />

            <input
              type="number"
              placeholder="Selling Price"
              value={sellingPrice || ""}
              onChange={(e) =>
                setSellingPrice(Number(e.target.value))
              }
              className="border p-3 rounded-lg"
            />
          </>
        )}

        <input
          type="number"
          placeholder="Quantity"
          value={quantity}
          onChange={(e) =>
            setQuantity(Number(e.target.value))
          }
          className="border p-3 rounded-lg"
        />

        <input
          type="number"
          placeholder="Purchase Price"
          value={purchasePrice || ""}
          onChange={(e) =>
            setPurchasePrice(Number(e.target.value))
          }
          className="border p-3 rounded-lg"
        />

      </div>

      <button
        type="button"
        onClick={handleAddPurchase}
        className="mt-6 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg transition"
      >
        Add Purchase
      </button>

    </div>
  </div>
);
}

export default Purchases;