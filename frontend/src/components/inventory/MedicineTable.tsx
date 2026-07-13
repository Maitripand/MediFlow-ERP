import type { Medicine } from "../../types/medicine";

import StockBadge from "./StockBadge";
import ExpiryBadge from "./ExpiryBadge";

import { FaEdit, FaTrash } from "react-icons/fa";


interface MedicineTableProps {

  medicines: Medicine[];

  onEdit: (medicine: Medicine) => void;

  onDelete: (id: number) => void;

}



function MedicineTable({

  medicines,

  onEdit,

  onDelete,

}: MedicineTableProps) {


  return (

    <div className="bg-white rounded-xl shadow overflow-x-auto">


      <table className="min-w-full">


        <thead className="bg-blue-600 text-white">

          <tr>

            <th className="p-3 text-left">Medicine</th>

            <th className="p-3 text-left">Category</th>

            <th className="p-3 text-left">Company</th>

            <th className="p-3 text-left">Batch</th>

            <th className="p-3 text-left">Purchase</th>

            <th className="p-3 text-left">Selling</th>

            <th className="p-3 text-left">Profit</th>

            <th className="p-3 text-left">Stock</th>

            <th className="p-3 text-left">Status</th>

            <th className="p-3 text-left">Expiry</th>

            <th className="p-3 text-left">Expiry Status</th>

            <th className="p-3 text-center">Actions</th>

          </tr>

        </thead>



        <tbody>


        {
          medicines.length === 0 ? (

            <tr>

              <td 
              colSpan={12}
              className="text-center py-8 text-gray-500"
              >
                No medicines found.
              </td>

            </tr>


          ) : (


            medicines.map((medicine)=>(


            <tr
  key={medicine.id}
  className={
    medicine.stock === 0
      ? "bg-red-200"
      : medicine.stock <= 5
      ? "bg-red-100"
      : medicine.stock <= 20
      ? "bg-orange-100"
      : ""
  }
>

                <td className="p-3">
                  {medicine.name}
                </td>


                <td className="p-3">
                  {medicine.category}
                </td>


                <td className="p-3">
                  {medicine.company}
                </td>


                <td className="p-3">
                  {medicine.batchNo}
                </td>


                <td className="p-3">
                  ₹{medicine.purchasePrice}
                </td>


                <td className="p-3">
                  ₹{medicine.sellingPrice}
                </td>


                <td className="p-3 font-semibold text-blue-700">

                  ₹
                  {medicine.sellingPrice - medicine.purchasePrice}

                </td>


                <td>
  {medicine.stock === 0 ? (
    <span className="bg-red-600 text-white px-2 py-1 rounded">
      Out Of Stock
    </span>
  ) : medicine.stock <= 5 ? (
    <span className="bg-red-100 text-red-700 px-2 py-1 rounded">
      Critical ({medicine.stock})
    </span>
  ) : medicine.stock <= 20 ? (
    <span className="bg-orange-100 text-orange-700 px-2 py-1 rounded">
      Low ({medicine.stock})
    </span>
  ) : (
    <span className="bg-green-100 text-green-700 px-2 py-1 rounded">
      {medicine.stock}
    </span>
  )}


  
</td>


                <td className="p-3">

                  <StockBadge stock={medicine.stock}/>

                </td>


                <td className="p-3">
                  {medicine.expiry}
                </td>


                <td className="p-3">

                  <ExpiryBadge expiry={medicine.expiry}/>

                </td>


                <td className="p-3">


                  <div className="flex justify-center gap-2">


                    {/* Edit */}

                    <button

                    onClick={() => onEdit(medicine)}

                    className="bg-yellow-500 hover:bg-yellow-600 text-white p-2 rounded-lg transition"

                    title="Edit Medicine"

                    >

                      <FaEdit/>

                    </button>




                    {/* Delete */}

                    <button

                    onClick={() => onDelete(medicine.id)}

                    className="bg-red-600 hover:bg-red-700 text-white p-2 rounded-lg transition"

                    title="Delete Medicine"

                    >

                      <FaTrash/>

                    </button>



                  </div>


                </td>



              </tr>


            ))

          )

        }


        </tbody>


      </table>


    </div>

  );

}


export default MedicineTable;
