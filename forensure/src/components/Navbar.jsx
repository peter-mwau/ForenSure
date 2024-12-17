import { Link } from "react-router-dom";
import { useDisconnect, useAccount, useBalance } from "wagmi";
import { ConnectButton } from "@rainbow-me/rainbowkit";
import { useState, useEffect } from "react";
import { ethers } from "ethers";
import ABI from "../artifacts/contracts/Forensure.sol/Forensure.json";
import { useNavigate } from "react-router-dom";
import { useEthersSigner } from "../components/useClientSigner";
import { IoMdWallet } from "react-icons/io";
import { MdOutlineLightMode } from "react-icons/md";
import { MdDarkMode } from "react-icons/md";
import {
  Power,
  Wallet,
  Check,
  UserCircle,
  CopyCheckIcon,
  CopyIcon,
} from "lucide-react";

const contractAddress = import.meta.env.VITE_APP_CONTRACT_ADDRESS;
const contractABI = ABI.abi;

const Navbar = () => {
  const logo = "/vite.svg";
  const { isConnected, address } = useAccount();
  const { disconnect } = useDisconnect();
  const signerPromise = useEthersSigner();
  const [verificationResult, setVerificationResult] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const navigate = useNavigate();
  const [darkMode, setDarkMode] = useState(false);
  const [dropdownVisible, setDropdownVisible] = useState(false);
  const { data: balanceData } = useBalance({
    address,
  });
  const [isCopied, setIsCopied] = useState(false);

  const fetchTokenBalance = async () => {
    if (isConnected && address) {
      try {
        const signer = await signerPromise;
        const contract = new ethers.Contract(
          contractAddress,
          contractABI,
          signer
        );

        const tokenBalanceRaw = await contract.balanceOf(address);
        const tokenDecimalsRaw = await contract.decimals();
        const tokenSymbol = await contract.symbol();

        const tokenDecimals = Number(tokenDecimalsRaw);
        const formattedTokenBalance =
          Number(tokenBalanceRaw) / 10 ** tokenDecimals;

        console.log("Token Balance: ", formattedTokenBalance);
        console.log("Token Symbol: ", tokenSymbol);
      } catch (error) {
        console.error("Error fetching token balance:", error);
      }
    }
  };

  useEffect(() => {
    if (darkMode) {
      document.body.classList.add("dark");
    } else {
      document.body.classList.remove("dark");
    }
  }, [darkMode]);

  useEffect(() => {
    if (dropdownVisible) {
      fetchTokenBalance();
    }
  }, [dropdownVisible, isConnected, address]);

  const toggleDropdown = () => {
    setDropdownVisible(!dropdownVisible);
  };

  const signIn = async () => {
    if (!isConnected) {
      setVerificationResult("Connect your wallet first");
      return;
    }

    try {
      const signer = await signerPromise;
      if (!signer) {
        setVerificationResult("Signer not found");
        return;
      }

      // Fixed values for login
      const domain = "signature-wave.com";
      const statement = "Sign in to Signature Wave";
      const uri = "https://signature-wave.com";
      const nonce = Date.now();
      const chainId = await signer.provider
        .getNetwork()
        .then((network) => network.chainId);
      const userAddress = await signer.getAddress();

      // Connect to the contract
      const contract = new ethers.Contract(
        contractAddress,
        contractABI,
        signer
      );

      // Create message hash using contract's method
      const messageHash = await contract.createMessageHash(
        userAddress,
        domain,
        statement,
        uri,
        chainId,
        nonce
      );

      // Sign the message hash
      const signature = await signer.signMessage(ethers.getBytes(messageHash));

      // Verify the signature using the contract
      const isVerified = await contract.verifySignature(messageHash, signature);

      if (isVerified) {
        // setVerificationResult("Login successful! Redirecting...");
        setIsLoggedIn(true);
        localStorage.setItem("isLoggedIn", "true");
        localStorage.setItem("userAddress", userAddress);

        // setTimeout(() => {
        //   navigate("/");
        // }, 1500);
      } else {
        setVerificationResult("Login failed - signature verification error");
        setIsLoggedIn(false);
      }
    } catch (error) {
      console.error("Error during login:", error);
      if (error.code === "CALL_EXCEPTION") {
        console.error("Transaction data:", error.transaction);
        console.error("Revert reason:", error.reason);
      }
      setVerificationResult("Error during verification");
    }
  };

  useEffect(() => {
    console.log("LoggedIn ", isLoggedIn);
  }, [isLoggedIn]);

  const copyToClipboard = () => {
    if (address) {
      navigator.clipboard
        .writeText(address)
        .then(() => {
          setIsCopied(true);
          setTimeout(() => {
            setIsCopied(false);
          }, 2000);
        })
        .catch((err) => {
          console.error("Failed to copy: ", err);
        });
    }
  };

  const signOut = async () => {
    try {
      disconnect();
      setIsLoggedIn(false);
      setTimeout(() => {
        navigate("/");
      }, 1500);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <nav className="fixed z-50 w-full bg-white dark:bg-gray-900 shadow-md transition-colors duration-300">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        {/* Logo and Brand */}
        <div className="flex items-center space-x-3">
          <img src={logo} alt="Forensure Logo" className="w-10 h-10" />
          <h1 className="text-xl font-bold text-gray-800 dark:text-white">
            Forensure
          </h1>
        </div>

        {/* Navigation Links */}
        <div className="flex space-x-6">
          <Link
            to="/home"
            className="text-gray-700 hover:text-blue-600 dark:text-gray-300 dark:hover:text-blue-400 transition-colors"
          >
            Home
          </Link>
          <Link
            to="/help"
            className="text-gray-700 hover:text-blue-600 dark:text-gray-300 dark:hover:text-blue-400 transition-colors"
          >
            Help
          </Link>
        </div>

        {/* Actions */}
        <div className="flex items-center space-x-10">
          {/* Dark Mode Toggle */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
          >
            {darkMode ? (
              <MdOutlineLightMode className="w-6 h-6" />
            ) : (
              <MdDarkMode className="w-6 h-6" />
            )}
          </button>

          {/* Wallet Connection */}
          <div className="flex items-center space-x-10">
            {isConnected ? (
              <>
                {isLoggedIn ? (
                  <button
                    onClick={signOut}
                    className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition-colors"
                  >
                    Sign Out
                  </button>
                ) : (
                  <button
                    onClick={signIn}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors"
                  >
                    Sign In
                  </button>
                )}

                {/* Wallet Icon */}
                <div className="relative">
                  <IoMdWallet
                    onClick={toggleDropdown}
                    className={`w-10 h-10 p-2 rounded-full border-2 cursor-pointer transition-all ${
                      isConnected
                        ? "border-green-500 text-green-600"
                        : "border-gray-300 text-gray-500"
                    }`}
                  />

                  {dropdownVisible && (
                    <div className="absolute right-0 mt-2 w-72 bg-white dark:bg-gray-800 border dark:border-gray-700 rounded-xl shadow-2xl overflow-hidden">
                      <div className="bg-blue-500/10 p-4 flex items-center space-x-3 border-b dark:border-gray-700">
                        <UserCircle className="w-10 h-10 text-blue-600 dark:text-blue-400" />
                        <div>
                          <h3 className="font-bold text-lg text-gray-800 dark:text-white">
                            Wallet Details
                          </h3>
                          <p className="text-xs text-gray-600 dark:text-gray-300 truncate max-w-[200px]">
                            {address}
                          </p>
                        </div>
                      </div>

                      <div className="p-4 space-y-3">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-2 dark:text-white">
                            <Wallet className="w-5 h-5 text-gray-600 dark:text-gray-300" />
                            <span>Status</span>
                          </div>
                          <span
                            className={`flex items-center space-x-1 ${
                              isConnected ? "text-green-500" : "text-red-500"
                            }`}
                          >
                            <Check
                              className={`w-4 h-4 ${
                                isConnected ? "visible" : "invisible"
                              }`}
                            />
                            <span className="font-semibold">
                              {isConnected ? "Connected" : "Disconnected"}
                            </span>
                          </span>
                        </div>

                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-2 dark:text-white">
                            <button
                              onClick={copyToClipboard}
                              className="text-gray-500 hover:underline"
                              disabled={!address}
                            >
                              {isCopied ? (
                                <CopyCheckIcon className="w-5 h-5 text-blue-500" />
                              ) : (
                                <CopyIcon className="w-5 h-5 text-gray-600 dark:text-gray-300" />
                              )}
                            </button>
                            <span>Address</span>
                          </div>
                          <span className="font-semibold text-sm truncate max-w-[150px] dark:text-gray-300">
                            {address?.substring(0, 6)}...
                            {address?.substring(address.length - 4)}
                          </span>
                        </div>

                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-2 dark:text-white">
                            <Wallet className="w-5 h-5 text-gray-600 dark:text-gray-300" />
                            <span>Balance</span>
                          </div>
                          <span className="font-semibold dark:text-blue-500">
                            {balanceData
                              ? parseFloat(balanceData.formatted).toFixed(5)
                              : "0.0000"}{" "}
                            {balanceData?.symbol}
                          </span>
                        </div>

                        <button
                          onClick={signOut}
                          className="w-full flex items-center justify-center space-x-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-950 p-2 rounded-lg transition-colors"
                        >
                          <Power className="w-5 h-5" />
                          <span className="font-semibold">Disconnect</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <ConnectButton />
            )}
          </div>
        </div>
      </div>

      {/* Verification Result */}
      {verificationResult && (
        <div
          className={`text-center py-2 ${
            verificationResult.includes("successful")
              ? "bg-green-100 text-green-800"
              : "bg-red-100 text-red-800"
          }`}
        >
          {verificationResult}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
