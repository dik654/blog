import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

// 장면 1 problem, 장면 2 gateway-unified-api, 장면 3 routing-policy-taxonomy, 장면 4 model-cascade, 장면 5 fallback-model
/**
 * 글 머리 큰 그림: ai/llm-gateway-and-model-routing (4권 13장 13.1).
 * 질문 하나: 이 호출을 어느 model에 보낼까?
 * 구체물: 요청 하나(글의 확신도 0.42, 기준 0.70, timeout 뒤 fallback). 장 그림과 같은 분홍 원·C0·R0이다.
 * 장 그림의 칸 "게이트웨이"(C1·R0)를 확대한 것이라 zoom.origin이 그 칸 가운데(222, 25)다.
 */
const ZOOM = { path: ["4권 만들기", "호출 운영", "게이트웨이"], origin: { x: 222, y: 25 } } as const;
const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });
const REQ = (role: string): ShortNode => N("req", "요청 하나", role, C[0], R[0], "accent");
const D = (d: ShortDiagram): ShortDiagram => ({ ...d, zoom: ZOOM });

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "art-llm-gateway",
  tag: "13.1 게이트웨이",
  question: "어느 model로 보낼까?",
  scenes: [
    {
      label: "한 요청",
      title: "0.42는 버리고 timeout 뒤에 답을 받는다",
      subtitle: "넘어가는 까닭이 둘이다",
      diagram: D({
        nodes: [REQ("확신도 0.42"), N("up", "상위 model", "timeout", C[1], R[0], "warn"), N("alt", "대체 경로", "답을 돌려줌", C[1], R[1], "accent")],
        edges: [{ from: "req", to: "up" }, { from: "up", to: "alt" }],
        pulses: [{ from: "up", to: "alt", kind: "request" }],
        highlight: ["up", "alt"],
      }),
      takeaway: "**상위 model** 다음에 **대체 경로**가 답한다",
      narration: "요청 하나의 첫 답은 확신도 0.42로 기준 0.70에 못 미쳐 상위 model로 간다. 상위 model이 timeout되면 대체 경로가 답한다. 두 전환의 신호는 다르다.",
      mentions: ["요청 하나", "상위 model", "대체 경로"],
    },
    {
      label: "한 창구",
      title: "제각각인 API를 하나의 호출로 감춘다",
      subtitle: "통일은 고르는 규칙이 아니다",
      diagram: D({
        nodes: [REQ("같은 형식"), N("gw", "gateway", "하나의 호출", C[0], R[1], "accent"), N("p", "provider들", "API가 다름", C[1], R[1])],
        edges: [{ from: "req", to: "gw" }, { from: "gw", to: "p" }],
        pulses: [{ from: "req", to: "gw", kind: "request" }],
        highlight: ["gw", "p"],
      }),
      takeaway: "**gateway**는 형식을 맞출 뿐 고르지 않는다",
      narration: "애플리케이션은 gateway에 같은 형식으로 요청 하나를 보내고, gateway가 provider들의 서로 다른 API로 바꿔 부른다. 무엇을 고를지는 따로 정해야 한다.",
      mentions: ["gateway", "provider들", "요청 하나"],
    },
    {
      label: "고르기",
      title: "조직 규칙과 능력으로 먼저 거른다",
      subtitle: "남은 후보를 비용·부하로 잰다",
      diagram: D({
        nodes: [REQ("EU·128K"), N("gw", "gateway", "하나의 호출", C[0], R[1]), N("flt", "거르기", "규칙·능력", C[0], R[2], "accent"), N("rank", "순위", "비용·부하", C[1], R[2], "accent")],
        edges: [{ from: "req", to: "gw" }, { from: "gw", to: "flt" }, { from: "flt", to: "rank" }],
        pulses: [{ from: "flt", to: "rank", kind: "request" }],
        highlight: ["flt", "rank"],
      }),
      takeaway: "**거르기** 다음에 **순위**를 매긴다",
      narration: "요청 하나가 EU 고객의 것이고 128K context가 필요하면 조직 규칙과 능력으로 거르기를 먼저 한다. 남은 후보의 순위는 비용과 대기열로 정한다.",
      mentions: ["거르기", "순위", "요청 하나"],
    },
    {
      label: "cascade",
      title: "확신이 낮을 때만 비싼 model로 간다",
      subtitle: "넘어가면 두 번 낸다",
      diagram: D({
        nodes: [REQ("확신도 0.42"), N("gw", "gateway", "하나의 호출", C[0], R[1]), N("lo", "싼 model", "비용 1", C[0], R[2]), N("hi", "상위 model", "비용 10", C[1], R[2], "accent")],
        edges: [{ from: "req", to: "gw" }, { from: "gw", to: "lo" }, { from: "lo", to: "hi", label: "낮음" }],
        pulses: [{ from: "lo", to: "hi", kind: "request" }],
        highlight: ["lo", "hi"],
      }),
      takeaway: "**싼 model**이 먼저, 낮으면 **상위 model**",
      narration: "cascade에서는 싼 model의 답을 확신도로 채점해 기준보다 낮을 때만 상위 model을 부른다. 넘어간 요청 하나는 두 호출 비용을 모두 낸다.",
      mentions: ["싼 model", "상위 model", "요청 하나"],
    },
    {
      label: "fallback",
      title: "실패 신호가 나야 다른 provider로 간다",
      subtitle: "timeout·rate limit·5xx",
      diagram: D({
        nodes: [REQ("실패 발생"), N("gw", "gateway", "하나의 호출", C[0], R[1]), N("lo", "싼 model", "비용 1", C[0], R[2]), N("hi", "상위 model", "timeout", C[1], R[2], "warn"), N("alt", "대체 provider", "같은 요청", C[1], R[3], "accent")],
        edges: [{ from: "req", to: "gw" }, { from: "gw", to: "lo" }, { from: "lo", to: "hi" }, { from: "hi", to: "alt" }],
        pulses: [{ from: "hi", to: "alt", kind: "request" }],
        highlight: ["alt"],
      }),
      takeaway: "**대체 provider**는 실패에만 반응한다",
      narration: "확신도가 낮다고 fallback이 켜지지는 않는다. timeout 같은 실행 실패가 났을 때 같은 요청을 대체 provider에 다시 보낸다.",
      mentions: ["대체 provider"],
    },
  ],
};
