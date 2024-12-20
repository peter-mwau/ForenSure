# ForenSure

ForenSure is a blockchain-powered digital forensics system that ensures secure and immutable tracking of evidence provenance. By integrating advanced encryption techniques, ForenSure provides a tamper-proof chain of custody, enabling trusted data verification and seamless collaboration for investigators, auditors, and legal entities.

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Installation](#installation)
- [Usage](#usage)
- [Smart Contract Deployment](#smart-contract-deployment)
- [File Upload and Encryption](#file-upload-and-encryption)
- [Data Fetching and Decryption](#data-fetching-and-decryption)
- [Contributing](#contributing)
- [License](#license)

## Overview

ForenSure leverages blockchain technology to provide a secure and immutable system for tracking the provenance of digital evidence. The system uses advanced encryption techniques to ensure the integrity and confidentiality of evidence data. By storing evidence metadata and encrypted data on the blockchain, ForenSure enables trusted data verification and seamless collaboration among investigators, auditors, and legal entities.

## Features

- Secure and immutable tracking of evidence provenance
- Advanced encryption techniques for data integrity and confidentiality
- Tamper-proof chain of custody
- Trusted data verification
- Seamless collaboration for investigators, auditors, and legal entities
- Integration with Pinata for IPFS file storage
- Smart contract deployment on the SKALE network

## Tech Stack

- **Frontend**: React, Vite, Tailwind CSS
- **Backend**: Solidity (Smart Contracts)
- **Blockchain**: SKALE Network
- **File Storage**: Pinata (IPFS)
- **Encryption**: AES CBC mode

## Installation

To run ForenSure locally, follow these steps:

1. **Clone the repository**:

   ```bash
   git clone https://github.com/peter-mwau/ForenSure.git
   cd ForenSure
   ```

2. **Install dependencies**:

```bash
npm install
```

3. **Set up environment variables**:
   Create a `.env` file in the root directory and add the following variables:

```
VITE_APP_CONTRACT_ADDRESS=<Your Smart Contract Address>
VITE_APP_ENCRYPTION_KEY=<Your Encryption Key>
VITE_APP_PINATA_API_KEY=<Your Pinata API Key>
VITE_APP_PINATA_SECRET_API_KEY=<Your Pinata Secret API Key>
```

4. **Start the application**:

```
npm run dev
```

This will start the frontend and backend services.

## **Usage**

1. **Create a new case**:

- Navigate to the "Create Case" page.
- Fill in the case details and submit the form.

2. **Add evidence to a case**:

- Navigate to the "Case Details" page for the specific case.
- Fill in the evidence details, upload the evidence file, and submit the form.

3. **Verify evidence**:

- Navigate to the "Case Details" page for the specific case.
- Click the "Verify Evidence" button for the specific evidence item.

## **Smart Contract Deployment**:

The smart contract for ForenSure is written in Solidity and deployed on the SKALE network. The contract handles the creation of cases, addition of evidence, and verification of evidence. The contract stores the metadata CIDs and encrypted evidence data on the blockchain.

## **File Upload and Encryption**:

ForenSure uses Pinata as the pinning service provider to upload evidence files (images, audio, video, documents) and metadata to IPFS. The returned hashes (metadata CIDs) and the encrypted evidence data are stored on the blockchain.

## **Encryption**:

The evidence data is encrypted using AES CBC mode before being stored on the blockchain. The encryption and decryption functions are implemented using the aes-js library.

## **Data Fetching and Decryption**:

ForenSure fetches the data from the blockchain and decrypts it based on the verification status of the evidence. If the evidence is verified, the data is decrypted and displayed.

## **Contributing**:

Contributions are welcome! Please open an issue or submit a pull request for any improvements or bug fixes.

### **License**:

This project is licensed under the MIT License.
