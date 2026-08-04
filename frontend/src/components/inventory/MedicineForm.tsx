import { useState } from "react";
import type { MedicineFormData } from "../../types/medicine";
import toast from "react-hot-toast";
interface MedicineFormProps {
  onSave: (medicine: MedicineFormData) => void;
  onClose: () => void;
  initialData?: MedicineFormData;
  isEditing?: boolean;
}
const defaultCategories = [
  "Tablet",
  "Capsule",
  "Syrup",
  "Injection",
  "Cream",
  "Ointment",
  "Drops",
  "Powder",
  "Gel",
  "Lotion",
  "Inhaler",
  "Other...",
];

const defaultCompanies = [
  "Sun Pharma",
  "Cipla",
  "Dr. Reddy's",
  "Lupin",
  "Torrent",
  "Zydus",
  "Abbott",
  "Alkem",
  "Mankind",
  "Glenmark",
  "Other...",
];
function MedicineForm({
  onSave,
  onClose,
  initialData,
  isEditing = false,
}: MedicineFormProps) {

  const [categories, setCategories] =
    useState(defaultCategories);

  const [companies, setCompanies] =
    useState(defaultCompanies);

  const [customCategory, setCustomCategory] =
    useState("");

  const [customCompany, setCustomCompany] =
    useState("");

  const [formData, setFormData] =
  useState<MedicineFormData>(
    initialData ?? {
      name: "",
      category: "",
      company: "",
      batchNo: "",
      purchasePrice: 0,
      sellingPrice: 0,
      stock: 0,
      expiry: "",
    }
  );

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement
    >
  ) => {

    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,

      [name]:
        name === "purchasePrice" ||
        name === "sellingPrice" ||
        name === "stock"
          ? Number(value)
          : value,

    }));
  };

  const handleSubmit = (
    e: React.FormEvent
  ) => {

    e.preventDefault();

    if (formData.sellingPrice < formData.purchasePrice) {
toast.error("Selling price cannot be less than Purchase Price.");
      
      return;
    }

    let finalCategory =
      formData.category;

    let finalCompany =
      formData.company;

    if (
      formData.category ===
      "Other..."
    ) {

      finalCategory =
        customCategory.trim();

      if (
        finalCategory &&
        !categories.includes(finalCategory)
      ) {

        setCategories((prev) => [

          ...prev.slice(0, -1),

          finalCategory,

          "Other...",
        ]);
      }
    }

    if (
      formData.company ===
      "Other..."
    ) {

      finalCompany =
        customCompany.trim();

      if (
        finalCompany &&
        !companies.includes(finalCompany)
      ) {

        setCompanies((prev) => [

          ...prev.slice(0, -1),

          finalCompany,

          "Other...",
        ]);
      }
    }

    onSave({

      ...formData,

      category: finalCategory,

      company: finalCompany,

    });

    onClose();
  };

  return (

    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex justify-center items-center p-5 z-50">

      <div className="bg-white dark:bg-gray-800 dark:bg-gray-800  rounded-2xl shadow-2xl w-full max-w-5xl max-h-[90vh] overflow-y-auto p-8">

        <div className="border-b pb-5 mb-8">

          <h2 className="text-3xl font-bold text-blue-700">

            Add New Medicine

          </h2>

          <p className="text-gray-500 dark:text-gray-300 dark:text-gray-300 mt-2">

            Fill all medicine information carefully.

          </p>

        </div>

        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 md:grid-cols-2 gap-5"
        >
                    {/* Medicine Name */}
          <div>
            <label className="block text-sm font-semibold mb-2">
              Medicine Name *
            </label>

            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Paracetamol 650"
              className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none"
              required
            />
          </div>

          {/* Category */}
          <div>
            <label className="block text-sm font-semibold mb-2">
              Category *
            </label>

            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-blue-500"
              required
            >
              <option value="">Select Category</option>

              {categories.map((category) => (
                <option
                  key={category}
                  value={category}
                >
                  {category}
                </option>
              ))}
            </select>

            {formData.category === "Other..." && (
              <input
                type="text"
                placeholder="Enter new category"
                value={customCategory}
                onChange={(e) =>
                  setCustomCategory(e.target.value)
                }
                className="w-full border rounded-lg p-3 mt-3"
                required
              />
            )}
          </div>

          {/* Company */}
          <div>
            <label className="block text-sm font-semibold mb-2">
              Company *
            </label>

            <select
              name="company"
              value={formData.company}
              onChange={handleChange}
              className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-blue-500"
              required
            >
              <option value="">Select Company</option>

              {companies.map((company) => (
                <option
                  key={company}
                  value={company}
                >
                  {company}
                </option>
              ))}
            </select>

            {formData.company === "Other..." && (
              <input
                type="text"
                placeholder="Enter company name"
                value={customCompany}
                onChange={(e) =>
                  setCustomCompany(e.target.value)
                }
                className="w-full border rounded-lg p-3 mt-3"
                required
              />
            )}
          </div>

          {/* Batch Number */}
          <div>
            <label className="block text-sm font-semibold mb-2">
              Batch Number *
            </label>

            <input
              type="text"
              name="batchNo"
              value={formData.batchNo}
              onChange={handleChange}
              placeholder="SUN650-2026"
              className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none"
              required
            />
          </div>
                    {/* Purchase Price */}
          <div>
            <label className="block text-sm font-semibold mb-2">
              Purchase Price (₹) *
            </label>

            <input
              type="number"
              name="purchasePrice"
              value={
                formData.purchasePrice === 0
                  ? ""
                  : formData.purchasePrice
              }
              onChange={handleChange}
              placeholder="20"
              min={0}
              className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none"
              required
            />

            <p className="text-xs text-gray-500 dark:text-gray-300 dark:text-gray-300 mt-1">
              Price paid to supplier.
            </p>
          </div>

          {/* Selling Price */}
          <div>
            <label className="block text-sm font-semibold mb-2">
              Selling Price (₹) *
            </label>

            <input
              type="number"
              name="sellingPrice"
              value={
                formData.sellingPrice === 0
                  ? ""
                  : formData.sellingPrice
              }
              onChange={handleChange}
              placeholder="30"
              min={0}
              className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none"
              required
            />

            <p className="text-xs text-gray-500 dark:text-gray-300 dark:text-gray-300 mt-1">
              Price charged to customer.
            </p>
          </div>

          {/* Stock */}
          <div>
            <label className="block text-sm font-semibold mb-2">
              Stock Quantity *
            </label>

            <input
              type="number"
              name="stock"
              value={
                formData.stock === 0
                  ? ""
                  : formData.stock
              }
              onChange={handleChange}
              placeholder="100"
              min={0}
              className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none"
              required
            />

            <p className="text-xs text-gray-500 dark:text-gray-300 dark:text-gray-300 mt-1">
              Available quantity in stock.
            </p>
          </div>

          {/* Expiry Date */}
          <div>
            <label className="block text-sm font-semibold mb-2">
              Expiry Date *
            </label>

            <input
              type="date"
              name="expiry"
              value={formData.expiry}
              min={new Date().toISOString().split("T")[0]}
              onChange={handleChange}
              className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none"
              required
            />

            <p className="text-xs text-gray-500 dark:text-gray-300 dark:text-gray-300 mt-1">
              Select medicine expiry date.
            </p>
          </div>

          {/* Profit Preview */}
          <div className="md:col-span-2">
            <div className="rounded-xl border border-blue-200 bg-blue-50 p-6">

              <h3 className="text-xl font-bold text-blue-700 mb-4">
                Profit Preview
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

                <div className="bg-white dark:bg-gray-800 dark:bg-gray-800  rounded-lg shadow p-4">
                  <p className="text-gray-500 dark:text-gray-300 dark:text-gray-300 text-sm">
                    Purchase Price
                  </p>

                  <h2 className="text-2xl font-bold mt-2">
                    ₹{formData.purchasePrice || 0}
                  </h2>
                </div>

                <div className="bg-white dark:bg-gray-800 dark:bg-gray-800  rounded-lg shadow p-4">
                  <p className="text-gray-500 dark:text-gray-300 dark:text-gray-300 text-sm">
                    Selling Price
                  </p>

                  <h2 className="text-2xl font-bold text-green-600 mt-2">
                    ₹{formData.sellingPrice || 0}
                  </h2>
                </div>

                <div className="bg-white dark:bg-gray-800 dark:bg-gray-800  rounded-lg shadow p-4">
                  <p className="text-gray-500 dark:text-gray-300 dark:text-gray-300 text-sm">
                    Profit / Unit
                  </p>

                  <h2
                    className={`text-2xl font-bold mt-2 ${
                      formData.sellingPrice >=
                      formData.purchasePrice
                        ? "text-blue-700"
                        : "text-red-600"
                    }`}
                  >
                    ₹
                    {formData.sellingPrice -
                      formData.purchasePrice}
                  </h2>
                </div>

              </div>
            </div>
          </div>
                  {/* Action Buttons */}
          <div className="md:col-span-2 mt-4 flex justify-end gap-4">

            <button
              type="button"
              onClick={onClose}
              className="px-6 py-3 rounded-lg border border-gray-300 bg-white dark:bg-gray-800 dark:bg-gray-800  text-gray-700 hover:bg-gray-100 transition font-medium"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="px-8 py-3 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition font-semibold shadow-lg"
            >
              {isEditing ? "Update Medicine" : "Save Medicine"}
            </button>

          </div>

        </form>

      </div>

    </div>

  );
}

export default MedicineForm;

