//SPDX-License-Identifier: MIT

pragma solidity ^0.8.24;

import "@openzeppelin/contracts/access/AccessControl.sol";
import "@openzeppelin/contracts/utils/cryptography/ECDSA.sol";
import "@openzeppelin/contracts/utils/Strings.sol";

contract Forensure is AccessControl {
    using ECDSA for bytes32;
    using Strings for uint256;

    bytes32 public constant INVESTIGATOR_ROLE = keccak256("INVESTIGATOR_ROLE");
    bytes32 public constant AUDITOR_ROLE = keccak256("AUDITOR_ROLE");

    uint256 public nextCaseId;
    uint256 public nextEvidenceId;
    uint256 public auditorCount;

    struct Case {
        uint256 caseId;
        string caseTitle;
        string caseDescription;
        bool caseStatus;
        Evidence[] evidences;
    }

    enum EvidenceType { image, audio, video, documents }

    struct Evidence {
        uint256 evidenceId;
        uint256 caseId;
        string data;
        bool isVerified;
        EvidenceType evidenceType;
        uint256 approvalCount;
        bytes32 evidenceHash;
        string location;
        uint256 timeCollected;
    }

    Case[] public cases;
    Evidence[] public evidence;

    mapping(address => bool) public investigators;
    mapping(address => bool) public auditors;
    mapping(uint256 => Case) public caseDetails;
    mapping(uint256 => Evidence) public evidenceDetails;
    mapping(uint256 => mapping(address => bool)) public evidenceApprovals;

    event InvestigatorAdded(address investigator);
    event InvestigatorRemoved(address investigator);
    event AuditorAdded(address auditor);
    event AuditorRemoved(address auditor);
    event CaseAdded(uint256 caseId, string caseTitle, string caseDescription);
    event EvidenceAdded(uint256 caseId, string data);
    event EvidenceApproved(uint256 evidenceId, address auditor);
    event EvidenceVerified(uint256 evidenceId);

    modifier caseOngoing(uint256 caseId) {
        require(caseDetails[caseId].caseStatus, "Case is not ongoing");
        _;
    }

    constructor() {
        _grantRole(DEFAULT_ADMIN_ROLE, msg.sender);
        nextCaseId = 1;
        nextEvidenceId = 1;
        auditorCount = 0;
    }

    // function to add investigators
    function addInvestigator(address[] memory investigator) external onlyRole(DEFAULT_ADMIN_ROLE) {
        if (investigator.length == 1) {
            _grantRole(INVESTIGATOR_ROLE, investigator[0]);
            investigators[investigator[0]] = true;
            emit InvestigatorAdded(investigator[0]);
        } else {
            for(uint256 i=0; i<investigator.length; i++) {
                _grantRole(INVESTIGATOR_ROLE, investigator[i]);
                emit InvestigatorAdded(investigator[i]);
            }
        }
    }

    // function to revoke investigator
    function removeInvestigator(address investigator) external onlyRole(DEFAULT_ADMIN_ROLE) {
        _revokeRole(INVESTIGATOR_ROLE, investigator);
        investigators[investigator] = false;
        emit InvestigatorRemoved(investigator);
    }

    // function to add auditors
    function addAuditor(address[] memory auditor) external onlyRole(DEFAULT_ADMIN_ROLE) {
        if (auditor.length == 1) {
            _grantRole(AUDITOR_ROLE, auditor[0]);
            auditors[auditor[0]] = true;
            auditorCount++;
            emit AuditorAdded(auditor[0]);
        } else {
            for(uint256 i=0; i<auditor.length; i++) {
                _grantRole(AUDITOR_ROLE, auditor[i]);
                auditors[auditor[i]] = true;
                auditorCount++;
                emit AuditorAdded(auditor[i]);
            }
        }
    }

    // function to revoke auditor
    function removeAuditor(address auditor) external onlyRole(DEFAULT_ADMIN_ROLE) {
        _revokeRole(AUDITOR_ROLE, auditor);
        auditors[auditor] = false;
        auditorCount--;
        emit AuditorRemoved(auditor);
    }

    // function to add case
    function addCase(string memory caseTitle, string memory caseDescription) external {
        require(caseDetails[nextCaseId].caseId == 0, "Case already exists");

        Case storage newCase = cases.push();
        newCase.caseId = nextCaseId;
        newCase.caseTitle = caseTitle;
        newCase.caseDescription = caseDescription;
        newCase.caseStatus = true;
    
        // Initialize the evidences array as an empty dynamic array
        delete newCase.evidences;

        caseDetails[nextCaseId] = newCase;

        nextCaseId++;

        emit CaseAdded(newCase.caseId, newCase.caseTitle, newCase.caseDescription);
    }

    // function to add evidence or data to a case
    function addEvidence(uint256 caseId, string memory data, EvidenceType evidenceType, string memory location) external onlyRole(INVESTIGATOR_ROLE) caseOngoing(caseId) returns(bool) {
        require(caseDetails[caseId].caseId != 0, "Case does not exist");

        Evidence memory newEvidence = Evidence({
            evidenceId: nextEvidenceId++,
            caseId: caseId,
            data: data,
            isVerified: false,
            evidenceType: evidenceType,
            approvalCount: 0,
            location: location,
            timeCollected: block.timestamp,
            evidenceHash: keccak256(abi.encodePacked(nextEvidenceId, caseId, data, evidenceType, location, block.timestamp))
        });

        // Update the caseDetails mapping
        caseDetails[caseId].evidences.push(newEvidence);

        // Update the cases array
        for (uint256 i = 0; i < cases.length; i++) {
            if (cases[i].caseId == caseId) {
                cases[i].evidences.push(newEvidence);
                break;
            }
        }

        evidenceDetails[newEvidence.evidenceId] = newEvidence;
        evidence.push(newEvidence);

        emit EvidenceAdded(caseId, data);

        return true;
    }

    // function to approve evidence
    function approveEvidence(uint256 evidenceId) external onlyRole(AUDITOR_ROLE) {
        Evidence storage evidenceItem = evidenceDetails[evidenceId];
        require(!evidenceApprovals[evidenceId][msg.sender], "Auditor has already approved this evidence");

        evidenceApprovals[evidenceId][msg.sender] = true;
        evidenceItem.approvalCount++;

        // Update the evidence array
        for (uint256 i = 0; i < evidence.length; i++) {
            if (evidence[i].evidenceId == evidenceId) {
                evidence[i].approvalCount = evidenceItem.approvalCount;
                break;
            }
        }

        // Update the caseDetails mapping
        for (uint256 i = 0; i < caseDetails[evidenceItem.caseId].evidences.length; i++) {
            if (caseDetails[evidenceItem.caseId].evidences[i].evidenceId == evidenceId) {
                caseDetails[evidenceItem.caseId].evidences[i].approvalCount = evidenceItem.approvalCount;
                break;
            }
        }

        emit EvidenceApproved(evidenceId, msg.sender);

        if (evidenceItem.approvalCount > auditorCount / 2) {
            evidenceItem.isVerified = true;

            // Update the evidence array
            for (uint256 i = 0; i < evidence.length; i++) {
                if (evidence[i].evidenceId == evidenceId) {
                    evidence[i].isVerified = true;
                    break;
                }
            }

            // Update the caseDetails mapping
            for (uint256 i = 0; i < caseDetails[evidenceItem.caseId].evidences.length; i++) {
                if (caseDetails[evidenceItem.caseId].evidences[i].evidenceId == evidenceId) {
                    caseDetails[evidenceItem.caseId].evidences[i].isVerified = true;
                    break;
                }
            }

            emit EvidenceVerified(evidenceId);
        }
    }

    // function to get the count of auditors
    function getAuditorCount() public view returns (uint256) {
        return auditorCount;
    }

    //function to get all cases
    function getCases() public view returns (Case[] memory) {
        return cases;
    }

    // function to get all evidences
    function getEvidences() public view returns (Evidence[] memory) {
        return evidence;
    }

    function createMessageHash(
    address userAddress,
    string memory domain,
    string memory statement,
    string memory uri,
    uint256 chainId,
    uint256 nonce
  ) public pure returns (bytes32) {
    return keccak256(
      abi.encodePacked(
        "\x19Ethereum Signed Message:\n",
        "Domain: ", domain, "\n",
        "Address: ", Strings.toHexString(uint256(uint160(userAddress)), 20), "\n",
        "Statement: ", statement, "\n",
        "URI: ", uri, "\n",
        "Version: 1\n",
        "Chain ID: ", chainId.toString(), "\n",
        "Nonce: ", nonce.toString()
      )
    );
  }

  function verifySignature(bytes32 hash, bytes memory signature) external view returns (bool) {
    bytes32 signedHash = keccak256(
            abi.encodePacked("\x19Ethereum Signed Message:\n32", hash)
        );
    address recovered = ECDSA.recover(signedHash, signature);
    
    return recovered == msg.sender;
  }
}