import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import { initTheme } from "./hooks/useTheme";
import "./styles/global.css";
import "./styles/reader.css";

initTheme(); // set data-theme before first paint, as the original did
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
