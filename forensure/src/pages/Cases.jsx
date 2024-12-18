import { useNavigate } from "react-router-dom";
import { CasesContext } from "../contexts/casesContext";
import { useContext } from "react";
import { Info } from "lucide-react";

export default function CasesPage() {
  const navigate = useNavigate();
  const { cases } = useContext(CasesContext);

  console.log("Cases: ", cases);

  const handleViewMore = (caseId) => {
    navigate(`/cases/${caseId}`);
  };

  return (
    <div className="p-6 bg-gray-100 dark:bg-gray-900 min-h-screen pt-[100px]">
      <h1 className="text-3xl font-bold text-gray-800 mb-6 dark:text-gray-100">
        Active Cases
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {cases.map((caseItem) => (
          <div
            key={caseItem.caseId}
            className="bg-white dark:bg-gray-800 shadow-lg rounded-lg p-4 flex flex-col justify-between"
          >
            <div>
              <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200">
                {caseItem.caseTitle}
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mt-2 text-sm">
                {caseItem.caseDescription.length > 100
                  ? `${caseItem.caseDescription.substring(0, 100)}...`
                  : caseItem.caseDescription}
              </p>
            </div>
            <div className="mt-4 flex items-center justify-between">
              <span
                className={`text-sm font-medium ${
                  caseItem.caseStatus ? "text-green-500" : "text-red-500"
                }`}
              >
                {caseItem.caseStatus ? "Active" : "Closed"}
              </span>
              <button
                onClick={() => handleViewMore(caseItem.caseId)}
                className="flex items-center gap-2 text-blue-500 hover:text-blue-600 dark:text-blue-400 dark:hover:text-blue-300"
              >
                <Info size={18} />
                <span>View More</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
