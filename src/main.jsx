import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { HashRouter } from "react-router-dom";   // ✅ FIXED

import "./index.css";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <HashRouter>   {/* ✅ WRAP WITH HASH ROUTER */}
      <App />
    </HashRouter>
  </StrictMode>
);