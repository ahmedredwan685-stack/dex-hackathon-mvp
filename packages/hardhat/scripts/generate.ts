import { chmodSync, existsSync, lstatSync, readFileSync, writeFileSync } from "node:fs";
import { ethers } from "hardhat";
import { projectEnvPath } from "./env";

async function main() {
  if (process.env.DEPLOYER_PRIVATE_KEY) {
    throw new Error("DEPLOYER_PRIVATE_KEY is already set; refusing to replace the existing wallet.");
  }

  if (existsSync(projectEnvPath) && lstatSync(projectEnvPath).isSymbolicLink()) {
    throw new Error("Refusing to write a private key through a symbolic link.");
  }

  const contents = existsSync(projectEnvPath) ? readFileSync(projectEnvPath, "utf8") : "";
  const existingKeyLine = /^(\s*DEPLOYER_PRIVATE_KEY\s*=\s*)(.*)$/m.exec(contents);
  if (existingKeyLine?.[2].trim()) {
    throw new Error("DEPLOYER_PRIVATE_KEY is already present in .env; refusing to replace the existing wallet.");
  }

  const wallet = ethers.Wallet.createRandom();
  const nextContents = existingKeyLine
    ? contents.replace(/^(\s*DEPLOYER_PRIVATE_KEY\s*=\s*).*$/m, `DEPLOYER_PRIVATE_KEY=${wallet.privateKey}`)
    : `${contents}${contents && !contents.endsWith("\n") ? "\n" : ""}DEPLOYER_PRIVATE_KEY=${wallet.privateKey}\n`;

  writeFileSync(projectEnvPath, nextContents, { mode: 0o600 });
  chmodSync(projectEnvPath, 0o600);
  console.log(`Created deployer wallet: ${wallet.address}`);
  console.log("Private key saved in the Git-ignored root .env file; do not share or commit it.");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
