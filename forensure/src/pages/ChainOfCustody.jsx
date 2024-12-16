import { useState } from "react";
import {
  FileText,
  Clock,
  UserCheck,
  Search,
  Filter,
  Download,
  CheckCircle2,
  XCircle,
} from "lucide-react";

// Mock data for evidence chain of custody
const mockEvidenceData = [
  {
    id: "EV-2023-001",
    name: "Laptop Hard Drive",
    type: "Digital Storage",
    collectedBy: "Agent Sarah Thompson",
    status: "In Analysis",
    chainOfCustody: [
      {
        timestamp: "2023-12-10 09:15:00",
        action: "Evidence Collected",
        agent: "Sarah Thompson",
        location: "Crime Scene",
      },
      {
        timestamp: "2023-12-11 14:30:00",
        action: "Forensic Lab Transfer",
        agent: "Mark Rodriguez",
        location: "Forensic Lab 3",
      },
    ],
  },
  {
    id: "EV-2023-002",
    name: "Mobile Phone",
    type: "Mobile Device",
    collectedBy: "Detective John Lee",
    status: "Processed",
    chainOfCustody: [
      {
        timestamp: "2023-12-05 16:45:00",
        action: "Evidence Collected",
        agent: "John Lee",
        location: "Suspect Residence",
      },
      {
        timestamp: "2023-12-07 10:20:00",
        action: "Digital Forensic Analysis",
        agent: "Emily Chen",
        location: "Digital Forensics Unit",
      },
    ],
  },
];

const ChainOfCustody = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");

  const filteredEvidence = mockEvidenceData.filter(
    (evidence) =>
      evidence.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      evidence.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6 pt-[100px]">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-2">
          Chain of Custody
        </h1>
        <p className="text-gray-600 dark:text-gray-300">
          Tracking and documenting the movement and handling of digital evidence
        </p>
      </div>

      {/* Search and Filter Section */}
      <div className="flex space-x-4 mb-6">
        <div className="relative flex-grow">
          <input
            type="text"
            placeholder="Search evidence by ID or name"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full p-3 pl-10 border rounded-lg dark:bg-gray-800 dark:border-gray-700 dark:text-white"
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
            className="w-full p-3 pl-10 border rounded-lg dark:bg-gray-800 dark:border-gray-700 dark:text-white"
          >
            <option value="All">All Status</option>
            <option value="In Analysis">In Analysis</option>
            <option value="Processed">Processed</option>
          </select>
          <Filter
            className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
            size={20}
          />
        </div>
      </div>

      {/* Evidence List */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-100 dark:bg-gray-700">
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
            {filteredEvidence.map((evidence, index) => (
              <tr
                key={evidence.id}
                className="border-b last:border-b-0 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
              >
                <td className="p-4 text-sm text-gray-800 dark:text-white">
                  {evidence.id}
                </td>
                <td className="p-4 text-sm text-gray-800 dark:text-white">
                  {evidence.name}
                </td>
                <td className="p-4 text-sm text-gray-500 dark:text-gray-300">
                  {evidence.type}
                </td>
                <td className="p-4">
                  <div className="flex items-center">
                    <UserCheck className="mr-2 text-blue-500" size={20} />
                    <span className="text-sm text-gray-800 dark:text-white">
                      {evidence.collectedBy}
                    </span>
                  </div>
                </td>
                <td className="p-4">
                  <span
                    className={`
                      px-3 py-1 rounded-full text-xs font-semibold
                      ${
                        evidence.status === "In Analysis"
                          ? "bg-yellow-100 text-yellow-800"
                          : "bg-green-100 text-green-800"
                      }
                    `}
                  >
                    {evidence.status}
                  </span>
                </td>
                <td className="p-4">
                  <button
                    className="text-blue-500 hover:text-blue-700 mr-3"
                    title="View Chain of Custody"
                  >
                    <Search size={20} />
                  </button>
                  <button
                    className="text-green-500 hover:text-green-700"
                    title="Download Report"
                  >
                    <Download size={20} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Chain of Custody Details Modal (Would be implemented as a separate modal component) */}
      {filteredEvidence.map((evidence) => (
        <div
          key={evidence.id}
          className="mt-6 bg-white dark:bg-gray-800 rounded-lg shadow-md p-6"
        >
          <h2 className="text-xl font-semibold text-gray-800 dark:text-white mb-4">
            Chain of Custody: {evidence.name} ({evidence.id})
          </h2>
          <div className="space-y-4">
            {evidence.chainOfCustody.map((event, index) => (
              <div
                key={index}
                className="flex items-center border-l-4 border-blue-500 pl-4 py-2 bg-gray-50 dark:bg-gray-700 rounded"
              >
                <Clock className="mr-3 text-blue-500" size={20} />
                <div>
                  <p className="text-sm font-medium text-gray-800 dark:text-white">
                    {event.action}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-300">
                    {event.timestamp} | {event.agent} | {event.location}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default ChainOfCustody;
