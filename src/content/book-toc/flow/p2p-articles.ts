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
  "libp2p": {
    scenes: [
      { target: "overview" },
      { target: "transport-trait" },
      { target: "swarm-loop" },
      { target: "behaviour-trait" },
      { target: "handler-trait" },
      { target: "connection-poll" },
    ],
  },
  "libp2p-noise": {
    scenes: [
      { target: "overview" },
      { target: "keypair-signing" },
      { target: "handshake-flow" },
      { target: "finish-verify" },
    ],
  },
  "libp2p-tcp": {
    scenes: [
      { target: "overview" },
      { target: "socket-creation" },
      { target: "dial-listen" },
      { target: "upgrade-chain" },
    ],
  },
  "libp2p-yamux": {
    scenes: [
      { target: "overview" },
      { target: "stream-open" },
      { target: "stream-credit" },
      { target: "connection-poll" },
      { target: "release" },
    ],
  },
  "libp2p-quic": {
    scenes: [
      { target: "overview" },
      { target: "identity-stream" },
      { target: "hole-punching" },
      { target: "release" },
    ],
  },
  "libp2p-gossipsub": {
    scenes: [
      { target: "overview" },
      { target: "publish-heartbeat" },
      { target: "peer-scoring" },
      { target: "release" },
    ],
  },
  "kubo": {
    scenes: [
      { target: "overview" },
      { target: "routing-bitswap" },
      { target: "pinning-gc" },
      { target: "release" },
    ],
  },
  "bittorrent": {
    scenes: [
      { target: "overview" },
      { target: "peer-discovery" },
      { target: "piece-verify" },
      { target: "release" },
    ],
  },
  "rqbit": {
    scenes: [
      { target: "overview" },
      { target: "peer-piece" },
      { target: "piece-verify" },
      { target: "range-release" },
    ],
  },
  "iroh": {
    scenes: [
      { target: "overview" },
      { target: "endpoint-alpn" },
      { target: "path-selection" },
      { target: "release" },
    ],
  },
  "content-addressing": {
    scenes: [
      { target: "overview" },
      { target: "cid" },
      { target: "merkle-dag" },
      { target: "resolution" },
    ],
  },
};
