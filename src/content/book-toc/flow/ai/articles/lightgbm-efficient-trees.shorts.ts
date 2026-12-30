// 장면 1 problem, 장면 2 bundling, 장면 3 leaf-growth, 장면 4 evidence
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/lightgbm-efficient-trees(4권 8장 8.3). 장 층의 "LightGBM" 칸(C0·R1)을 확대한 그림이다.
 * 주인공 ‘학습 표’(분홍 원 점, C0·R0)는 행 10,000개의 통계다. 숫자는 모두 글의 예다.
 */
const ZOOM = { path: ["4권 만들기", "표 데이터", "LightGBM"], origin: { x: 66, y: 173 } } as const;
const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "art-lgbm",
  tag: "8.3 LightGBM",
  question: "분할을 싸게 찾으려면?",
  scenes: [
    {
      label: "행",
      title: "큰 기울기는 남기고 일부만 뽑는다",
      subtitle: "10,000→3,000행",
      diagram: { nodes: [N("req", "학습 표", "행 10,000개", C[0], R[0], "accent"), N("goss", "GOSS", "3,000개 행", C[1], R[1], "accent")], edges: [{ from: "req", to: "goss" }], pulses: [{ from: "req", to: "goss", kind: "payload" }], zoom: ZOOM, highlight: ["goss"] },
      takeaway: "**GOSS**는 **학습 표**에서 3,000개 행을 고른다",
      narration: "학습 표에는 행 10,000개가 있다. GOSS는 기울기가 큰 2,000개를 남기고 나머지에서 1,000개를 뽑아 3,000개만 훑는다.",
      mentions: ["학습 표", "GOSS"],
    },
    {
      label: "열",
      title: "함께 켜지지 않는 열을 묶는다",
      subtitle: "6열→2열",
      diagram: { nodes: [N("req", "학습 표", "행 10,000개", C[0], R[0], "accent"), N("goss", "GOSS", "3,000개 행", C[1], R[1]), N("efb", "EFB", "6열→2열", C[0], R[2], "accent")], edges: [{ from: "req", to: "goss" }, { from: "req", to: "efb" }], pulses: [{ from: "req", to: "efb", kind: "payload" }], zoom: ZOOM, highlight: ["efb"] },
      takeaway: "**EFB**는 열마다 다른 번호를 쓴다",
      narration: "희소한 열 여섯 개를 세 개씩 묶는다. 한 묶음 안에서 여러 열이 같은 행에 함께 켜지지 않으면 EFB로 여섯 열을 두 열에 담는다.",
      mentions: ["EFB"],
    },
    {
      label: "잎",
      title: "예상 이득이 가장 큰 잎부터 나눈다",
      subtitle: "예상 이득 [3, 7, 5]",
      diagram: { nodes: [N("req", "학습 표", "행 10,000개", C[0], R[0], "accent"), N("goss", "GOSS", "3,000개 행", C[1], R[1]), N("efb", "EFB", "6열→2열", C[0], R[2]), N("leaf", "분할할 잎", "최대 이득 7", C[1], R[2], "accent")], edges: [{ from: "efb", to: "leaf" }], pulses: [{ from: "efb", to: "leaf", kind: "payload" }], zoom: ZOOM, highlight: ["leaf"] },
      takeaway: "**분할할 잎** 하나를 골라 트리를 키운다",
      narration: "세 잎의 예상 이득은 3·7·5다. 두 번째 잎을 나누면 손실이 7만큼 줄어들 것으로 예상하므로 이 잎부터 나눈다.",
      mentions: ["분할할 잎"],
    },
    {
      label: "점검",
      title: "행과 열, 잎을 따로 점검한다",
      subtitle: "분산·충돌·깊이",
      diagram: { nodes: [N("req", "학습 표", "행 10,000개", C[0], R[0], "muted"), N("goss", "GOSS", "분산", C[1], R[1]), N("efb", "EFB", "충돌", C[0], R[2]), N("leaf", "분할할 잎", "깊이", C[1], R[2]), N("check", "따로 점검", "세 가지 지표", C[0], R[3], "accent")], edges: [{ from: "efb", to: "check" }], pulses: [{ from: "efb", to: "check", kind: "request" }], zoom: ZOOM, highlight: ["check"] },
      takeaway: "세 방법의 영향을 **따로 점검**한다",
      narration: "GOSS 추정값의 분산과 EFB로 묶은 열의 충돌을 확인한다. 분할할 잎을 고르다 한쪽 가지만 깊어졌는지도 살핀다. 논문의 결과는 당시 실험 조건에서 나온 값이다.",
      mentions: ["따로 점검", "GOSS", "EFB", "분할할 잎"],
    },
  ],
};
