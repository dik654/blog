import {
  GPU_BOOK_SHORT,
} from "./gpu/book.shorts.ts";
import {
  GPU_SERVER_SHORT,
  GPU_PARTS_SHORT,
  GPU_SERVER_GPU_SHORT,
  GPU_MEMORY_STORAGE_SHORT,
} from "./gpu/server.shorts.ts";
import {
  GPU_EXECUTION_SHORT,
  GPU_LAUNCH_SHORT,
  GPU_SUBMIT_MEASURE_SHORT,
  GPU_EXECUTION_UNITS_SHORT,
} from "./gpu/execution.shorts.ts";
import {
  GPU_DIAGNOSIS_SHORT,
  GPU_ISSUE_MEMORY_SHORT,
  GPU_WAIT_REASONS_SHORT,
} from "./gpu/diagnosis.shorts.ts";
import {
  GPU_KERNELS_SHORT,
  GPU_GEMM_TILES_SHORT,
  GPU_MOVE_DATA_SHORT,
  GPU_KERNEL_LIFETIME_SHORT,
} from "./gpu/kernels.shorts.ts";
import {
  GPU_APPLICATIONS_SHORT,
  GPU_PROOF_CHECK_SHORT,
  GPU_PROOF_WORK_SHORT,
  GPU_PROOF_DATA_SHORT,
  GPU_PROOF_RESULT_SHORT,
  GPU_ARRAY_SHORT,
  GPU_PE_MAC_SHORT,
} from "./gpu/applications.shorts.ts";
import { flowKey, type BookFlowEntry } from "./types.ts";

// 상위 그림과 도착지를 한 장면에 적는다. 기존 AI 책의 GPU 글은 이 목록에 다시 넣지 않는다.
const entries = [
  {
    layer: "book",
    id: "gpu",
    spec: GPU_BOOK_SHORT,
  },
  {
    layer: "volume",
    id: "server",
    spec: GPU_SERVER_SHORT,
  },
  {
    layer: "part",
    id: "parts",
    spec: GPU_PARTS_SHORT,
  },
  {
    layer: "chapter",
    id: "server-gpu",
    spec: GPU_SERVER_GPU_SHORT,
  },
  {
    layer: "chapter",
    id: "memory-storage",
    spec: GPU_MEMORY_STORAGE_SHORT,
  },
  {
    layer: "volume",
    id: "execution",
    spec: GPU_EXECUTION_SHORT,
  },
  {
    layer: "part",
    id: "launch",
    spec: GPU_LAUNCH_SHORT,
  },
  {
    layer: "chapter",
    id: "submit-measure",
    spec: GPU_SUBMIT_MEASURE_SHORT,
  },
  {
    layer: "chapter",
    id: "execution-units",
    spec: GPU_EXECUTION_UNITS_SHORT,
  },
  {
    layer: "part",
    id: "diagnosis",
    spec: GPU_DIAGNOSIS_SHORT,
  },
  {
    layer: "chapter",
    id: "issue-memory",
    spec: GPU_ISSUE_MEMORY_SHORT,
  },
  {
    layer: "chapter",
    id: "wait-reasons",
    spec: GPU_WAIT_REASONS_SHORT,
  },
  {
    layer: "part",
    id: "kernels",
    spec: GPU_KERNELS_SHORT,
  },
  {
    layer: "chapter",
    id: "gemm-tiles",
    spec: GPU_GEMM_TILES_SHORT,
  },
  {
    layer: "chapter",
    id: "move-data",
    spec: GPU_MOVE_DATA_SHORT,
  },
  {
    layer: "chapter",
    id: "kernel-lifetime",
    spec: GPU_KERNEL_LIFETIME_SHORT,
  },
  {
    layer: "volume",
    id: "applications",
    spec: GPU_APPLICATIONS_SHORT,
  },
  {
    layer: "part",
    id: "proof-check",
    spec: GPU_PROOF_CHECK_SHORT,
  },
  {
    layer: "chapter",
    id: "proof-work",
    spec: GPU_PROOF_WORK_SHORT,
  },
  {
    layer: "chapter",
    id: "proof-data",
    spec: GPU_PROOF_DATA_SHORT,
  },
  {
    layer: "chapter",
    id: "proof-result",
    spec: GPU_PROOF_RESULT_SHORT,
  },
  {
    layer: "part",
    id: "array",
    spec: GPU_ARRAY_SHORT,
  },
  {
    layer: "chapter",
    id: "pe-mac",
    spec: GPU_PE_MAC_SHORT,
  },
] satisfies Omit<BookFlowEntry, "scenes">[];

export const GPU_BOOK_FLOW: Readonly<Record<string, BookFlowEntry>> = Object.fromEntries(
  entries.map((entry) => [
    flowKey(entry.layer, entry.id),
    { ...entry, scenes: entry.spec.scenes.map(({ target, position }) => ({ target, position })) },
  ]),
);
