import type { ShortExplainerSpec, ShortScene, ShortMark, ShortNode } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";
import { withBranches } from "./chapter-branches.ts";

/**
 * 2권 4부 18장 ‘다른 엔진과 특정 모델’ 흐름. 부 그림 18장 칸(C1·R2)의 확대다: zoom.origin이 그 칸 가운데(222, 173)이다.
 * 장면 i ↔ 본문 절: 18.1 inference-engine-design-axes (앞은 도입, 뒤는 정리이고 둘 다 target null).
 * 사례 글은 1차 범위에서 그리지 않는다. 갈라지는 칸은 .ops-logs/flow_ch49_contract.md에 적었다.
 * 숫자는 18.1 글의 설명용 가정(KV 공간 4,096칸, 입력 200·상한 1,000)에서 나온 값이다. SGLang은 첫 판정 값이다.
 * 무대 틀: 요청 하나는 C0·R0의 분홍 원 점, 글 칸은 C1·R0.
 */
const ZOOM = { path: ["2권 추론", "운영", "엔진·모델"], origin: { x: 222, y: 247 } } as const;
const REQ = (role: string, tone: ShortNode["tone"] = "accent"): ShortNode => ({ id: "req", label: "요청 하나", role, x: C[0], y: R[0], tone });
const CELL = (role: string, tone: ShortNode["tone"] = "muted"): ShortNode => ({ id: "c1", label: "엔진 비교", role, x: C[1], y: R[0], tone });
const LINE = (y: number, text: string, tone: ShortMark["tone"] = "muted"): ShortMark => ({ x: 144, y, text, tone, anchor: "middle" });

export const ENGINES_AND_MODELS_FLOW_SHORT: ShortExplainerSpec = {
  id: "flow-engines",
  tag: "18장 엔진",
  question: "같은 요청, 왜 다를까?",
  scenes: ([
    {
      label: "도착",
      title: "같은 길이의 요청이 여럿 대기하면 네 엔진은 몇 개씩 받을까?",
      subtitle: "입력 길이와 출력 상한을 맞춘다",
      diagram: {
        nodes: [REQ("200·상한 1,000"), CELL("다섯 결정")],
        marks: [LINE(100, "vLLM · TensorRT-LLM"), LINE(130, "SGLang · llama.cpp")],
        zoom: ZOOM,
        highlight: ["req"],
      },
      takeaway: "**요청 하나**에 필요한 공간을 엔진마다 다르게 잡는다",
      narration: "요청 하나의 입력은 200토큰이고 출력 상한은 1,000토큰이라고 하자. 이런 요청이 여럿 대기할 때 vLLM, TensorRT-LLM, SGLang, llama.cpp가 처음에 몇 개씩 받는지 비교한다.",
      mentions: ["요청 하나", "vLLM", "TensorRT-LLM", "SGLang", "llama.cpp"],
    },
    {
      label: "엔진 비교",
      title: "같은 4,096칸에서 받는 수가 갈린다",
      subtitle: "18.1절 · 추론 엔진 비교",
      diagram: {
        nodes: [REQ("같은 요청"), CELL("다섯 결정", "accent")],
        edges: [{ from: "req", to: "c1" }],
        pulses: [{ from: "req", to: "c1", kind: "request" }],
        marks: [LINE(100, "vLLM 19 · TensorRT-LLM 3", "accent"), LINE(130, "SGLang 3 · llama.cpp 4", "accent")],
        zoom: ZOOM,
        highlight: ["c1"],
      },
      takeaway: "**엔진 비교**의 첫 숫자는 처음 받는 요청 수다",
      narration: "KV 공간이 4,096칸이면 처음에 받는 수는 vLLM 19, TensorRT-LLM 3, SGLang 3, llama.cpp 4개다. SGLang은 첫 판정만 센 값이다. 이 차이를 다섯 결정으로 풀어 본다.",
      mentions: ["엔진 비교", "vLLM 19", "TensorRT-LLM 3", "SGLang 3", "llama.cpp 4", "다섯 결정"],
    },
    {
      label: "고르기",
      title: "작업의 모양이 어느 결정을 볼지 정한다",
      subtitle: "18.1절에서 얻는 판단 기준",
      diagram: {
        nodes: [REQ("내 작업의 요청", "base"), CELL("고를 기준", "accent")],
        edges: [{ from: "c1", to: "req" }],
        pulses: [{ from: "c1", to: "req", kind: "request" }],
        marks: [LINE(100, "출력 길이 · 공유 앞부분", "accent"), LINE(130, "기기 수", "accent")],
        zoom: ZOOM,
        highlight: ["req"],
      },
      takeaway: "**출력 길이**와 **공유 앞부분**, **기기 수**를 먼저 본다",
      narration: "내 작업의 요청으로 돌아와 세 가지를 묻는다. 출력 길이가 상한보다 일찍 끝나는지, 공유 앞부분이 긴지, 기기 수가 몇인지에 따라 중요한 결정이 달라진다.",
      mentions: ["출력 길이", "공유 앞부분", "기기 수"],
    },
  ] satisfies ShortScene[]).map(withBranches("engines-and-models")),
};
