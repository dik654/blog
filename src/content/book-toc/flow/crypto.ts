import { flowKey, type BookFlowEntry } from "./types.ts";
import { CRYPTO_OVERVIEW } from "./crypto/crypto.shorts.ts";
import { SERVICES_VOLUME, KEY_USE_PART, KEY_ROLES_CHAPTER, RECORD_ID_CHAPTER, TEAM_DATA_CHAPTER, ADOPTION_PART, STANDARDS_CHAPTER, INTERFACES_CHAPTER, LINKS_CHAPTER } from "./crypto/services.shorts.ts";
import { NOTATION_VOLUME, VALUES_PART, RANGE_CHAPTER, ELEMENTS_CHAPTER, SIZES_CHAPTER, SYMBOLS_PART, TABLES_CHAPTER, OBJECTS_CHAPTER, STATEMENTS_CHAPTER } from "./crypto/notation.shorts.ts";
import { PRODUCTS_VOLUME, PROOF_SOFTWARE_PART, CONDITIONS_CHAPTER, SYSTEMS_CHAPTER, COMPONENTS_CHAPTER, RUNS_PART, REPORTS_CHAPTER, WORKLOAD_CHAPTER, ENVIRONMENTS_CHAPTER } from "./crypto/products.shorts.ts";

const entries = [
  { layer: "book", id: "crypto", spec: CRYPTO_OVERVIEW },
  { layer: "volume", id: "services", spec: SERVICES_VOLUME },
  { layer: "part", id: "key-use", spec: KEY_USE_PART },
  { layer: "chapter", id: "key-roles", spec: KEY_ROLES_CHAPTER },
  { layer: "chapter", id: "record-id", spec: RECORD_ID_CHAPTER },
  { layer: "chapter", id: "team-data", spec: TEAM_DATA_CHAPTER },
  { layer: "part", id: "adoption", spec: ADOPTION_PART },
  { layer: "chapter", id: "standards", spec: STANDARDS_CHAPTER },
  { layer: "chapter", id: "interfaces", spec: INTERFACES_CHAPTER },
  { layer: "chapter", id: "links", spec: LINKS_CHAPTER },
  { layer: "volume", id: "notation", spec: NOTATION_VOLUME },
  { layer: "part", id: "values", spec: VALUES_PART },
  { layer: "chapter", id: "range", spec: RANGE_CHAPTER },
  { layer: "chapter", id: "elements", spec: ELEMENTS_CHAPTER },
  { layer: "chapter", id: "sizes", spec: SIZES_CHAPTER },
  { layer: "part", id: "symbols", spec: SYMBOLS_PART },
  { layer: "chapter", id: "tables", spec: TABLES_CHAPTER },
  { layer: "chapter", id: "objects", spec: OBJECTS_CHAPTER },
  { layer: "chapter", id: "statements", spec: STATEMENTS_CHAPTER },
  { layer: "volume", id: "products", spec: PRODUCTS_VOLUME },
  { layer: "part", id: "proof-software", spec: PROOF_SOFTWARE_PART },
  { layer: "chapter", id: "conditions", spec: CONDITIONS_CHAPTER },
  { layer: "chapter", id: "systems", spec: SYSTEMS_CHAPTER },
  { layer: "chapter", id: "components", spec: COMPONENTS_CHAPTER },
  { layer: "part", id: "runs", spec: RUNS_PART },
  { layer: "chapter", id: "reports", spec: REPORTS_CHAPTER },
  { layer: "chapter", id: "workload", spec: WORKLOAD_CHAPTER },
  { layer: "chapter", id: "environments", spec: ENVIRONMENTS_CHAPTER },
] as const;

export const CRYPTO_BOOK_FLOW: Readonly<Record<string, BookFlowEntry>> = Object.fromEntries(
  entries.map((entry) => [
    flowKey(entry.layer, entry.id),
    { ...entry, scenes: entry.spec.scenes.map(({ target, position, originNode }) => ({ target, position, originNode })) },
  ]),
);
