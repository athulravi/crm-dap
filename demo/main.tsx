import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "../src/index.css";
import { getCurrentPersona } from "../src/components/atomic-crm/demo/personas";
import { initUsertour } from "../src/components/atomic-crm/demo/usertour";
import App from "./App.tsx";

initUsertour(getCurrentPersona());

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
