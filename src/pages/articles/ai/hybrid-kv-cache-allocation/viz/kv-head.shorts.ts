import type { ShortExplainerSpec, ShortNode, ShortTone } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 절 머리 그림: kv-cache 절. 읽기 규칙 → 보존 길이 → runtime 회수 확인. 숫자는 본문 값이다. */
const N = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: ShortTone = "base"): ShortNode => ({ id, label, role, x: C[col], y: R[row], tone });
const D = (nodes: ShortNode[], from: string, to: string, highlight: string[]) => ({ nodes, edges: [{ from, to }], pulses: [{ from, to, kind: "payload" as const }], highlight });

export const SPEC_HYBRID_KV_HEAD: ShortExplainerSpec = {
  id: "hybrid-kv-head",
  tag: "KV 보존 길이",
  question: "local 층은 얼마나 잡을까?",
  scenes: [
    {
      label: "두 층",
      title: "local 층은 최근 W개만 읽는다",
      subtitle: "global 층은 전체 T",
      diagram: D([N("local", "local 층", "최근 W개", 0, 0, "accent"), N("global", "global 층", "전체 T", 1, 1)], "local", "global", ["local"]),
      takeaway: "**local 층**만 읽는 범위가 최근 W개다",
      narration: "local 층은 현재 위치에서 최근 W개 token만 attention 대상으로 삼고, global 층은 전체 T를 읽는다. 여기까지는 읽기 규칙이다.",
      mentions: ["local 층", "global 층"],
    },
    {
      label: "회수",
      title: "회수해야 보존 길이가 min(T, W)가 된다",
      subtitle: "회수 없으면 T 그대로",
      diagram: D([N("local", "local 층", "최근 W개", 0, 0), N("global", "global 층", "전체 T", 1, 1, "muted"), N("alloc", "allocator", "창 밖 반환", 0, 2, "accent")], "local", "alloc", ["alloc"]),
      takeaway: "**allocator**가 창 밖 block을 돌려줘야 memory가 준다",
      narration: "allocator가 창 밖 block을 반환하면 local 층의 보존 길이가 min(T, W)에서 멈춘다. 반환하지 않으면 읽지 않아도 T만큼 잡는다.",
      mentions: ["allocator", "local 층"],
    },
    {
      label: "합산",
      title: "층마다 보존 길이에 token byte를 곱해 더한다",
      subtitle: "shape가 다르면 따로",
      diagram: D([N("local", "local 층", "r = min(T,W)", 0, 0), N("global", "global 층", "r = T", 1, 1), N("alloc", "allocator", "창 밖 반환", 0, 2), N("sum", "KV memory", "r×c 합", 1, 3, "store")], "alloc", "sum", ["sum"]),
      takeaway: "**KV memory**는 층별 r×c를 모두 더한 값이다",
      narration: "local 층과 global 층의 보존 길이 r에 각 층의 token당 byte c를 곱해 더하면 KV memory가 나온다. 실제 byte는 cache spec과 길이별 기울기로 확인한다.",
      mentions: ["KV memory", "local 층", "global 층"],
    },
  ],
};

export const SPEC_HYBRID_RUNTIME_HEAD: ShortExplainerSpec = {
  id: "hybrid-runtime",
  tag: "runtime 확인",
  question: "설정만으로 줄어들까?",
  scenes: [
    {
      label: "설정",
      title: "config의 sliding_window는 회수를 보장하지 않는다",
      subtitle: "엔진마다 다르다",
      diagram: D([N("cfg", "config", "창 1,024", 0, 0, "accent"), N("eng", "엔진", "full이면 전부", 1, 1, "warn")], "cfg", "eng", ["eng"]),
      takeaway: "**엔진**이 full로 할당하면 capacity는 늘지 않는다",
      narration: "config에 창 길이가 있어도 엔진이 sliding 층을 dense/full 방식으로 할당하면 모든 token의 block을 잡는다. 80 GiB 가정에서 Gemma 4 31B의 배수는 full 1.45×, 회수 13.84×다.",
      mentions: ["config", "엔진"],
    },
    {
      label: "allocator",
      title: "hybrid allocator는 층별로 block을 다르게 준다",
      subtitle: "vLLM 설계 문서",
      diagram: D([N("cfg", "config", "창 1,024", 0, 0, "muted"), N("eng", "엔진", "층별 배정", 1, 1), N("pad", "group·padding", "page 크기 맞춤", 0, 2, "accent")], "eng", "pad", ["pad"]),
      takeaway: "**group·padding** 때문에 식과 실제 byte가 어긋난다",
      narration: "엔진의 hybrid manager는 full 층에는 모든 token의 block을, sliding 층에는 최근 창의 block만 배정한다. 서로 다른 층을 한 page 크기로 묶는 group·padding 비용이 붙는다.",
      mentions: ["group·padding", "엔진"],
    },
    {
      label: "확인",
      title: "로그와 cache spec과 기울기로 확인한다",
      subtitle: "자기 서버에서",
      diagram: D([N("eng", "엔진", "층별 배정", 1, 1, "muted"), N("pad", "group·padding", "page 크기 맞춤", 0, 2, "muted"), N("log", "로그·기울기", "길이별 block", 1, 3, "store")], "eng", "log", ["log"]),
      takeaway: "**로그·기울기**를 봐야 어느 쪽인지 안다",
      narration: "runtime 로그의 경고, 생성된 KV cache spec, context 길이에 따라 늘어난 block 수의 기울기를 읽는다. 이 로그·기울기 없이는 엔진이 회수하는지 단정할 수 없다.",
      mentions: ["로그·기울기", "엔진"],
    },
  ],
};
