import { flowKey, type BookFlowEntry } from "./types.ts";
import { QUANTUM_OVERVIEW } from "./quantum/quantum.shorts.ts";
import { CIRCUITS_VOLUME, OUTCOMES_PART, MEASUREMENT_CHAPTER } from "./quantum/circuits.shorts.ts";
import { DEVICES_VOLUME, RECORDS_PART, ERRORS_CHAPTER } from "./quantum/devices.shorts.ts";
import { CIRCUIT_INDEX, DEVICE_INDEX } from "./quantum/contents.shorts.ts";

const entries = [
  { layer: "book", id: "quantum", spec: QUANTUM_OVERVIEW },
  { layer: "volume", id: "circuits", spec: CIRCUITS_VOLUME },
  { layer: "part", id: "outcomes", spec: OUTCOMES_PART },
  { layer: "chapter", id: "measurement", spec: MEASUREMENT_CHAPTER },
  { layer: "chapter", id: "circuit-index", spec: CIRCUIT_INDEX },
  { layer: "volume", id: "devices", spec: DEVICES_VOLUME },
  { layer: "part", id: "records", spec: RECORDS_PART },
  { layer: "chapter", id: "errors", spec: ERRORS_CHAPTER },
  { layer: "chapter", id: "device-index", spec: DEVICE_INDEX },
] as const;

export const QUANTUM_BOOK_FLOW: Readonly<Record<string, BookFlowEntry>> = Object.fromEntries(
  entries.map((entry) => [
    flowKey(entry.layer, entry.id),
    { ...entry, scenes: entry.spec.scenes.map(({ target, position, originNode }) => ({ target, position, originNode })) },
  ]),
);
