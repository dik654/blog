import { CRYPTO_ARTICLE_FLOW } from "./crypto-articles.ts";
import { QUANTUM_ARTICLE_FLOW } from "./quantum-articles.ts";
import { TEE_ARTICLE_FLOW } from "./tee-articles.ts";
import { INFRASTRUCTURE_ARTICLE_FLOW } from "./infrastructure-articles.ts";
import { BLOCKCHAIN_ARTICLE_FLOW } from "./blockchain-articles.ts";
import { INSTITUTIONS_ARTICLE_FLOW } from "./institutions-articles.ts";
import { RISK_ARTICLE_FLOW } from "./risk-articles.ts";
import { PROPERTY_ARTICLE_FLOW } from "./property-articles.ts";
import { BUSINESS_ARTICLE_FLOW } from "./business-articles.ts";
import { LABOR_ARTICLE_FLOW } from "./labor-articles.ts";
import { FIRMS_ARTICLE_FLOW } from "./firms-articles.ts";
import { MARKETS_ARTICLE_FLOW } from "./markets-articles.ts";
import { MACRO_ARTICLE_FLOW } from "./macro-articles.ts";
import { P2P_ARTICLE_FLOW } from "./p2p-articles.ts";
import { BANKING_ARTICLE_FLOW } from "./banking-articles.ts";
import { MONEY_ARTICLE_FLOW } from "./money-articles.ts";
import { MARKET_FAILURE_ARTICLE_FLOW } from "./market-failure-articles.ts";
import { PRICES_ARTICLE_FLOW } from "./prices-articles.ts";
import { SCARCITY_ARTICLE_FLOW } from "./scarcity-articles.ts";
import { SAAS_ARTICLE_FLOW } from "./saas-articles.ts";
import { TESTIMONY_ARTICLE_FLOW } from "./testimony-articles.ts";
import { RECORD_NUMBERS_ARTICLE_FLOW } from "./record-numbers-articles.ts";
import { INFERENCE_FROM_SOURCES_ARTICLE_FLOW } from "./inference-from-sources-articles.ts";
import { GLOBAL_HISTORY_ARTICLE_FLOW } from "./global-history-articles.ts";
import { ECONOMIC_HISTORY_ARTICLE_FLOW } from "./economic-history-articles.ts";
import { AI_ARTICLE_FLOW, type ArticleFlowEntry } from "./ai-articles.ts";
import { ISMS_AML_ARTICLE_FLOW } from "./isms-aml-articles.ts";
import { CLOUD_ARTICLE_FLOW } from "./cloud-articles.ts";
import { GPU_ARTICLE_FLOW } from "./gpu-articles.ts";
import { CIRCUITS_ARTICLE_FLOW } from "./circuits-articles.ts";
import { SEMICONDUCTORS_ARTICLE_FLOW } from "./semiconductors-articles.ts";
import { DEVICES_ARTICLE_FLOW } from "./devices-articles.ts";
import { EMBEDDED_ARTICLE_FLOW } from "./embedded-articles.ts";
import { EPISTEMOLOGY_ARTICLE_FLOW } from "./epistemology-articles.ts";
import { ETHICS_ARTICLE_FLOW } from "./ethics-articles.ts";
import { MIND_AND_LANGUAGE_ARTICLE_FLOW } from "./mind-and-language-articles.ts";
import { PHILOSOPHICAL_TRADITIONS_ARTICLE_FLOW } from "./philosophical-traditions-articles.ts";
import { PHILOSOPHY_HISTORY_ARTICLE_FLOW } from "./philosophy-history-articles.ts";
import { PHILOSOPHY_OF_SCIENCE_ARTICLE_FLOW } from "./philosophy-of-science-articles.ts";
import { PHILOSOPHY_TOPICS_ARTICLE_FLOW } from "./philosophy-topics-articles.ts";
import { POLITICAL_PHILOSOPHY_ARTICLE_FLOW } from "./political-philosophy-articles.ts";
import { REASONING_ARTICLE_FLOW } from "./reasoning-articles.ts";
import { CONSTITUTION_ARTICLE_FLOW } from "./constitution-articles.ts";
import { CRIMINAL_LAW_ARTICLE_FLOW } from "./criminal-law-articles.ts";
import { DISPUTE_RESOLUTION_ARTICLE_FLOW } from "./dispute-resolution-articles.ts";
import { ELECTIONS_ARTICLE_FLOW } from "./elections-articles.ts";
import { GOVERNANCE_ARTICLE_FLOW } from "./governance-articles.ts";
import { LEGAL_SYSTEM_ARTICLE_FLOW } from "./legal-system-articles.ts";
import { POLITY_ARTICLE_FLOW } from "./polity-articles.ts";
import { PRIVATE_LAW_ARTICLE_FLOW } from "./private-law-articles.ts";

// 브라우저와 첫 화면 검사가 같은 목록을 쓴다. 그림 파일은 앱에서만 필요할 때 불러온다.
export const ARTICLE_FLOWS: Readonly<Record<string, Readonly<Record<string, ArticleFlowEntry>>>> = {
  ai: AI_ARTICLE_FLOW,
  gpu: GPU_ARTICLE_FLOW,
  "isms-aml": ISMS_AML_ARTICLE_FLOW,
  cloud: CLOUD_ARTICLE_FLOW,
  circuits: CIRCUITS_ARTICLE_FLOW,
  semiconductors: SEMICONDUCTORS_ARTICLE_FLOW,
  devices: DEVICES_ARTICLE_FLOW,
  embedded: EMBEDDED_ARTICLE_FLOW,
  saas: SAAS_ARTICLE_FLOW,
  scarcity: SCARCITY_ARTICLE_FLOW,
  prices: PRICES_ARTICLE_FLOW,
  "market-failure": MARKET_FAILURE_ARTICLE_FLOW,
  money: MONEY_ARTICLE_FLOW,
  banking: BANKING_ARTICLE_FLOW,
  p2p: P2P_ARTICLE_FLOW,
  testimony: TESTIMONY_ARTICLE_FLOW,
  "record-numbers": RECORD_NUMBERS_ARTICLE_FLOW,
  "inference-from-sources": INFERENCE_FROM_SOURCES_ARTICLE_FLOW,
  "global-history": GLOBAL_HISTORY_ARTICLE_FLOW,
  "economic-history": ECONOMIC_HISTORY_ARTICLE_FLOW,
  macro: MACRO_ARTICLE_FLOW,
  markets: MARKETS_ARTICLE_FLOW,
  firms: FIRMS_ARTICLE_FLOW,
  labor: LABOR_ARTICLE_FLOW,
  business: BUSINESS_ARTICLE_FLOW,
  epistemology: EPISTEMOLOGY_ARTICLE_FLOW,
  ethics: ETHICS_ARTICLE_FLOW,
  "mind-and-language": MIND_AND_LANGUAGE_ARTICLE_FLOW,
  "philosophical-traditions": PHILOSOPHICAL_TRADITIONS_ARTICLE_FLOW,
  "philosophy-history": PHILOSOPHY_HISTORY_ARTICLE_FLOW,
  "philosophy-of-science": PHILOSOPHY_OF_SCIENCE_ARTICLE_FLOW,
  "philosophy-topics": PHILOSOPHY_TOPICS_ARTICLE_FLOW,
  "political-philosophy": POLITICAL_PHILOSOPHY_ARTICLE_FLOW,
  reasoning: REASONING_ARTICLE_FLOW,
  constitution: CONSTITUTION_ARTICLE_FLOW,
  "criminal-law": CRIMINAL_LAW_ARTICLE_FLOW,
  "dispute-resolution": DISPUTE_RESOLUTION_ARTICLE_FLOW,
  elections: ELECTIONS_ARTICLE_FLOW,
  governance: GOVERNANCE_ARTICLE_FLOW,
  "legal-system": LEGAL_SYSTEM_ARTICLE_FLOW,
  polity: POLITY_ARTICLE_FLOW,
  "private-law": PRIVATE_LAW_ARTICLE_FLOW,
  property: PROPERTY_ARTICLE_FLOW,
  institutions: INSTITUTIONS_ARTICLE_FLOW,
  risk: RISK_ARTICLE_FLOW,
  blockchain: BLOCKCHAIN_ARTICLE_FLOW,
  infrastructure: INFRASTRUCTURE_ARTICLE_FLOW,
  tee: TEE_ARTICLE_FLOW,
  quantum: QUANTUM_ARTICLE_FLOW,
  crypto: CRYPTO_ARTICLE_FLOW,
};
