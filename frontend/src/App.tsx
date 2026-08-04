import { useState } from "react";
import { BrowserRouter } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import AppRoutes from "./routes/AppRoutes";

function App() {
  const [darkMode, setDarkMode] =
    useState(false);

  return (
    <div className={darkMode ? "dark" : ""}>
      <BrowserRouter>
        <MainLayout
          darkMode={darkMode}
          setDarkMode={setDarkMode}
        >
          <AppRoutes />
        </MainLayout>
      </BrowserRouter>
    </div>
  );
}

export default App;