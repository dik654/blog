import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
// 격자 상수는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: engine-vs-stack(스택은 어느 파드로 보낼지를 정하고, 엔진은 파드 안에서 토큰을 만든다)
 *   → three-levels(풀 선언은 옮겨지고 공급자 운영 매니페스트는 어댑터로 뗀다).
 * 숫자는 쓰지 않는다. vLLM·SGLang 두 엔진은 본문이 llm-d 저장소 설명으로 든 것이다.
 */

const REQ: ShortNode = { id: "req", label: "요청", role: "풀에 도착", x: C[0], y: R[0] };
const PICKER = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "picker", label: "파드 선택기", role, x: C[0], y: R[1], tone });
const A = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "a", label: "파드 A", role, x: C[1], y: R[1], tone });
const B = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "b", label: "파드 B", role, x: C[0], y: R[2], tone });
const POOL: ShortNode = { id: "pool", label: "풀 선언", role: "그대로 옮겨짐", x: C[0], y: R[3], tone: "store" };
const ADAPTER: ShortNode = { id: "adapter", label: "공급자 어댑터", role: "인증·용량은 새로", x: C[1], y: R[3], tone: "warn" };

export const STACK_ENGINE_SHORT: ShortExplainerSpec = {
  id: "stack-vs-engine",
  tag: "표준의 세 수준 · 스택과 엔진",
  question: "스택이 하는 일과 엔진이 하는 일은 어디서 갈릴까?",
  scenes: [
    {
      label: "요청",
      title: "요청은 먼저 파드 선택기를 만납니다",
      subtitle: "풀 안에서 어디로 보낼지 고릅니다",
      diagram: {
        nodes: [REQ, PICKER("어느 파드로?"), A("대기"), B("대기")],
        edges: [{ from: "req", to: "picker" }],
        pulses: [{ from: "req", to: "picker", kind: "request" }],
        highlight: ["picker"],
      },
      takeaway: "**파드 선택기**가 보낼 곳을 정합니다",
      narration: "요청이 풀에 도착하면 파드 선택기가 어느 파드로 보낼지를 정합니다.",
      mentions: ["파드 선택기", "요청"],
    },
    {
      label: "지표",
      title: "선택기는 파드가 내보내는 지표를 읽습니다",
      subtitle: "큐 깊이와 캐시 여유",
      diagram: {
        nodes: [REQ, PICKER("지표만 읽음"), A("지표를 내보냄"), B("지표를 내보냄")],
        edges: [{ from: "req", to: "picker" }, { from: "a", to: "picker" }, { from: "b", to: "picker" }],
        pulses: [{ from: "a", to: "picker", kind: "payload" }, { from: "b", to: "picker", kind: "payload", delay: 0.6 }],
        highlight: ["a", "b"],
      },
      takeaway: "선택기가 보는 것은 파드의 **지표**뿐입니다",
      narration: "파드 A와 파드 B는 큐 깊이와 캐시 여유 같은 지표를 내보내고, 파드 선택기는 그것만 읽습니다.",
      mentions: ["지표", "파드 A", "파드 B", "파드 선택기"],
    },
    {
      label: "선택",
      title: "고른 파드로 요청이 갑니다",
      subtitle: "토큰은 파드 안에서 만들어집니다",
      diagram: {
        nodes: [REQ, PICKER("지표만 읽음"), A("엔진이 토큰 생성", "accent"), B("지표를 내보냄", "muted")],
        edges: [{ from: "req", to: "picker", dir: "none" }, { from: "picker", to: "a" }, { from: "b", to: "picker", dir: "none", dashed: true }],
        pulses: [{ from: "picker", to: "a", kind: "request" }],
        highlight: ["a"],
      },
      takeaway: "토큰은 고른 **파드 A**의 엔진이 만듭니다",
      narration: "파드 선택기가 파드 A를 고르면 요청이 A로 가고, A 안에서는 엔진이 토큰 생성을 맡습니다.",
      mentions: ["파드 A", "엔진이 토큰 생성", "파드 선택기"],
    },
    {
      label: "엔진",
      title: "같은 선택기가 다른 엔진 위에 놓입니다",
      subtitle: "스택과 엔진은 따로 고릅니다",
      diagram: {
        nodes: [REQ, PICKER("지표만 읽음", "accent"), A("엔진 vLLM"), B("엔진 SGLang")],
        edges: [{ from: "req", to: "picker", dir: "none" }, { from: "a", to: "picker" }, { from: "b", to: "picker" }],
        pulses: [{ from: "a", to: "picker", kind: "payload" }, { from: "b", to: "picker", kind: "payload", delay: 0.6 }],
        highlight: ["a", "b"],
      },
      takeaway: "선택기는 그대로, **엔진**만 바뀝니다",
      narration: "같은 파드 선택기가 vLLM 파드와 SGLang 파드 위에 놓일 수 있어서, 스택과 엔진은 따로 고르는 결정입니다.",
      mentions: ["파드 선택기", "vLLM", "SGLang"],
      textOnly: ["스택", "엔진"],
    },
    {
      label: "이식",
      title: "옮길 때는 풀 선언만 그대로 갑니다",
      subtitle: "위층은 공급자마다 다릅니다",
      diagram: {
        nodes: [REQ, PICKER("지표만 읽음", "muted"), A("엔진 vLLM", "muted"), B("엔진 SGLang", "muted"), POOL, ADAPTER],
        edges: [{ from: "pool", to: "adapter", dir: "none", dashed: true }],
        pulses: [{ from: "pool", to: "adapter", kind: "payload" }],
        highlight: ["pool", "adapter"],
      },
      takeaway: "**풀 선언**은 옮겨지고 **공급자 어댑터**는 새로 짭니다",
      narration: "다른 공급자로 옮길 때 풀 선언은 그대로 쓰지만, 인증과 용량 확보는 공급자 어댑터를 새로 짜야 합니다.",
      mentions: ["풀 선언", "공급자 어댑터"],
    },
  ],
};
