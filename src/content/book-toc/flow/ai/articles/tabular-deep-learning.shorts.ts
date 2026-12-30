// 장면 1 overview, 장면 2 tabnet, 장면 3 ft-transformer, 장면 4 when-dl-wins
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/tabular-deep-learning(4권 8장 8.4). 장 층의 "표 딥러닝" 칸(C0·R2)을 확대한 그림이다.
 * 주인공 ‘고객 기록’(분홍 원 점, C0·R0)은 은행 고객 한 줄(나이 42세, 서울, 결제액 37만 원)이다.
 */
const ZOOM = { path: ["4권 만들기", "표 데이터", "표 딥러닝"], origin: { x: 66, y: 247 } } as const;
const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "art-tabdl",
  tag: "8.4 표 딥러닝",
  question: "표 한 줄을 어떻게 읽나?",
  scenes: [
    {
      label: "표 한 줄",
      title: "뜻과 단위가 다른 값을 벡터로 바꾼다",
      subtitle: "42세, 서울, 37만 원",
      diagram: { nodes: [N("req", "고객 기록", "고객 한 줄", C[0], R[0], "accent"), N("vec", "행 표현", "학습하는 벡터", C[1], R[1], "accent")], edges: [{ from: "req", to: "vec" }], pulses: [{ from: "req", to: "vec", kind: "payload" }], zoom: ZOOM, highlight: ["vec"] },
      takeaway: "**고객 기록** 한 줄을 벡터로 바꿔 **행 표현**을 만든다",
      narration: "표 한 줄에 은행 고객 기록이 담겨 있다. 표에는 공통 이웃 구조가 없어, 열의 뜻을 지키며 관계를 찾는 행 표현이 필요하다.",
      mentions: ["고객 기록", "행 표현"],
    },
    {
      label: "TabNet",
      title: "step마다 읽을 열을 새로 고른다",
      subtitle: "row별 sparse mask",
      diagram: { nodes: [N("req", "고객 기록", "고객 한 줄", C[0], R[0], "accent"), N("vec", "행 표현", "학습하는 벡터", C[1], R[1]), N("tab", "TabNet", "열을 골라 읽음", C[0], R[2], "accent")], edges: [{ from: "req", to: "tab" }, { from: "tab", to: "vec" }], pulses: [{ from: "tab", to: "vec", kind: "payload" }], zoom: ZOOM, highlight: ["tab"] },
      takeaway: "**TabNet**은 고른 열만 여러 번 읽는다",
      narration: "TabNet은 row마다 sparse mask를 만들어 step마다 읽을 열을 고른다. 이 mask는 원인을 말해 주지 않는다.",
      mentions: ["TabNet"],
    },
    {
      label: "FT",
      title: "열마다 token을 만들어 서로 읽게 한다",
      subtitle: "20열이면 21×d",
      diagram: { nodes: [N("req", "고객 기록", "고객 한 줄", C[0], R[0], "accent"), N("vec", "행 표현", "[CLS] 벡터", C[1], R[1]), N("tab", "TabNet", "열을 골라 읽음", C[0], R[2], "muted"), N("ft", "FT 토큰", "열끼리 attention", C[1], R[2], "accent")], edges: [{ from: "ft", to: "vec" }], pulses: [{ from: "ft", to: "vec", kind: "payload" }], zoom: ZOOM, highlight: ["ft"] },
      takeaway: "**FT 토큰**은 열끼리 attention으로 섞인다",
      narration: "FT-Transformer는 열마다 값과 이름을 FT 토큰 하나에 담아 attention을 걸고, [CLS] 벡터를 행 요약으로 쓴다. 열이 늘면 점수 행렬이 제곱으로 커진다.",
      mentions: ["FT 토큰"],
    },
    {
      label: "선택",
      title: "강한 기준선과 같은 조건에서 고른다",
      subtitle: "행 수만으로는 못 정한다",
      diagram: { nodes: [N("req", "고객 기록", "고객 한 줄", C[0], R[0], "muted"), N("vec", "행 표현", "학습하는 벡터", C[1], R[1], "muted"), N("tab", "TabNet", "후보", C[0], R[2]), N("ft", "FT 토큰", "후보", C[1], R[2]), N("gbdt", "강한 기준선", "부스팅", C[0], R[3], "accent")], edges: [{ from: "gbdt", to: "tab", dashed: true, dir: "none" }], zoom: ZOOM, highlight: ["gbdt"] },
      takeaway: "**강한 기준선**을 넘을 때만 복잡해질 이유가 있다",
      narration: "row 수 경계로 고르지 않는다. 같은 분할과 탐색 예산의 강한 기준선과 비교하고, 오류 상관과 지연·메모리까지 본다.",
      mentions: ["강한 기준선"],
    },
  ],
};
