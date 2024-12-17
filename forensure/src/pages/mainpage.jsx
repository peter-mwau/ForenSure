import { useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import Dashboard from "./Dashboard";
// import EvidenceVault from "./components/EvidenceVault";
import ChainOfCustody from "./ChainOfCustody";
import CasesPage from "./Cases";
// import BlockchainExplorer from "./components/BlockchainExplorer";
// import EncryptionManagement from "./components/EncryptionManagement";
// import DataIntegrity from "./components/DataIntegrity";
// import Verification from "./components/Verification";
import SettingsPage from "./Settings";
import InvestigationPage from "./CreateCase";
import PropTypes from "prop-types";

const MasterPage = () => {
  const [activeSection, setActiveSection] = useState("dashboard");
  const [theme, setTheme] = useState("dark");

  // 3D Illuminated Element Component
  const IlluminatedObject = ({ position, size, color, blur }) => (
    <div
      className={`absolute rounded-full ${position} ${size} ${color} 
        opacity-20 blur-${blur} animate-pulse`}
      style={{
        boxShadow:
          theme === "dark"
            ? "0 0 50px rgba(255,255,255,0.3), 0 0 100px rgba(255,255,255,0.2)"
            : "0 0 50px rgba(0,0,0,0.1), 0 0 100px rgba(0,0,0,0.05)",
        transform: "translateZ(20px)",
      }}
    />
  );

  IlluminatedObject.propTypes = {
    position: PropTypes.string.isRequired,
    size: PropTypes.string.isRequired,
    color: PropTypes.string.isRequired,
    blur: PropTypes.string.isRequired,
  };

  const renderContent = () => {
    switch (activeSection) {
      case "dashboard":
        return <Dashboard />;
      case "cases":
        return <CasesPage />;
      //   case "evidence-vault":
      //     return <EvidenceVault />;
      case "chain-of-custody":
        return <ChainOfCustody />;
      //   case "blockchain-explorer":
      //     return <BlockchainExplorer />;
      //   case "encryption":
      //     return <EncryptionManagement />;
      //   case "data-integrity":
      //     return <DataIntegrity />;
      //   case "verification":
      //     return <Verification />;
      case "settings":
        return <SettingsPage />;
      case "new-investigation":
        return <InvestigationPage />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div
      className="
        min-h-screen flex relative overflow-hidden bg-gradient-to-br from-[#ffffff] via-[#f0f4f8] to-[#ffffff] dark:bg-gradient-to-br dark:from-[#0a192f] dark:via-[#112240] dark:to-[#0a192f] transition-all duration-1000"
    >
      {/* Illuminated Background Elements */}
      {theme === "dark" ? (
        <>
          <IlluminatedObject
            position="top-10 left-10"
            size="w-64 h-64"
            color="bg-blue-500"
            blur="xl"
          />
          <IlluminatedObject
            position="bottom-20 right-20"
            size="w-48 h-48"
            color="bg-purple-500"
            blur="lg"
          />
          <IlluminatedObject
            position="top-1/2 left-1/3"
            size="w-32 h-32"
            color="bg-green-500"
            blur="md"
          />
        </>
      ) : (
        <>
          <IlluminatedObject
            position="top-10 left-10"
            size="w-64 h-64"
            color="bg-blue-200"
            blur="xl"
          />
          <IlluminatedObject
            position="bottom-20 right-20"
            size="w-48 h-48"
            color="bg-purple-200"
            blur="lg"
          />
          <IlluminatedObject
            position="top-1/2 left-1/3"
            size="w-32 h-32"
            color="bg-green-200"
            blur="md"
          />
        </>
      )}

      <Navbar theme={theme} setTheme={setTheme} />

      {/* Sidebar and Main Content */}
      <Sidebar
        activeSection={activeSection}
        setActiveSection={setActiveSection}
        theme={theme}
        setTheme={setTheme}
      />

      <main className="flex-grow p-6 z-10 relative ml-20 md:ml-64 transition-all duration-300">
        {renderContent()}
      </main>
    </div>
  );
};

export default MasterPage;
