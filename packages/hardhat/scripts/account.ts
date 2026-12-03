import { ethers } from "hardhat";

async function main() {
  const privateKey = process.env.DEPLOYER_PRIVATE_KEY;
  if (!privateKey) {
    throw new Error("DEPLOYER_PRIVATE_KEY is missing. Run `yarn generate` first.");
  }

  const wallet = new ethers.Wallet(privateKey);
  console.log(`Deployer address: ${wallet.address}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
