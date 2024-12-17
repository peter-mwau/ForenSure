import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter } from "react-router-dom";
import Providers from "./providers/Provider.jsx";
import CasesProvider from "./contexts/casesContext.jsx";
import EvicenceProvider from "./contexts/evidencesContext.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <Providers>
        <CasesProvider>
          <EvicenceProvider>
            <App />
          </EvicenceProvider>
        </CasesProvider>
      </Providers>
    </BrowserRouter>
  </StrictMode>
);
