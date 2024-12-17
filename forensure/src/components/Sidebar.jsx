import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Shield,
  FileText,
  Layers,
  Lock,
  Database,
  VerifiedIcon,
  Settings,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import PropTypes from "prop-types";

const Sidebar = ({ setActiveSection }) => {
  const [isExpanded, setIsExpanded] = useState(true);

  const sidebarItems = [
    {
      section: "Data Management",
      items: [
        {
          icon: <Shield size={24} />,
          name: "Evidence Vault",
          path: "/evidence-vault",
          section: "evidence-vault",
        },
        {
          icon: <FileText size={24} />,
          name: "Cases",
          path: "/cases",
          section: "cases",
        },
        {
          icon: <FileText size={24} />,
          name: "Chain of Custody",
          path: "/chain-of-custody",
          section: "chain-of-custody",
        },
        {
          icon: <Layers size={24} />,
          name: "Blockchain Explorer",
          path: "/blockchain-explorer",
          section: "blockchain-explorer",
        },
      ],
    },
    {
      section: "Security",
      items: [
        {
          icon: <Lock size={24} />,
          name: "Encryption",
          path: "/encryption-management",
          section: "encryption",
        },
        {
          icon: <Database size={24} />,
          name: "Data Integrity",
          path: "/data-integrity",
          section: "data-integrity",
        },
        {
          icon: <VerifiedIcon size={24} />,
          name: "Verification",
          path: "/verification",
          section: "verification",
        },
      ],
    },
    {
      section: "System",
      items: [
        {
          icon: <Settings size={24} />,
          name: "System Settings",
          path: "/settings",
          section: "settings",
        },
      ],
    },
  ];

  return (
    <div
      className={`fixed left-0 top-0 h-full bg-gray-100 dark:bg-gray-900 shadow-lg shadow-white transition-all duration-300 z-40 
      ${isExpanded ? "w-64" : "w-20"} pt-20`}
    >
      {/* Collapse/Expand Button */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="top-4 left-[200px] bg-blue-500 text-white relative p-2 rounded-full hover:bg-blue-600 transition-colors"
      >
        {isExpanded ? <ChevronLeft size={20} /> : <ChevronRight size={20} />}
      </button>

      {/* Sidebar Content */}
      <div className="px-4 mt-4">
        {sidebarItems.map((section, sectionIndex) => (
          <div key={sectionIndex} className="mb-6">
            {isExpanded && (
              <h3 className="text-sm font-bold text-gray-500 dark:text-gray-400 mb-2 uppercase">
                {section.section}
              </h3>
            )}
            {section.items.map((item, itemIndex) => (
              <Link
                key={itemIndex}
                to="/mainpage"
                className={`flex items-center py-3 px-4 rounded-lg transition-all duration-300 
                  hover:bg-blue-500/10 dark:hover:bg-blue-500/20 group
                  ${isExpanded ? "justify-start" : "justify-center"}`}
                onClick={() => setActiveSection(item.section)}
              >
                <div
                  className={`dark:text-white
                  ${isExpanded ? "mr-4" : "tooltip tooltip-right"}`}
                  data-tip={!isExpanded ? item.name : ""}
                >
                  {item.icon}
                </div>
                {isExpanded && (
                  <span className="text-gray-700 dark:text-gray-200 group-hover:text-blue-600">
                    {item.name}
                  </span>
                )}
              </Link>
            ))}
          </div>
        ))}
      </div>

      {/* Bottom Section - Forensic Analysis */}
      {isExpanded && (
        <div className="absolute bottom-0 left-0 right-0 p-4">
          <div className="bg-blue-500/10 dark:bg-blue-500/20 rounded-lg p-4 text-center">
            <h4 className="text-lg font-bold text-gray-800 dark:text-white mb-2">
              Forensic Analysis
            </h4>
            <p className="text-xs text-gray-600 dark:text-gray-300 mb-4">
              Initiate new forensic investigation
            </p>
            <Link
              to="/mainpage"
              className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition-colors block"
              onClick={() => setActiveSection("new-investigation")}
            >
              New Investigation
            </Link>
          </div>
        </div>
      )}
    </div>
  );
};

Sidebar.propTypes = {
  isExpanded: PropTypes.bool.isRequired,
  setIsExpanded: PropTypes.func.isRequired,
  setActiveSection: PropTypes.func.isRequired,
};

export default Sidebar;
