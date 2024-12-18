import { createContext, useState, useEffect, useContext } from "react";
import { ethers } from "ethers";
import { useAccount } from "wagmi";
import ABI from "../artifacts/contracts/Forensure.sol/Forensure.json";
import { useEthersSigner } from "../components/useClientSigner";
import PropTypes from "prop-types";

const ContractABI = ABI.abi;
const ContractAddress = import.meta.env.VITE_APP_CONTRACT_ADDRESS;

const INVESTIGATOR_ROLE = ethers.keccak256(
  ethers.toUtf8Bytes("INVESTIGATOR_ROLE")
);
const AUDITOR_ROLE = ethers.keccak256(ethers.toUtf8Bytes("AUDITOR_ROLE"));
const DEFAULT_ADMIN_ROLE = ethers.keccak256(
  ethers.toUtf8Bytes("DEFAULT_ADMIN_ROLE")
);

const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const { address, isConnected } = useAccount();
  const [role, setRole] = useState(null);
  const signerPromise = useEthersSigner();

  useEffect(() => {
    const fetchUserRole = async () => {
      console.log("Connection Status:", isConnected);
      console.log("Address:", address);

      if (!isConnected || !address) {
        console.log("Early return - not connected or no address");
        return;
      }

      try {
        const signer = await signerPromise;
        console.log("Signer obtained:", !!signer);

        const contract = new ethers.Contract(
          ContractAddress,
          ContractABI,
          signer
        );

        console.log("Contract Address:", ContractAddress);
        console.log("Current Address:", address);

        const isInvestigator = await contract.hasRole(
          INVESTIGATOR_ROLE,
          address
        );
        const isAuditor = await contract.hasRole(AUDITOR_ROLE, address);
        const isDefaultAdmin = await contract.hasRole(
          DEFAULT_ADMIN_ROLE,
          address
        );

        console.log("Investigator:", isInvestigator);
        console.log("Auditor:", isAuditor);
        console.log("Admin:", isDefaultAdmin);

        if (isInvestigator) {
          setRole("INVESTIGATOR");
        }
        if (isAuditor) {
          setRole("AUDITOR");
        }
        if (isDefaultAdmin) {
          setRole("ADMIN");
        }
        if (!isInvestigator && !isAuditor && !isDefaultAdmin) {
          setRole("USER");
        }
      } catch (error) {
        console.error("Detailed Error:", error);
      }
    };

    fetchUserRole();
  }, [address, isConnected, signerPromise]);

  return (
    <UserContext.Provider value={{ role }}>{children}</UserContext.Provider>
  );
};

UserProvider.propTypes = {
  children: PropTypes.node.isRequired,
};

export const useUser = () => useContext(UserContext);
