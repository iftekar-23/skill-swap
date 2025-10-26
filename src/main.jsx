
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import "animate.css";
import AOS from "aos";
import "aos/dist/aos.css";
import { Toaster } from "react-hot-toast";
import { RouterProvider } from "react-router";
import router from "./Routes/Routes.jsx";


AOS.init({
  duration: 1000,
  once: true,
});

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
    {/* React Hot Toast */}
    <Toaster position="top-right" />
  </StrictMode>
);
