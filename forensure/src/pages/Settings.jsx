import { useState } from "react";
import {
  UserPlus,
  Shield,
  Wallet,
  Lock,
  Bell,
  CreditCard,
  CheckCircle,
  AlertCircle,
} from "lucide-react";
import PropTypes from "prop-types";
import { useEthersSigner } from "../components/useClientSigner";
import { ethers } from "ethers";
import { useAccount } from "wagmi";
import ABI from "../artifacts/contracts/Forensure.sol/Forensure.json";

const ContractABI = ABI.abi;
const ContractAddress = import.meta.env.VITE_APP_CONTRACT_ADDRESS;

// Mini Navigation Component
const SettingsMiniNavbar = ({ activeSection, setActiveSection }) => {
  const navItems = [
    { label: "Investigators", section: "investigators" },
    { label: "Auditors", section: "auditors" },
    { label: "Wallet", section: "wallet" },
    { label: "Security", section: "security" },
    { label: "Notifications", section: "notifications" },
    { label: "Billing", section: "billing" },
  ];

  return (
    <div className="flex space-x-2 bg-white dark:bg-gray-800 p-2 rounded-md shadow-sm mb-4 overflow-x-auto">
      {navItems.map((item) => (
        <button
          key={item.section}
          onClick={() => setActiveSection(item.section)}
          className={`
            px-3 py-1 rounded-md text-sm transition-colors
            ${
              activeSection === item.section
                ? "bg-blue-500 text-white"
                : "hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300"
            }
          `}
        >
          {item.label}
        </button>
      ))}
    </div>
  );
};

SettingsMiniNavbar.propTypes = {
  activeSection: PropTypes.string.isRequired,
  setActiveSection: PropTypes.func.isRequired,
};

// Investigators Section
const InvestigatorsSection = () => {
  const [investigatorAddress, setInvestigatorAddress] = useState("");
  const [investigatorAddresses, setInvestigatorAddresses] = useState([]);
  const { isConnected, address } = useAccount();
  const signerPromise = useEthersSigner();
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const handleAddInvestigator = async () => {
    if (!isConnected || !address) {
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

      const tx = await contract.addInvestigator(investigatorAddresses);
      await tx.wait();

      setSuccess("Investigator(s) added successfully");
      setInvestigatorAddresses([]);
    } catch (error) {
      console.error("Error adding investigator:", error);
      setError("Error adding investigator: " + error.message);
    }
  };

  const appendInvestigatorAddress = () => {
    if (investigatorAddress) {
      setInvestigatorAddresses([...investigatorAddresses, investigatorAddress]);
      setInvestigatorAddress("");
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 shadow-md rounded-lg p-6">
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
      <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4 flex items-center">
        <UserPlus className="mr-2 text-blue-500" /> Manage Investigators
      </h2>

      <div className="flex space-x-2 mb-4">
        <input
          type="text"
          value={investigatorAddress}
          onChange={(e) => setInvestigatorAddress(e.target.value)}
          placeholder="Enter investigator address"
          className="flex-grow px-4 py-2 border rounded-md 
            bg-white dark:bg-gray-700 
            text-gray-900 dark:text-gray-100 
            border-gray-300 dark:border-gray-600 
            focus:ring-blue-500 focus:border-blue-500"
        />
        <button
          onClick={appendInvestigatorAddress}
          className="px-4 py-2 bg-blue-500 text-white rounded-md 
            hover:bg-blue-600 transition-colors
            disabled:opacity-50"
          disabled={!investigatorAddress}
        >
          Add
        </button>
      </div>

      <div className="space-y-2">
        {investigatorAddresses.map((address) => (
          <div
            key={address}
            className="flex justify-between items-center 
              bg-gray-100 dark:bg-gray-700 
              p-3 rounded-md"
          >
            <span className="text-gray-900 dark:text-gray-100 truncate">
              {address}
            </span>
          </div>
        ))}
      </div>
      <button
        onClick={handleAddInvestigator}
        className="px-4 py-2 bg-blue-500 text-white rounded-md 
            hover:bg-blue-600 transition-colors
            disabled:opacity-50 mt-3"
        disabled={investigatorAddresses.length === 0}
      >
        Add Investigators
      </button>
    </div>
  );
};

// Auditors Section
const AuditorsSection = () => {
  const [auditorAddress, setAuditorAddress] = useState("");
  const [auditorAddresses, setAuditorAddresses] = useState([]);
  const { isConnected, address } = useAccount();
  const signerPromise = useEthersSigner();
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const handleAddAuditor = async () => {
    if (!isConnected || !address) {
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

      const tx = await contract.addAuditor(auditorAddresses);
      await tx.wait();

      setSuccess("Auditor(s) added successfully");
      setAuditorAddresses([]);
    } catch (error) {
      console.error("Error adding Auditor:", error);
      setError("Error adding Auditor: " + error.message);
    }
  };

  const appendInvestigatorAddress = () => {
    if (auditorAddress && !auditorAddresses.includes(auditorAddress)) {
      setAuditorAddresses([...auditorAddresses, auditorAddress]);
      setAuditorAddress("");
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 shadow-md rounded-lg p-6">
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
      <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4 flex items-center">
        <Shield className="mr-2 text-blue-500" /> Manage Auditors
      </h2>

      <div className="flex space-x-2 mb-4">
        <input
          type="text"
          value={auditorAddress}
          onChange={(e) => setAuditorAddress(e.target.value)}
          placeholder="Enter auditor address"
          className="flex-grow px-4 py-2 border rounded-md 
            bg-white dark:bg-gray-700 
            text-gray-900 dark:text-gray-100 
            border-gray-300 dark:border-gray-600 
            focus:ring-blue-500 focus:border-blue-500"
        />
        <button
          onClick={appendInvestigatorAddress}
          className="px-4 py-2 bg-blue-500 text-white rounded-md 
            hover:bg-blue-600 transition-colors
            disabled:opacity-50"
          disabled={!auditorAddress}
        >
          Add
        </button>
      </div>

      <div className="space-y-2">
        {auditorAddresses.map((address) => (
          <div
            key={address}
            className="flex justify-between items-center 
              bg-gray-100 dark:bg-gray-700 
              p-3 rounded-md"
          >
            <span className="text-gray-900 dark:text-gray-100 truncate">
              {address}
            </span>
          </div>
        ))}
      </div>
      <button
        onClick={handleAddAuditor}
        className="px-4 py-2 bg-blue-500 text-white rounded-md 
            hover:bg-blue-600 transition-colors
            disabled:opacity-50 mt-3"
        disabled={auditorAddresses.length === 0}
      >
        Add Auditors
      </button>
    </div>
  );
};

// Wallet Settings Section
const WalletSettingsSection = () => {
  const [selectedNetwork, setSelectedNetwork] = useState("");
  const [autoConnectWallet, setAutoConnectWallet] = useState(false);

  const networks = [
    { value: "ethereum", label: "Ethereum Mainnet" },
    { value: "polygon", label: "Polygon" },
    { value: "bsc", label: "Binance Smart Chain" },
  ];

  return (
    <div className="bg-white dark:bg-gray-800 shadow-md rounded-lg p-6">
      <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4 flex items-center">
        <Wallet className="mr-2 text-blue-500" /> Wallet Settings
      </h2>

      <div className="space-y-4">
        <div>
          <label className="block text-gray-700 dark:text-gray-300 mb-2">
            Select Network
          </label>
          <select
            value={selectedNetwork}
            onChange={(e) => setSelectedNetwork(e.target.value)}
            className="w-full px-4 py-2 border rounded-md 
              bg-white dark:bg-gray-700 
              text-gray-900 dark:text-gray-100 
              border-gray-300 dark:border-gray-600 
              focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="">Select a Network</option>
            {networks.map((network) => (
              <option key={network.value} value={network.value}>
                {network.label}
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-center">
          <input
            type="checkbox"
            checked={autoConnectWallet}
            onChange={() => setAutoConnectWallet(!autoConnectWallet)}
            className="mr-2 text-blue-500 focus:ring-blue-500"
          />
          <label className="text-gray-700 dark:text-gray-300">
            Auto-connect Wallet on Startup
          </label>
        </div>
      </div>
    </div>
  );
};

// Security Section
const SecuritySection = () => {
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(false);

  return (
    <div className="bg-white dark:bg-gray-800 shadow-md rounded-lg p-6">
      <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4 flex items-center">
        <Lock className="mr-2 text-blue-500" /> Security Settings
      </h2>

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100">
              Two-Factor Authentication
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              Add an extra layer of security to your account
            </p>
          </div>
          <button
            onClick={() => setTwoFactorEnabled(!twoFactorEnabled)}
            className={`
              px-4 py-2 rounded-full transition-colors
              ${
                twoFactorEnabled
                  ? "bg-green-500 text-white"
                  : "bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300"
              }
            `}
          >
            {twoFactorEnabled ? "Enabled" : "Enable"}
          </button>
        </div>
      </div>
    </div>
  );
};

// Notifications Section
const NotificationsSection = () => {
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [smsNotifications, setSmsNotifications] = useState(false);

  return (
    <div className="bg-white dark:bg-gray-800 shadow-md rounded-lg p-6">
      <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4 flex items-center">
        <Bell className="mr-2 text-blue-500" /> Notification Preferences
      </h2>

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-gray-900 dark:text-gray-100">
            Email Notifications
          </span>
          <input
            type="checkbox"
            checked={emailNotifications}
            onChange={() => setEmailNotifications(!emailNotifications)}
            className="text-blue-500 focus:ring-blue-500"
          />
        </div>
        <div className="flex items-center justify-between">
          <span className="text-gray-900 dark:text-gray-100">
            SMS Notifications
          </span>
          <input
            type="checkbox"
            checked={smsNotifications}
            onChange={() => setSmsNotifications(!smsNotifications)}
            className="text-blue-500 focus:ring-blue-500"
          />
        </div>
      </div>
    </div>
  );
};

// Billing Section
const BillingSection = () => {
  return (
    <div className="bg-white dark:bg-gray-800 shadow-md rounded-lg p-6">
      <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4 flex items-center">
        <CreditCard className="mr-2 text-blue-500" /> Billing Information
      </h2>

      <div className="space-y-4">
        <p className="text-gray-600 dark:text-gray-400">
          No active subscriptions or billing information available.
        </p>
      </div>
    </div>
  );
};

// Main Settings Page
const SettingsPage = () => {
  const [activeSection, setActiveSection] = useState("investigators");

  const renderActiveSection = () => {
    switch (activeSection) {
      case "investigators":
        return <InvestigatorsSection />;
      case "auditors":
        return <AuditorsSection />;
      case "wallet":
        return <WalletSettingsSection />;
      case "security":
        return <SecuritySection />;
      case "notifications":
        return <NotificationsSection />;
      case "billing":
        return <BillingSection />;
      default:
        return <InvestigatorsSection />;
    }
  };

  return (
    <div className="p-6 bg-gray-100 dark:bg-gray-900 min-h-screen pt-[100px]">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-blue-500 dark:text-blue-400 mb-6">
          Settings
        </h1>

        <SettingsMiniNavbar
          activeSection={activeSection}
          setActiveSection={setActiveSection}
        />

        {renderActiveSection()}
      </div>
    </div>
  );
};

export default SettingsPage;
