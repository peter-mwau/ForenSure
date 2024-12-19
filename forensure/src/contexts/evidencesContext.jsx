import { createContext, useState, useEffect, useCallback } from "react";
import ABI from "../artifacts/contracts/Forensure.sol/Forensure.json";
import { ethers } from "ethers";
import { useEthersSigner } from "../components/useClientSigner";
import { useAccount } from "wagmi";
import PropTypes from "prop-types";

const ContractABI = ABI.abi;
const ContractAddress = import.meta.env.VITE_APP_CONTRACT_ADDRESS;

export const EvidencesContext = createContext();

const EvidencesProvider = ({ children }) => {
  const signerPromise = useEthersSigner();
  const [evidences, setEvidences] = useState([]);
  const { address, isConnected } = useAccount();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const getAllEvidences = useCallback(async () => {
    if (!isConnected || !address) {
      throw new Error("Account not connected");
    }
    setLoading(true);

    try {
      const signer = await signerPromise;
      const contract = new ethers.Contract(
        ContractAddress,
        ContractABI,
        signer
      );

      const rawEvidences = await contract.getEvidences();
      const formattedEvidences = rawEvidences.map((evidence) => ({
        id: Number(evidence.evidenceId),
        caseId: Number(evidence.caseId),
        data: evidence.data,
        isVerified: evidence.isVerified,
        evidenceType: Number(evidence.evidenceType),
        approvalCount: Number(evidence.approvalCount),
        evidenceHash: evidence.evidenceHash,
        location: evidence.location,
        timeCollected: evidence.timeCollected,
      }));

      setEvidences(formattedEvidences);
      console.log("Evidences: ", formattedEvidences);
      setLoading(false);
    } catch (err) {
      setError("Error getting cases: " + err.message);
      setLoading(false);
      console.log("Error getting cases:", err);
    }
  }, [isConnected, address, signerPromise]);

  useEffect(() => {
    if (isConnected && address) {
      getAllEvidences();
    }
  }, [isConnected, address, getAllEvidences]);

  return (
    <EvidencesContext.Provider
      value={{ evidences, getAllEvidences, error, loading }}
    >
      {children}
    </EvidencesContext.Provider>
  );
};

EvidencesProvider.propTypes = {
  children: PropTypes.node.isRequired,
};

export default EvidencesProvider;
