import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DEX Hackathon MVP",
  description: "Ethereum dApp starter built with Next.js and Hardhat.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
