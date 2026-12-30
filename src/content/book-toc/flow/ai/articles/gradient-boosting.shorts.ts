// 장면 1 overview, 장면 2 functional-gradient, 장면 3 shrinkage, 장면 4 comparison
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/gradient-boosting(4권 8장 8.1). 장 층의 "부스팅" 칸(C1·R0)을 확대한 그림이다.
 * 주인공 ‘집값 예측’(분홍 원 점, C0·R0)은 55㎡ 집의 예측이다. 숫자는 모두 글에 있는 값(글의 가정)이다.
 */
const ZOOM = { path: ["4권 만들기", "표 데이터", "부스팅"], origin: { x: 222, y: 25 } } as const;
const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });
const P = (role: string) => N("req", "집값 예측", role, C[0], R[0], "accent");

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "art-gbm",
  tag: "8.1 경사 부스팅",
  question: "틀린 만큼 어떻게 더하나?",
  scenes: [
    {
      label: "4억→4.48억",
      title: "55㎡ 집의 예측에 새 나무를 더한다",
      subtitle: "잎 하나의 값만 쓴다",
      diagram: { nodes: [P("55㎡ 집 4억"), N("tree", "새 트리", "잎에서 2.4억", C[1], R[1], "accent")], edges: [{ from: "tree", to: "req" }], pulses: [{ from: "tree", to: "req", kind: "payload" }], zoom: ZOOM, highlight: ["tree"] },
      takeaway: "**새 트리**의 잎에서 얻은 값으로 **집값 예측**을 고친다",
      narration: "현재 집값 예측이 4억인 55㎡ 집을 보자. 새 트리는 이 집이 들어간 잎에서 2.4억 원을 내고, 그 일부만 더해 4.48억으로 고친다.",
      mentions: ["집값 예측", "새 트리"],
    },
    {
      label: "방향",
      title: "트리가 예측을 고칠 방향을 배운다",
      subtitle: "의사 잔차는 7−4=3",
      diagram: { nodes: [P("55㎡ 집 4억"), N("tree", "새 트리", "3을 2.4로", C[1], R[1]), N("dir", "고칠 방향", "7−4=3", C[1], R[2], "accent")], edges: [{ from: "dir", to: "tree" }], pulses: [{ from: "dir", to: "tree", kind: "payload" }], zoom: ZOOM, highlight: ["dir"] },
      takeaway: "**새 트리**는 **고칠 방향** 3을 2.4로 근사한다",
      narration: "제곱 오차의 절반을 손실로 쓰면 실제 집값에서 예측값을 뺀 값이 고칠 방향이다. 이 집의 의사 잔차는 3이고, 새 트리는 이 값을 2.4로 근사한다.",
      mentions: ["고칠 방향", "새 트리"],
    },
    {
      label: "학습률",
      title: "학습률과 트리 수를 함께 정한다",
      subtitle: "학습률 η와 반복 횟수",
      diagram: { nodes: [P("4.48억"), N("tree", "새 트리", "2.4", C[1], R[1]), N("dir", "고칠 방향", "3", C[1], R[2], "muted"), N("rate", "학습률", "0.2×2.4", C[0], R[1], "accent")], edges: [{ from: "tree", to: "rate" }, { from: "rate", to: "req" }], pulses: [{ from: "rate", to: "req", kind: "payload" }], zoom: ZOOM, highlight: ["rate"] },
      takeaway: "**학습률**이 작으면 보통 트리가 더 필요하다",
      narration: "새 트리가 낸 2.4억 원에 학습률 0.2를 곱해 0.48억 원을 더한다. 학습률이 작으면 대개 트리를 더 많이 써야 한다. 검증 결과를 보고 멈출 때를 정한다.",
      mentions: ["학습률"],
    },
    {
      label: "비교",
      title: "같은 데이터와 예산으로 비교한다",
      subtitle: "탐색 횟수와 장비",
      diagram: { nodes: [P("4.48억"), N("tree", "새 트리", "2.4", C[1], R[1], "muted"), N("dir", "고칠 방향", "3", C[1], R[2], "muted"), N("rate", "학습률", "0.2", C[0], R[1], "muted"), N("fair", "비교 조건", "같은 예산", C[0], R[2], "accent")], edges: [{ from: "rate", to: "fair" }], pulses: [{ from: "rate", to: "fair", kind: "request" }], zoom: ZOOM, highlight: ["fair"] },
      takeaway: "탐색 예산과 장비도 **비교 조건**에 넣는다",
      narration: "XGBoost·LightGBM·CatBoost는 트리를 키우는 방식과 기본 설정이 다르다. 세 구현을 비교할 때는 같은 데이터를 쓰고 설정 탐색과 장비에 쓸 예산을 맞춘다.",
      mentions: ["비교 조건"],
    },
  ],
};
