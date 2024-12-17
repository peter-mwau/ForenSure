import { createContext, useState, useEffect, useCallback } from "react";
import ABI from "../artifacts/contracts/Forensure.sol/Forensure.json";
import { ethers } from "ethers";
import { useEthersSigner } from "../components/useClientSigner";
import { useAccount } from "wagmi";
import PropTypes from "prop-types";

const ContractABI = ABI.abi;
const ContractAddress = import.meta.env.VITE_APP_CONTRACT_ADDRESS;

export const CasesContext = createContext();

const CasesProvider = ({ children }) => {
  const signerPromise = useEthersSigner();
  const [cases, setCases] = useState([]);
  const { address, isConnected } = useAccount();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const getAllCases = useCallback(async () => {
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

      const rawCases = await contract.getCases();
      const formattedCases = rawCases.map((caseData) => ({
        caseId: Number(caseData.caseId),
        caseTitle: caseData.caseTitle,
        caseDescription: caseData.caseDescription,
        caseStatus: caseData.caseStatus,
        evidences: caseData.evidences.map((evidence) => ({
          evidenceId: Number(evidence.evidenceId),
          caseId: Number(evidence.caseId),
          data: evidence.data,
          isVerified: evidence.isVerified,
          evidenceType: evidence.evidenceType,
          approvalCount: evidence.approvalCount.toNumber(),
          evidenceHash: evidence.evidenceHash,
        })),
      }));

      setCases(formattedCases);
      console.log("Cases: ", formattedCases);
      setLoading(false);
    } catch (err) {
      setError("Error getting cases: " + err.message);
      setLoading(false);
      console.log("Error getting cases:", err);
    }
  }, [isConnected, address, signerPromise]);

  useEffect(() => {
    if (isConnected && address) {
      getAllCases();
    }
  }, [isConnected, address, getAllCases]);

  return (
    <CasesContext.Provider value={{ cases, getAllCases, error, loading }}>
      {children}
    </CasesContext.Provider>
  );
};

CasesProvider.propTypes = {
  children: PropTypes.node.isRequired,
};

export default CasesProvider;
