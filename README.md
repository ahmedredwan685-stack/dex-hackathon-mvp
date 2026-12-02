# DEX Hackathon MVP

A minimal Scaffold-ETH 2-style starter for an Ethereum dApp: Next.js frontend and a Hardhat workspace for Solidity contracts.

## Quick start

Requires Node.js 20+ and npm.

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

## Workspaces

- `packages/nextjs` — Next.js app
- `packages/hardhat` — Solidity contracts, local chain config, and deployment script

This is a clean starter scaffold, not an audited exchange. Review and test any smart contracts before using them with real assets.
