"use client";

import { useState } from "react";

export default function Home() {
  const [amount, setAmount] = useState("");

  return (
    <main className="shell">
      <nav className="nav">
        <a className="brand" href="#">
          DEX<span> / MVP</span>
        </a>
        <span className="network">
          <i /> Local Ethereum
        </span>
      </nav>

      <section className="hero">
        <p className="eyebrow">ETHEREUM · HACKATHON STARTER</p>
        <h1>
          Your DEX starts
          <br />
          with a <em>solid foundation.</em>
        </h1>
        <p className="intro">
          A clean dApp scaffold with a Next.js frontend and a local Ethereum development environment.
          Build your exchange from here.
        </p>
      </section>

      <section className="panel" aria-label="Swap interface placeholder">
        <div className="panel-heading">
          <h2>Swap</h2>
          <span className="badge">Coming next</span>
        </div>

        <label htmlFor="amount">You pay</label>
        <div className="amount-row">
          <input
            id="amount"
            type="number"
            min="0"
            step="any"
            placeholder="0.00"
            value={amount}
            onChange={event => setAmount(event.target.value)}
          />
          <span className="token">ETH</span>
        </div>

        <div className="direction" aria-hidden="true">
          ↓
        </div>

        <label htmlFor="receive">You receive</label>
        <div className="amount-row">
          <input id="receive" type="text" placeholder="0.00" readOnly />
          <span className="token muted">TOKEN</span>
        </div>

        <button className="connect" type="button" disabled>
          Connect wallet to begin
        </button>
        <p className="notice">Starter UI only — no wallet connection or swaps are enabled yet.</p>
      </section>

      <footer>
        Built for your next Ethereum idea <span>✦</span>
      </footer>
    </main>
  );
}
