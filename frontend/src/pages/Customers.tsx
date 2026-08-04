import { useEffect, useState } from "react";
import type { Bill } from "../types/bill";
import * as XLSX from "xlsx";
import BillAPI from "../api/billApi";
import toast from "react-hot-toast";
import CustomerAPI from "../api/customerApi";

interface Customer {
  id:number;
  name:string;
  phone:string;
  totalBills:number;
  totalAmount:number;
  lastPurchase:string;
}
function Customers() {
  const [customers, setCustomers] =
    useState<Customer[]>([]);
const [allBills, setAllBills] = useState<Bill[]>([]);
  const [search, setSearch] =
    useState("");

  const [selectedCustomer,
    setSelectedCustomer] =
    useState<Customer | null>(null);
const [showForm,setShowForm] = useState(false);

const [newCustomer,setNewCustomer] = useState({
  name:"",
  phone:""
});

useEffect(() => {  

  const fetchCustomers = async()=>{

    try{

      const customerResponse =
 await CustomerAPI.get("/customers");


      const billResponse =
        await BillAPI.get("/bills");

setAllBills(
  billResponse.data.data || []
);
      if(
        customerResponse.data.success &&
        billResponse.data.success
      ){

        const customersData =
          customerResponse.data.data;


        const bills =
          billResponse.data.data;


        const updatedCustomers =
          customersData.map(
            (customer:any)=>{


              const customerBills =
                bills.filter(
                  (bill:any)=>
                    bill.customerPhone ===
                    customer.phone
                );


              return {

                id:customer.id,

                name:customer.name,

                phone:customer.phone,


                totalBills:
                  customerBills.length,


                totalAmount:
                  customerBills.reduce(
                    (sum:number,bill:any)=>
                      sum + Number(bill.total),
                    0
                  ),

lastPurchase:
  customerBills.length > 0
    ? [...customerBills].sort(
        (a: Bill,b:Bill)=>
        new Date(b.billDate).getTime() -
        new Date(a.billDate).getTime()
      )[0].billDate
    : "-"
              };

            }
          );


        setCustomers(updatedCustomers);

      }


    }
    catch(error){

      console.log(error);

      toast.error(
        "Failed to load customers"
      );

    }

  };


  fetchCustomers();


},[]);

  const exportCustomers = () => {
    const worksheet =
      XLSX.utils.json_to_sheet(
        customers
      );

    const workbook =
      XLSX.utils.book_new();

    XLSX.utils.book_append_sheet(
      workbook,
      worksheet,
      "Customers"
    );

    XLSX.writeFile(
      workbook,
      "Customers.xlsx"
    );
  };

  const filteredCustomers =
    customers.filter(
      (customer) =>
        customer.name
          .toLowerCase()
          .includes(
            search.toLowerCase()
          ) ||
        customer.phone.includes(
          search
        )
    );

  const topCustomer =
    customers.length > 0
      ? customers.reduce(
          (max, customer) =>
            customer.totalAmount >
            max.totalAmount
              ? customer
              : max
        )
      : null;
      const handleAddCustomer = async () => {

if (newCustomer.name.trim() === "") {
  toast.error("Enter customer name");
  return;
}

if (!/^\d{10}$/.test(newCustomer.phone)) {
  toast.error("Enter a valid 10-digit phone number");
  return;
}


const exists = customers.some(
  customer =>
    customer.phone === newCustomer.phone
);

if(exists){
  toast.error("Customer already exists");
  return;
}
  try {
    const response =
  await CustomerAPI.post(
    "/customers",
    newCustomer
  );

    if(response.data.success){

      toast.success(
        "Customer added successfully"
      );

      setShowForm(false);

      setNewCustomer({
        name:"",
        phone:""
      });

     setCustomers((prev) => [
  ...prev,
  {
    id: response.data.data.id,
    name: newCustomer.name,
    phone: newCustomer.phone,
    totalBills: 0,
    totalAmount: 0,
    lastPurchase: "-"
  }
]);
    }

  } catch(error){

    console.log(error);

    toast.error(
      "Failed to add customer"
    );

  }

};
const handleDeleteCustomer = async(
  id:number
)=>{

  const confirmDelete =
    window.confirm(
      "Are you sure you want to delete this customer?"
    );

  if(!confirmDelete)
    return;


  try{

    const response =
      await CustomerAPI.delete(
        `/customers/${id}`
      );


    if(response.data.success){

      toast.success(
        "Customer deleted successfully"
      );


      setCustomers((prev) =>
  prev.filter(
    customer => customer.id !== id
  )
);
  if(selectedCustomer?.id===id){
    setSelectedCustomer(null);
}
    }


  }catch(error){

    console.log(error);

    toast.error(
      "Customer delete failed"
    );

  }

};
const customerBills =
selectedCustomer
? allBills
    .filter(
      bill =>
      bill.customerPhone ===
      selectedCustomer.phone
    )
    .sort(
      (a,b)=>
      new Date(b.billDate).getTime()-
      new Date(a.billDate).getTime()
    )
: [];
  

  return (
    <div className="space-y-6">

      <h1 className="text-3xl font-bold">
        Customer Management System
      </h1>

      <div className="bg-white dark:bg-gray-800  rounded-xl shadow p-6">

        <input
          type="text"
          placeholder="Search Customer..."
          value={search}
          onChange={(e) =>
            setSearch(
              e.target.value
            )
          }
          className="
          border
          p-3
          rounded-lg
          w-full
          mb-4
          "
        />

        <button
          onClick={
            exportCustomers
          }
          className="
          bg-green-600
          text-white
          px-4
          py-2
          rounded-lg
          mb-4
          hover:bg-green-700
          "
        >
          Export Customers
        </button>
<button
 onClick={()=>setShowForm(true)}
 className="
 bg-blue-600
 text-white
 px-4
 py-2
 rounded-lg
 ml-3
 "
>
 Add Customer
</button>
        <div className="
        grid
        grid-cols-1
        md:grid-cols-3
        gap-4
        mb-6
        ">

          <div className="
          bg-blue-500
          text-white
          p-6
          rounded-xl
          shadow
          ">
            <h2>
              Total Customers
            </h2>

            <p className="
            text-3xl
            font-bold
            ">
              {
                customers.length
              }
            </p>
          </div>

          <div className="
          bg-green-500
          text-white
          p-6
          rounded-xl
          shadow
          ">
            <h2>
              Total Revenue
            </h2>

            <p className="
            text-3xl
            font-bold
            ">
             ₹{
customers
.reduce(
(sum,customer)=>
sum+customer.totalAmount,
0
)
.toFixed(2)
}
            </p>
          </div>

          <div className="
          bg-purple-500
          text-white
          p-6
          rounded-xl
          shadow
          ">
            <h2>
              Top Customer
            </h2>

            <p className="
            text-xl
            font-bold
            ">
              {
                topCustomer?.name ||
                "No Data"
              }
            </p>
          </div>

        </div>

        <p className="mb-4">
          Total Customers :
          {" "}
          {
            filteredCustomers.length
          }
        </p>

        <div className="overflow-x-auto">

          <table className="
          w-full
          rounded-xl
          overflow-hidden
          shadow
          ">

            <thead className="
            bg-blue-700
            text-white
            ">
              <tr>
                <th className="p-4">
                  Customer
                </th>
                <th className="p-4">
                  Phone
                </th>
                <th className="p-4">
                  Bills
                </th>
                <th className="p-4">
                  Purchase
                </th>
                <th className="p-4">
                  Last Purchase
                </th>
                <th className="p-4">
                  Action
                </th>
                
              </tr>
            </thead>

            <tbody>

              {filteredCustomers.map(
                (
                  customer
                ) => (
                  <tr
  key={customer.id}
  onClick={() =>
    setSelectedCustomer(customer)
  }
  className="
  border-b
  hover:bg-gray-100
  cursor-pointer
  "
>
                    <td className="p-4 text-center">
                      {
                        customer.name
                      }
                    </td>

                    <td className="p-4 text-center">
                      {
                        customer.phone
                      }
                    </td>

                    <td className="p-4 text-center">
                      {
                        customer.totalBills
                      }
                    </td>

                    <td className="p-4 text-center">
                      ₹{customer.totalAmount.toFixed(2)}
                    </td>

                    <td className="p-4 text-center">
                      {
                        
customer.lastPurchase === "-"
?
"-"
:
new Date(customer.lastPurchase)
.toLocaleDateString()

                      }
                    </td>
                    <td className="p-4 text-center">

<button
onClick={(e)=>{

 e.stopPropagation();

 handleDeleteCustomer(
   customer.id
 );

}}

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
              )}

            </tbody>

          </table>

        </div>
      </div>
{showForm && (

<div className="
fixed inset-0
bg-black bg-opacity-50
flex justify-center items-center
z-50
">

<div className="
bg-white
p-6
rounded-xl
w-96
">

<h2 className="text-xl font-bold mb-4">
Add Customer
</h2>


<input
placeholder="Name"
value={newCustomer.name}
onChange={(e)=>
 setNewCustomer({
  ...newCustomer,
  name:e.target.value
 })
}
className="border p-3 w-full mb-3"
/>


<input
placeholder="Phone"
value={newCustomer.phone}
onChange={(e)=>
 setNewCustomer({
  ...newCustomer,
  phone:e.target.value
 })
}
className="border p-3 w-full mb-3"
/>


<button
onClick={handleAddCustomer}
className="bg-green-600 text-white px-4 py-2 rounded"
>
Save
</button>


<button
onClick={()=>{
  setShowForm(false);

  setNewCustomer({
    name:"",
    phone:""
  });
}}
>
Cancel
</button>


</div>

</div>

)}
      {selectedCustomer && (

        <div className="
        fixed
        inset-0
        bg-black
        bg-opacity-50
        flex
        justify-center
        items-center
        z-50
        ">

          <div className="
          bg-white dark:bg-gray-800 
          rounded-xl
          p-6
          w-175
          max-h-[80vh]
          overflow-y-auto
          ">

            <div className="
            flex
            justify-between
            mb-6
            ">
              <h2 className="
              text-2xl
              font-bold
              ">
                Customer Details
              </h2>

              <button
                onClick={() =>
                  setSelectedCustomer(
                    null
                  )
                }
                className="
                bg-red-600
                text-white
                px-4
                py-2
                rounded-lg
                "
              >
                Close
              </button>
            </div>

            <h3 className="
            text-xl
            font-bold
            mb-4
            ">
              Purchase History
            </h3>

            <table className="
            w-full
            shadow
            rounded-xl
            overflow-hidden
            ">
              <thead className="
              bg-blue-700
              text-white
              ">
                <tr>
                  <th>Invoice</th>
                  <th>Date</th>
                  <th>Amount</th>
                </tr>
              </thead>
<tbody>

{
customerBills.length === 0 ? (

<tr>
  <td
    colSpan={3}
    className="text-center p-4"
  >
    No Purchase History
  </td>
</tr>

) : (

customerBills.map((bill: Bill) => (

<tr key={bill.id}>

  <td className="text-center p-4">
    {bill.invoiceNo}
  </td>

  <td className="text-center p-4">
    {new Date(bill.billDate).toLocaleDateString()}
  </td>

  <td className="text-center p-4">
    ₹{Number(bill.total).toFixed(2)}
  </td>

</tr>

))

)

}

</tbody>

            </table>

          </div>

        </div>

      )}

    </div>
  );
}

export default Customers;