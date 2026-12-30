// 장면 1 overview, 장면 2 why-fragments, 장면 3 bin-packing-scoring, 장면 4 scale-in-order, 장면 5 limits
/**
 * 글 머리 큰 그림: gpu/gpu-fragmentation-bin-packing-and-scale-in. 11장(스케줄러·스토리지·노드) 흐름의 "스케줄러" 칸에서 갈라지는 곁가지 글이다.
 * 주인공 "GPU 파드"(GPU 8장 필요)는 장 층과 같은 자리(C0·R0)에 있다. 노드·GPU 수와 삭제 비용 값은 본문의 설명용 가정이다.
 */
import type { ShortExplainerSpec, ShortNode, ShortTone } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const N = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: ShortTone = "base"): ShortNode => ({ id, label, role, x: C[col], y: R[row], tone });
const REQ = (role: string) => N("req", "GPU 파드", role, 0, 0, "accent");
const CH = N("ch", "스케줄러", "11장의 칸", 1, 0, "muted");
const ZOOM = { path: ["2권 추론", "스케줄러", "GPU 조각"], origin: { x: 222, y: 25 } } as const;

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-gpu-frag",
  tag: "GPU 조각남",
  question: "빈 GPU를 왜 못 쓸까?",
  scenes: [
    {
      label: "Pending",
      title: "빈 GPU가 16장인데 8장 파드가 못 뜬다",
      subtitle: "1절 · 스케줄러 칸에서 갈라짐",
      diagram: {
        nodes: [REQ("8장 필요"), CH, N("me", "Pending", "빈 16장", 1, 1, "warn")],
        edges: [{ from: "req", to: "ch" }, { from: "ch", to: "me", label: "갈라짐", dashed: true }],
        zoom: ZOOM,
        highlight: ["me"],
      },
      takeaway: "**GPU 파드**가 빈 GPU를 두고도 **Pending**이다",
      narration: "11장의 스케줄러에서 GPU 파드 배치를 살펴본다. GPU 8장이 필요한 파드가 빈 GPU 16장을 두고도 Pending 상태에 머문다(설명용 가정).",
      mentions: ["스케줄러", "GPU 파드", "Pending"],
    },
    {
      label: "노드 단위",
      title: "파드는 노드 하나 안에 들어가야 한다",
      subtitle: "2절 · 합계가 아니라 노드",
      diagram: {
        nodes: [REQ("8장이 필요"), CH, N("four", "노드 4대", "4장씩 빔", 0, 1), N("one", "한 노드", "최대 4장", 1, 1, "warn")],
        edges: [{ from: "req", to: "four" }, { from: "four", to: "one" }],
        pulses: [{ from: "four", to: "one", kind: "request" }],
        zoom: ZOOM,
        highlight: ["one"],
      },
      takeaway: "합계 16장이 **4장씩** 흩어지면 8장은 못 들어간다",
      narration: "노드 4대가 4장씩 비어 있으면 합계는 16장이지만 한 노드가 줄 수 있는 것은 4장뿐이다. 덜 쓴 노드를 고르는 기본 점수가 파드를 이렇게 퍼뜨린다.",
      mentions: ["노드 4대", "한 노드"],
    },
    {
      label: "모으기",
      title: "점수를 뒤집으면 노드 두 대가 비워진다",
      subtitle: "3절 · 꽉 채워 넣기",
      diagram: {
        nodes: [REQ("빈 노드에 배치"), CH, N("four", "노드 4대", "2대에 모음", 0, 1), N("score", "점수 방향", "사용 중인 곳부터", 1, 1, "accent"), N("free", "빈 노드", "8장 통째", 0, 2, "store")],
        edges: [{ from: "score", to: "four" }, { from: "four", to: "free" }],
        pulses: [{ from: "four", to: "free", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["score", "free"],
      },
      takeaway: "**점수 방향**을 바꾸면 **빈 노드**가 남는다",
      narration: "GPU 2장씩 쓰는 파드 8개를 사용 중인 노드부터 채워 넣으면 두 대가 가득 차고 두 대가 빈다. 그 빈 노드에 GPU 파드가 들어간다. 노드 하나가 멈출 때 잃는 파드는 2개에서 4개로 늘어난다.",
      mentions: ["빈 노드", "GPU 파드"],
    },
    {
      label: "줄이기",
      title: "줄일 때 지우는 순서가 다시 조각을 만든다",
      subtitle: "4절 · 삭제 비용",
      diagram: {
        nodes: [REQ("빈 노드 필요"), CH, N("rule", "기본 순서", "찬 노드부터", 0, 1, "warn"), N("cost", "삭제 비용", "덜 찬 곳 먼저", 1, 1, "accent"), N("free", "빈 노드", "최대 8장", 1, 2, "store")],
        edges: [{ from: "rule", to: "cost" }, { from: "cost", to: "free" }],
        pulses: [{ from: "cost", to: "free", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["rule", "cost"],
      },
      takeaway: "**삭제 비용**을 매기면 덜 찬 노드가 먼저 빈다",
      narration: "복제본 8개에서 2개를 줄일 때 기본 순서는 복제본이 많은 노드부터 헐어 빈 GPU가 최대 6장에 그친다. 삭제 비용을 매기면 덜 찬 노드가 통째로 비어 8장이 된다(가정).",
      mentions: ["기본 순서", "삭제 비용"],
    },
    {
      label: "한계",
      title: "점수 설정이 풀지 못하는 일이 남는다",
      subtitle: "5절 · 해결하지 못하는 것",
      diagram: {
        nodes: [REQ("배치 제약"), CH, N("old", "기존 배치", "이미 흩어짐", 0, 1, "warn"), N("gang", "함께 시작", "별도 방식", 1, 1, "warn")],
        edges: [{ from: "req", to: "old" }, { from: "old", to: "gang", dir: "none", dashed: true }],
        zoom: ZOOM,
        highlight: ["old", "gang"],
      },
      takeaway: "**기존 배치**와 **함께 시작**하는 작업은 남는다",
      narration: "꽉 채우기는 앞으로 올 파드를 모을 뿐 기존 배치를 옮기지 않는다. 여러 파드가 함께 시작해야 하는 작업도 이 점수 설정만으로는 교착을 피하지 못한다.",
      mentions: ["기존 배치", "함께 시작"],
    },
  ],
};
