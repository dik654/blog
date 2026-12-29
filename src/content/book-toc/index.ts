import { TEE_BOOK } from "./tee";
import { CRYPTO_BOOK } from "./crypto";
import { QUANTUM_BOOK } from "./quantum";
import { ISMS_AML_BOOK } from "./isms-aml";
import { SAAS_BOOK } from "./saas";
import { AI_BOOK } from "./ai";
import { CLOUD_BOOK } from "./cloud";
import { ELECTRONICS_BOOK } from "./electronics";
import { HISTORY_BOOK } from "./history";
import { PHILOSOPHY_BOOK } from "./philosophy";
import { POLITICS_BOOK } from "./politics";
import { LAW_BOOK } from "./law";
import { ECONOMICS_BOOK } from "./economics";
import { GPU_BOOK } from "./gpu";
import { BLOCKCHAIN_BOOK } from "./blockchain";
import { FINANCE_BOOK } from "./finance";
import { P2P_BOOK } from "./p2p";
import type { CategoryBook } from "./types";

/** 책 목차로 첫 화면을 여는 카테고리. 원장은 이 폴더 한 곳입니다. */
export const CATEGORY_BOOKS: Readonly<Partial<Record<string, CategoryBook>>> = {
  ai: AI_BOOK,
  cloud: CLOUD_BOOK,
  circuits: ELECTRONICS_BOOK,
  testimony: HISTORY_BOOK,
  reasoning: PHILOSOPHY_BOOK,
  polity: POLITICS_BOOK,
  "legal-system": LAW_BOOK,
  scarcity: ECONOMICS_BOOK,
  gpu: GPU_BOOK,
  blockchain: BLOCKCHAIN_BOOK,
  markets: FINANCE_BOOK,
  p2p: P2P_BOOK,
  saas: SAAS_BOOK,
  "isms-aml": ISMS_AML_BOOK,
  tee: TEE_BOOK,
  crypto: CRYPTO_BOOK,
  quantum: QUANTUM_BOOK,
};

export function getCategoryBook(category: string): CategoryBook | undefined {
  return CATEGORY_BOOKS[category];
}

export * from "./types";
