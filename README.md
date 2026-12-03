# DEX Hackathon MVP

A minimal Scaffold-ETH 2-style starter for an Ethereum dApp: Next.js frontend and a Hardhat workspace for Solidity contracts.

## Quick start

Requires Node.js 20.12+ and npm. Node.js 22 is recommended for the currently resolved Hardhat version.

```bash
npm install
npm run chain
```

In a second terminal:

```bash
npm run deploy
npm run start
```

Open http://localhost:3000. The local Hardhat node is available at http://127.0.0.1:8545.

## Sepolia test deployment

The following commands create a dedicated deployer wallet, show its address, and deploy the three contracts to Sepolia:

```bash
yarn generate
yarn account
```

`yarn generate` stores the private key in the root `.env` file, which is ignored by Git. Never commit or share that file. Fund the displayed address with Sepolia test ETH from a faucet before deploying. If you have an RPC provider URL, add `SEPOLIA_RPC_URL=<your Sepolia RPC URL>` to `.env`; otherwise the public Sepolia RPC endpoint is used.

```bash
yarn deploy --network sepolia
```

The deploy command prints the MockCAKE, MockUSDT, and SimpleSwap addresses. It does not update a frontend contract manifest: the Next.js page is currently a placeholder and does not connect a wallet, read pool reserves, or execute swaps. Those frontend features still need to be implemented before presenting the app as a working DEX.

## Workspaces

- `packages/nextjs` — Next.js app
- `packages/hardhat` — Solidity contracts, local chain config, and deployment script

This is a clean starter scaffold, not an audited exchange. Review and test any smart contracts before using them with real assets.
