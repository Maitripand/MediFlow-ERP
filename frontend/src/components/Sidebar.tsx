import { NavLink } from "react-router-dom";


function Sidebar(){

    const menu = [

        {
            name:"Dashboard",
            path:"/dashboard"
        },

        {
            name:"Inventory",
            path:"/inventory"
        },

        {
            name:"Billing",
            path:"/billing"
        },

        {
            name:"Customers",
            path:"/customers"
        },

        {
            name:"Suppliers",
            path:"/suppliers"
        },
{
  name: "Purchases",
  path: "/purchases"
},
        {
            name:"Reports",
            path:"/reports"
        },
{
  name: "Bill History",
  path: "/bill-history",
//   icon: <FaHistory />,
}
    ];


    return(

        <aside className="w-64 min-h-screen bg-blue-700 text-white p-5">


            <h1 className="text-2xl font-bold mb-8">
                MediFlow
            </h1>



            <div className="flex flex-col gap-3">


                {
                    menu.map((item,index)=>(

                        <NavLink
                        key={index}
                        to={item.path}
                        className="p-3 rounded hover:bg-blue-600"
                        >

                           <div className="flex items-center gap-2">
  
  <span>{item.name}</span>
</div>

                        </NavLink>

                    ))
                }


            </div>


        </aside>

    )

}


export default Sidebar;
