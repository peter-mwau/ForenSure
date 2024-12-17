import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Navbar from "./components/Navbar";
import MasterPage from "./pages/mainpage";
import CaseDetailsPage from "./pages/CaseDetails";

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/mainpage" element={<MasterPage />} />
        <Route path="/cases/:caseId" element={<CaseDetailsPage />} />
      </Routes>
    </>
  );
}

export default App;
