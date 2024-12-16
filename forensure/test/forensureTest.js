/* eslint-env mocha */

import pkg from 'hardhat';
import { expect } from 'chai';

const { ethers } = pkg;

describe('Forensure', function () {
    let Forensure, owner, addr1, addr2, addr3, addr4;

    beforeEach(async function () {
        Forensure = await ethers.getContractFactory('Forensure');
        [owner, addr1, addr2, addr3, addr4] = await ethers.getSigners();

        this.forensure = await Forensure.deploy();
    });

    describe('Deployment', function () {
        it('Should set the deployer as the default admin role', async function () {
            expect(await this.forensure.hasRole(this.forensure.DEFAULT_ADMIN_ROLE(), owner.address)).to.be.true;
        });
    });

    describe("Add Investigator", function () {
        it('Should add an investigator', async function () {
            await this.forensure.connect(owner).addInvestigator([addr1.address, addr2.address]);
            expect(await this.forensure.hasRole(this.forensure.INVESTIGATOR_ROLE(), addr1.address)).to.be.true;
        });
    });

    describe("Remove Investigator", function () {
        it('Should remove an investigator successfully', async function () {
            await this.forensure.connect(owner).addInvestigator([addr1.address, addr2.address]);
            const remove = await this.forensure.connect(owner).removeInvestigator(addr1.address);

            await expect(remove).to.emit(this.forensure, 'InvestigatorRemoved').withArgs(addr1.address);
        });
    });

    describe("Add Auditor", function () {
        it('Should add an auditor', async function () {
            await this.forensure.connect(owner).addAuditor([addr1.address, addr2.address]);
            expect(await this.forensure.hasRole(this.forensure.AUDITOR_ROLE(), addr1.address)).to.be.true;
        });
    });

    describe("Remove Auditor", function () {
        it('Should remove an Auditor successfully', async function () {
            await this.forensure.connect(owner).addAuditor([addr1.address, addr2.address]);
            const remove = await this.forensure.connect(owner).removeAuditor(addr1.address);

            await expect(remove).to.emit(this.forensure, 'AuditorRemoved').withArgs(addr1.address);
        });
    });

    describe("Add Case", async function () {
        it("Should add a case", async function () {
            const add = await this.forensure.connect(owner).addCase("Case 1", "Description");
            await expect(add).to.emit(this.forensure, 'CaseAdded').withArgs(1, "Case 1", "Description");
        });
    });

    describe("Auditor Count", async function () {
        it("Should return the number of auditors", async function () {
            await this.forensure.connect(owner).addAuditor([addr1.address, addr2.address, addr3.address, addr4.address]);
            expect(await this.forensure.auditorCount()).to.equal(4);
        });
    });
});