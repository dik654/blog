// 장면 1 leaf-objective, 장면 2 split-gain, 장면 3 histogram, 장면 4 evidence
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/xgboost-tree-objective(4권 8장 8.2). 장 층의 "XGBoost" 칸(C1·R1)을 확대한 그림이다.
 * 주인공 ‘행별 통계’(분홍 원 점, C0·R0)는 이 글에서는 같은 표의 행들이 내는 g와 h다. G=−6, H=2, λ=1은 본문 값이고 γ=2는 가정이다.
 */
const ZOOM = { path: ["4권 만들기", "표 데이터", "XGBoost"], origin: { x: 66, y: 99 } } as const;
const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "art-xgb",
  tag: "8.2 XGBoost 목적",
  question: "어디서 나눌까?",
  scenes: [
    {
      label: "G와 H",
      title: "행의 g·h를 잎 안에서 더한다",
      subtitle: "잎 값 −G/(H+λ)",
      diagram: { nodes: [N("req", "행별 통계", "기울기 g·곡률 h", C[0], R[0], "accent"), N("leaf", "잎 값", "G=−6 H=2", C[1], R[1], "accent")], edges: [{ from: "req", to: "leaf" }], pulses: [{ from: "req", to: "leaf", kind: "payload" }], zoom: ZOOM, highlight: ["leaf"] },
      takeaway: "**행별 통계** g·h를 더해 **잎 값**을 구한다",
      narration: "각 행에서 구한 기울기와 곡률이 행별 통계다. 같은 잎 안에서 더한 값이 G=−6, H=2이고 λ=1이면 잎 값은 2다.",
      mentions: ["행별 통계", "잎 값"],
    },
    {
      label: "분할",
      title: "두 자식의 점수로 나눌지 정한다",
      subtitle: "비용 γ를 뺀다",
      diagram: { nodes: [N("req", "행별 통계", "기울기 g·곡률 h", C[0], R[0], "accent"), N("leaf", "잎 값", "G=−6 H=2", C[1], R[1]), N("gain", "분할 이득", "차이의 절반−γ", C[0], R[2], "accent")], edges: [{ from: "req", to: "leaf" }, { from: "req", to: "gain" }], pulses: [{ from: "req", to: "gain", kind: "payload" }], zoom: ZOOM, highlight: ["gain"] },
      takeaway: "**분할 이득**이 양수일 때만 잎을 나눈다",
      narration: "두 자식의 점수 합에서 부모 점수를 뺀다. 그 차이의 절반에서 구조 비용 γ를 빼면 분할 이득이다. 이득이 0 이하인 경계는 버린다.",
      mentions: ["분할 이득"],
    },
    {
      label: "구간",
      title: "값을 몇 개의 구간으로 접어 훑는다",
      subtitle: "행 8개를 구간 4개로",
      diagram: { nodes: [N("req", "행별 통계", "기울기 g·곡률 h", C[0], R[0], "accent"), N("leaf", "잎 값", "G=−6 H=2", C[1], R[1], "muted"), N("gain", "분할 이득", "경계 3곳", C[0], R[2]), N("hist", "히스토그램", "구간별 G·H", C[1], R[2], "accent")], edges: [{ from: "hist", to: "gain" }, { from: "req", to: "gain" }], pulses: [{ from: "hist", to: "gain", kind: "payload" }], zoom: ZOOM, highlight: ["hist"] },
      takeaway: "**히스토그램**이 시험할 경계 수를 줄인다",
      narration: "고유값마다 시험하지 않고 구간 사이만 본다. 히스토그램은 구간별 G·H를 누적해 경계 3곳의 이득을 잇달아 낸다.",
      mentions: ["히스토그램"],
    },
    {
      label: "설정",
      title: "깊이·구간 수·장치는 서로 다른 것을 바꾼다",
      subtitle: "근거는 논문 조건 안",
      diagram: { nodes: [N("req", "행별 통계", "기울기 g·곡률 h", C[0], R[0], "muted"), N("leaf", "잎 값", "G=−6 H=2", C[1], R[1], "muted"), N("gain", "분할 이득", "경계 3곳", C[0], R[2], "muted"), N("hist", "히스토그램", "구간별 G·H", C[1], R[2], "muted"), N("knob", "설정 셋", "깊이·bin·장치", C[1], R[0], "accent")], zoom: ZOOM, highlight: ["knob"] },
      takeaway: "**설정 셋**은 크기·해상도·경로를 따로 바꾼다",
      narration: "max_depth는 모델의 크기, max_bin은 후보 해상도, device는 실행 경로다. 설정 셋을 같은 숫자로만 보고 섞지 않는다.",
      mentions: ["설정 셋"],
    },
  ],
};
