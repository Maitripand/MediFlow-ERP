import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import type { ReactNode } from "react";


interface MainLayoutProps {
    children: ReactNode;
}


function MainLayout({ children }: MainLayoutProps) {

    return (

        <div className="flex min-h-screen">


            <Sidebar />


            <div className="flex-1">


                <Navbar />


                <main className="p-6 bg-gray-100 min-h-screen">

                    {children}

                </main>


            </div>


        </div>

    );

}


export default MainLayout;
