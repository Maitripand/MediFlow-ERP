import { useEffect, useState } from "react";


interface Medicine {
    id: number;
    name: string;
    category: string;
    price: number;
    quantity: number;
    expiry: string;
}


function Medicines() {

    const [medicines, setMedicines] = useState<Medicine[]>([]);

    const [formData, setFormData] = useState({
        name: "",
        category: "",
        price: "",
        quantity: "",
        expiry: ""
    });


    const [editId, setEditId] = useState<number | null>(null);

    const [search, setSearch] = useState("");



    // Load Medicines

    useEffect(() => {

        const savedMedicines = localStorage.getItem("medicines");

        if(savedMedicines){
            setMedicines(JSON.parse(savedMedicines));
        }

    }, []);



    // Input Change

    const handleChange = (e:React.ChangeEvent<HTMLInputElement>)=>{

        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });

    };



    // Add / Update Medicine

    const handleSubmit = (e:React.FormEvent)=>{

        e.preventDefault();


        if(editId){

            const updated = medicines.map((medicine)=>{

                if(medicine.id === editId){

                    return {
                        ...medicine,
                        name: formData.name,
                        category: formData.category,
                        price:Number(formData.price),
                        quantity:Number(formData.quantity),
                        expiry:formData.expiry
                    };

                }

                return medicine;

            });


            setMedicines(updated);

            localStorage.setItem(
                "medicines",
                JSON.stringify(updated)
            );


            setEditId(null);


        }
        else{


            const newMedicine:Medicine = {

                id: Date.now(),

                name:formData.name,

                category:formData.category,

                price:Number(formData.price),

                quantity:Number(formData.quantity),

                expiry:formData.expiry

            };


            const updated = [
                ...medicines,
                newMedicine
            ];


            setMedicines(updated);


            localStorage.setItem(
                "medicines",
                JSON.stringify(updated)
            );


        }



        setFormData({
            name:"",
            category:"",
            price:"",
            quantity:"",
            expiry:""
        });

    };



    // Edit Medicine

    const editMedicine = (medicine:Medicine)=>{


        setFormData({

            name:medicine.name,

            category:medicine.category,

            price:String(medicine.price),

            quantity:String(medicine.quantity),

            expiry:medicine.expiry

        });


        setEditId(medicine.id);

    };



    // Delete Medicine

    const deleteMedicine = (id:number)=>{


        const updated = medicines.filter(
            medicine=>medicine.id !== id
        );


        setMedicines(updated);


        localStorage.setItem(
            "medicines",
            JSON.stringify(updated)
        );

    };



    // Search Filter

    const filteredMedicines = medicines.filter(
        medicine =>
        medicine.name
        .toLowerCase()
        .includes(search.toLowerCase())
    );



    return (

        <div>


            <h1 className="text-3xl font-bold mb-6">
                Medicine Management
            </h1>



            {/* Form */}

            <div className="bg-white dark:bg-gray-800   p-6 rounded-lg shadow mb-6">


                <h2 className="text-xl font-semibold mb-4">

                    {editId ? "Update Medicine" : "Add Medicine"}

                </h2>



                <form 
                onSubmit={handleSubmit}
                className="grid grid-cols-2 gap-4"
                >


                    <input
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Medicine Name"
                    className="border p-2 rounded"
                    />


                    <input
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    placeholder="Category"
                    className="border p-2 rounded"
                    />


                    <input
                    name="price"
                    value={formData.price}
                    onChange={handleChange}
                    placeholder="Price"
                    className="border p-2 rounded"
                    />


                    <input
                    name="quantity"
                    value={formData.quantity}
                    onChange={handleChange}
                    placeholder="Quantity"
                    className="border p-2 rounded"
                    />


                    <input
                    name="expiry"
                    value={formData.expiry}
                    onChange={handleChange}
                    placeholder="Expiry Date"
                    className="border p-2 rounded"
                    />



                    <button
                    className="bg-blue-600 text-white rounded px-4"
                    >

                    {editId ? "Update" : "Add Medicine"}

                    </button>



                </form>


            </div>





            {/* Search */}

            <input

            placeholder="Search Medicine..."

            value={search}

            onChange={(e)=>setSearch(e.target.value)}

            className="border p-2 rounded mb-4 w-full"

            />






            {/* Table */}


            <div className="bg-white dark:bg-gray-800   rounded shadow overflow-hidden">


            <table className="w-full">


                <thead className="bg-gray-200">

                    <tr>

                        <th className="p-3">Name</th>

                        <th>Category</th>

                        <th>Price</th>

                        <th>Quantity</th>

                        <th>Expiry</th>

                        <th>Action</th>

                    </tr>

                </thead>



                <tbody>


                {
                filteredMedicines.map((medicine)=>(

                    <tr 
                    key={medicine.id}
                    className="border-t text-center"
                    >


                        <td className="p-4 text-center">
                            {medicine.name}
                        </td>


                        <td className="p-4 text-center">
                            {medicine.category}
                        </td>


                        <td className="p-4 text-center">
                            ₹{medicine.price}
                        </td>


                       <td className="p-4 text-center">
                            {medicine.quantity}
                        </td>


                        <td className="p-3 text-center">

  {new Date(medicine.expiry) < new Date() ? (
    <span className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-sm">
      Expired
    </span>
  ) : (
    medicine.expiry
  )}

</td>



                        <td className="p-4 text-center">


                            <button

                            onClick={()=>editMedicine(medicine)}

                            className="bg-yellow-500 text-white px-3 py-1 rounded mr-2"

                            >

                            Edit

                            </button>



                            <button

                            onClick={()=>deleteMedicine(medicine.id)}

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


                        </td>


                    </tr>


                ))

                }



                </tbody>


            </table>


            </div>


        </div>

    );

}


export default Medicines;
