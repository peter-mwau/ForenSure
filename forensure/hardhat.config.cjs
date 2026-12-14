require("@nomicfoundation/hardhat-toolbox");
require("@nomicfoundation/hardhat-verify");
require("dotenv").config();

/** @type import('hardhat/config').HardhatUserConfig */
module.exports = {
  solidity: "0.8.27",
  networks: {
    hardhat: {
      chainId: 31337,
    },
    // skale: {
    //   url: process.env.RPC_URL,
    //   accounts: [process.env.PRIVATE_KEY],
    //   chainId: 1020352220,
    // },
    sepolia: {
      url: process.env.RPC_URL || "https://sepolia.infura.io/v3/52e4f681363741bb8d413249b9beb2ba",
      accounts: ["a8136b545234001597e218609f3a4fbe6c675cd0d863098b9866a29049b6d12c"],
      chainId: 11155111,
    },
  },
  paths: {
    sources: "./contracts",
    tests: "./test",
    cache: "./cache",
    artifacts: "./src/artifacts",
  },
  etherscan: {
    apiKey: {
      // Is not required by blockscout. Can be any non-empty string
      'skale': "abc"
    },
    customChains: [
      {
        network: "skale",
        chainId: 1020352220,
        urls: {
          apiURL: process.env.VITE_APP_BROCK_EXPLORER,
          browserURL: process.env.VITE_APP_RPC_URL,
        }
      }
    ]
  },
  sourcify: {
    enabled: false
  }

};