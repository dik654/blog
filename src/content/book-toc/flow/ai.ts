import { flowKey, type BookFlowEntry, type FlowScene } from "./types.ts";
import { AI_BOOK_FLOW_SHORT } from "./ai/book.shorts.ts";
import { INFERENCE_VOLUME_FLOW_SHORT } from "./ai/volume-inference.shorts.ts";
import { INFERENCE_ONE_SERVER_FLOW_SHORT } from "./ai/part-inference-one-server.shorts.ts";
import { RUN_MEASURE_SIZE_FLOW_SHORT } from "./ai/chapter-run-measure-size.shorts.ts";
import { INSIDE_ONE_STEP_FLOW_SHORT } from "./ai/chapter-inside-one-step.shorts.ts";

const targets = (...ids: readonly (string | null)[]): readonly FlowScene[] => ids.map((target) => ({ target }));

/**
 * AI 책의 흐름 애니메이션 원장. 키는 flowKey(layer, id)이다.
 * 시범은 책 전체, 2권(inference), 그 안의 1부(inference-one-server), 1·2장(run-measure-size, inside-one-step)이다.
 * 장면 i는 spec.scenes[i]이고 target은 아래 층 항목의 id(chapter 층은 절 slug)이다. 맨 앞 null은 도입 장면이다.
 */
const entries: readonly BookFlowEntry[] = [
  {
    layer: "book",
    id: "ai",
    spec: AI_BOOK_FLOW_SHORT,
    scenes: targets(null, "theory", "inference", "agents", "build"),
  },
  {
    layer: "volume",
    id: "inference",
    spec: INFERENCE_VOLUME_FLOW_SHORT,
    scenes: targets(null, "inference-one-server", "inference-many-gpus", "inference-build-cluster", "inference-operate"),
  },
  {
    layer: "part",
    id: "inference-one-server",
    spec: INFERENCE_ONE_SERVER_FLOW_SHORT,
    scenes: targets(null, "run-measure-size", "inside-one-step", "kv-memory", "kernel-runtime"),
  },
  {
    layer: "chapter",
    id: "run-measure-size",
    spec: RUN_MEASURE_SIZE_FLOW_SHORT,
    scenes: targets(
      null,
      "kv-cache-fundamentals",
      "vllm-serving",
      "serving-latency-metrics-and-slo",
      "model-vram-budgeting",
      "llm-serving-capacity",
      "inference-optimization-layers",
    ),
  },
  {
    layer: "chapter",
    id: "inside-one-step",
    spec: INSIDE_ONE_STEP_FLOW_SHORT,
    scenes: targets(null, "vllm-scheduler", "continuous-batching-step-anatomy", "prefill-decode-phase-dynamics"),
  },
];

export const AI_BOOK_FLOW: Readonly<Record<string, BookFlowEntry>> = Object.fromEntries(entries.map((entry) => [flowKey(entry.layer, entry.id), entry]));
