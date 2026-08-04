import {
  restoreData
} from "../utils/restoreData";
import {
  backupData
} from "../utils/backupData";
import {
  exportInventoryExcel
} from "../utils/exportInventoryExcel";
import {
  exportInventoryPDF
} from "../utils/exportInventoryPDF";
import { useEffect, useMemo, useState } from "react";

import InventoryHeader from "../components/inventory/InventoryHeader";
import SearchBar from "../components/inventory/SearchBar";
import MedicineTable from "../components/inventory/MedicineTable";
import MedicineForm from "../components/inventory/MedicineForm";

import type {
  Medicine,
  MedicineFormData,
} from "../types/medicine";
import API from "../api/medicineApi";


function Inventory() {

  const [sortBy, setSortBy] =
    useState("name");
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] =
    useState("All");
  const [companyFilter, setCompanyFilter] =
    useState("All");
  const [showForm, setShowForm] = useState(false);


  const [editingMedicine, setEditingMedicine] =
    useState<Medicine | null>(null);



  const [medicines, setMedicines] = useState<Medicine[]>([]);
  const [currentPage, setCurrentPage] =
    useState(1);

  const itemsPerPage = 5;


  const fetchMedicines = async () => {

    try {

      const res = await API.get("/medicines");

      if (res.data.success) {

        setMedicines(res.data.data);

      }

    } catch (err) {

      console.error("Failed to fetch medicines:", err);

      alert("Cannot connect to backend");

    }

  };

  useEffect(() => {
    fetchMedicines();
  }, []);




  const companies = [
    "All",
    ...Array.from(
      new Set(
        medicines.map(
          (medicine) =>
            medicine.company
        )
      )
    )
  ];
  // Search Filter

  const filteredMedicines = useMemo(() => {

    return medicines.filter(
      (medicine) => {

        const matchesSearch =

          medicine.name
            .toLowerCase()
            .includes(
              search.toLowerCase()
            )

          ||

          medicine.company
            .toLowerCase()
            .includes(
              search.toLowerCase()
            )

          ||

          medicine.category
            .toLowerCase()
            .includes(
              search.toLowerCase()
            )

          ||

          medicine.batchNo
            .toLowerCase()
            .includes(
              search.toLowerCase()
            );

        const matchesCategory =

          categoryFilter === "All"

          ||

          medicine.category
            .toLowerCase()
          ===
          categoryFilter
            .toLowerCase();


        const matchesCompany =

          companyFilter === "All"

          ||

          medicine.company
            .toLowerCase()
          ===
          companyFilter
            .toLowerCase();
        return (
          matchesSearch &&
          matchesCategory &&
          matchesCompany
        );
      }
    );



  }, [
    medicines,
    search,
    categoryFilter,
    companyFilter
  ]);








  const handleAddMedicine = async (
    medicine: MedicineFormData
  ) => {
    try {
      const res = await API.post("/medicines", medicine);

      if (res.data.success) {
        await fetchMedicines();

        setShowForm(false);

        alert("Medicine Added Successfully");
      }
    } catch (error) {
      console.error(error);
      alert("Failed to add medicine");
    }
  };






  // Edit Medicine

  const handleEditMedicine = (

    medicine: Medicine

  ) => {


    setEditingMedicine(medicine);

    setShowForm(true);


  };









  const handleUpdateMedicine = async (
    updatedMedicine: MedicineFormData
  ) => {
    if (!editingMedicine) return;

    try {
      const res = await API.put(
        `/medicines/${editingMedicine.id}`,
        updatedMedicine
      );

      if (res.data.success) {
        await fetchMedicines();

        setEditingMedicine(null);
        setShowForm(false);

        alert("Medicine Updated Successfully");
      }
    } catch (error) {
      console.error(error);
      alert("Failed to update medicine");
    }
  };

  const handleDeleteMedicine = async (
    id: number
  ) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this medicine?"
    );

    if (!confirmDelete) return;

    try {
      const res = await API.delete(`/medicines/${id}`);

      if (res.data.success) {
        await fetchMedicines();

        alert("Medicine Deleted Successfully");
      }
    } catch (error) {
      console.error(error);
      alert("Failed to delete medicine");
    }
  };



  const totalMedicines =
    medicines.length;

  const totalStock =
    medicines.reduce(
      (sum, medicine) =>
        sum + medicine.stock,
      0
    );

  const lowStock =
    medicines.filter(
      (medicine) =>
        medicine.stock <= 20 &&
        medicine.stock > 0
    ).length;

  const outOfStock =
    medicines.filter(
      (medicine) =>
        medicine.stock === 0
    ).length;
  const expiringMedicines =
    medicines.filter(
      (medicine) => {

        const today =
          new Date();

        const expiry =
          new Date(
            medicine.expiry
          );

        const diff =
          expiry.getTime()
          -
          today.getTime();

        const days =
          Math.ceil(
            diff /
            (1000 * 60 * 60 * 24)
          );

        return (
          days >= 0 &&
          days <= 90
        );
      }
    ).length;
  const sortedMedicines =
    [...filteredMedicines].sort(
      (a, b) => {

        if (sortBy === "name") {
          return a.name.localeCompare(
            b.name
          );
        }

        if (sortBy === "stock") {
          return b.stock - a.stock;
        }

        if (sortBy === "expiry") {
          return (
            new Date(a.expiry)
              .getTime()
            -
            new Date(b.expiry)
              .getTime()
          );
        }

        return 0;
      }
    );
  const totalPages =
    Math.ceil(
      sortedMedicines.length /
      itemsPerPage
    );

  const startIndex =
    (currentPage - 1) *
    itemsPerPage;

  const paginatedMedicines =
    sortedMedicines.slice(
      startIndex,
      startIndex +
      itemsPerPage
    );

  const expiredMedicines =
    medicines.filter(
      (medicine) => {

        const today =
          new Date();

        const expiry =
          new Date(
            medicine.expiry
          );

        return (
          expiry < today
        );
      }
    );
  return (

    <div className="space-y-6">


      <InventoryHeader

        onAddMedicine={() => {

          setEditingMedicine(null);

          setShowForm(true);

        }}

      />

      {
        expiredMedicines.length > 0 && (

          <div
            className="
        bg-red-100
        border
        border-red-400
        text-red-700
        p-4
        rounded-lg
      "
          >

            <p className="font-bold">
              ⚠ {expiredMedicines.length}
              medicines have expired.
            </p>

            <div className="mt-2">

              {
                expiredMedicines.map(
                  (medicine) => (

                    <div
                      key={medicine.id}
                    >
                      • {medicine.name}
                    </div>

                  )
                )
              }

            </div>

          </div>

        )
      }
      <div className="flex flex-wrap gap-3 mb-4">

        <button
          onClick={() =>
            exportInventoryExcel(filteredMedicines)
          }
          className="
      bg-green-600
      text-white
      px-4 py-2
      rounded-lg
      hover:bg-green-700
    "
        >
          Export Excel
        </button>

        <button
          onClick={() =>
            exportInventoryPDF(filteredMedicines)
          }
          className="
      bg-red-600
      text-white
      px-4 py-2
      rounded-lg
      hover:bg-red-700
    "
        >
          Export PDF
        </button>

        <button
          onClick={() =>
            backupData()
          }
          className="
      bg-blue-600
      text-white
      px-4 py-2
      rounded-lg
      hover:bg-blue-700
    "
        >
          Backup Data
        </button>

        <label
          className="
      bg-purple-600
      text-white
      px-4 py-2
      rounded-lg
      cursor-pointer
      hover:bg-purple-700
    "
        >
          Restore Backup

          <input
            type="file"
            accept=".json"
            hidden
            onChange={(e) => {
              const file =
                e.target.files?.[0];

              if (file) {
                restoreData(file);

                fetchMedicines();
              }
            }}
          />
        </label>

      </div>

      <SearchBar

        search={search}

        setSearch={setSearch}

      />
      <div className="flex justify-end mb-4">

        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="
      border
      rounded-lg
      p-3
      bg-white
      dark:bg-gray-800
    "
        >

          <option value="name">
            Sort By Name
          </option>

          <option value="stock">
            Sort By Stock
          </option>

          <option value="expiry">
            Sort By Expiry
          </option>

        </select>

      </div>
      <div className="
grid
grid-cols-1
md:grid-cols-2
xl:grid-cols-5
gap-4
mb-6
">

        <div className="
    bg-blue-500
    text-white
    p-6 min-h-30
    flex flex-col justify-center
    rounded-xl
    shadow
  ">
          <h2>Total Medicines</h2>

          <p className="
      text-3xl
      font-bold
    ">
            {totalMedicines}
          </p>
        </div>

        <div className="
    bg-green-500
    text-white
    p-6 min-h-30
    flex flex-col justify-center
    rounded-xl
    shadow
  ">
          <h2>Total Stock</h2>

          <p className="
      text-3xl
      font-bold
    ">
            {totalStock}
          </p>
        </div>

        <div className="
    bg-yellow-500
    text-white
    p-6 min-h-30 
    flex flex-col justify-center
    rounded-xl
    shadow
  ">
          <h2>Low Stock</h2>

          <p className="
      text-3xl
      font-bold
    ">
            {lowStock}
          </p>
        </div>

        <div className="
    bg-red-500
    text-white
    p-6 min-h-30
    flex flex-col justify-center
    rounded-xl
    shadow
  ">
          <h2>Out Of Stock</h2>

          <p className="
      text-3xl
      font-bold
    ">
            {outOfStock}
          </p>
        </div>
        <div className="
bg-orange-500
text-white
p-6 min-h-30
flex flex-col justify-center
rounded-xl
shadow
">

          <h2>
            Expiring Soon
          </h2>

          <p className="
  text-3xl
  font-bold
  ">
            {expiringMedicines}
          </p>

        </div>


      </div>
      <div className="flex gap-4 mb-6 flex-wrap">
        <select
          value={categoryFilter}
          onChange={(e) =>
            setCategoryFilter(
              e.target.value
            )
          }
          className="
      border
      rounded-lg
      p-3
      bg-white dark:bg-gray-800  
    "
        >
          <option value="All">
            All Categories
          </option>

          <option value="Tablet">
            Tablet
          </option>

          <option value="Capsule">
            Capsule
          </option>

          <option value="Syrup">
            Syrup
          </option>

          <option value="Injection">
            Injection
          </option>
        </select>


        <select
          value={companyFilter}
          onChange={(e) =>
            setCompanyFilter(
              e.target.value
            )
          }
          className="
      border
      rounded-lg
      p-3
      bg-white dark:bg-gray-800  
    "
        >

          {companies.map(
            (company) => (
              <option
                key={company}
                value={company}
              >
                {company}
              </option>
            )
          )}

        </select>

      </div>

      <div className="overflow-x-auto">
        <MedicineTable

          medicines={paginatedMedicines}

          onEdit={handleEditMedicine}

          onDelete={handleDeleteMedicine}

        />
        <div
          className="
    flex
    justify-center
    gap-3
    mt-6
  "
        >

          <button
            disabled={
              currentPage === 1
            }
            onClick={() =>
              setCurrentPage(
                currentPage - 1
              )
            }
            className="
      px-4
      py-2
      bg-gray-200
      rounded-lg
      disabled:opacity-50
    "
          >
            Previous
          </button>

          <span
            className="
      px-4
      py-2
      font-semibold
    "
          >
            Page
            {" "}
            {currentPage}
            {" "}
            of
            {" "}
            {totalPages}
          </span>

          <button
            disabled={
              currentPage ===
              totalPages
            }
            onClick={() =>
              setCurrentPage(
                currentPage + 1
              )
            }
            className="
      px-4
      py-2
      bg-gray-200
      rounded-lg
      disabled:opacity-50
    "
          >
            Next
          </button>

        </div>

      </div>


      {

        showForm && (

          <MedicineForm

            onSave={

              editingMedicine

                ?

                handleUpdateMedicine

                :

                handleAddMedicine

            }


            onClose={() => {

              setShowForm(false);

              setEditingMedicine(null);

            }}


            initialData={

              editingMedicine ?? undefined

            }


            isEditing={

              editingMedicine !== null

            }

          />

        )

      }



    </div>

  );

}


export default Inventory;
