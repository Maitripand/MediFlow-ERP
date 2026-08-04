import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import type { ReactNode } from "react";

interface MainLayoutProps {
  children: ReactNode;
  darkMode: boolean;
  setDarkMode: React.Dispatch<
    React.SetStateAction<boolean>
  >;
}

function MainLayout({
  children,
  darkMode,
  setDarkMode,
}: MainLayoutProps) {
  return (
    <div className="flex min-h-screen dark:bg-gray-900">

      <Sidebar />

      <div className="flex-1 ml-72">

        <Navbar />
        <div className="p-4 flex justify-end">
          <button
            onClick={() =>
              setDarkMode(!darkMode)
            }
            className="
              px-4
              py-2
              rounded-lg
              bg-gray-800
              text-white
            "
          >
            {darkMode
              ? "☀ Light"
              : "🌙 Dark"}
          </button>
        </div>

        <main
          className="
            p-6
            min-h-screen
            overflow-auto
            bg-gray-100
            dark:bg-gray-900
            dark:text-white
          "
        >
          {children}
        </main>

      </div>

    </div>
  );
}

export default MainLayout;