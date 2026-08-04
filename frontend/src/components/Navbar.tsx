import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Navbar() {
  const [darkMode, setDarkMode] =
    useState(false);

  const navigate =
    useNavigate();

  useEffect(() => {
    if (
      localStorage.getItem("theme") ===
      "dark"
    ) {
      setDarkMode(true);

      document.documentElement.classList.add(
        "dark"
      );
    }
  }, []);

  const toggleDarkMode = () => {
    if (darkMode) {
      document.documentElement.classList.remove(
        "dark"
      );

      localStorage.setItem(
        "theme",
        "light"
      );
    } else {
      document.documentElement.classList.add(
        "dark"
      );

      localStorage.setItem(
        "theme",
        "dark"
      );
    }

    setDarkMode(!darkMode);
  };

  const handleLogout = () => {
  localStorage.removeItem("isLoggedIn");
  navigate("/");
};
  const handleBackup = () => {
    const data = {
      medicines: JSON.parse(
        localStorage.getItem(
          "medicines"
        ) || "[]"
      ),

      bills: JSON.parse(
        localStorage.getItem(
          "bills"
        ) || "[]"
      ),

      suppliers: JSON.parse(
        localStorage.getItem(
          "suppliers"
        ) || "[]"
      ),

      purchases: JSON.parse(
        localStorage.getItem(
          "purchases"
        ) || "[]"
      ),
    };

    const blob = new Blob(
      [
        JSON.stringify(
          data,
          null,
          2
        ),
      ],
      {
        type:
          "application/json",
      }
    );

    const url =
      URL.createObjectURL(
        blob
      );

    const a =
      document.createElement(
        "a"
      );

    a.href = url;
    a.download =
      "mediflow-backup.json";

    a.click();
  };

  const handleRestore = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file =
      event.target.files?.[0];

    if (!file) return;

    const reader =
      new FileReader();

    reader.onload = (
      e
    ) => {
      try {
        const data =
          JSON.parse(
            e.target
              ?.result as string
          );

        if (
          data.medicines
        ) {
          localStorage.setItem(
            "medicines",
            JSON.stringify(
              data.medicines
            )
          );
        }

        if (
          data.bills
        ) {
          localStorage.setItem(
            "bills",
            JSON.stringify(
              data.bills
            )
          );
        }

        if (
          data.suppliers
        ) {
          localStorage.setItem(
            "suppliers",
            JSON.stringify(
              data.suppliers
            )
          );
        }

        if (
          data.purchases
        ) {
          localStorage.setItem(
            "purchases",
            JSON.stringify(
              data.purchases
            )
          );
        }

        alert(
          "Backup restored successfully!"
        );

        window.location.reload();
      } catch {
        alert(
          "Invalid backup file."
        );
      }
    };

    reader.readAsText(
      file
    );
  };

  return (
    <nav
      className="
      h-16
      bg-white
      dark:bg-gray-800
      shadow
      flex
      items-center
      justify-between
      px-6
    "
    >
      <h1
        className="
        text-xl
        font-bold
        text-blue-600
        dark:text-white
      "
      >
        MediFlow ERP
      </h1>

      <div className="flex items-center gap-4">

        <button
          onClick={
            toggleDarkMode
          }
          className="
            bg-gray-800
            text-white
            px-4
            py-2
            rounded-lg
          "
        >
          {darkMode
            ? "☀ Light"
            : "🌙 Dark"}
        </button>

        <button
          onClick={
            handleBackup
          }
          className="
            bg-blue-500
            text-white
            px-4
            py-2
            rounded
          "
        >
          Backup
        </button>

        <button
          onClick={() =>
            document
              .getElementById(
                "restoreFile"
              )
              ?.click()
          }
          className="
            bg-green-500
            text-white
            px-4
            py-2
            rounded
          "
        >
          Restore
        </button>

        <input
          id="restoreFile"
          type="file"
          accept=".json"
          hidden
          onChange={
            handleRestore
          }
        />

        <span
          className="
            text-gray-600
            dark:text-gray-300
            font-semibold
          "
        >
          Admin
        </span>

        <button
          onClick={
            handleLogout
          }
          className="
            bg-red-500
            hover:bg-red-600
            text-white
            px-4
            py-2
            rounded
          "
        >
          Logout
        </button>
      </div>
    </nav>
  );
}

export default Navbar;