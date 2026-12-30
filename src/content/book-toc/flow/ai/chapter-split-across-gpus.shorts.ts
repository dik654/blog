import type { ShortExplainerSpec, ShortScene, ShortNode } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";
import { withBranches } from "./chapter-branches.ts";

/**
 * 장 층(2권 2부 5장 여러 GPU로 나눈다) 흐름. 부 층 5장 장면(C1·R0)의 확대다: zoom.origin이 그 상자 가운데(222, 25)이고 경로가 "2권 추론 › GPU 여러 장 › 나누기"이다.
 * 장면 i ↔ 본문 절: 5.1 tensor-and-pipeline-parallel-inference, 5.2 parallelism-strategy-and-placement (맨 앞 장면은 도입, target null).
 * 숫자는 해당 절 글의 계산 예시 값이다.
 * 무대 틀: 요청 하나는 위 층과 같은 자리(C0·R0)와 같은 분홍 원 점이다.
 */
const ZOOM = { path: ["2권 추론", "GPU 여러 장", "나누기"], origin: { x: 222, y: 25 } } as const;
const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });
const REQ = (role: string, label = "요청 하나", tone: ShortNode["tone"] = "accent"): ShortNode => N("req", label, role, C[0], R[0], tone);
const AXIS = (role: string, tone: ShortNode["tone"]): ShortNode => N("axis", "나누는 축", role, C[1], R[0], tone);
const PLACE = (role: string, tone: ShortNode["tone"]): ShortNode => N("place", "배치 고르기", role, C[1], R[1], tone);

export const SPLIT_ACROSS_GPUS_FLOW_SHORT: ShortExplainerSpec = {
  id: "flow-split-gpus",
  tag: "5장 나누기",
  question: "모델을 어떻게 나눌까?",
  scenes: ([
    {
      label: "도착",
      title: "140 GB 모델은 80 GB GPU 한 장에 안 들어간다",
      subtitle: "장의 흐름: 축, 그다음 배치",
      diagram: { nodes: [REQ("70B 모델 앞"), AXIS("무엇을 자르나", "muted"), PLACE("어느 GPU에", "muted")], zoom: ZOOM, highlight: ["req"] },
      takeaway: "**요청 하나**는 여러 GPU에 나뉜 모델을 지나야 한다",
      narration: "70B 모델을 FP16으로 올리면 weight가 140 GB라서 80 GB GPU 한 장에 담기지 않는다. 요청 하나가 답을 받으려면 먼저 나누는 축을 알고, 그다음 배치 고르기로 GPU를 정해야 한다.",
      mentions: ["요청 하나", "나누는 축", "배치 고르기"],
    },
    {
      label: "축",
      title: "어느 차원을 자르느냐가 통신을 정한다",
      subtitle: "5.1절 · 네 가지 parallel 축",
      diagram: {
        nodes: [REQ("토큰 2048개"), AXIS("TP·PP·DP·CP", "accent"), PLACE("어느 GPU에", "muted"), N("send", "TP 8 통신", "GPU당 59 MB", C[0], R[1], "store")],
        edges: [{ from: "req", to: "axis" }, { from: "axis", to: "send" }],
        pulses: [{ from: "axis", to: "send", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["axis", "send"],
      },
      takeaway: "**TP 8 통신**은 layer 하나에서 두 번 일어난다",
      narration: "나누는 축은 넷이고 보내는 것이 서로 다르다. hidden 8192인 layer를 TP 8로 자르면 토큰 2048개의 입력에서 all-reduce 한 번마다 GPU당 59 MB가 나간다. 이 TP 8 통신은 layer마다 두 번이고, DP는 forward 중에 아무것도 보내지 않는다.",
      mentions: ["나누는 축", "TP 8 통신", "토큰 2048개"],
    },
    {
      label: "배치",
      title: "70B 모델을 노드 두 대에 놓은 예에서 토큰당 11 ms가 6.3 ms로 준다",
      subtitle: "5.2절 · Parallelism 전략과 placement",
      diagram: {
        nodes: [REQ("batch 64 decode", "추론 배치"), AXIS("TP·PP·DP·CP", "muted"), PLACE("TP 8 × DP 2", "accent"), N("send", "TP 8 통신", "node 안에 둠", C[0], R[1], "muted"), N("tpot", "토큰 시간", "11 → 6.3 ms", C[0], R[2], "store")],
        edges: [{ from: "req", to: "place" }, { from: "axis", to: "place" }, { from: "place", to: "send" }, { from: "send", to: "tpot" }],
        pulses: [{ from: "req", to: "place", kind: "request" }, { from: "send", to: "tpot", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["place", "tpot"],
      },
      takeaway: "**배치 고르기**가 토큰 시간을 11 ms에서 6.3 ms로 줄인다",
      narration: "GPU 8장씩을 갖춘 노드 두 대에서 70B 모델로 답을 생성한다. 배치 크기는 64로 가정한다. TP 16은 통신이 노드 경계를 넘어 토큰 시간이 11 ms다. TP 8을 노드 안에 두면 PP 2와 DP 2 모두 약 6.3 ms가 걸린다. 이 모델은 한 노드에 들어가므로 복제본 두 개가 요청을 나눠 맡는 DP 2를 택한다.",
      mentions: ["배치 고르기", "토큰 시간", "TP 8"],
    },
  ] satisfies ShortScene[]).map(withBranches("split-across-gpus")),
};
