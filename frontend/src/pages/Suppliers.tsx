import { useEffect, useState } from "react";
import type { Supplier } from "../types/supplier";
import toast from "react-hot-toast";
import SupplierAPI from "../api/supplierApi";
function Suppliers() {
  const [suppliers, setSuppliers] =
    useState<Supplier[]>([]);
    const [name, setName] = useState("");
const [company, setCompany] = useState("");
const [phone, setPhone] = useState("");
const [email, setEmail] = useState("");
const [address, setAddress] = useState("");
const [editingId, setEditingId] =
  useState<number | null>(null);

const fetchSuppliers = async () => {
  try {
    const res = await SupplierAPI.get("/suppliers");

    if (res.data.success) {
      setSuppliers(res.data.data);
    }
  } catch (error) {
    console.error("Failed to fetch suppliers", error);
  }
};
  
  useEffect(() => {
  fetchSuppliers();
}, []);
  const handleAddSupplier = () => {
  if (!name || !company || !phone) {
    toast.error("Please fill required fields");
    return;
  }

  if (editingId !== null) {
    const updatedSuppliers = suppliers.map(
      (supplier) =>
        supplier.id === editingId
          ? {
              ...supplier,
              name,
              company,
              phone,
              email,
              address,
            }
          : supplier
    );

    setSuppliers(updatedSuppliers);

    localStorage.setItem(
      "suppliers",
      JSON.stringify(updatedSuppliers)
    );

    setEditingId(null);
  } else {
    const newSupplier: Supplier = {
      id: Date.now(),
      name,
      company,
      phone,
      email,
      address,
    };

    const updatedSuppliers = [
      ...suppliers,
      newSupplier,
    ];

    setSuppliers(updatedSuppliers);

    localStorage.setItem(
      "suppliers",
      JSON.stringify(updatedSuppliers)
    );
  }

  setName("");
  setCompany("");
  setPhone("");
  setEmail("");
  setAddress("");
};
const handleDeleteSupplier = (
  id: number
) => {
  const confirmDelete =
    window.confirm(
      "Are you sure you want to delete this supplier?"
    );

  if (!confirmDelete) return;

  const updatedSuppliers =
    suppliers.filter(
      (supplier) =>
        supplier.id !== id
    );

  setSuppliers(updatedSuppliers);

  localStorage.setItem(
    "suppliers",
    JSON.stringify(updatedSuppliers)
  );
};

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">
        Supplier Management
      </h1>

      <div className="bg-white dark:bg-gray-800  rounded-xl shadow p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">

  <input
    type="text"
    placeholder="Supplier Name"
    value={name}
    onChange={(e) =>
      setName(e.target.value)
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
    placeholder="Phone"
    value={phone}
    onChange={(e) =>
      setPhone(e.target.value)
    }
    className="border p-3 rounded-lg"
  />

  <input
    type="email"
    placeholder="Email"
    value={email}
    onChange={(e) =>
      setEmail(e.target.value)
    }
    className="border p-3 rounded-lg"
  />

  <textarea
    placeholder="Address"
    value={address}
    onChange={(e) =>
      setAddress(e.target.value)
    }
    className="border p-3 rounded-lg md:col-span-2"
  />

</div>

<button
  onClick={handleAddSupplier}
  className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg mb-6"
>
  {
    editingId !== null
      ? "Update Supplier"
      : "Add Supplier"
  }
</button>
        {suppliers.length === 0 ? (
          <p>No suppliers added.</p>
        ) : (
         suppliers.map((supplier) => (
  <div
    key={supplier.id}
    className="border-b py-4 flex justify-between items-center"
  >
    <div>
      <h2 className="font-bold text-lg">
        {supplier.name}
      </h2>

      <p>
        Company: {supplier.company}
      </p>

      <p>
        Phone: {supplier.phone}
      </p>

      <p>
        Email: {supplier.email}
      </p>

      <p>
        Address: {supplier.address}
      </p>
    </div>

    <div className="flex gap-2">

  <button
    onClick={() => {
      setEditingId(supplier.id);

      setName(supplier.name);
      setCompany(supplier.company);
      setPhone(supplier.phone);
      setEmail(supplier.email);
      setAddress(supplier.address);
    }}
    className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded"
  >
    Edit
  </button>

  <button
    onClick={() =>
      handleDeleteSupplier(
        supplier.id
      )
    }
    className="
bg-red-600
hover:bg-red-700
text-white
px-4
py-2
rounded-lg
shadow
transition
duration-300
"
  >
    Delete
  </button>

</div>
  </div>
)))
       }
      </div>
    </div>
  );
}

export default Suppliers;