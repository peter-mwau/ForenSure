import { useState, useContext, useMemo } from "react";
import {
  Shield,
  Search,
  FileText,
  Clock,
  UserCheck,
  Filter,
  ChevronDown,
  CheckCircle,
  Hash,
  Calendar,
  Download,
  ExternalLink,
} from "lucide-react";
import { EvidencesContext } from "../contexts/evidencesContext";
import { decrypt } from "../components/cbcAES";

const EvidenceTypeMap = {
  0: "Image",
  1: "Audio",
  2: "Video",
  3: "Documents",
};

const VerificationPage = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState("All");
  const [selectedEvidence, setSelectedEvidence] = useState(null);
  const { evidences } = useContext(EvidencesContext);

  const key = import.meta.env.VITE_APP_ENCRYPTION_KEY;

  // Get only verified evidences
  const verifiedEvidences = useMemo(() => {
    return evidences.filter((evidence) => evidence.isVerified);
  }, [evidences]);

  // Filter and search functionality
  const filteredEvidences = useMemo(() => {
    return verifiedEvidences.filter((evidence) => {
      const matchesSearch =
        evidence.id
          .toString()
          .toLowerCase()
          .includes(searchTerm.toLowerCase()) ||
        evidence.data.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesType =
        filterType === "All" ||
        EvidenceTypeMap[evidence.evidenceType] === filterType;

      return matchesSearch && matchesType;
    });
  }, [verifiedEvidences, searchTerm, filterType]);

  const handleViewDetails = (evidence) => {
    setSelectedEvidence(selectedEvidence?.id === evidence.id ? null : evidence);
  };

  return (
    <div className="space-y-6 pt-[100px] px-6 max-w-7xl mx-auto">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-green-50 to-blue-50 dark:from-gray-800 dark:to-gray-700 rounded-lg p-8 shadow-sm">
        <div className="flex items-center gap-4 mb-4">
          <Shield className="h-10 w-10 text-green-500" />
          <div>
            <h1 className="text-3xl font-bold text-gray-800 dark:text-white">
              Verified Evidence
            </h1>
            <p className="text-gray-600 dark:text-gray-300">
              Displaying all verified and validated digital evidence records
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
          <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-sm">
            <div className="text-sm text-gray-500 dark:text-gray-400">
              Total Verified
            </div>
            <div className="text-2xl font-bold text-green-600">
              {verifiedEvidences.length}
            </div>
          </div>
          <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-sm">
            <div className="text-sm text-gray-500 dark:text-gray-400">
              Latest Verification
            </div>
            <div className="text-2xl font-bold text-blue-600">
              {verifiedEvidences.length > 0
                ? new Date(
                    Number(verifiedEvidences[0].timeCollected) * 1000
                  ).toLocaleDateString()
                : "N/A"}
            </div>
          </div>
          <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-sm">
            <div className="text-sm text-gray-500 dark:text-gray-400">
              Verification Rate
            </div>
            <div className="text-2xl font-bold text-purple-600">
              {((verifiedEvidences.length / evidences.length) * 100).toFixed(1)}
              %
            </div>
          </div>
        </div>
      </div>

      {/* Search and Filter Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="relative">
          <input
            type="text"
            placeholder="Search by ID or filename"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full p-3 pl-10 border rounded-lg dark:bg-gray-800 dark:border-gray-700 dark:text-white focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all"
          />
          <Search
            className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
            size={20}
          />
        </div>

        <div className="relative">
          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="w-full p-3 pl-10 border rounded-lg appearance-none dark:bg-gray-800 dark:border-gray-700 dark:text-white focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all"
          >
            <option value="All">All Types</option>
            <option value="Image">Image</option>
            <option value="Audio">Audio</option>
            <option value="Video">Video</option>
            <option value="Documents">Documents</option>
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
      </div>

      {/* Evidence Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredEvidences.map((evidence) => (
          <div
            key={evidence.id}
            className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow"
          >
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <span className="bg-green-100 text-green-800 text-xs font-semibold px-3 py-1 rounded-full flex items-center gap-1">
                  <CheckCircle size={14} />
                  Verified
                </span>
                <span className="text-sm text-gray-500 dark:text-gray-400">
                  #{evidence.id}
                </span>
              </div>

              <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-2 truncate">
                {decrypt(evidence.data, key)}
              </h3>

              <div className="space-y-2">
                <div className="flex items-center text-sm text-gray-600 dark:text-gray-300">
                  <FileText size={16} className="mr-2 text-blue-500" />
                  {EvidenceTypeMap[evidence.evidenceType]}
                </div>
                <div className="flex items-center text-sm text-gray-600 dark:text-gray-300">
                  <Calendar size={16} className="mr-2 text-purple-500" />
                  {new Date(
                    Number(evidence.timeCollected) * 1000
                  ).toLocaleDateString()}
                </div>
                <div className="flex items-center text-sm text-gray-600 dark:text-gray-300">
                  <UserCheck size={16} className="mr-2 text-green-500" />
                  {evidence.collectedBy || "System"}
                </div>
              </div>

              <div className="mt-4 pt-4 border-t dark:border-gray-700">
                <div className="flex items-center justify-between">
                  <button
                    onClick={() => handleViewDetails(evidence)}
                    className="text-blue-500 hover:text-blue-700 flex items-center gap-1 text-sm"
                  >
                    <ExternalLink size={16} />
                    View Details
                  </button>
                  <button className="text-green-500 hover:text-green-700 flex items-center gap-1 text-sm">
                    <Download size={16} />
                    Download
                  </button>
                </div>
              </div>
            </div>

            {selectedEvidence?.id === evidence.id && (
              <div className="px-6 pb-6 pt-2 bg-gray-50 dark:bg-gray-700 animate-fadeIn">
                <div className="space-y-3">
                  <div className="flex items-start gap-2 text-sm">
                    <Clock size={16} className="text-gray-400 mt-1" />
                    <div>
                      <div className="font-medium text-gray-700 dark:text-gray-200">
                        Verification Time
                      </div>
                      <div className="text-gray-600 dark:text-gray-300">
                        {new Date(
                          Number(evidence.timeCollected) * 1000
                        ).toLocaleString()}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-start gap-2 text-sm">
                    <Hash size={16} className="text-gray-400 mt-1" />
                    <div>
                      <div className="font-medium text-gray-700 dark:text-gray-200">
                        Evidence Hash
                      </div>
                      <div className="text-gray-600 dark:text-gray-300 break-all">
                        {evidence.evidenceHash}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-start gap-2 text-sm">
                    <Shield size={16} className="text-gray-400 mt-1" />
                    <div>
                      <div className="font-medium text-gray-700 dark:text-gray-200">
                        Approval Count
                      </div>
                      <div className="text-gray-600 dark:text-gray-300">
                        {evidence.approvalCount} verifications
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}

        {filteredEvidences.length === 0 && (
          <div className="col-span-full text-center py-12 bg-white dark:bg-gray-800 rounded-lg">
            <Shield className="mx-auto h-12 w-12 text-gray-400 mb-4" />
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
              No Verified Evidence Found
            </h3>
            <p className="text-gray-500 dark:text-gray-400">
              No verified evidence records match your search criteria.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default VerificationPage;
