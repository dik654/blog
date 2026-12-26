// 장면 1 overview, 장면 2 continuous-vs-discrete, 장면 3 pose-and-text-actions, 장면 4 action-chunking, 장면 5 diffusion-and-flow-heads, 장면 6 comparison-and-boundary
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/robot-action-representations(1권 6부 30장 30.2절). 장 층(chapter:robot-action)의 "행동 표현" 칸(C1·R1)을 확대한 그림이다.
 * 장면 i ↔ 본문 절(6개, 순서 그대로): 위 주석의 목록과 같다.
 * 무대 틀: 주인공 "컵 요청"(속이 빈 분홍 원)은 장 층과 같은 자리(C0·R0)에 있고, 이 글에서는 ‘컵을 집어’ 요청이 낳는 한 축의 +2cm 움직임이다.
 * 첫 장면은 장 층의 해당 장면 상태(컵 요청 role "+2cm 움직임", "행동 표현" 칸이 켜짐)와 이어진다.
 * 숫자는 모두 글에 있는 값이다: 20cm 범위·256 bin·bin 폭 1/255(약 0.78mm), 6-DoF(위치 3·회전 3), quaternion 4개,
 * 8차원 action(정수 8개)·논문 예시 정수 7개, ACT k=100(50Hz에서 2초)·성공률 1퍼센트 → 44퍼센트·k=200·400에서 소폭 하락,
 * Diffusion Policy 학습 100 step DDPM·추론 10 step DDIM·약 0.1초, π0 H=50·10 integration step·약 73ms,
 * 개요 그림의 +2cm → bin 153(floor(((0.02+0.10)/0.20)×255))과 12 timestep·k=6 → 호출 12회에서 2회.
 * 질문 하나: 같은 움직임을 연속값·토큰·묶음 중 무엇으로 낼까?
 */
const ZOOM = { path: ["1권 이론", "필요할 때 읽는 주제", "로봇과 행동 모델"], origin: { x: 222, y: 99 } } as const;

const norm = (v: string) => v.replace(/\*\*/g, "").replace(/[\s·・]/g, "").toLowerCase();
type Spec = readonly [label: string, role: string, tone?: ShortNode["tone"]];
const SLOTS = [
  { id: "s1", x: C[1], y: R[0] },
  { id: "s2", x: C[1], y: R[1] },
  { id: "s3", x: C[0], y: R[1] },
  { id: "s4", x: C[0], y: R[2] },
] as const;

/** 컵 요청(req)에서 시작해 s1→s2→s3→s4로 이어지는 같은 길. 마지막 상자가 이번 장면의 새 요소다. */
function scene(
  label: string,
  title: string,
  subtitle: string,
  reqRole: string,
  steps: readonly Spec[],
  takeaway: string,
  narration: string,
  mentions: readonly string[],
) {
  const nodes: ShortNode[] = [{ id: "req", label: "컵 요청", role: reqRole, x: C[0], y: R[0], tone: "accent" }];
  steps.forEach(([l, role, tone], i) => {
    const slot = SLOTS[i];
    nodes.push({ id: slot.id, label: l, role, x: slot.x, y: slot.y, tone: tone ?? (i === steps.length - 1 ? "accent" : "base") });
  });
  const edges = steps.map((_, i) => ({ from: i === 0 ? "req" : SLOTS[i - 1].id, to: SLOTS[i].id }));
  const last = SLOTS[steps.length - 1].id;
  return {
    label,
    title,
    subtitle,
    diagram: {
      nodes,
      edges,
      pulses: [{ from: steps.length > 1 ? SLOTS[steps.length - 2].id : "req", to: last, kind: "request" as const }],
      zoom: ZOOM,
      highlight: [last],
    },
    takeaway,
    narration,
    mentions: mentions.filter((m) => norm(takeaway + narration).includes(norm(m))),
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-robot-action-repr",
  tag: "행동 표현",
  question: "움직임을 무엇으로 낼까?",
  scenes: [
    scene(
      "개요",
      "같은 +2cm 움직임을 네 가지 모양으로 낼 수 있다",
      "1절 · 연속값·토큰·묶음·분포",
      "+2cm 움직임",
      [["연속값", "실수 하나"], ["정수 bin", "256개 중 하나"], ["k step 묶음", "한 번에 여럿"], ["분포 표본", "평균 대신 뽑기"]],
      "같은 움직임을 **네 가지 모양**으로 낼 수 있다",
      "컵을 집는 한 축에서 20cm 범위의 +2cm 움직임은 연속값 하나로 낼 수도 있고, 256개 정수 bin 가운데 하나로 낼 수도 있다. 여러 step을 k step 묶음으로 한꺼번에 내거나 분포 표본으로 뽑는 방법도 있다. 앞 글이 정한 계약은 그대로 두고 그 계약을 채우는 모양만 고르는 것이다.",
      ["연속값", "정수 bin", "k step 묶음", "분포 표본"],
    ),
    scene(
      "연속·이산",
      "연속값은 정밀도를, 이산 bin은 언어모델 재사용을 얻는다",
      "2절 · 20cm 범위와 256 bin",
      "+2cm 움직임",
      [["연속값", "float 정밀도"], ["256 bin", "정수 index"], ["bin 폭", "1/255, 약 0.78mm"], ["더 작은 값", "표현하지 못함", "warn"]],
      "**bin 폭**보다 작은 움직임은 표현하지 못한다",
      "연속값은 float 정밀도만큼 정밀하지만 정수 token만 다루는 언어모델의 vocabulary와 cross-entropy loss를 그대로 쓰지 못한다. 20cm 범위를 256 bin으로 나누면 bin 폭이 1/255, 약 0.78mm라서 이보다 작은 값은 사라진다. 많은 조작에는 충분하고 정교한 힘 제어에는 거칠 수 있다.",
      ["연속값", "256 bin", "bin 폭", "더 작은 값"],
    ),
    scene(
      "pose·문자열",
      "pose의 6개 숫자를 bin 정수로 바꿔 문자열로 잇는다",
      "3절 · 6-DoF와 coordinate-as-text",
      "+2cm 움직임",
      [["6-DoF pose", "위치 3·회전 3"], ["8차원 행동", "pose·그리퍼·종료"], ["정수 8개", "차원마다 256 bin"], ["문자열", "공백으로 이음"]],
      "문법이 맞는 **문자열**이어도 실행 가능하다는 보장은 없다",
      "손끝의 위치 3개와 회전 3개가 6-DoF pose이고, 여기에 그리퍼와 episode 종료 신호를 더하면 8차원 행동이 된다. 차원마다 256 bin의 정수 8개를 공백으로 이어 문자열로 예측한다. 논문 예시에는 정수가 7개만 적혀 있고, 문자열이 유효해도 kinematics나 충돌까지 유효한 것은 아니다.",
      ["6-DoF pose", "8차원 행동", "정수 8개", "문자열"],
    ),
    scene(
      "묶음",
      "ACT는 한 번에 k=100 step을 내서 성공률을 1에서 44퍼센트로 올렸다",
      "4절 · chunk와 temporal ensembling",
      "+2cm 움직임",
      [["k=1", "step마다 호출"], ["k=100", "50Hz에서 2초"], ["성공률", "1%에서 44%"], ["재예측 평균", "지수 가중 평균"]],
      "chunk는 호출을 줄이는 대신 **새 관측을 늦게** 반영한다",
      "k=1은 매 step 모델을 부르고 성공률이 1퍼센트였지만, ACT의 k=100은 50Hz에서 2초 분량을 한 번에 내서 44퍼센트까지 올랐다. k=200과 400에서는 소폭 떨어졌다. chunk를 그대로 실행하면 open-loop 구간이 늘어나므로 매 step 새 chunk를 예측해 겹친 예측을 지수 가중 평균으로 섞는다.",
      ["k=1", "k=100", "성공률", "재예측 평균"],
    ),
    scene(
      "분포",
      "정답이 둘이면 평균 대신 분포에서 표본 하나를 뽑는다",
      "5절 · Diffusion Policy와 π0",
      "+2cm 움직임",
      [["두 갈래 정답", "왼쪽·오른쪽"], ["표본 하나", "평균 경로 없음"], ["Diffusion", "학습 100·추론 10"], ["π0 flow", "H=50, 10 step"]],
      "**표본**을 뽑는 대신 추론에 여러 step이 든다",
      "컵을 왼쪽으로 돌지 오른쪽으로 돌지 둘 다 그럴듯하면 값 하나를 맞히는 방식은 두 값의 평균을 낸다. Diffusion Policy는 학습 100 step DDPM, 추론 10 step DDIM으로 약 0.1초에 chunk를 만든다. π0는 H=50 chunk를 10 integration step으로 약 73ms에 만든다.",
      ["두 갈래 정답", "표본 하나", "Diffusion", "π0 flow"],
    ),
    scene(
      "비교",
      "네 방법은 서로 배타적이지 않아 조합으로 비교한다",
      "6절 · 정밀도·재사용·분포·추론 비용",
      "+2cm 움직임",
      [["직접 회귀", "평균으로 수렴", "warn"], ["bin 문자열", "bin 폭이 한계", "warn"], ["chunk 길이", "k=400은 하락", "warn"], ["추론 step", "분포 쪽 비용"]],
      "**무엇이 최신인지**가 아니라 축을 어떻게 조합했는지 본다",
      "직접 회귀는 평균으로 수렴하고 bin 문자열은 bin 폭보다 정밀하지 못하다. chunk는 길수록 새 관측을 못 보는 구간이 늘어 400 step까지 가면 100 step일 때보다 성공이 줄었다. chunking은 token 예측에도 분포 예측에도 붙일 수 있는 별도의 축이므로, 분포 쪽은 추론 step 비용까지 묶어 비교한다.",
      ["직접 회귀", "bin 문자열", "chunk 길이", "추론 step"],
    ),
  ],
};
