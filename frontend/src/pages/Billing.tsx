import { useEffect, useState } from "react";
import type { Medicine } from "../types/medicine";
import type { Bill, BillItem } from "../types/bill";
import { generateInvoice } from "../utils/generateInvoice";
import toast from "react-hot-toast";
import BillAPI from "../api/billApi";
import API from "../api/medicineApi";
import CustomerAPI from "../api/customerApi";


interface CartItem {
  medicine: Medicine;
  quantity: number;
  sellingPrice: number;
}


interface Customer {
  id:number;
  name:string;
  phone:string;
}


function Billing() {


const [medicines,setMedicines] =
useState<Medicine[]>([]);


const [,setBills] =
useState<Bill[]>([]);


const [cart,setCart] =
useState<CartItem[]>([]);



const [customerName,setCustomerName] =
useState("");


const [customerPhone,setCustomerPhone] =
useState("");



const [customers,setCustomers] =
useState<Customer[]>([]);



const [selectedMedicine,setSelectedMedicine] =
useState("");



const [quantity,setQuantity] =
useState(1);



const [discount,setDiscount] =
useState(0);



const [gst,setGst] =
useState(0);



const [paymentMethod,setPaymentMethod] =
useState("Cash");



const fetchMedicines = async()=>{

try{

const response =
await API.get("/medicines");


if(response.data.success){

setMedicines(
response.data.data
);

}


}
catch(error){

console.log(error);

toast.error(
"Failed to load medicines"
);

}

};



const fetchBills = async()=>{

try{


const response =
await BillAPI.get("/bills");


if(response.data.success){

setBills(
response.data.data
);

}


}
catch(error){

console.log(error);

toast.error(
"Failed to load bills"
);

}

};




const fetchCustomers = async()=>{


try{


const response =
await CustomerAPI.get("/customers");


if(response.data.success){


setCustomers(
response.data.data
);


}


}
catch(error){

console.log(error);

}


};





useEffect(()=>{


fetchMedicines();

fetchBills();

fetchCustomers();


},[]);
const selectedMedicineData = medicines.find(
  (medicine) =>
    medicine.id === Number(selectedMedicine)
);



const subtotal =
cart.reduce(
(sum,item)=>
sum +
item.sellingPrice *
item.quantity,
0
);



const discountAmount =
(subtotal * discount) / 100;



const afterDiscount =
subtotal - discountAmount;



const gstAmount =
(afterDiscount * gst) / 100;



const grandTotal =
afterDiscount + gstAmount;





const handleAddToBill = ()=>{


if(!selectedMedicineData){

toast.error(
"Please Select Medicine"
);

return;

}



if(quantity <= 0){

toast.error(
"Invalid Quantity"
);

return;

}



const expiryDate =
new Date(
selectedMedicineData.expiry
);


if(expiryDate < new Date()){

toast.error(
"This medicine is expired"
);

return;

}




if(quantity > selectedMedicineData.stock){

toast.error(
"Insufficient stock"
);

return;

}




const existing =
cart.find(
(item)=>
item.medicine.id ===
selectedMedicineData.id
);



if(existing){


setCart(

cart.map((item)=>

item.medicine.id === selectedMedicineData.id

?

{
...item,
quantity:
item.quantity + quantity
}

:

item

)

);


}
else{


setCart([

...cart,

{

medicine:selectedMedicineData,

quantity,

sellingPrice:
selectedMedicineData.sellingPrice

}

]);


}



setSelectedMedicine("");

setQuantity(1);


};





const handleRemoveItem =
(medicineId:number)=>{


setCart(

cart.filter(
(item)=>
item.medicine.id !== medicineId
)

);


};







const handleGenerateBill = async()=>{


if(!customerName.trim()){

toast.error(
"Please enter customer name"
);

return;

}



if(!customerPhone.trim()){

toast.error(
"Please enter customer phone"
);

return;

}



if(cart.length===0){

toast.error(
"Please add medicine"
);

return;

}




const billItems:BillItem[] =

cart.map((item)=>(

{

medicineId:item.medicine.id,

medicineName:item.medicine.name,

quantity:item.quantity,

price:Number(item.sellingPrice),

total:
Number(item.sellingPrice) *
item.quantity

}

));





const invoiceNo =
`INV-${Date.now()}`;





const newBill:Bill = {


id:Date.now(),

invoiceNo,

customerName,

customerPhone,

items:billItems,

total:grandTotal,

billDate:
new Date().toISOString(),

discount,

gst,

paymentMethod

};





try{


const existingCustomer =

customers.find(

(customer)=>

customer.phone === customerPhone

);





if(!existingCustomer){


await CustomerAPI.post(

"/customers",

{

name:customerName,

phone:customerPhone

}

);


await fetchCustomers();


}







await BillAPI.post(

"/bills",

{


invoiceNo,

customerName,

customerPhone,

total:grandTotal,

discount,

gst,

paymentMethod,

items:billItems


}

);




await fetchBills();

await fetchMedicines();



toast.success(
"Bill saved successfully"
);





}

catch(error){


console.log(error);


toast.error(
"Database saving failed"
);


return;


}




generateInvoice(newBill);



setCustomerName("");

setCustomerPhone("");

setSelectedMedicine("");

setQuantity(1);

setCart([]);



};
return (
<div className="space-y-6">


<h1 className="text-3xl font-bold">
Billing Management
</h1>



<div className="bg-white dark:bg-gray-800 rounded-xl shadow p-6">


<div className="grid grid-cols-1 md:grid-cols-2 gap-6">



<div>

<label className="block mb-2 font-medium">
Customer Name
</label>


<input

type="text"

placeholder="Enter Customer Name"

value={customerName}

onChange={(e)=>
setCustomerName(e.target.value)
}

className="w-full border rounded-lg p-3"

/>

</div>





<div>

<label className="block mb-2 font-medium">
Phone Number
</label>


<input

type="text"

placeholder="Enter Phone Number"

value={customerPhone}

onChange={(e)=>
setCustomerPhone(e.target.value)
}

className="w-full border rounded-lg p-3"

/>


</div>





<div>

<label className="block mb-2 font-medium">
Payment Method
</label>


<select

value={paymentMethod}

onChange={(e)=>
setPaymentMethod(e.target.value)
}

className="w-full border rounded-lg p-3"

>


<option value="Cash">
Cash
</option>


<option value="UPI">
UPI
</option>


<option value="Card">
Card
</option>


</select>


</div>






<div>

<label className="block mb-2 font-medium">
Medicine
</label>



<select

value={selectedMedicine}

onChange={(e)=>
setSelectedMedicine(e.target.value)
}

className="w-full border rounded-lg p-3"

>


<option value="">
Select Medicine
</option>


{

medicines.map((medicine)=>(


<option

key={medicine.id}

value={medicine.id}

disabled={
medicine.stock===0 ||
new Date(medicine.expiry)<new Date()
}

>


{medicine.name}

{
medicine.stock===0
?
" (Out of Stock)"
:
` (${medicine.stock} left)`
}


</option>


))


}


</select>


</div>






<div>

<label className="block mb-2 font-medium">
Quantity
</label>


<input

type="number"

min={1}

value={quantity}

onChange={(e)=>
setQuantity(
Number(e.target.value)
)
}

className="w-full border rounded-lg p-3"

/>


</div>






<div>

<label className="block mb-2 font-medium">
Selling Price
</label>


<input

type="number"

value={
selectedMedicineData?.sellingPrice || ""
}

readOnly

className="w-full border rounded-lg p-3 bg-gray-100"

/>


</div>





<div className="md:col-span-2">


<button

onClick={handleAddToBill}

className="bg-green-600 text-white px-6 py-3 rounded-lg"

>

Add To Bill

</button>


</div>



</div>







<div className="mt-8 border-t pt-6">


<h2 className="text-xl font-bold mb-4">
Bill Items
</h2>




{
cart.length===0

?

<p>
No medicines added
</p>

:

<table className="w-full border">


<thead className="bg-blue-700 text-white">


<tr>

<th className="p-3">
Medicine
</th>

<th className="p-3">
Quantity
</th>

<th className="p-3">
Price
</th>

<th className="p-3">
Total
</th>

<th className="p-3">
Action
</th>

</tr>


</thead>




<tbody>


{

cart.map((item)=>(


<tr key={item.medicine.id}>


<td className="p-3 text-center">

{item.medicine.name}

</td>


<td className="p-3 text-center">

{item.quantity}

</td>



<td className="p-3 text-center">

₹{item.sellingPrice}

</td>




<td className="p-3 text-center">

₹
{item.sellingPrice * item.quantity}

</td>




<td className="p-3 text-center">


<button

onClick={()=>
handleRemoveItem(
item.medicine.id
)
}

className="bg-red-600 text-white px-4 py-2 rounded-lg"

>

Remove

</button>


</td>


</tr>


))


}



</tbody>


</table>


}






<div className="mt-6 space-y-3">


<div>

<label>
Discount (%)
</label>


<input

type="number"

value={discount}

onChange={(e)=>
setDiscount(
Number(e.target.value)
)
}

className="border p-2 rounded ml-3 w-24"

/>


</div>





<div>

<label>
GST (%)
</label>


<input

type="number"

value={gst}

onChange={(e)=>
setGst(
Number(e.target.value)
)
}

className="border p-2 rounded ml-3 w-24"

/>


</div>






<h2 className="text-xl font-bold">

Subtotal :
₹{subtotal.toFixed(2)}

</h2>



<h2 className="text-xl font-bold text-red-600">

Discount :
₹{discountAmount.toFixed(2)}

</h2>




<h2 className="text-xl font-bold text-green-600">

GST :
₹{gstAmount.toFixed(2)}

</h2>




<h2 className="text-2xl font-bold text-blue-600">

Grand Total :
₹{grandTotal.toFixed(2)}

</h2>




<button

onClick={handleGenerateBill}

className="bg-blue-600 text-white px-8 py-3 rounded-lg mt-4"

>

Generate Bill

</button>



</div>


</div>


</div>


</div>
);


}

export default Billing;