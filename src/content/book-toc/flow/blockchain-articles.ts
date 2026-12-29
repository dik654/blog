import type { ArticleFlowEntry } from "./ai-articles.ts";

export const BLOCKCHAIN_ARTICLE_FLOW: Readonly<Record<string, ArticleFlowEntry>> = {
  "dydx": {
    scenes: [
      { target: "overview" },
      { target: "orderbook-architecture" },
      { target: "matching-engine" },
      { target: "cosmos-integration" },
      { target: "indexer" },
      { target: "evidence" },
    ],
  },
  "hyperliquid": {
    scenes: [
      { target: "overview" },
      { target: "black-box" },
      { target: "case" },
      { target: "picture" },
      { target: "need" },
      { target: "order-lifecycle" },
      { target: "mechanism" },
      { target: "source" },
      { target: "comparison" },
      { target: "risk-checklist" },
    ],
  },
  "uniswap-v2": {
    scenes: [
      { target: "overview" },
      { target: "black-box" },
      { target: "case" },
      { target: "parts" },
      { target: "why-parts" },
      { target: "names" },
      { target: "swap-trace" },
      { target: "swap-formula" },
      { target: "swap-source" },
      { target: "divergence-loss" },
      { target: "pair-contract" },
      { target: "protocol-fee" },
      { target: "router-swap" },
      { target: "flash-swap" },
      { target: "twap" },
      { target: "uniswap-v2-release-gate" },
    ],
  },
  "uniswap-v3": {
    scenes: [
      { target: "overview" },
      { target: "tick-math" },
      { target: "swap-algorithm" },
      { target: "position-nft" },
      { target: "uniswap-v3-release-gate" },
      { target: "paper-uniswap-v3-whitepaper" },
    ],
  },
  "uniswap-v4": {
    scenes: [
      { target: "overview" },
      { target: "singleton-pool-key" },
      { target: "unlock-callback" },
      { target: "hook-permission-boundary" },
      { target: "flash-accounting-settlement" },
      { target: "failure-source" },
    ],
  },
  "giwa-chain": {
    scenes: [
      { target: "overview" },
      { target: "node-envelope" },
      { target: "derivation-heads" },
      { target: "head-policy" },
      { target: "application-boundary" },
      { target: "release-gate" },
    ],
  },
};
