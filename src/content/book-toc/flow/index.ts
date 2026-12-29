import { TEE_BOOK_FLOW } from "./tee.ts";
import { CRYPTO_BOOK_FLOW } from "./crypto.ts";
import { QUANTUM_BOOK_FLOW } from "./quantum.ts";
import { ISMS_AML_BOOK_FLOW } from "./isms-aml.ts";
import { SAAS_BOOK_FLOW } from "./saas.ts";
import { AI_BOOK_FLOW } from "./ai.ts";
import { CLOUD_BOOK_FLOW } from "./cloud.ts";
import { ELECTRONICS_BOOK_FLOW } from "./electronics.ts";
import { HISTORY_BOOK_FLOW } from "./history.ts";
import { PHILOSOPHY_BOOK_FLOW } from "./philosophy.ts";
import { POLITICS_BOOK_FLOW } from "./politics.ts";
import { LAW_BOOK_FLOW } from "./law.ts";
import { ECONOMICS_BOOK_FLOW } from "./economics.ts";
import { GPU_BOOK_FLOW } from "./gpu.ts";
import { BLOCKCHAIN_BOOK_FLOW } from "./blockchain.ts";
import { FINANCE_BOOK_FLOW } from "./finance.ts";
import { P2P_BOOK_FLOW } from "./p2p.ts";
import { flowKey, type BookFlowEntry, type FlowLayer } from "./types.ts";

export * from "./types.ts";

export const BOOK_FLOWS: Readonly<Record<string, Readonly<Record<string, BookFlowEntry>>>> = {
  ai: AI_BOOK_FLOW,
  cloud: CLOUD_BOOK_FLOW,
  circuits: ELECTRONICS_BOOK_FLOW,
  testimony: HISTORY_BOOK_FLOW,
  reasoning: PHILOSOPHY_BOOK_FLOW,
  polity: POLITICS_BOOK_FLOW,
  "legal-system": LAW_BOOK_FLOW,
  scarcity: ECONOMICS_BOOK_FLOW,
  gpu: GPU_BOOK_FLOW,
  blockchain: BLOCKCHAIN_BOOK_FLOW,
  markets: FINANCE_BOOK_FLOW,
  p2p: P2P_BOOK_FLOW,
  saas: SAAS_BOOK_FLOW,
  "isms-aml": ISMS_AML_BOOK_FLOW,
  tee: TEE_BOOK_FLOW,
  crypto: CRYPTO_BOOK_FLOW,
  quantum: QUANTUM_BOOK_FLOW,
};

export function getBookFlow(category: string, layer: FlowLayer, id: string): BookFlowEntry | undefined {
  return BOOK_FLOWS[category]?.[flowKey(layer, id)];
}
