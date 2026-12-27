import { SAAS_BOOK_SHORT, DELIVERY_SHORT, PATH_SHORT, SERVICE_SHORT } from "./saas/delivery.shorts.ts";
import { flowKey, type BookFlowEntry } from "./types.ts";

const entries = [
  { layer: "book", id: "saas", spec: SAAS_BOOK_SHORT },
  { layer: "volume", id: "delivery", spec: DELIVERY_SHORT },
  { layer: "part", id: "request-path", spec: PATH_SHORT },
  { layer: "chapter", id: "service-boundary", spec: SERVICE_SHORT },
] as const;

export const SAAS_BOOK_FLOW: Readonly<Record<string, BookFlowEntry>> = Object.fromEntries(
  entries.map((entry) => [
    flowKey(entry.layer, entry.id),
    { ...entry, scenes: entry.spec.scenes.map(({ target, position }) => ({ target, position })) },
  ]),
);
