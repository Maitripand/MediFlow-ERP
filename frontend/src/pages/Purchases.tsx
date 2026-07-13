import { useEffect, useState } from "react";
import type { Supplier } from "../types/supplier";
import type { Medicine } from "../types/medicine";
import type { Purchase } from "../types/purchase";

function Purchases() {
  const [suppliers, setSuppliers] =
    useState<Supplier[]>([]);

  const [medicines, setMedicines] =
    useState<Medicine[]>([]);

  const [purchases, setPurchases] =
    useState<Purchase[]>([]);

  const [supplierId, setSupplierId] =
    useState("");

  const [medicineId, setMedicineId] =
    useState("");

  const [newMedicine, setNewMedicine] =
    useState(false);

  const [medicineName, setMedicineName] =
    useState("");

  const [category, setCategory] =
    useState("");

  const [company, setCompany] =
    useState("");

  const [batchNo, setBatchNo] =
    useState("");

  const [expiry, setExpiry] =
    useState("");

  const [quantity, setQuantity] =
    useState(1);

  const [purchasePrice, setPurchasePrice] =
    useState(0);

  const [sellingPrice, setSellingPrice] =
    useState(0);

  useEffect(() => {
    const savedSuppliers =
      localStorage.getItem("suppliers");

    if (savedSuppliers) {
      setSuppliers(
        JSON.parse(savedSuppliers)
      );
    }

    const savedMedicines =
      localStorage.getItem("medicines");

    if (savedMedicines) {
      setMedicines(
        JSON.parse(savedMedicines)
      );
    }

    const savedPurchases =
      localStorage.getItem("purchases");

    if (savedPurchases) {
      setPurchases(
        JSON.parse(savedPurchases)
      );
    }
  }, []);

  const handleAddPurchase = () => {
    const supplier =
      suppliers.find(
        (s) =>
          s.id === Number(supplierId)
      );

    if (!supplier) {
      alert("Select Supplier");
      return;
    }

    let selectedMedicine: Medicine;

    if (newMedicine) {
      if (
        sellingPrice <= purchasePrice
      ) {
        alert(
          "Selling price should be greater than purchase price."
        );
        return;
      }

      if (
        !medicineName ||
        !category ||
        !company ||
        !batchNo ||
        !expiry
      ) {
        alert(
          "Fill all medicine details"
        );
        return;
      }

      selectedMedicine = {
        id: Date.now(),
        name: medicineName,
        category,
        company,
        batchNo,
        purchasePrice,
        sellingPrice,
        stock: quantity,
        expiry,
      };

      const updatedMedicines = [
        ...medicines,
        selectedMedicine,
      ];

      setMedicines(
        updatedMedicines
      );

      localStorage.setItem(
        "medicines",
        JSON.stringify(
          updatedMedicines
        )
      );
    } else {
      const medicine =
        medicines.find(
          (m) =>
            m.id ===
            Number(medicineId)
        );

      if (!medicine) {
        alert(
          "Select Medicine"
        );
        return;
      }

      selectedMedicine = medicine;

      const updatedMedicines =
        medicines.map((m) =>
          m.id === medicine.id
            ? {
                ...m,
                stock:
                  m.stock +
                  quantity,
                purchasePrice,
              }
            : m
        );

      setMedicines(
        updatedMedicines
      );

      localStorage.setItem(
        "medicines",
        JSON.stringify(
          updatedMedicines
        )
      );
    }

    const purchase: Purchase = {
      id: Date.now(),
      supplierId:
        supplier.id,
      supplierName:
        supplier.name,
      medicineId:
        selectedMedicine.id,
      medicineName:
        selectedMedicine.name,
      quantity,
      purchasePrice,
      total:
        quantity *
        purchasePrice,
      date:
        new Date().toLocaleString(),
    };

    const updatedPurchases = [
      ...purchases,
      purchase,
    ];

    setPurchases(
      updatedPurchases
    );

    localStorage.setItem(
      "purchases",
      JSON.stringify(
        updatedPurchases
      )
    );

    alert(
      "Purchase Added Successfully"
    );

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
  };

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">
        Purchase Management
      </h1>

      <div className="bg-white rounded-xl shadow p-6">

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

          <select
            value={supplierId}
            onChange={(e) =>
              setSupplierId(
                e.target.value
              )
            }
            className="border p-3 rounded-lg"
          >
            <option value="">
              Select Supplier
            </option>

            {suppliers.map(
              (supplier) => (
                <option
                  key={
                    supplier.id
                  }
                  value={
                    supplier.id
                  }
                >
                  {
                    supplier.name
                  }
                </option>
              )
            )}
          </select>

          <div className="flex gap-3">
            <button
              onClick={() =>
                setNewMedicine(
                  false
                )
              }
              className={`px-4 py-2 rounded ${
                !newMedicine
                  ? "bg-blue-600 text-white"
                  : "bg-gray-200"
              }`}
            >
              Existing Medicine
            </button>

            <button
              onClick={() =>
                setNewMedicine(
                  true
                )
              }
              className={`px-4 py-2 rounded ${
                newMedicine
                  ? "bg-green-600 text-white"
                  : "bg-gray-200"
              }`}
            >
              New Medicine
            </button>
          </div>

          {!newMedicine && (
            <select
              value={
                medicineId
              }
              onChange={(e) =>
                setMedicineId(
                  e.target.value
                )
              }
              className="border p-3 rounded-lg"
            >
              <option value="">
                Select Medicine
              </option>

              {medicines.map(
                (
                  medicine
                ) => (
                  <option
                    key={
                      medicine.id
                    }
                    value={
                      medicine.id
                    }
                  >
                    {
                      medicine.name
                    }
                  </option>
                )
              )}
            </select>
          )}

          {newMedicine && (
            <>
              <input
                type="text"
                placeholder="Medicine Name"
                value={
                  medicineName
                }
                onChange={(e) =>
                  setMedicineName(
                    e.target.value
                  )
                }
                className="border p-3 rounded-lg"
              />

              <input
                type="text"
                placeholder="Category"
                value={
                  category
                }
                onChange={(e) =>
                  setCategory(
                    e.target.value
                  )
                }
                className="border p-3 rounded-lg"
              />

              <input
                type="text"
                placeholder="Company"
                value={
                  company
                }
                onChange={(e) =>
                  setCompany(
                    e.target.value
                  )
                }
                className="border p-3 rounded-lg"
              />

              <input
                type="text"
                placeholder="Batch No"
                value={batchNo}
                onChange={(e) =>
                  setBatchNo(
                    e.target.value
                  )
                }
                className="border p-3 rounded-lg"
              />

              <input
                type="date"
                value={expiry}
                onChange={(e) =>
                  setExpiry(
                    e.target.value
                  )
                }
                className="border p-3 rounded-lg"
              />

              <input
                type="number"
                placeholder="Selling Price"
                value={
                  sellingPrice ||
                  ""
                }
                onChange={(e) =>
                  setSellingPrice(
                    Number(
                      e.target
                        .value
                    )
                  )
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
              setQuantity(
                Number(
                  e.target.value
                )
              )
            }
            className="border p-3 rounded-lg"
          />

          <input
            type="number"
            placeholder="Purchase Price"
            value={
              purchasePrice ||
              ""
            }
            onChange={(e) =>
              setPurchasePrice(
                Number(
                  e.target.value
                )
              )
            }
            className="border p-3 rounded-lg"
          />
        </div>

        <button
          onClick={
            handleAddPurchase
          }
          className="mt-6 bg-blue-600 text-white px-6 py-3 rounded-lg"
        >
          Add Purchase
        </button>
      </div>
    </div>
  );
}

export default Purchases;