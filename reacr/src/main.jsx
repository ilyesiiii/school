import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import router from "./router.jsx";
import { RouterProvider } from "react-router-dom";
import { StudentProvider } from "./Context/StudentContext";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <StudentProvider>
      <RouterProvider router={router} />
    </StudentProvider>
  </StrictMode>
);
