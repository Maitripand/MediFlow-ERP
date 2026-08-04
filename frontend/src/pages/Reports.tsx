import { useEffect, useState } from "react";
import type { Bill } from "../types/bill";
import type { Purchase } from "../types/purchase";

import {
  FaMoneyBillWave,
  FaShoppingCart,
  FaFileInvoice,
  FaChartLine,
} from "react-icons/fa";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";

import { Line, Bar } from "react-chartjs-2";

import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

import * as XLSX from "xlsx";
import { saveAs } from "file-saver";

import toast from "react-hot-toast";

import BillAPI from "../api/billApi";
import PurchaseAPI from "../api/purchaseApi";
import MedicineAPI from "../api/medicineApi";


ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
);



interface Medicine {
  id:number;
  name:string;
  purchasePrice:number;
  sellingPrice:number;
}



function Reports() {


const [bills,setBills] =
useState<Bill[]>([]);


const [purchases,setPurchases] =
useState<Purchase[]>([]);


const [medicines,setMedicines] =
useState<Medicine[]>([]);


const [search,setSearch] =
useState("");



// ======================
// Load Reports Data
// ======================

useEffect(()=>{


const loadData = async()=>{


try{


const billResponse =
await BillAPI.get("/bills");


const purchaseResponse =
await PurchaseAPI.get("/purchases");


const medicineResponse =
await MedicineAPI.get("/medicines");



if(billResponse.data.success){

setBills(
billResponse.data.data
);

}



if(purchaseResponse.data.success){

setPurchases(
purchaseResponse.data.data
);

}



if(medicineResponse.data.success){

setMedicines(
medicineResponse.data.data
);

}



}
catch(error){

console.log(error);

toast.error(
"Failed to load reports"
);

}


};


loadData();


},[]);





// ======================
// Sales & Purchase
// ======================


const totalSales =
bills.reduce(
(sum,bill)=>
sum + Number(bill.total || 0),
0
);



const totalPurchases =
purchases.reduce(
(sum,purchase)=>
sum + Number(purchase.total || 0),
0
);





// ======================
// Calculate Medicine Cost
// ======================


const soldMedicinesCost =

bills.reduce(
(total,bill)=>{


const billCost =

bill.items.reduce(
(sum,item)=>{


const medicine =
medicines.find(
(m)=>
m.name === item.medicineName
);



if(!medicine)
return sum;



return (
sum +
Number(medicine.purchasePrice || 0) *
Number(item.quantity || 0)
);


},
0
);



return total + billCost;


},
0
);






// ======================
// Profit
// ======================


const totalProfit =
totalSales -
soldMedicinesCost;



const profitPercentage =

soldMedicinesCost > 0

?

(
(totalProfit /
soldMedicinesCost)
*
100
).toFixed(2)

:

"0";





// ======================
// Top Selling Medicine
// ======================


const medicineSales:
Record<string,number>
={};



bills.forEach(
(bill)=>{


bill.items.forEach(
(item)=>{


const name =
item.medicineName;



medicineSales[name] =

(
medicineSales[name] || 0
)
+
Number(item.quantity);



});

});




const topMedicines =

Object.entries(
medicineSales
)
.sort(
(a,b)=>
b[1]-a[1]
)
.slice(0,5);




const filteredMedicines =

topMedicines.filter(
(item)=>

item[0]
.toLowerCase()
.includes(
search.toLowerCase()
)

);





// ======================
// Top Medicine Chart
// ======================


const topMedicineChart = {


labels:

filteredMedicines.map(
(item)=>item[0]
),



datasets:[{


label:
"Quantity Sold",



data:

filteredMedicines.map(
(item)=>item[1]
),



borderRadius:10,


backgroundColor:[
"#3b82f6",
"#22c55e",
"#f59e0b",
"#ef4444",
"#8b5cf6",
],


}],


};





// ======================
// Sales Trend Chart
// ======================


const salesChartData = {


labels:

bills.map(
(bill)=>

new Date(
bill.billDate
)
.toLocaleDateString()

),



datasets:[{


label:
"Sales ₹",



data:

bills.map(
(bill)=>
Number(bill.total)
),



fill:true,

tension:0.4,


backgroundColor:
"#93c5fd",


borderColor:
"#2563eb",


}],


};





// ======================
// Dashboard Cards
// ======================


const cards = [


{
title:"Total Sales",
value:`₹${totalSales.toFixed(2)}`,
icon:<FaMoneyBillWave/>
},


{
title:"Total Purchases",
value:`₹${totalPurchases.toFixed(2)}`,
icon:<FaShoppingCart/>
},


{
title:"Profit",
value:`₹${totalProfit.toFixed(2)}`,
icon:<FaChartLine/>
},


{
title:"Bills Generated",
value:bills.length,
icon:<FaFileInvoice/>
},


{
title:"Profit %",
value:`${profitPercentage}%`,
icon:<FaChartLine/>
}


];





// ======================
// Delete Bill
// ======================


const handleDeleteBill =
async(id:number)=>{


const confirmDelete =
window.confirm(
"Are you sure you want to delete this bill?"
);



if(!confirmDelete)
return;



try{


const response =
await BillAPI.delete(
`/bills/${id}`
);



if(response.data.success){


setBills(
bills.filter(
(bill)=>
bill.id !== id
)
);


toast.success(
"Bill deleted"
);


}


}
catch(error){

console.log(error);

toast.error(
"Delete failed"
);


}


};





// ======================
// PDF Export
// ======================


const exportPDF = ()=>{


const doc =
new jsPDF();



doc.setFontSize(18);

doc.text(
"MediFlow ERP Report",
14,
20
);



doc.setFontSize(12);



doc.text(
`Total Sales: ₹${totalSales}`,
14,
40
);



doc.text(
`Total Purchases: ₹${totalPurchases}`,
14,
50
);



doc.text(
`Profit: ₹${totalProfit}`,
14,
60
);




autoTable(doc,{

startY:80,


head:[
[
"Medicine",
"Quantity Sold"
]
],


body:

topMedicines.map(
(item)=>[
item[0],
item[1]
]
)


});



doc.save(
"MediFlow_Report.pdf"
);


};





// ======================
// Excel Export
// ======================


const exportToExcel = ()=>{


const worksheet =

XLSX.utils.json_to_sheet(

bills.map(
(bill)=>({


Invoice:
bill.invoiceNo,


Customer:
bill.customerName,


Phone:
bill.customerPhone,


Date:
new Date(
bill.billDate
)
.toLocaleDateString(),


Total:
bill.total


})

)

);



const workbook =
XLSX.utils.book_new();



XLSX.utils.book_append_sheet(

workbook,

worksheet,

"Reports"

);



const excelBuffer =
XLSX.write(
workbook,
{
bookType:"xlsx",
type:"array"
}
);



const data =
new Blob(
[excelBuffer],
{
type:
"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
}
);



saveAs(
data,
"Reports.xlsx"
);


};
return (
  <div className="space-y-8 p-6">

    <h1 className="text-3xl font-bold">
      Reports Dashboard
    </h1>


    {/* Export Buttons */}
    <div className="flex gap-4">

      <button
        onClick={exportPDF}
        className="
        bg-green-600
        text-white
        px-5
        py-2
        rounded-lg
        hover:bg-green-700
        "
      >
        Download PDF
      </button>


      <button
        onClick={exportToExcel}
        className="
        bg-blue-600
        text-white
        px-5
        py-2
        rounded-lg
        hover:bg-blue-700
        "
      >
        Export Excel
      </button>

    </div>



    {/* Cards */}

    <div className="
    grid
    grid-cols-1
    md:grid-cols-2
    xl:grid-cols-5
    gap-6
    ">

      {
        cards.map(
          (card,index)=>(

          <div
          key={index}
          className="
          bg-white
          dark:bg-gray-800
          rounded-2xl
          shadow-md
          p-6
          "
          >

            <div className="text-4xl text-blue-600">
              {card.icon}
            </div>


            <h2 className="
            mt-4
            text-gray-500
            dark:text-gray-300
            ">
              {card.title}
            </h2>


            <p className="
            text-3xl
            font-bold
            mt-2
            ">
              {card.value}
            </p>


          </div>

        ))

      }

    </div>





    {/* Recent Bills */}

    <div className="
    bg-white
    dark:bg-gray-800
    rounded-2xl
    shadow-md
    p-6
    ">


      <h2 className="
      text-2xl
      font-bold
      mb-4
      ">
        Recent Bills
      </h2>



      {
        bills.length===0 ?


        <p>
          No bills generated
        </p>


        :


        <table
        className="
        w-full
        rounded-xl
        overflow-hidden
        shadow
        "
        >

          <thead
          className="
          bg-blue-700
          text-white
          "
          >

            <tr>

              <th className="p-3">
                Invoice
              </th>


              <th className="p-3">
                Customer
              </th>


              <th className="p-3">
                Amount
              </th>


              <th className="p-3">
                Date
              </th>


              <th className="p-3">
                Action
              </th>


            </tr>

          </thead>



          <tbody>


          {
          bills
          .slice()
          .reverse()
          .slice(0,5)
          .map(
            (bill)=>(


            <tr
            key={bill.id}
            className="border-b"
            >


              <td className="p-4 text-center">
                {bill.invoiceNo}
              </td>


              <td className="p-4 text-center">
                {bill.customerName}
              </td>


              <td className="p-4 text-center">
                ₹{bill.total}
              </td>


              <td className="p-4 text-center">

                {
                new Date(
                  bill.billDate
                )
                .toLocaleDateString()
                }

              </td>


              <td className="p-4 text-center">

                <button
                onClick={()=>
                  handleDeleteBill(
                    bill.id
                  )
                }
                className="
                bg-red-600
                text-white
                px-4
                py-2
                rounded-lg
                hover:bg-red-700
                "
                >

                  Delete

                </button>

              </td>


            </tr>


            )
          )

          }


          </tbody>


        </table>


      }


    </div>





    {/* Top Selling Medicines */}


    <div className="
    bg-white
    dark:bg-gray-800
    rounded-2xl
    shadow-md
    p-6
    ">


      <h2 className="
      text-2xl
      font-bold
      mb-4
      ">
        Top Selling Medicines
      </h2>



      <input

      type="text"

      placeholder="Search medicine..."

      value={search}

      onChange={(e)=>
        setSearch(
          e.target.value
        )
      }

      className="
      border
      p-3
      rounded-lg
      w-full
      mb-5
      "

      />




      <table
      className="
      w-full
      shadow
      rounded-xl
      "
      >

        <thead
        className="
        bg-green-700
        text-white
        "
        >

          <tr>

            <th className="p-3">
              Rank
            </th>


            <th className="p-3">
              Medicine
            </th>


            <th className="p-3">
              Quantity Sold
            </th>


          </tr>


        </thead>




        <tbody>


        {

        filteredMedicines.map(
          (medicine,index)=>(

          <tr
          key={index}
          className="border-b"
          >

            <td className="p-4 text-center">
              #{index+1}
            </td>


            <td className="p-4 text-center">
              {medicine[0]}
            </td>


            <td className="p-4 text-center">
              {medicine[1]}
            </td>


          </tr>

          )
        )

        }


        </tbody>


      </table>




      <div className="mt-8">

        <Bar
        data={topMedicineChart}
        />

      </div>



    </div>






    {/* Sales Chart + Summary */}


    <div className="
    grid
    grid-cols-1
    lg:grid-cols-3
    gap-6
    ">



      <div
      className="
      lg:col-span-2
      bg-white
      dark:bg-gray-800
      rounded-2xl
      shadow-md
      p-6
      "
      >

        <h2 className="
        text-2xl
        font-bold
        mb-4
        ">
          Sales Trend
        </h2>



        <div className="h-87.5">

          <Line

          data={salesChartData}

          options={{
            responsive:true,
            maintainAspectRatio:false
          }}

          />

        </div>


      </div>






      <div
      className="
      bg-white
      dark:bg-gray-800
      rounded-2xl
      shadow-md
      p-6
      "
      >


        <h2 className="
        text-2xl
        font-bold
        mb-4
        ">
          Business Summary
        </h2>



        <div className="
        space-y-4
        text-lg
        ">


          <p>
            Total Sales :
            <span className="font-bold text-blue-600">
              ₹{totalSales.toFixed(2)}
            </span>
          </p>



          <p>
            Total Purchases :
            <span className="font-bold text-orange-600">
              ₹{totalPurchases.toFixed(2)}
            </span>
          </p>



          <p
          className={
            totalProfit>=0
            ?
            "text-green-600 font-bold"
            :
            "text-red-600 font-bold"
          }
          >

            Net Profit :
            ₹{totalProfit.toFixed(2)}

          </p>



          <p>

            Profit Percentage :

            <span className="
            font-bold
            text-purple-600
            ">

              {profitPercentage}%

            </span>


          </p>


        </div>


      </div>


    </div>


  </div>
);
}

export default Reports;