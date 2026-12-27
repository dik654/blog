// 장면 1 problem, 장면 2 bundling, 장면 3 leaf-growth, 장면 4 evidence
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/lightgbm-efficient-trees(4권 8장 8.3). 장 층의 "LightGBM" 칸(C0·R1)을 확대한 그림이다.
 * 주인공 ‘요청 하나’(분홍 원 점, C0·R0)는 행 10,000개의 통계다. 숫자는 모두 글의 예다.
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
      diagram: { nodes: [N("req", "요청 하나", "행 10,000개", C[0], R[0], "accent"), N("goss", "GOSS", "3,000개 행", C[1], R[1], "accent")], edges: [{ from: "req", to: "goss" }], pulses: [{ from: "req", to: "goss", kind: "payload" }], zoom: ZOOM, highlight: ["goss"] },
      takeaway: "**요청 하나**의 행을 **GOSS**가 3,000개로 줄인다",
      narration: "요청 하나는 행 10,000개의 통계다. GOSS는 기울기가 큰 2,000개를 남기고 나머지에서 1,000개를 뽑아 3,000개만 훑는다.",
      mentions: ["요청 하나", "GOSS"],
    },
    {
      label: "열",
      title: "함께 켜지지 않는 열을 한 줄에 묶는다",
      subtitle: "6열→2열",
      diagram: { nodes: [N("req", "요청 하나", "행 10,000개", C[0], R[0], "accent"), N("goss", "GOSS", "3,000개 행", C[1], R[1]), N("efb", "EFB", "6열→2열", C[0], R[2], "accent")], edges: [{ from: "req", to: "goss" }, { from: "req", to: "efb" }], pulses: [{ from: "req", to: "efb", kind: "payload" }], zoom: ZOOM, highlight: ["efb"] },
      takeaway: "**EFB**는 열을 서로 다른 구간에 실어 줄인다",
      narration: "희소 열 여섯 개가 같은 행에서 동시에 켜지지 않는다면 EFB가 구간을 나눠 두 열에 담는다.",
      mentions: ["EFB"],
    },
    {
      label: "잎",
      title: "이득이 가장 큰 잎 하나만 키운다",
      subtitle: "gain [3, 7, 5]",
      diagram: { nodes: [N("req", "요청 하나", "행 10,000개", C[0], R[0], "accent"), N("goss", "GOSS", "3,000개 행", C[1], R[1]), N("efb", "EFB", "6열→2열", C[0], R[2]), N("leaf", "잎 고르기", "gain 7만", C[1], R[2], "accent")], edges: [{ from: "efb", to: "leaf" }], pulses: [{ from: "efb", to: "leaf", kind: "payload" }], zoom: ZOOM, highlight: ["leaf"] },
      takeaway: "**잎 고르기**는 다음 분할 위치를 바꾼다",
      narration: "잎 고르기는 예상 gain 3·7·5 가운데 7인 잎만 다음에 나눈다. 같은 깊이를 모두 키우지 않는다.",
      mentions: ["잎 고르기"],
    },
    {
      label: "점검",
      title: "세 절약은 실패하는 자리도 다르다",
      subtitle: "따로 잰다",
      diagram: { nodes: [N("req", "요청 하나", "행 10,000개", C[0], R[0], "muted"), N("goss", "GOSS", "분산", C[1], R[1]), N("efb", "EFB", "충돌", C[0], R[2]), N("leaf", "잎 고르기", "깊이", C[1], R[2]), N("check", "따로 점검", "한 숫자 아님", C[0], R[3], "accent")], edges: [{ from: "efb", to: "check" }], pulses: [{ from: "efb", to: "check", kind: "request" }], zoom: ZOOM, highlight: ["check"] },
      takeaway: "**따로 점검**해야 빨라진 이유를 안다",
      narration: "GOSS의 분산, EFB의 충돌, 잎 고르기의 깊이를 따로 점검한다. 논문의 비교는 그 조건 안의 결과다.",
      mentions: ["따로 점검", "GOSS", "EFB", "잎 고르기"],
    },
  ],
};
