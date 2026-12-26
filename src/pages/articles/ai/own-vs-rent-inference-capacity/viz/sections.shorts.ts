import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** ai/own-vs-rent-inference-capacity의 절 머리 흐름 그림. 숫자는 해당 절 본문의 설명용 가정 값이다. */
const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });

/* 2절 two-rentals */
export const OVR_RENTALS: ShortExplainerSpec = {
  id: "ovr-rentals",
  tag: "2절 두 임대",
  question: "쉬는 시간은 누가 낼까?",
  scenes: [
    {
      label: "월 임대",
      title: "월 단위로 잡으면 쉬어도 청구된다",
      subtitle: "소유와 같은 식",
      diagram: { nodes: [N("lease", "월 임대", "$26,500", C[0], R[0], "accent"), N("idle", "쉬는 시간", "청구됨", C[1], R[0], "warn"), N("same", "소유", "쉬어도 지출", C[0], R[2], "muted")], edges: [{ from: "idle", to: "lease" }], highlight: ["idle"] },
      takeaway: "**월 임대**는 **쉬는 시간**도 청구한다",
      narration: "월 임대 $26,500는 쓰든 안 쓰든 청구된다. 소유처럼 쉬는 시간까지 돈이 나가니 60퍼센트 가동에서는 시간당 7.67달러가 된다.",
      mentions: ["월 임대", "쉬는 시간", "$26,500", "소유"],
    },
    {
      label: "필요 때",
      title: "필요할 때만 빌리면 단가가 그대로다",
      subtitle: "가동률과 무관",
      diagram: { nodes: [N("lease", "월 임대", "$7.67", C[0], R[0]), N("idle", "쉬는 시간", "청구됨", C[1], R[0], "warn"), N("od", "필요 때 임대", "$4.60", C[0], R[1], "accent")], edges: [{ from: "idle", to: "lease" }], highlight: ["od"] },
      takeaway: "**필요 때 임대**는 $4.60 그대로다",
      narration: "필요 때 임대는 쓴 시간만 청구하니 가동률이 60이든 40이든 시간당 4.60달러다. 기동 시간과 최소 청구가 붙으면 실효 단가는 올라간다.",
      mentions: ["필요 때 임대", "$4.60"],
    },
    {
      label: "만나는 점",
      title: "소유는 필요 때 임대와만 만난다",
      subtitle: "14,650 ÷ (4.60×720×8)",
      diagram: { nodes: [N("lease", "월 임대", "$7.67", C[0], R[0], "muted"), N("own", "산 GPU", "$14,650", C[1], R[1], "store"), N("od", "필요 때 임대", "$4.60", C[0], R[1]), N("be", "손익분기", "55.3%", C[0], R[2], "accent")], edges: [{ from: "od", to: "be" }, { from: "own", to: "be" }], pulses: [{ from: "own", to: "be", kind: "payload" }], highlight: ["be"] },
      takeaway: "**손익분기**는 55.3% 한 점이다",
      narration: "산 GPU의 월 $14,650를 필요 때 임대로 한 달 내내 빌린 값으로 나누면 손익분기 55.3퍼센트다. 월 임대와는 분자만 달라 만나는 점이 없다.",
      mentions: ["산 GPU", "필요 때 임대", "손익분기", "55.3%", "$14,650"],
    },
  ],
};

/* 6절 boundary */
export const OVR_BOUNDARY: ShortExplainerSpec = {
  id: "ovr-boundary",
  tag: "6절 결정",
  question: "무엇이 있어야 정할까?",
  scenes: [
    {
      label: "로그",
      title: "요청 로그에서 입력과 출력의 비를 잰다",
      subtitle: "서비스마다 다르다",
      diagram: { nodes: [N("log", "요청 로그", "실제 기록", C[0], R[0], "accent"), N("ratio", "입출력 비", "직접 잼", C[1], R[0]), N("price", "가격표", "줄마다 다름", C[0], R[2], "muted")], edges: [{ from: "log", to: "ratio" }], pulses: [{ from: "log", to: "ratio", kind: "payload" }] },
      takeaway: "**요청 로그**에서 **입출력 비**가 나온다",
      narration: "먼저 요청 로그를 받아 입출력 비를 잰다. 이 값이 없으면 외부 가격표의 여러 줄 가운데 어느 것이 청구서를 채울지 알 수 없다.",
      mentions: ["요청 로그", "입출력 비"],
    },
    {
      label: "목표",
      title: "지연 목표를 정하고 양쪽을 같은 자로 센다",
      subtitle: "요청당 총비용",
      diagram: { nodes: [N("log", "요청 로그", "실제 기록", C[0], R[0]), N("ratio", "입출력 비", "직접 잼", C[1], R[0]), N("slo", "지연 목표", "먼저 정함", C[0], R[1]), N("cost", "요청당 비용", "양쪽 계산", C[1], R[1], "store")], edges: [{ from: "ratio", to: "cost" }, { from: "slo", to: "cost" }], pulses: [{ from: "slo", to: "cost", kind: "request" }], highlight: ["slo", "cost"] },
      takeaway: "**지연 목표**를 둔 **요청당 비용**으로 견준다",
      narration: "지연 목표를 만족하는 구성에서 요청당 비용을 자체와 외부 양쪽에 대해 계산한다. 여기까지 해야 싸다 비싸다를 말할 수 있다.",
      mentions: ["지연 목표", "요청당 비용"],
    },
    {
      label: "남는 위험",
      title: "상각 전에 API 값이 떨어질 수 있다",
      subtitle: "단가만으로는 못 정한다",
      diagram: { nodes: [N("log", "요청 로그", "실제 기록", C[0], R[0]), N("ratio", "입출력 비", "직접 잼", C[1], R[0]), N("slo", "지연 목표", "먼저 정함", C[0], R[1]), N("cost", "요청당 비용", "양쪽 계산", C[1], R[1], "store"), N("risk", "값 하락", "계산이 바뀜", C[1], R[2], "warn"), N("why", "다른 이유", "데이터·모델", C[0], R[2])], edges: [{ from: "risk", to: "cost" }, { from: "why", to: "cost", dashed: true }], highlight: ["risk", "why"] },
      takeaway: "소유에는 **다른 이유**가 함께 있어야 한다",
      narration: "상각이 끝나기 전 값 하락이 오면 계산이 통째로 바뀐다. 그래서 소유는 데이터 주권이나 커스텀 모델 같은 다른 이유와 함께 선다.",
      mentions: ["값 하락", "다른 이유"],
    },
  ],
};
