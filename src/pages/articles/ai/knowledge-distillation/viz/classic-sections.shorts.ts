import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * ai/knowledge-distillation의 절 머리 흐름 그림. 절 안의 기존 그림이 절 전체를 보이지 않는 절에만 둔다.
 * (가정) teacher·student 규모와 수치는 모두 해당 절 본문의 값이다.
 */
const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });
const chain = (ids: readonly string[]) => ids.slice(1).map((to, i) => ({ from: ids[i], to }));

/* #hard-soft-loss */
const Y = N("y", "정답 label", "dataset의 답", C[0], R[0], "accent");
const HARD = N("hard", "hard 항", "비중 1−α", C[0], R[1]);
const T = N("t", "teacher", "soft target", C[1], R[0]);
const SOFT = N("soft", "soft 항", "α·T² 비중", C[1], R[1]);
const SUM = N("sum", "합친 loss", "student만 갱신", C[1], R[2], "store");

export const KD_LOSS: ShortExplainerSpec = {
  id: "kd-loss",
  tag: "2절 두 기준",
  question: "두 답을 어떻게 섞나?",
  scenes: [
    {
      label: "정답",
      title: "dataset의 정답이 한 기준이다",
      subtitle: "teacher가 틀려도 붙든다",
      diagram: { nodes: [Y, HARD], edges: [{ from: "y", to: "hard" }], pulses: [{ from: "y", to: "hard", kind: "payload" }], highlight: ["hard"] },
      takeaway: "**hard 항**은 정답 label을 놓치지 않게 한다",
      narration: "정답 label과 student의 확률을 비교한 것이 hard 항이다. 다른 기준이 틀리더라도 정답 방향을 붙든다.",
      mentions: ["정답 label", "hard 항"],
    },
    {
      label: "teacher",
      title: "teacher의 분포가 다른 기준이다",
      subtitle: "KL을 T²로 보정",
      diagram: { nodes: [Y, HARD, T, SOFT], edges: [{ from: "y", to: "hard" }, { from: "t", to: "soft" }], pulses: [{ from: "t", to: "soft", kind: "payload" }], highlight: ["soft"] },
      takeaway: "**soft 항**은 class 사이 관계를 전한다",
      narration: "teacher의 soft target과 student 분포의 차이가 soft 항이다. 큰 온도에서 약해지는 gradient는 T의 제곱으로 보정한다.",
      mentions: ["soft 항"],
    },
    {
      label: "합",
      title: "두 항을 α로 섞어 student만 고친다",
      subtitle: "α는 실험으로 고른다",
      diagram: { nodes: [Y, HARD, T, SOFT, SUM], edges: [{ from: "y", to: "hard" }, { from: "t", to: "soft" }, { from: "soft", to: "sum" }], pulses: [{ from: "soft", to: "sum", kind: "payload" }], highlight: ["sum"] },
      takeaway: "**합친 loss**의 개선은 독립 test로 승인한다",
      narration: "hard 항과 soft 항을 비중 α로 더한 합친 loss로 student만 갱신한다. α가 0이면 지도학습, 1이면 teacher 흉내만 남는다.",
      mentions: ["합친 loss", "hard 항"],
    },
  ],
};

/* #distillation-scope */
const WHAT = N("what", "무엇을 옮길까", "목표 범위", C[0], R[0], "accent");
const TASK = N("task", "task 하나", "94%→92%", C[0], R[1]);
const CAP = N("cap", "여러 task", "네 평균 62점", C[1], R[1]);
const EVAL = N("eval", "평가 기준", "범위마다 다름", C[1], R[2], "store");

export const KD_SCOPE: ShortExplainerSpec = {
  id: "kd-scope",
  tag: "4절 범위",
  question: "어디까지 배우나?",
  scenes: [
    {
      label: "하나",
      title: "배포할 task 하나만 따라 하면 된다",
      subtitle: "(가정) 감성분류",
      diagram: { nodes: [WHAT, TASK], edges: [{ from: "what", to: "task" }], pulses: [{ from: "what", to: "task", kind: "request" }], highlight: ["task"] },
      takeaway: "**task 하나**면 그 정확도로 승인한다",
      narration: "무엇을 옮길까를 task 하나로 좁히면 감성분류 teacher 94%를 student가 92%까지 따라가는지만 보면 된다.",
      mentions: ["무엇을 옮길까", "task 하나"],
    },
    {
      label: "여럿",
      title: "일반 능력을 옮기면 시험이 여러 개다",
      subtitle: "(가정) 네 benchmark",
      diagram: { nodes: [WHAT, TASK, CAP], edges: [{ from: "what", to: "task" }, { from: "task", to: "cap" }], highlight: ["cap"] },
      takeaway: "**여러 task**는 평균으로 함께 본다",
      narration: "여러 task에 걸친 능력을 옮기면 요약·코드·수학·대화 평균을 함께 본다. 하나만 잘하는 student로는 대신할 수 없다.",
      mentions: ["여러 task"],
    },
    {
      label: "평가",
      title: "범위가 데이터와 시험을 정한다",
      subtitle: "좁으면 새 task는 보장 없다",
      diagram: { nodes: [WHAT, TASK, CAP, EVAL], edges: [{ from: "what", to: "task" }, { from: "task", to: "cap" }, { from: "cap", to: "eval" }], pulses: [{ from: "cap", to: "eval", kind: "payload" }], highlight: ["eval"] },
      takeaway: "**평가 기준**은 목표 범위를 따라 바뀐다",
      narration: "좁게 배우면 새 task로의 일반화는 보장이 없고, 넓게 배우면 학습 비용이 크다. 그래서 평가 기준은 목표 범위를 따라 정한다.",
      mentions: ["평가 기준"],
    },
  ],
};

/* #release-gate */
const ST = N("st", "student", "teacher 없이", C[0], R[0], "accent");
const BASE = N("base", "baseline", "같은 data·seed", C[0], R[1]);
const COL = N("col", "따로 적는 열", "품질·보정·slice", C[1], R[1]);
const RUN = N("run", "실제 runtime", "student만", C[1], R[2]);
const OK = N("ok", "승인", "단독 결과", C[0], R[2], "store");

export const KD_RELEASE: ShortExplainerSpec = {
  id: "kd-release",
  tag: "5절 승인",
  question: "무엇으로 승인하나?",
  scenes: [
    {
      label: "비교",
      title: "같은 조건의 baseline 옆에 세운다",
      subtitle: "base·data·seed 동일",
      diagram: { nodes: [ST, BASE], edges: [{ from: "st", to: "base", dir: "both" }], highlight: ["base"] },
      takeaway: "**student**는 **baseline**과 같은 조건에서 잰다",
      narration: "student는 hard label만으로 학습한 baseline과 base, data, seed를 같게 두고 비교한다.",
      mentions: ["student", "baseline"],
    },
    {
      label: "열",
      title: "일치율 말고도 따로 적을 것이 있다",
      subtitle: "평균에 섞지 않는다",
      diagram: { nodes: [ST, BASE, COL, RUN], edges: [{ from: "st", to: "base", dir: "both" }, { from: "base", to: "col" }, { from: "col", to: "run" }], highlight: ["col", "run"] },
      takeaway: "**따로 적는 열**과 **실제 runtime**을 남긴다",
      narration: "teacher와의 일치, 독립 test 품질, calibration, 가장 나쁜 slice는 따로 적는 열에 두고, student만 돌린 실제 runtime을 더한다.",
      mentions: ["따로 적는 열", "실제 runtime"],
    },
    {
      label: "판정",
      title: "결정은 student 혼자 낸 결과로 한다",
      subtitle: "teacher는 떼어 놓고",
      diagram: { nodes: [ST, BASE, COL, RUN, OK], edges: [{ from: "st", to: "base", dir: "both" }, { from: "base", to: "col" }, { from: "col", to: "run" }, { from: "run", to: "ok" }], pulses: [{ from: "run", to: "ok", kind: "request" }], highlight: ["ok"] },
      takeaway: "**승인**은 student 단독 결과로 한다",
      narration: "teacher를 떼고 student 혼자 낸 결과로 승인한다. 손실이 줄었다는 사실만으로는 승인하지 않는다.",
      mentions: ["승인", "student"],
    },
  ],
};

/* #review */
const Q0 = N("q0", "logit 차이", "4", C[0], R[0]);
const Q1 = N("q1", "T=2 odds", "약 7.4인 이유", C[0], R[1], "accent");
const Q2 = N("q2", "T² 보정", "큰 T 근사", C[1], R[1]);
const Q3 = N("q3", "384→1024", "품질 검사", C[1], R[2]);

export const KD_REVIEW: ShortExplainerSpec = {
  id: "kd-review",
  tag: "확인",
  question: "다시 계산해 볼까?",
  scenes: [
    {
      label: "odds",
      title: "먼저 온도가 바꾸는 비율을 다시 센다",
      subtitle: "logit 차이 4",
      diagram: { nodes: [Q0, Q1], edges: chain(["q0", "q1"]), highlight: ["q1"] },
      takeaway: "**T=2 odds**는 e²이어서 약 7.4다",
      narration: "logit 차이 4를 T=2로 나누면 2가 되고 T=2 odds는 e의 2제곱, 약 7.4다.",
      mentions: ["T=2 odds"],
    },
    {
      label: "T²",
      title: "제곱 보정은 근사에서 나온다",
      subtitle: "정확한 등식이 아니다",
      diagram: { nodes: [Q0, Q1, Q2], edges: chain(["q0", "q1", "q2"]), pulses: [{ from: "q1", to: "q2", kind: "request" }], highlight: ["q2"] },
      takeaway: "**T² 보정**은 큰 T에서만 근사로 맞는다",
      narration: "T² 보정은 gradient가 큰 T에서 약 1/T²로 줄어드는 근사에서 온다. 그래서 모든 설정의 최적값은 아니다.",
      mentions: ["T² 보정"],
    },
    {
      label: "shape",
      title: "모양이 다르면 옮길 다리가 필요하다",
      subtitle: "그래도 뜻은 따로 확인",
      diagram: { nodes: [Q0, Q1, Q2, Q3], edges: chain(["q0", "q1", "q2", "q3"]), highlight: ["q3"] },
      takeaway: "**384→1024** 뒤에도 품질은 따로 본다",
      narration: "student의 384→1024 projection은 뺄셈을 가능하게 할 뿐이라, 그 뒤에도 품질 검사를 해야 한다.",
      mentions: ["384→1024"],
    },
  ],
};
