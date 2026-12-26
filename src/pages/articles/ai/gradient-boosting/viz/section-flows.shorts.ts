import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * ai/gradient-boosting의 절 머리 흐름 그림. 절 안의 기존 그림이 절 전체를 보이지 않는 절에만 둔다.
 * 구체물은 글 머리 그림과 같은 요청 하나(55㎡ 집의 예측)다. 숫자는 해당 절 본문의 값이다.
 */
const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });
const P = (role: string): ShortNode => N("req", "요청 하나", role, C[0], R[0], "accent");

/* 1절 functional-gradient */
export const GB_DIRECTION: ShortExplainerSpec = {
  id: "gb-direction",
  tag: "1절 고칠 방향",
  question: "무엇을 배우나?",
  scenes: [
    {
      label: "지금",
      title: "현재 4억, 목표 7억",
      subtitle: "55㎡ 집 한 채",
      diagram: { nodes: [P("지금 4억"), N("goal", "목표", "7억", C[1], R[1])] },
      takeaway: "**요청 하나**의 **목표**는 7억이다",
      narration: "요청 하나는 55㎡ 집의 예측이다. 지금 점수는 4억이고 목표는 7억이다.",
      mentions: ["요청 하나", "목표"],
    },
    {
      label: "방향",
      title: "손실이 줄어드는 쪽을 sample마다 잰다",
      subtitle: "제곱 손실에서는 7−4=3",
      diagram: { nodes: [P("지금 4억"), N("goal", "목표", "7억", C[1], R[1]), N("dir", "고칠 방향", "7−4=3", C[0], R[1], "accent")], edges: [{ from: "goal", to: "dir" }], pulses: [{ from: "goal", to: "dir", kind: "payload" }], highlight: ["dir"] },
      takeaway: "**고칠 방향**은 손실 기울기의 부호를 뒤집은 값이다",
      narration: "고칠 방향은 손실이 커지는 쪽의 반대다. 제곱 손실에서는 목표와 현재 점수의 차이 3이 된다.",
      mentions: ["고칠 방향"],
    },
    {
      label: "근사",
      title: "새 나무가 그 방향을 2.4로 흉내 낸다",
      subtitle: "다 맞히지 못해도 된다",
      diagram: { nodes: [P("지금 4억"), N("goal", "목표", "7억", C[1], R[1]), N("dir", "고칠 방향", "7−4=3", C[0], R[1]), N("tree", "새 트리", "2.4를 낸다", C[0], R[2], "accent")], edges: [{ from: "dir", to: "tree" }], pulses: [{ from: "dir", to: "tree", kind: "payload" }], highlight: ["tree"] },
      takeaway: "**새 트리**는 방향을 **근사**할 뿐이다",
      narration: "새 트리는 방향 3을 2.4로 근사한다. 잎 상수 몇 개로 gradient를 완벽히 표현한다는 보장은 없다.",
      mentions: ["새 트리"],
      textOnly: ["근사"],
    },
    {
      label: "더하기",
      title: "0.2를 곱해 기존 함수에 더한다",
      subtitle: "4+0.2×2.4=4.48",
      diagram: { nodes: [P("4.48억"), N("goal", "목표", "7억", C[1], R[1]), N("dir", "고칠 방향", "7−4=3", C[0], R[1]), N("tree", "새 트리", "2.4를 낸다", C[0], R[2]), N("rate", "학습률", "0.2를 곱함", C[1], R[2], "accent")], edges: [{ from: "tree", to: "rate" }], pulses: [{ from: "tree", to: "rate", kind: "payload" }], highlight: ["rate"] },
      takeaway: "**학습률**만큼만 더해 **요청 하나**가 4.48억이 된다",
      narration: "학습률 0.2를 곱한 0.48만 더한다. 요청 하나의 예측은 4.48억으로 바뀌고, 다음 round는 여기서 다시 방향을 잰다.",
      mentions: ["학습률", "요청 하나"],
    },
  ],
};

/* 3절 comparison */
export const GB_COMPARISON: ShortExplainerSpec = {
  id: "gb-compare",
  tag: "3절 공정 비교",
  question: "무엇을 같게 두나?",
  scenes: [
    {
      label: "데이터",
      title: "같은 분할과 같은 특성 파일에서 시작한다",
      subtitle: "시간 순서로 나눈다",
      diagram: { nodes: [N("lib", "세 구현", "XGB·LGBM·Cat", C[0], R[0], "accent"), N("data", "같은 데이터", "시간 분할", C[1], R[0]), N("file", "특성 파일", "같은 한 벌", C[0], R[1])], edges: [{ from: "data", to: "lib" }, { from: "file", to: "lib" }] },
      takeaway: "**세 구현**은 **같은 데이터**를 받는다",
      narration: "세 구현을 견줄 때는 같은 데이터, 같은 특성 파일, 같은 metric에서 시작한다. 시간 순서로 분할한다.",
      mentions: ["세 구현", "같은 데이터"],
    },
    {
      label: "탐색",
      title: "같은 횟수만큼 설정을 찾는다",
      subtitle: "50 trials, 같은 멈춤 규칙",
      diagram: { nodes: [N("lib", "세 구현", "XGB·LGBM·Cat", C[0], R[0], "accent"), N("data", "같은 데이터", "시간 분할", C[1], R[0]), N("file", "특성 파일", "같은 한 벌", C[0], R[1]), N("search", "같은 탐색", "50 trials", C[1], R[1], "accent")], edges: [{ from: "data", to: "lib" }, { from: "file", to: "lib" }], highlight: ["search"] },
      takeaway: "**같은 탐색** 예산이어야 숫자가 견줄 만하다",
      narration: "depth와 round 숫자만 같게 두면 구현마다 capacity가 다르다. 그래서 같은 탐색 예산인 50 trials와 같은 early stopping 규칙을 준다.",
      mentions: ["같은 탐색"],
    },
    {
      label: "장비",
      title: "시스템 예산도 함께 고정한다",
      subtitle: "CPU thread 수",
      diagram: { nodes: [N("lib", "세 구현", "XGB·LGBM·Cat", C[0], R[0], "accent"), N("data", "같은 데이터", "시간 분할", C[1], R[0]), N("file", "특성 파일", "같은 한 벌", C[0], R[1]), N("search", "같은 탐색", "50 trials", C[1], R[1]), N("sys", "같은 장비", "thread 고정", C[0], R[2], "accent")], edges: [{ from: "data", to: "lib" }, { from: "file", to: "lib" }], highlight: ["sys"] },
      takeaway: "**같은 장비**에서 품질·지연·메모리를 잰다",
      narration: "같은 장비와 CPU thread 수를 고정해 품질뿐 아니라 지연과 메모리까지 잰다.",
      mentions: ["같은 장비"],
    },
    {
      label: "test",
      title: "고른 뒤에 test를 한 번만 연다",
      subtitle: "선택에는 쓰지 않는다",
      diagram: { nodes: [N("lib", "세 구현", "하나를 고름", C[0], R[0], "accent"), N("data", "같은 데이터", "시간 분할", C[1], R[0]), N("file", "특성 파일", "같은 한 벌", C[0], R[1]), N("search", "같은 탐색", "50 trials", C[1], R[1]), N("sys", "같은 장비", "thread 고정", C[0], R[2]), N("test", "test", "한 번만", C[1], R[2], "store")], edges: [{ from: "sys", to: "test" }], pulses: [{ from: "sys", to: "test", kind: "request" }], highlight: ["test"] },
      takeaway: "**test**는 선택이 끝난 뒤 마지막에만 본다",
      narration: "model을 고르는 동안에는 validation만 쓰고, 선택이 끝난 뒤 test를 한 번 연다.",
      mentions: ["test"],
    },
  ],
};
