function Navbar(){

    return(
        <nav className="h-16 bg-white shadow flex items-center justify-between px-6">

            <h1 className="text-xl font-bold text-blue-600">
                MediFlow ERP
            </h1>


            <div className="flex items-center gap-4">

                <span className="text-gray-600">
                    Admin
                </span>

                <button className="bg-red-500 text-white px-4 py-2 rounded">
                    Logout
                </button>

            </div>

        </nav>
    )
}

export default Navbar;
