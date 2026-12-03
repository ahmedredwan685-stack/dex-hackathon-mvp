import { ethers, network } from "hardhat";

async function main() {
  if (network.name === "sepolia" && !process.env.DEPLOYER_PRIVATE_KEY) {
    throw new Error("DEPLOYER_PRIVATE_KEY is missing. Run `yarn generate` first.");
  }

  const [deployer] = await ethers.getSigners();
  if (!deployer) {
    throw new Error(`No deployer account is configured for the ${network.name} network.`);
  }
  console.log(`Deploying to ${network.name} from ${await deployer.getAddress()}`);

  const cake = await ethers.deployContract("MockCAKE");
  await cake.waitForDeployment();
  const cakeAddress = await cake.getAddress();

  const usdt = await ethers.deployContract("MockUSDT");
  await usdt.waitForDeployment();
  const usdtAddress = await usdt.getAddress();

  const swap = await ethers.deployContract("SimpleSwap", [cakeAddress, usdtAddress]);
  await swap.waitForDeployment();
  const swapAddress = await swap.getAddress();

  const amountA = ethers.parseEther("10000");
  const amountB = ethers.parseEther("25000");

  await (await cake.approve(swapAddress, amountA)).wait();
  await (await usdt.approve(swapAddress, amountB)).wait();
  await (await swap.addLiquidity(amountA, amountB)).wait();

  console.log(`MockCAKE: ${cakeAddress}`);
  console.log(`MockUSDT: ${usdtAddress}`);
  console.log(`SimpleSwap: ${swapAddress}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});