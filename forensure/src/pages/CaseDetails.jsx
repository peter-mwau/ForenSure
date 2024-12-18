import { useContext, useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import {
  FileText,
  Check,
  X,
  Shield,
  Hash,
  Tag,
  FileDigit,
  AlertCircle,
  CheckCircle,
} from "lucide-react";
import { CasesContext } from "../contexts/casesContext";
import Sidebar from "../components/Sidebar";
import { EvidencesContext } from "../contexts/evidencesContext";
import { useUser } from "../contexts/userContext";
import { useEthersSigner } from "../components/useClientSigner";
import { ethers } from "ethers";
import { useAccount } from "wagmi";
import ABI from "../artifacts/contracts/Forensure.sol/Forensure.json";
import { usePinata } from "../contexts/evidenceFilesContext";
import { QRCodeSVG } from "qrcode.react";

const ContractABI = ABI.abi;
const ContractAddress = import.meta.env.VITE_APP_CONTRACT_ADDRESS;

const EvidenceTypeMap = {
  0: "Image",
  1: "Audio",
  2: "Video",
  3: "Documents",
};

export default function CaseDetailsPage() {
  const { caseId } = useParams();
  const { cases } = useContext(CasesContext);
  const { evidences } = useContext(EvidencesContext);
  const { role } = useUser();
  const signerPromise = useEthersSigner();
  const { address, isConnected } = useAccount();
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const { pinnedData, fetchFileFromIPFS } = usePinata();
  const [metadata, setMetadata] = useState([]);

  useEffect(() => {
    const fetchMetadata = async () => {
      try {
        const metadataPromises = pinnedData.map(async (data) => {
          if (data.mime_type === "application/json") {
            return await fetchFileFromIPFS(data.ipfs_pin_hash);
          } else {
            return data; // Return the file data as is
          }
        });
        const metadataResults = await Promise.all(metadataPromises);
        setMetadata(metadataResults);
      } catch (err) {
        console.error("Error fetching metadata:", err);
      }
    };

    fetchMetadata();
  }, [pinnedData, fetchFileFromIPFS]);

  console.log("My Evidences: ", evidences);
  console.log("Role: ", role);
  console.log("Pinned Data", pinnedData);
  console.log("Fetched Metadata", metadata);

  // Find the case by converting caseId to a number
  const caseItem = cases.find((item) => item.caseId === parseInt(caseId));

  if (!caseItem) {
    return <div className="p-6 text-red-500">Case not found.</div>;
  }

  // Filter evidences that belong to the current case
  const caseEvidences = evidences.filter(
    (evidence) => evidence.caseId === caseItem.caseId
  );

  const handleVerifyEvidence = async (evidenceId) => {
    if (!isConnected && !address) {
      console.log("Account not connected");
      return;
    }

    try {
      const signer = await signerPromise;
      const contract = new ethers.Contract(
        ContractAddress,
        ContractABI,
        signer
      );

      const tx = await contract.approveEvidence(evidenceId);
      console.log("Transaction Hash:", tx.hash);
      setSuccess("Evidence verified successfully");
    } catch (err) {
      console.log("Error verifying evidence:", err);
      setError("Error verifying evidence: " + err.message);
    }
  };

  return (
    <>
      <Sidebar />
      <div className="bg-gray-50 dark:bg-gray-900 min-h-screen pt-[100px]">
        <div className="p-6 min-h-screen w-[70%] items-center justify-center mx-auto">
          <h1 className="text-3xl font-bold text-gray-800 mb-6 dark:text-gray-300">
            {caseItem.caseTitle}
          </h1>
          <p className="text-gray-700 dark:text-gray-300 mb-4">
            {caseItem.caseDescription}
          </p>

          <div className="mb-6 grid grid-cols-2 gap-4">
            <div>
              <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-2">
                Case Status:
              </h3>
              <span
                className={`text-sm font-medium flex items-center gap-2 ${
                  caseItem.caseStatus ? "text-green-500" : "text-red-500"
                }`}
              >
                {caseItem.caseStatus ? (
                  <Check size={16} className="text-green-500" />
                ) : (
                  <X size={16} className="text-red-500" />
                )}
                {caseItem.caseStatus ? "Active" : "Closed"}
              </span>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 shadow-md rounded-lg p-6 mb-6">
            <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-4 border-b pb-2">
              Evidence Details
            </h3>
            {caseEvidences.length > 0 ? (
              caseEvidences.map((evidence, index) => (
                <>
                  {success ? (
                    <>
                      <div className="bg-green-50 p-4 rounded-lg flex items-center text-green-600">
                        <CheckCircle className="h-5 w-5 mr-2" />
                        <span>{success}</span>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="bg-red-50 p-4 rounded-lg flex items-center text-red-700">
                        <AlertCircle className="h-5 w-5 mr-2" />
                        <span>{error}</span>
                      </div>
                    </>
                  )}
                  <div
                    key={index}
                    className="border-b last:border-b-0 py-4 grid grid-cols-2 gap-4"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-gray-700 dark:text-gray-300">
                        <FileDigit size={16} className="text-blue-500" />
                        <span className="font-medium">Evidence ID:</span>
                        <span>{evidence.id}</span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-700 dark:text-gray-300">
                        <FileText size={16} className="text-green-500" />
                        <span className="font-medium">Filename:</span>
                        <span>{evidence.data}</span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-700 dark:text-gray-300">
                        <Shield size={16} className="text-purple-500" />
                        <span className="font-medium">
                          Verification Status:
                        </span>
                        <span
                          className={`font-semibold ${
                            evidence.isVerified
                              ? "text-green-600 bg-green-200 rounded-3xl px-2"
                              : "text-red-600 bg-red-200 rounded-3xl px-2"
                          }`}
                        >
                          {evidence.isVerified ? "Verified" : "Unverified"}
                        </span>
                      </div>
                      {pinnedData.length > 0 &&
                        pinnedData.some(
                          (data) => data.metadata?.name === evidence.data
                        ) && (
                          <>
                            <div className="flex items-center gap-2 text-gray-700 dark:text-gray-300 truncate">
                              <Hash size={16} className="text-indigo-500" />
                              <span className="font-medium">FileCiD:</span>
                              <span className="text-xs">
                                {
                                  pinnedData.find(
                                    (data) =>
                                      data.metadata?.name === evidence.data
                                  )?.ipfs_pin_hash
                                }
                              </span>
                            </div>
                            <div>
                              {pinnedData.find(
                                (data) => data.metadata?.name === evidence.data
                              )?.mime_type === "image/jpeg" ? (
                                <img
                                  src={`https://gateway.pinata.cloud/ipfs/${
                                    pinnedData.find(
                                      (data) =>
                                        data.metadata?.name === evidence.data
                                    )?.ipfs_pin_hash
                                  }`}
                                  alt="Evidence"
                                  className="w-[200px] h-[100px] m-2 rounded-lg"
                                />
                              ) : (
                                <a
                                  href={`https://gateway.pinata.cloud/ipfs/${
                                    pinnedData.find(
                                      (data) =>
                                        data.metadata?.name === evidence.data
                                    )?.ipfs_pin_hash
                                  }`}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-blue-500 hover:underline"
                                >
                                  Download File
                                </a>
                              )}
                            </div>
                          </>
                        )}
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-gray-700 dark:text-gray-300">
                        <Tag size={16} className="text-orange-500" />
                        <span className="font-medium">Evidence Type:</span>
                        <span>
                          {EvidenceTypeMap[evidence.evidenceType] || "Unknown"}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-700 dark:text-gray-300">
                        <Check size={16} className="text-teal-500" />
                        <span className="font-medium">Approval Count:</span>
                        <span>{evidence.approvalCount}</span>
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center gap-2 text-gray-700 dark:text-gray-300 truncate">
                          <Hash size={16} className="text-indigo-500" />
                          <span className="font-medium">Evidence Hash:</span>
                          <span className="text-xs">
                            {evidence.evidenceHash}
                          </span>
                        </div>
                        <div className="mt-2">
                          <QRCodeSVG
                            value={JSON.stringify({
                              evidenceId: Number(evidence.id),
                              caseId: Number(caseItem.caseId),
                              filename: evidence.data,
                              evidenceType:
                                EvidenceTypeMap[evidence.evidenceType] ||
                                "Unknown",
                              isVerified: evidence.isVerified,
                              approvalCount: evidence.approvalCount,
                              evidenceHash: evidence.evidenceHash,
                            })}
                            size={128}
                            fgColor="#000000"
                            bgColor="#ffffff"
                            level="H"
                            className="shadow-md"
                          />
                        </div>
                      </div>
                    </div>
                    {role === "AUDITOR" && (
                      <button
                        onClick={() => handleVerifyEvidence(evidence.id)}
                        className={`py-2 px-4 rounded-lg w-[20%] ${
                          evidence.isVerified
                            ? "bg-gray-400 text-gray-700 cursor-not-allowed"
                            : "bg-blue-500 text-white hover:bg-blue-600"
                        }`}
                        disabled={evidence.isVerified}
                      >
                        {evidence.isVerified ? "Verified" : "Verify"}
                      </button>
                    )}
                  </div>
                </>
              ))
            ) : (
              <p className="text-gray-500 text-center">No evidence available</p>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
