import pkg from 'hardhat';

const { ethers } = pkg;

async function main() {
    await ethers.getSigners();
    const Forensure = await ethers.getContractFactory("Forensure");
    const forensure = await Forensure.deploy();

    console.log("Forensure deployed to:", forensure.target);

}
main().then(() => process.exit(0))
    .catch(error => {
        console.error(error);
        process.exit(1);
    });