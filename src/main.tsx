import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import { ToastProvider } from "./components/Toast";
import { ResearchDataProvider } from "./context/ResearchDataContext";
import { ResearchGroupProvider } from "./context/ResearchGroupContext";
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <ResearchDataProvider>
        <ResearchGroupProvider>
          <ToastProvider>
            <App />
          </ToastProvider>
        </ResearchGroupProvider>
      </ResearchDataProvider>
    </BrowserRouter>
  </StrictMode>,
);
