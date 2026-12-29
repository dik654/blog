import { flowKey, type BookFlowEntry } from "./types.ts";
import { TEE_OVERVIEW } from "./tee/tee.shorts.ts";
import { TRUST_VOLUME, CONDITIONS_PART, BOUNDARY_CHAPTER, CHECK_CHAPTER } from "./tee/trust.shorts.ts";
import { DEVICES_VOLUME, UNITS_PART, ISOLATION_CHAPTER, ARM_CHAPTER } from "./tee/devices.shorts.ts";
import { SERVICE_VOLUME, RECORDS_PART, DEPLOYMENT_CHAPTER, EXECUTION_CHAPTER } from "./tee/service.shorts.ts";

const entries = [
  { layer: "book", id: "tee", spec: TEE_OVERVIEW },
  { layer: "volume", id: "trust", spec: TRUST_VOLUME },
  { layer: "part", id: "run-conditions", spec: CONDITIONS_PART },
  { layer: "chapter", id: "boundary", spec: BOUNDARY_CHAPTER },
  { layer: "chapter", id: "check", spec: CHECK_CHAPTER },
  { layer: "volume", id: "devices", spec: DEVICES_VOLUME },
  { layer: "part", id: "isolation-units", spec: UNITS_PART },
  { layer: "chapter", id: "isolation", spec: ISOLATION_CHAPTER },
  { layer: "chapter", id: "arm", spec: ARM_CHAPTER },
  { layer: "volume", id: "service", spec: SERVICE_VOLUME },
  { layer: "part", id: "run-records", spec: RECORDS_PART },
  { layer: "chapter", id: "deployment", spec: DEPLOYMENT_CHAPTER },
  { layer: "chapter", id: "execution", spec: EXECUTION_CHAPTER },
] as const;

export const TEE_BOOK_FLOW: Readonly<Record<string, BookFlowEntry>> = Object.fromEntries(
  entries.map((entry) => [
    flowKey(entry.layer, entry.id),
    { ...entry, scenes: entry.spec.scenes.map(({ target, position, originNode }) => ({ target, position, originNode })) },
  ]),
);
