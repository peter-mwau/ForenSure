import { useState } from "react";
import {
  FileText,
  Camera,
  Mic,
  Video,
  File,
  Plus,
  Archive,
  ChevronRight,
  CheckCircle,
} from "lucide-react";

const EvidenceType = {
  IMAGE: "image",
  AUDIO: "audio",
  VIDEO: "video",
  DOCUMENTS: "documents",
};

const InvestigationPage = () => {
  // State management (same as previous implementation)
  const [caseTitle, setCaseTitle] = useState("");
  const [caseDescription, setCaseDescription] = useState("");
  const [evidenceType, setEvidenceType] = useState("");
  const [evidenceData, setEvidenceData] = useState("");
  const [fileUpload, setFileUpload] = useState(null);
  const [currentStage, setCurrentStage] = useState("case-creation");
  const [createdCases, setCreatedCases] = useState([]);
  const [currentCaseId, setCurrentCaseId] = useState(null);

  // Existing handlers remain the same
  const handleCaseCreation = () => {
    if (!caseTitle || !caseDescription) {
      alert("Please fill in all case details");
      return;
    }

    const newCase = {
      caseId: Date.now(),
      caseTitle,
      caseDescription,
      caseStatus: true,
      evidences: [],
    };

    setCreatedCases([...createdCases, newCase]);
    setCurrentCaseId(newCase.caseId);
    setCurrentStage("evidence-creation");
  };

  const handleEvidenceCreation = () => {
    if (!evidenceType || !evidenceData) {
      alert("Please fill in all evidence details");
      return;
    }

    const updatedCases = createdCases.map((caseItem) => {
      if (caseItem.caseId === currentCaseId) {
        const newEvidence = {
          evidenceId: Date.now(),
          caseId: currentCaseId,
          data: evidenceData,
          isVerified: false,
          evidenceType,
          approvalCount: 0,
          evidenceHash: "",
        };

        return {
          ...caseItem,
          evidences: [...caseItem.evidences, newEvidence],
        };
      }
      return caseItem;
    });

    setCreatedCases(updatedCases);
    setEvidenceType("");
    setEvidenceData("");
    setFileUpload(null);
  };

  // Render Dynamic Evidence Input Fields
  const renderEvidenceFields = () => {
    const iconClasses = "w-6 h-6 text-blue-500 mr-2";
    const inputClasses =
      "w-full p-3 bg-gray-700 border border-gray-600 rounded-md text-white focus:ring-2 focus:ring-blue-500 focus:outline-none";

    const fileInputVariants = {
      [EvidenceType.IMAGE]: {
        icon: <Camera className={iconClasses} />,
        label: "Upload Image Evidence",
        accept: "image/*",
      },
      [EvidenceType.AUDIO]: {
        icon: <Mic className={iconClasses} />,
        label: "Upload Audio Evidence",
        accept: "audio/*",
      },
      [EvidenceType.VIDEO]: {
        icon: <Video className={iconClasses} />,
        label: "Upload Video Evidence",
        accept: "video/*",
      },
      [EvidenceType.DOCUMENTS]: {
        icon: <FileText className={iconClasses} />,
        label: "Upload Document Evidence",
        accept: ".pdf,.doc,.docx,.txt",
      },
    };

    const variant = fileInputVariants[evidenceType];

    return (
      <div className="space-y-4 animate-fade-in">
        <div className="flex items-center dark:text-white text-gray-800 space-x-3">
          {variant.icon}
          <span className="text-lg font-semibold">{variant.label}</span>
        </div>
        <div className="relative">
          <input
            type="file"
            accept={variant.accept}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
            onChange={(e) => {
              setFileUpload(e.target.files[0]);
              setEvidenceData(e.target.files[0].name);
            }}
          />
          <div className="p-4 border-2 border-dashed border-gray-600 rounded-lg text-center">
            <p className="text-gray-400">
              {fileUpload
                ? fileUpload.name
                : "Drag and drop or click to upload"}
            </p>
          </div>
        </div>
      </div>
    );
  };

  // Render Case Creation Stage
  const renderCaseCreation = () => (
    <div className="max-w-xl mx-auto bg-white dark:bg-gray-800 rounded-lg shadow-md p-4 hover:shadow-lg transition-all overflow-hidden">
      <div className="bg-blue-500 text-white p-6 flex items-center">
        <Archive className="w-10 h-10 mr-4" />
        <h2 className="text-2xl font-bold">Create New Investigation Case</h2>
      </div>
      <div className="p-6 space-y-6">
        <div className="space-y-2">
          <label className="dark:text-white text-gray-800 font-semibold">
            Case Title
          </label>
          <input
            className="w-full p-3 dark:bg-gray-700 bg-gray-100 border dark:border-gray-600 rounded-md dark:text-white text-gray-800 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            value={caseTitle}
            onChange={(e) => setCaseTitle(e.target.value)}
            placeholder="Enter a concise case title"
          />
        </div>
        <div className="space-y-2">
          <label className="dark:text-white text-gray-800 font-semibold">
            Case Description
          </label>
          <textarea
            className="w-full p-3 dark:bg-gray-700 bg-gray-100 border dark:border-gray-600 rounded-md dark:text-white text-gray-800 focus:ring-2 focus:ring-blue-500 focus:outline-none h-32"
            value={caseDescription}
            onChange={(e) => setCaseDescription(e.target.value)}
            placeholder="Provide a detailed description of the investigation case"
          />
        </div>
        <button
          onClick={handleCaseCreation}
          className="w-full bg-blue-500 text-white p-3 rounded-md hover:bg-blue-600 transition-colors flex items-center justify-center space-x-2"
        >
          <Plus className="w-6 h-6" />
          <span>Create Case and Proceed</span>
          <ChevronRight className="w-6 h-6" />
        </button>
      </div>
    </div>
  );

  // Render Evidence Creation Stage
  const renderEvidenceCreation = () => (
    <div className="max-w-xl mx-auto bg-white dark:bg-gray-800 rounded-lg shadow-md p-4 hover:shadow-lg transition-all overflow-hidden">
      <div className="bg-blue-500 text-white p-6 flex items-center">
        <FileText className="w-10 h-10 mr-4" />
        <h2 className="text-2xl font-bold">Add Evidence to Case</h2>
      </div>
      <div className="p-6 space-y-6">
        <div className="space-y-4">
          <label className="text-white font-semibold block">
            Select Evidence Type
          </label>
          <div className="grid grid-cols-2 gap-4">
            {Object.values(EvidenceType).map((type) => (
              <button
                key={type}
                onClick={() => setEvidenceType(type)}
                className={`p-4 rounded-lg transition-all flex items-center justify-center space-x-2 
                  ${
                    evidenceType === type
                      ? "bg-blue-500 text-white scale-105"
                      : "bg-gray-700 text-gray-300 hover:bg-gray-600"
                  }`}
              >
                {type === EvidenceType.IMAGE && <Camera className="w-6 h-6" />}
                {type === EvidenceType.AUDIO && <Mic className="w-6 h-6" />}
                {type === EvidenceType.VIDEO && <Video className="w-6 h-6" />}
                {type === EvidenceType.DOCUMENTS && (
                  <File className="w-6 h-6" />
                )}
                <span>{type.charAt(0).toUpperCase() + type.slice(1)}</span>
              </button>
            ))}
          </div>
        </div>

        {evidenceType && renderEvidenceFields()}

        {evidenceType && (
          <button
            onClick={handleEvidenceCreation}
            className="w-full bg-blue-500 text-white p-3 rounded-md hover:bg-blue-600 transition-colors flex items-center justify-center space-x-2"
          >
            <CheckCircle className="w-6 h-6" />
            <span>Add Evidence to Case</span>
          </button>
        )}
      </div>
    </div>
  );

  // Render Case and Evidence Summary
  const renderCaseSummary = () => (
    <div className="max-w-xl mx-auto bg-white dark:bg-gray-800 rounded-lg shadow-md p-4 hover:shadow-lg transition-all overflow-hidden mt-6">
      <div className="bg-blue-500 text-white p-6 flex items-center">
        <Archive className="w-10 h-10 mr-4" />
        <h2 className="text-2xl font-bold">Investigation Cases Summary</h2>
      </div>
      <div className="p-6">
        {createdCases.length === 0 ? (
          <div className="text-center text-gray-400 py-8">
            <p>No cases created yet. Start a new investigation!</p>
          </div>
        ) : (
          createdCases.map((caseItem) => (
            <div
              key={caseItem.caseId}
              className="bg-gray-700 rounded-lg p-5 mb-4 last:mb-0 hover:bg-gray-600 transition-colors"
            >
              <div className="flex justify-between items-start mb-3">
                <h3 className="text-xl font-bold text-white">
                  {caseItem.caseTitle}
                </h3>
                <span
                  className={`px-3 py-1 rounded-full text-sm ${
                    caseItem.caseStatus
                      ? "bg-green-500/20 text-green-400"
                      : "bg-red-500/20 text-red-400"
                  }`}
                >
                  {caseItem.caseStatus ? "Active" : "Closed"}
                </span>
              </div>
              <p className="text-gray-300 mb-4">{caseItem.caseDescription}</p>

              <div className="border-t border-gray-600 pt-4">
                <h4 className="text-lg font-semibold text-white mb-3">
                  Evidences
                </h4>
                {caseItem.evidences.length === 0 ? (
                  <p className="text-gray-400">No evidences added</p>
                ) : (
                  <div className="space-y-2">
                    {caseItem.evidences.map((evidence) => (
                      <div
                        key={evidence.evidenceId}
                        className="flex items-center bg-gray-800 p-3 rounded-lg"
                      >
                        {evidence.evidenceType === EvidenceType.IMAGE && (
                          <Camera className="w-6 h-6 mr-3 text-blue-500" />
                        )}
                        {evidence.evidenceType === EvidenceType.AUDIO && (
                          <Mic className="w-6 h-6 mr-3 text-blue-500" />
                        )}
                        {evidence.evidenceType === EvidenceType.VIDEO && (
                          <Video className="w-6 h-6 mr-3 text-blue-500" />
                        )}
                        {evidence.evidenceType === EvidenceType.DOCUMENTS && (
                          <File className="w-6 h-6 mr-3 text-blue-500" />
                        )}
                        <span className="text-white">{evidence.data}</span>
                        <span
                          className={`ml-auto px-2 py-1 rounded-full text-xs ${
                            evidence.isVerified
                              ? "bg-green-500/20 text-green-400"
                              : "bg-yellow-500/20 text-yellow-400"
                          }`}
                        >
                          {evidence.isVerified ? "Verified" : "Pending"}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen p-6 pt-[100px]">
      <div className="container mx-auto space-y-6">
        {currentStage === "case-creation" && renderCaseCreation()}
        {currentStage === "evidence-creation" && renderEvidenceCreation()}
        {renderCaseSummary()}
      </div>
    </div>
  );
};

export default InvestigationPage;
