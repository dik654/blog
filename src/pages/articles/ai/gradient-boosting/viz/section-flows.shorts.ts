import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * ai/gradient-boosting의 절 머리 흐름 그림. 절 안의 기존 그림이 절 전체를 보이지 않는 절에만 둔다.
 * 구체물은 글 머리 그림과 같은 집값 예측(55㎡ 집의 예측)다. 숫자는 해당 절 본문의 값이다.
 */
const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });
const P = (role: string): ShortNode => N("req", "집값 예측", role, C[0], R[0], "accent");

/* 1절 functional-gradient */
export const GB_DIRECTION: ShortExplainerSpec = {
  id: "gb-direction",
  tag: "01절 고칠 방향",
  question: "새 트리는 무엇을 배울까?",
  scenes: [
    {
      label: "지금",
      title: "예측은 4억 원, 실제는 7억 원",
      subtitle: "55㎡ 집 한 채",
      diagram: { nodes: [P("지금 4억"), N("goal", "목표", "7억", C[1], R[1])] },
      takeaway: "**집값 예측**의 **목표**는 실제 집값인 7억 원이다",
      narration: "55㎡ 집의 예측값은 4억 원이다. 실제 집값인 7억 원에 가까워지려면 예측값을 얼마나 올려야 할까?",
      mentions: ["집값 예측", "목표"],
    },
    {
      label: "방향",
      title: "집마다 손실을 줄일 방향을 구한다",
      subtitle: "의사 잔차는 7−4=3",
      diagram: { nodes: [P("지금 4억"), N("goal", "목표", "7억", C[1], R[1]), N("dir", "고칠 방향", "7−4=3", C[0], R[1], "accent")], edges: [{ from: "goal", to: "dir" }], pulses: [{ from: "goal", to: "dir", kind: "payload" }], highlight: ["dir"] },
      takeaway: "**고칠 방향**은 손실 기울기의 부호를 뒤집은 값이다",
      narration: "제곱 오차의 절반을 손실로 쓴다. 손실 기울기의 부호를 바꾸면 실제 집값에서 예측값을 뺀 3이 나온다.",
      mentions: ["고칠 방향"],
    },
    {
      label: "근사",
      title: "새 트리는 이 집에서 2.4를 낸다",
      subtitle: "한 잎은 한 값만 낸다",
      diagram: { nodes: [P("지금 4억"), N("goal", "목표", "7억", C[1], R[1]), N("dir", "고칠 방향", "7−4=3", C[0], R[1]), N("tree", "새 트리", "2.4를 낸다", C[0], R[2], "accent")], edges: [{ from: "dir", to: "tree" }], pulses: [{ from: "dir", to: "tree", kind: "payload" }], highlight: ["tree"] },
      takeaway: "**새 트리**는 잎의 값으로 의사 잔차를 **근사**한다",
      narration: "새 트리는 의사 잔차 3을 2.4로 근사한다. 같은 잎에 속한 집마다 의사 잔차가 다르다면 한 값으로 모두 맞힐 수 없다.",
      mentions: ["새 트리"],
      textOnly: ["근사"],
    },
    {
      label: "더하기",
      title: "학습률 0.2를 곱해 예측값에 더한다",
      subtitle: "4+0.2×2.4=4.48",
      diagram: { nodes: [P("4.48억"), N("goal", "목표", "7억", C[1], R[1]), N("dir", "고칠 방향", "7−4=3", C[0], R[1]), N("tree", "새 트리", "2.4를 낸다", C[0], R[2]), N("rate", "학습률", "0.2를 곱함", C[1], R[2], "accent")], edges: [{ from: "tree", to: "rate" }], pulses: [{ from: "tree", to: "rate", kind: "payload" }], highlight: ["rate"] },
      takeaway: "**학습률**을 곱한 만큼 더하면 **집값 예측**은 4.48억 원이다",
      narration: "새 트리가 낸 2.4억 원에 학습률 0.2를 곱해 0.48억 원을 더한다. 다음 차례에는 바뀐 집값 예측 4.48억 원에서 다시 고칠 방향을 찾는다.",
      mentions: ["학습률", "집값 예측"],
    },
  ],
};

/* 3절 comparison */
export const GB_COMPARISON: ShortExplainerSpec = {
  id: "gb-compare",
  tag: "03절 비교 조건",
  question: "무엇을 같게 맞출까?",
  scenes: [
    {
      label: "데이터",
      title: "데이터를 나누는 기준부터 맞춘다",
      subtitle: "시간순으로 나눈 데이터",
      diagram: { nodes: [N("lib", "세 구현", "XGB·LGBM·Cat", C[0], R[0], "accent"), N("data", "같은 데이터", "시간 분할", C[1], R[0]), N("file", "특성 파일", "같은 한 벌", C[0], R[1])], edges: [{ from: "data", to: "lib" }, { from: "file", to: "lib" }] },
      takeaway: "**세 구현**에 **같은 데이터**와 평가 지표를 쓴다",
      narration: "데이터를 시간순으로 나눈다. 세 구현에 같은 데이터와 특성 파일을 주고 같은 지표로 평가한다.",
      mentions: ["세 구현", "같은 데이터"],
    },
    {
      label: "탐색",
      title: "설정을 시험할 횟수를 맞춘다",
      subtitle: "50회, 같은 종료 기준",
      diagram: { nodes: [N("lib", "세 구현", "XGB·LGBM·Cat", C[0], R[0], "accent"), N("data", "같은 데이터", "시간 분할", C[1], R[0]), N("file", "특성 파일", "같은 한 벌", C[0], R[1]), N("search", "탐색 횟수", "50회", C[1], R[1], "accent")], edges: [{ from: "data", to: "lib" }, { from: "file", to: "lib" }], highlight: ["search"] },
      takeaway: "**탐색 횟수**와 조기 종료 기준을 맞춘다",
      narration: "트리 깊이와 반복 횟수가 같아도 모델의 표현력은 구현마다 다르다. 각 구현의 설정을 50회씩 시험하고 조기 종료 기준도 맞춘다.",
      mentions: ["탐색 횟수"],
    },
    {
      label: "장비",
      title: "같은 장비에서 성능과 비용을 잰다",
      subtitle: "CPU 스레드 수 고정",
      diagram: { nodes: [N("lib", "세 구현", "XGB·LGBM·Cat", C[0], R[0], "accent"), N("data", "같은 데이터", "시간 분할", C[1], R[0]), N("file", "특성 파일", "같은 한 벌", C[0], R[1]), N("search", "탐색 횟수", "50회", C[1], R[1]), N("sys", "같은 장비", "스레드 수 고정", C[0], R[2], "accent")], edges: [{ from: "data", to: "lib" }, { from: "file", to: "lib" }], highlight: ["sys"] },
      takeaway: "**같은 장비**에서 지연과 메모리 사용량도 잰다",
      narration: "같은 장비를 쓰고 CPU 스레드 수도 맞춘다. 예측이 얼마나 정확한지, 시간이 얼마나 걸리고 메모리는 얼마나 쓰는지 비교한다.",
      mentions: ["같은 장비"],
    },
    {
      label: "평가",
      title: "모델을 고른 뒤 한 번만 평가한다",
      subtitle: "최종 평가 자료는 따로 둔다",
      diagram: { nodes: [N("lib", "세 구현", "하나를 고름", C[0], R[0], "accent"), N("data", "같은 데이터", "시간 분할", C[1], R[0]), N("file", "특성 파일", "같은 한 벌", C[0], R[1]), N("search", "탐색 횟수", "50회", C[1], R[1]), N("sys", "같은 장비", "스레드 수 고정", C[0], R[2]), N("test", "최종 평가 자료", "한 번만", C[1], R[2], "store")], edges: [{ from: "sys", to: "test" }], pulses: [{ from: "sys", to: "test", kind: "request" }], highlight: ["test"] },
      takeaway: "**최종 평가 자료**는 모델을 고른 뒤에만 쓴다",
      narration: "모델을 고를 때는 검증 자료를 쓴다. 선택을 마치면 따로 남겨 둔 최종 평가 자료로 한 번만 성능을 잰다.",
      mentions: ["최종 평가 자료"],
    },
  ],
};
