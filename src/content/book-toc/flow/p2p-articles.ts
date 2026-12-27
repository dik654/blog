import type { ArticleFlowEntry } from "./ai-articles.ts";

export const P2P_ARTICLE_FLOW: Readonly<Record<string, ArticleFlowEntry>> = {
  "kademlia": {
    scenes: [
      { target: "overview" },
      { target: "xor-distance" },
      { target: "routing" },
      { target: "bucket-ops" },
      { target: "revalidation" },
    ],
  },
  "kad-lookup": {
    scenes: [
      { target: "overview" },
      { target: "algorithm" },
      { target: "geth-lookup" },
      { target: "refresh" },
    ],
  },
  "dht-security": {
    scenes: [
      { target: "overview" },
      { target: "sybil" },
      { target: "eclipse" },
      { target: "geth-defense" },
      { target: "limits" },
    ],
  },
  "discv4": {
    scenes: [
      { target: "overview" },
      { target: "wire" },
      { target: "handshake" },
      { target: "findnode" },
      { target: "enr" },
    ],
  },
  "discv5": {
    scenes: [
      { target: "overview" },
      { target: "wire" },
      { target: "handshake" },
      { target: "session" },
      { target: "findnode" },
      { target: "talk" },
      { target: "limits" },
    ],
  },
  "nat-traversal": {
    scenes: [
      { target: "overview" },
      { target: "stun" },
      { target: "turn" },
      { target: "ice" },
      { target: "hole-punching" },
    ],
  },
  "tls-fundamentals": {
    scenes: [
      { target: "overview" },
      { target: "handshake" },
      { target: "key-schedule" },
      { target: "record-protocol" },
    ],
  },
  "quic-fundamentals": {
    scenes: [
      { target: "overview" },
      { target: "handshake" },
      { target: "streams" },
      { target: "migration" },
      { target: "security" },
    ],
  },
  "gossip-fundamentals": {
    scenes: [
      { target: "overview" },
      { target: "protocols" },
      { target: "gossipsub" },
      { target: "reliability" },
    ],
  },
};
