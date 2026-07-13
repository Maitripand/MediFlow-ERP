import { useEffect, useMemo, useState } from "react";

import InventoryHeader from "../components/inventory/InventoryHeader";
import SearchBar from "../components/inventory/SearchBar";
import MedicineTable from "../components/inventory/MedicineTable";
import MedicineForm from "../components/inventory/MedicineForm";

import type {
  Medicine,
  MedicineFormData,
} from "../types/medicine";


function Inventory() {


  const [search, setSearch] = useState("");

  const [showForm, setShowForm] = useState(false);


  const [editingMedicine, setEditingMedicine] =
    useState<Medicine | null>(null);



  const [medicines, setMedicines] = useState<Medicine[]>([]);



  // Load Medicines from LocalStorage

  useEffect(() => {


    const savedMedicines =
      localStorage.getItem("medicines");


    if(savedMedicines){

      setMedicines(
        JSON.parse(savedMedicines)
      );

    }
    else{


      const defaultMedicines:Medicine[] = [

        {
          id:1,
          name:"Paracetamol 500",
          category:"Tablet",
          company:"Sun Pharma",
          batchNo:"SUN001",
          purchasePrice:18,
          sellingPrice:25,
          stock:120,
          expiry:"2027-05-10",
        },


        {
          id:2,
          name:"Amoxicillin",
          category:"Capsule",
          company:"Cipla",
          batchNo:"CIP201",
          purchasePrice:60,
          sellingPrice:80,
          stock:60,
          expiry:"2026-12-15",
        },


        {
          id:3,
          name:"Crocin",
          category:"Tablet",
          company:"GSK",
          batchNo:"GSK301",
          purchasePrice:22,
          sellingPrice:30,
          stock:18,
          expiry:"2026-09-20",
        },

      ];


      setMedicines(defaultMedicines);


      localStorage.setItem(
        "medicines",
        JSON.stringify(defaultMedicines)
      );


    }


  }, []);





  // Search Filter

  const filteredMedicines = useMemo(()=>{


    return medicines.filter(

      (medicine)=>

        medicine.name
        .toLowerCase()
        .includes(search.toLowerCase())


        ||

        medicine.company
        .toLowerCase()
        .includes(search.toLowerCase())


        ||

        medicine.category
        .toLowerCase()
        .includes(search.toLowerCase())


        ||

        medicine.batchNo
        .toLowerCase()
        .includes(search.toLowerCase())


    );


  },[medicines,search]);







  // Add Medicine

  const handleAddMedicine = (

    medicine:MedicineFormData

  )=>{


    const newMedicine:Medicine = {


      id:Date.now(),

      ...medicine,


    };



    const updatedMedicines = [

      ...medicines,

      newMedicine

    ];



    setMedicines(updatedMedicines);



    localStorage.setItem(

      "medicines",

      JSON.stringify(updatedMedicines)

    );



    setShowForm(false);


  };








  // Edit Medicine

  const handleEditMedicine = (

    medicine:Medicine

  )=>{


    setEditingMedicine(medicine);

    setShowForm(true);


  };








  // Update Medicine

  const handleUpdateMedicine = (

    updatedMedicine:MedicineFormData

  )=>{


    if(!editingMedicine) return;



    const updatedMedicines = medicines.map(

      (medicine)=>

        medicine.id === editingMedicine.id

        ?

        {

          ...medicine,

          ...updatedMedicine

        }

        :

        medicine

    );



    setMedicines(updatedMedicines);



    localStorage.setItem(

      "medicines",

      JSON.stringify(updatedMedicines)

    );



    setEditingMedicine(null);

    setShowForm(false);


  };








  // Delete Medicine

  const handleDeleteMedicine = (

    id:number

  )=>{


    const confirmDelete = window.confirm(

      "Are you sure you want to delete this medicine?"

    );


    if(!confirmDelete) return;




    const updatedMedicines = medicines.filter(

      (medicine)=>

        medicine.id !== id

    );



    setMedicines(updatedMedicines);



    localStorage.setItem(

      "medicines",

      JSON.stringify(updatedMedicines)

    );


  };








  return (

    <div className="space-y-6">


      <InventoryHeader

        onAddMedicine={()=>{

          setEditingMedicine(null);

          setShowForm(true);

        }}

      />



      <SearchBar

        search={search}

        setSearch={setSearch}

      />




      <MedicineTable

        medicines={filteredMedicines}

        onEdit={handleEditMedicine}

        onDelete={handleDeleteMedicine}

      />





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


          onClose={()=>{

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
