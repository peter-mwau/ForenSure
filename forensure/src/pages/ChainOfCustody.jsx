import { useState, useContext, useMemo } from "react";
import {
  Clock,
  UserCheck,
  Search,
  Filter,
  Download,
  FileText,
  ChevronDown,
} from "lucide-react";
import { EvidencesContext } from "../contexts/evidencesContext";
import { decrypt } from "../components/cbcAES";

const EvidenceTypeMap = {
  0: "Image",
  1: "Audio",
  2: "Video",
  3: "Documents",
};

const ChainOfCustody = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");
  const [filterType, setFilterType] = useState("All");
  const [selectedEvidence, setSelectedEvidence] = useState(null);
  const { evidences } = useContext(EvidencesContext);

  const key = import.meta.env.VITE_APP_ENCRYPTION_KEY;

  // Memoized filtered and searched evidences
  const filteredEvidences = useMemo(() => {
    return evidences.filter((evidence) => {
      const matchesSearch =
        evidence.id
          .toString()
          .toLowerCase()
          .includes(searchTerm.toLowerCase()) ||
        evidence.data.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesStatus =
        filterStatus === "All" ||
        (filterStatus === "Processed" && evidence.isVerified) ||
        (filterStatus === "In Analysis" && !evidence.isVerified);

      const matchesType =
        filterType === "All" ||
        EvidenceTypeMap[evidence.evidenceType] === filterType;

      return matchesSearch && matchesStatus && matchesType;
    });
  }, [evidences, searchTerm, filterStatus, filterType]);

  const handleViewDetails = (evidence) => {
    setSelectedEvidence(selectedEvidence?.id === evidence.id ? null : evidence);
  };

  return (
    <div className="space-y-6 pt-[100px] px-6 max-w-7xl mx-auto">
      {/* Page Header */}
      <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm">
        <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-2">
          Chain of Custody
        </h1>
        <p className="text-gray-600 dark:text-gray-300">
          Tracking and documenting the movement and handling of digital evidence
        </p>
      </div>

      {/* Search and Filter Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="relative">
          <input
            type="text"
            placeholder="Search evidence by ID or name"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full p-3 pl-10 border rounded-lg dark:bg-gray-800 dark:border-gray-700 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
          />
          <Search
            className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
            size={20}
          />
        </div>

        <div className="relative">
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="w-full p-3 pl-10 border rounded-lg appearance-none dark:bg-gray-800 dark:border-gray-700 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
          >
            <option value="All">All Status</option>
            <option value="In Analysis">In Analysis</option>
            <option value="Processed">Processed</option>
          </select>
          <Filter
            className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
            size={20}
          />
          <ChevronDown
            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400"
            size={20}
          />
        </div>

        <div className="relative">
          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="w-full p-3 pl-10 border rounded-lg appearance-none dark:bg-gray-800 dark:border-gray-700 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
          >
            <option value="All">All Types</option>
            <option value="Image">Image</option>
            <option value="Audio">Audio</option>
            <option value="Video">Video</option>
            <option value="Documents">Documents</option>
          </select>
          <FileText
            className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
            size={20}
          />
          <ChevronDown
            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400"
            size={20}
          />
        </div>
      </div>

      {/* Evidence List */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 dark:bg-gray-700">
              <tr>
                <th className="p-4 text-left text-sm font-semibold text-gray-600 dark:text-gray-300">
                  Evidence ID
                </th>
                <th className="p-4 text-left text-sm font-semibold text-gray-600 dark:text-gray-300">
                  Name
                </th>
                <th className="p-4 text-left text-sm font-semibold text-gray-600 dark:text-gray-300">
                  Type
                </th>
                <th className="p-4 text-left text-sm font-semibold text-gray-600 dark:text-gray-300">
                  Collected By
                </th>
                <th className="p-4 text-left text-sm font-semibold text-gray-600 dark:text-gray-300">
                  Status
                </th>
                <th className="p-4 text-left text-sm font-semibold text-gray-600 dark:text-gray-300">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredEvidences.map((evidence) => (
                <tr
                  key={evidence.id}
                  className="border-b last:border-b-0 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                >
                  <td className="p-4 text-sm text-gray-800 dark:text-white">
                    #{evidence.id}
                  </td>
                  <td className="p-4 text-sm text-gray-800 max-w-[200px] overflow-hidden dark:text-white">
                    {!evidence.isVerified ? (
                      <span className="truncate">{evidence.data}</span>
                    ) : (
                      <span>{decrypt(evidence.data, key)}</span>
                    )}
                  </td>
                  <td className="p-4 text-sm text-gray-500 dark:text-gray-300">
                    <span className="inline-flex items-center">
                      <FileText size={16} className="mr-2" />
                      {EvidenceTypeMap[evidence.evidenceType] || "Unknown"}
                    </span>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center">
                      <UserCheck className="mr-2 text-blue-500" size={20} />
                      <span className="text-sm text-gray-800 dark:text-white">
                        {evidence.collectedBy || "Investigator"}
                      </span>
                    </div>
                  </td>
                  <td className="p-4">
                    <span
                      className={`
                        px-3 py-1 rounded-full text-xs font-semibold
                        ${
                          evidence.isVerified
                            ? "bg-green-100 text-green-800"
                            : "bg-yellow-100 text-yellow-800"
                        }
                      `}
                    >
                      {evidence.isVerified ? "Processed" : "In Analysis"}
                    </span>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center space-x-3">
                      <button
                        onClick={() => handleViewDetails(evidence)}
                        className="text-blue-500 hover:text-blue-700 transition-colors"
                        title="View Chain of Custody"
                      >
                        <Search size={20} />
                      </button>
                      <button
                        className="text-green-500 hover:text-green-700 transition-colors"
                        title="Download Report"
                      >
                        <Download size={20} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filteredEvidences.length === 0 && (
                <tr>
                  <td
                    colSpan={6}
                    className="p-4 text-center text-gray-500 dark:text-gray-400"
                  >
                    No evidence records found matching your criteria
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Chain of Custody Timeline */}
      {selectedEvidence && (
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 animate-fadeIn">
          <h2 className="text-xl font-semibold text-gray-800 dark:text-white mb-6 flex items-center">
            <Clock className="mr-3 text-blue-500" size={24} />
            Chain of Custody:{" "}
            {selectedEvidence.isVerified ? (
              <span>{decrypt(selectedEvidence.data, key)}</span>
            ) : (
              <span className="truncate max-w-[300px]">
                {selectedEvidence.data}
              </span>
            )}{" "}
            (#{selectedEvidence.id})
          </h2>

          <div className="space-y-4">
            <div className="flex items-center border-l-4 border-blue-500 pl-4 py-3 bg-gray-50 dark:bg-gray-700 rounded-r">
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-800 dark:text-white">
                  Evidence Collected
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-300">
                  {new Date(
                    Number(selectedEvidence.timeCollected) * 1000
                  ).toLocaleString()}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-300 mt-1">
                  Location:{" "}
                  {selectedEvidence.isVerified
                    ? decrypt(selectedEvidence.location, key)
                    : (
                        <span className="truncate max-w-[300px]">
                          {selectedEvidence.location}
                        </span>
                      ) || "Not specified"}
                </p>
              </div>
            </div>

            <div className="flex items-center border-l-4 border-green-500 pl-4 py-3 bg-gray-50 dark:bg-gray-700 rounded-r">
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-800 dark:text-white">
                  Evidence{" "}
                  {selectedEvidence.isVerified
                    ? "Verified"
                    : "Pending Verification"}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-300">
                  Approval Count: {selectedEvidence.approvalCount}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ChainOfCustody;
