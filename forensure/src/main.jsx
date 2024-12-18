import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter } from "react-router-dom";
import Providers from "./providers/Provider.jsx";
import CasesProvider from "./contexts/casesContext.jsx";
import EvidenceProvider from "./contexts/evidencesContext.jsx";
import { UserProvider } from "./contexts/userContext.jsx";
import { PinataProvider } from "./contexts/evidenceFilesContext.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <Providers>
        <CasesProvider>
          <EvidenceProvider>
            <UserProvider>
              <PinataProvider>
                <App />
              </PinataProvider>
            </UserProvider>
          </EvidenceProvider>
        </CasesProvider>
      </Providers>
    </BrowserRouter>
  </StrictMode>
);
