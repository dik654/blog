import { ELECTRONICS_BOOK_SHORT } from "./electronics/book.shorts.ts";
import {
  EE_CIRCUIT_SHORT,
  EE_CIRCUIT_SIGNAL_SHORT,
  EE_CIRCUIT_BALANCE_SHORT,
  EE_CIRCUIT_RESPONSE_SHORT,
} from "./electronics/circuit.shorts.ts";
import {
  EE_MATERIAL_SHORT,
  EE_SILICON_PROCESS_SHORT,
  EE_CARRIER_COUNT_SHORT,
  EE_WAFER_TO_DIE_SHORT,
} from "./electronics/material.shorts.ts";
import {
  EE_DEVICE_SHORT,
  EE_CHARGE_CONTROL_SHORT,
  EE_JUNCTION_CURRENT_SHORT,
  EE_FIELD_SWITCH_SHORT,
} from "./electronics/device.shorts.ts";
import {
  EE_FIRMWARE_SHORT,
  EE_EMBEDDED_TIME_SHORT,
  EE_SENSOR_READ_SHORT,
  EE_DEADLINE_RECOVERY_SHORT,
} from "./electronics/firmware.shorts.ts";
import { flowKey, type BookFlowEntry } from "./types.ts";

// 장면을 작성한 곳에서 내려갈 주소와 글 머리의 입력·출력도 정한다.
// 목차와 장면 순서가 일치하는지는 audit-book-flow가 별도로 검사한다.
const entries = [
  {
    layer: "book",
    id: "circuits",
    spec: ELECTRONICS_BOOK_SHORT,
  },
  {
    layer: "volume",
    id: "circuit",
    spec: EE_CIRCUIT_SHORT,
  },
  {
    layer: "part",
    id: "circuit-signal",
    spec: EE_CIRCUIT_SIGNAL_SHORT,
  },
  {
    layer: "chapter",
    id: "circuit-balance",
    spec: EE_CIRCUIT_BALANCE_SHORT,
  },
  {
    layer: "chapter",
    id: "circuit-response",
    spec: EE_CIRCUIT_RESPONSE_SHORT,
  },
  {
    layer: "volume",
    id: "material",
    spec: EE_MATERIAL_SHORT,
  },
  {
    layer: "part",
    id: "silicon-process",
    spec: EE_SILICON_PROCESS_SHORT,
  },
  {
    layer: "chapter",
    id: "carrier-count",
    spec: EE_CARRIER_COUNT_SHORT,
  },
  {
    layer: "chapter",
    id: "wafer-to-die",
    spec: EE_WAFER_TO_DIE_SHORT,
  },
  {
    layer: "volume",
    id: "device",
    spec: EE_DEVICE_SHORT,
  },
  {
    layer: "part",
    id: "charge-control",
    spec: EE_CHARGE_CONTROL_SHORT,
  },
  {
    layer: "chapter",
    id: "junction-current",
    spec: EE_JUNCTION_CURRENT_SHORT,
  },
  {
    layer: "chapter",
    id: "field-switch",
    spec: EE_FIELD_SWITCH_SHORT,
  },
  {
    layer: "volume",
    id: "firmware",
    spec: EE_FIRMWARE_SHORT,
  },
  {
    layer: "part",
    id: "embedded-time",
    spec: EE_EMBEDDED_TIME_SHORT,
  },
  {
    layer: "chapter",
    id: "sensor-read",
    spec: EE_SENSOR_READ_SHORT,
  },
  {
    layer: "chapter",
    id: "deadline-recovery",
    spec: EE_DEADLINE_RECOVERY_SHORT,
  },
] satisfies Omit<BookFlowEntry, "scenes">[];

export const ELECTRONICS_BOOK_FLOW: Readonly<Record<string, BookFlowEntry>> = Object.fromEntries(
  entries.map((entry) => [
    flowKey(entry.layer, entry.id),
    { ...entry, scenes: entry.spec.scenes.map(({ target, position }) => ({ target, position })) },
  ]),
);
