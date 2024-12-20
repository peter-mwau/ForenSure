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
  Copy,
  XCircle,
  Maximize2,
  Minimize2,
  Clock,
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
import { MdPlace } from "react-icons/md";
import { decrypt } from "../components/cbcAES";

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
  const [selectedQR, setSelectedQR] = useState(null);
  const [copiedHash, setCopiedHash] = useState("");

  const key = import.meta.env.VITE_APP_ENCRYPTION_KEY;

  console.log("Metadata: ", metadata);

  useEffect(() => {
    const fetchMetadata = async () => {
      try {
        const metadataPromises = pinnedData.map(async (data) => {
          if (data.mime_type === "application/json") {
            return await fetchFileFromIPFS(data.ipfs_pin_hash);
          } else {
            return data;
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

  const caseItem = cases.find((item) => item.caseId === parseInt(caseId));

  if (!caseItem) {
    return <div className="p-6 text-red-500">Case not found.</div>;
  }

  const caseEvidences = evidences.filter(
    (evidence) => evidence.caseId === caseItem.caseId
  );

  const handleVerifyEvidence = async (evidenceId) => {
    if (!isConnected && !address) {
      setError("Account not connected");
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
      await tx.wait();
      setSuccess("Evidence verified successfully");
      setTimeout(() => setSuccess(""), 5000);
    } catch (err) {
      setError("Error verifying evidence: " + err.message);
      setTimeout(() => setError(""), 5000);
    }
  };

  const copyToClipboard = (text, type) => {
    navigator.clipboard.writeText(text);
    setCopiedHash(type);
    setTimeout(() => setCopiedHash(""), 2000);
  };

  return (
    <>
      <Sidebar />
      <div className="bg-gray-50 dark:bg-gray-900 min-h-screen pt-[100px]">
        <div className="p-6 min-h-screen w-[70%] items-center justify-center mx-auto">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-300">
              {caseItem.caseTitle}
            </h1>
            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white dark:bg-gray-800 shadow-sm">
              <span className="text-gray-700 dark:text-gray-300">Status:</span>
              <span
                className={`flex items-center gap-1 ${
                  caseItem.caseStatus ? "text-green-500" : "text-red-500"
                }`}
              >
                {caseItem.caseStatus ? <Check size={16} /> : <X size={16} />}
                {caseItem.caseStatus ? "Active" : "Closed"}
              </span>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 shadow-md rounded-lg p-6 mb-6">
            <p className="text-gray-700 dark:text-gray-300 mb-6">
              {caseItem.caseDescription}
            </p>

            {(success || error) && (
              <div
                className={`mb-4 p-4 rounded-lg flex items-center ${
                  success
                    ? "bg-green-50 text-green-600"
                    : "bg-red-50 text-red-700"
                }`}
              >
                {success ? (
                  <CheckCircle className="h-5 w-5 mr-2" />
                ) : (
                  <AlertCircle className="h-5 w-5 mr-2" />
                )}
                <span>{success || error}</span>
              </div>
            )}

            <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-4 border-b pb-2">
              Evidence Details
            </h3>

            {caseEvidences.length > 0 ? (
              <div className="space-y-6">
                {caseEvidences.map((evidence, index) => (
                  <div
                    key={index}
                    className="bg-gray-50 dark:bg-gray-700 rounded-lg p-6"
                  >
                    <div className="grid grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <div className="flex items-center gap-2 text-gray-700 dark:text-gray-300">
                          <FileDigit size={18} className="text-blue-500" />
                          <span className="font-medium">Evidence ID:</span>
                          <span>{evidence.id}</span>
                        </div>

                        <div className="flex items-center gap-2 text-gray-700 dark:text-gray-300">
                          <FileText size={18} className="text-green-500" />
                          <span className="font-medium">Filename:</span>
                          {!evidence.isVerified ? (
                            <span className="text-sm truncate max-w-[200px]">
                              {evidence.data}
                            </span>
                          ) : (
                            <span>{decrypt(evidence.data, key)}</span>
                          )}
                        </div>

                        <div className="flex items-center gap-2">
                          <Shield size={18} className="text-purple-500" />
                          <span className="font-medium text-gray-700 dark:text-gray-300">
                            Status:
                          </span>
                          <span
                            className={`px-3 py-1 rounded-full text-sm font-medium ${
                              evidence.isVerified
                                ? "bg-green-100 text-green-800"
                                : "bg-red-100 text-red-800"
                            }`}
                          >
                            {evidence.isVerified ? "Verified" : "Unverified"}
                          </span>
                        </div>

                        {pinnedData.length > 0 &&
                          pinnedData.some(
                            (data) =>
                              data.metadata?.name ===
                              decrypt(evidence.data, key)
                          ) && (
                            <>
                              <div className="flex items-center gap-2 text-gray-700 dark:text-gray-300">
                                <Hash size={18} className="text-indigo-500" />
                                <span className="font-medium">FileCiD:</span>
                                <div className="flex items-center gap-2">
                                  <span className="text-xs truncate max-w-[200px]">
                                    {
                                      pinnedData.find(
                                        (data) =>
                                          data.metadata?.name ===
                                          decrypt(evidence.data, key)
                                      )?.ipfs_pin_hash
                                    }
                                  </span>
                                  <button
                                    onClick={() =>
                                      copyToClipboard(
                                        pinnedData.find(
                                          (data) =>
                                            data.metadata?.name ===
                                            decrypt(evidence.data, key)
                                        )?.ipfs_pin_hash,
                                        "fileCid"
                                      )
                                    }
                                    className="text-gray-500 dark:hover:text-blue-500  hover:text-gray-700"
                                  >
                                    {copiedHash === "fileCid" ? (
                                      <Check
                                        size={16}
                                        className="text-green-500"
                                      />
                                    ) : (
                                      <Copy size={16} className="" />
                                    )}
                                  </button>
                                </div>
                              </div>
                              {evidence.isVerified && (
                                <div className="mt-4">
                                  {pinnedData.find(
                                    (data) =>
                                      data.metadata?.name ===
                                      decrypt(evidence.data, key)
                                  )?.mime_type === "image/jpeg" ? (
                                    <img
                                      src={`https://gateway.pinata.cloud/ipfs/${
                                        pinnedData.find(
                                          (data) =>
                                            data.metadata?.name ===
                                            decrypt(evidence.data, key)
                                        )?.ipfs_pin_hash
                                      }`}
                                      alt="Evidence"
                                      className="w-[200px] h-[100px] rounded-lg object-cover"
                                    />
                                  ) : (
                                    <a
                                      href={`https://gateway.pinata.cloud/ipfs/${
                                        pinnedData.find(
                                          (data) =>
                                            data.metadata?.name ===
                                            decrypt(evidence.data, key)
                                        )?.ipfs_pin_hash
                                      }`}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="inline-flex items-center gap-2 text-blue-500 hover:text-blue-600"
                                    >
                                      <FileText size={16} />
                                      Download File
                                    </a>
                                  )}
                                </div>
                              )}
                            </>
                          )}
                      </div>

                      <div className="space-y-4">
                        <div className="flex items-center gap-2 text-gray-700 dark:text-gray-300">
                          <Tag size={18} className="text-orange-500" />
                          <span className="font-medium">Evidence Type:</span>
                          <span>
                            {EvidenceTypeMap[evidence.evidenceType] ||
                              "Unknown"}
                          </span>
                        </div>

                        {/* time collected */}
                        <div className="flex items-center gap-2 text-gray-700 dark:text-gray-300">
                          <Clock size={18} className="text-yellow-500" />
                          <span className="font-medium">Time Collected:</span>
                          <span>
                            {new Date(
                              Number(evidence.timeCollected) * 1000
                            ).toLocaleString()}
                          </span>
                        </div>

                        {/* location */}
                        <div className="flex items-center gap-2 text-gray-700 dark:text-gray-300">
                          <MdPlace size={18} className="text-red-500" />
                          <span className="font-medium">Location:</span>
                          {!evidence.isVerified ? (
                            <span className="text-sm truncate max-w-[200px]">
                              {evidence.location}
                            </span>
                          ) : (
                            <span>{decrypt(evidence.location, key)}</span>
                          )}
                        </div>

                        <div className="flex items-center gap-2 text-gray-700 dark:text-gray-300">
                          <Check size={18} className="text-teal-500" />
                          <span className="font-medium">Approval Count:</span>
                          <span>{evidence.approvalCount}</span>
                        </div>

                        <div className="flex items-center gap-2 text-gray-700 dark:text-gray-300">
                          <Hash size={18} className="text-indigo-500" />
                          <span className="font-medium">Evidence Hash:</span>
                          <div className="flex items-center gap-2">
                            <span className="text-xs truncate max-w-[200px]">
                              {evidence.evidenceHash}
                            </span>
                            <button
                              onClick={() =>
                                copyToClipboard(
                                  evidence.evidenceHash,
                                  "evidenceHash"
                                )
                              }
                              className="text-gray-500 dark:hover:text-blue-500 hover:text-gray-700"
                            >
                              {copiedHash === "evidenceHash" ? (
                                <Check size={16} className="text-green-500" />
                              ) : (
                                <Copy size={16} />
                              )}
                            </button>
                          </div>
                        </div>

                        {evidence.isVerified > 0 && (
                          <div className="relative">
                            <button
                              onClick={() =>
                                setSelectedQR(
                                  selectedQR === evidence.id
                                    ? null
                                    : evidence.id
                                )
                              }
                              className="flex items-center gap-2 text-gray-600 hover:text-gray-800"
                            >
                              <QRCodeSVG
                                value={JSON.stringify({
                                  evidenceId: Number(evidence.id),
                                  caseId: Number(caseItem.caseId),
                                  filename: decrypt(evidence.data, key),
                                  evidenceType:
                                    EvidenceTypeMap[evidence.evidenceType] ||
                                    "Unknown",
                                  isVerified: evidence.isVerified,
                                  approvalCount: evidence.approvalCount,
                                  evidenceHash: evidence.evidenceHash,
                                  timeCollected: new Date(
                                    Number(evidence.timeCollected) * 1000
                                  ).toLocaleString(),
                                })}
                                size={50}
                                level="H"
                                className="cursor-pointer hover:opacity-80"
                              />
                              {selectedQR !== evidence.id ? (
                                <Maximize2
                                  size={16}
                                  className="text-gray-500"
                                />
                              ) : (
                                <Minimize2
                                  size={16}
                                  className="text-gray-500"
                                />
                              )}
                            </button>
                          </div>
                        )}
                      </div>
                    </div>

                    {role === "AUDITOR" && (
                      <div className="mt-6">
                        <button
                          onClick={() => handleVerifyEvidence(evidence.id)}
                          className={`py-2 px-6 rounded-lg ${
                            evidence.isVerified
                              ? "bg-gray-200 text-gray-500 cursor-not-allowed"
                              : "bg-blue-500 text-white hover:bg-blue-600 transition-colors"
                          }`}
                          disabled={evidence.isVerified}
                        >
                          {evidence.isVerified ? "Verified" : "Verify Evidence"}
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500 text-center py-8">
                No evidence available
              </p>
            )}
          </div>
        </div>
      </div>

      {/* QR Code Overlay */}
      {selectedQR !== null && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-8 rounded-lg relative">
            <button
              onClick={() => setSelectedQR(null)}
              className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
            >
              <XCircle size={24} />
            </button>
            <QRCodeSVG
              value={JSON.stringify({
                evidenceId: Number(selectedQR),
                caseId: Number(caseItem.caseId),
                filename: decrypt(
                  caseEvidences.find((e) => e.id === selectedQR)?.data,
                  key
                ),
                evidenceType:
                  EvidenceTypeMap[
                    caseEvidences.find((e) => e.id === selectedQR)?.evidenceType
                  ] || "Unknown",
                isVerified: caseEvidences.find((e) => e.id === selectedQR)
                  ?.isVerified,
                approvalCount: caseEvidences.find((e) => e.id === selectedQR)
                  ?.approvalCount,
                evidenceHash: caseEvidences.find((e) => e.id === selectedQR)
                  ?.evidenceHash,
                timeCollected: new Date(
                  Number(
                    caseEvidences.find((e) => e.id === selectedQR).timeCollected
                  ) * 1000
                ).toLocaleString(),
              })}
              size={300}
              level="H"
              className="shadow-lg p-3"
            />
          </div>
        </div>
      )}
    </>
  );
}
