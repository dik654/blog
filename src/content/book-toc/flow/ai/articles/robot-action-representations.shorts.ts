// 장면 1 overview, 장면 2 continuous-vs-discrete, 장면 3 pose-and-text-actions, 장면 4 action-chunking, 장면 5 diffusion-and-flow-heads, 장면 6 comparison-and-boundary
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/robot-action-representations(1권 6부 30장 30.2절). 장 층(chapter:robot-action)의 "행동 표현" 칸(C1·R1)을 확대한 그림이다.
 * 장면 i ↔ 본문 절(6개, 순서 그대로): 위 주석의 목록과 같다.
 * 무대 틀: 주인공 "컵 요청"(속이 빈 분홍 원)은 장 층과 같은 자리(C0·R0)에 있고, 이 글에서는 ‘컵을 집어’ 요청이 낳는 한 축의 +2cm 움직임이다.
 * 첫 장면은 장 층의 해당 장면 상태(컵 요청 role "+2cm 움직임", "행동 표현" 칸이 켜짐)와 이어진다.
 * 숫자는 모두 글에 있는 값이다: 20cm 범위·256 bin·대표값 간격 1/255(약 0.78mm), 6-DoF(위치 3·회전 3), quaternion 4개,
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

/** 연속값과 토큰, 묶음의 길이와 분포 모형을 구별한다. 비교하는 두 방법은 한쪽의 출력이 다른 쪽의 입력이 되지 않게 한다. */
function scene(
  label: string,
  title: string,
  subtitle: string,
  reqRole: string,
  steps: readonly Spec[],
  takeaway: string,
  narration: string,
  mentions: readonly string[],
  layout: "chain" | "alternatives" | "quantize" | "methods" | "chunks" = "chain",
) {
  const nodes: ShortNode[] = [{ id: "req", label: "컵 요청", role: reqRole, x: C[0], y: R[0], tone: "accent" }];
  steps.forEach(([l, role, tone], i) => {
    const slot = SLOTS[i];
    nodes.push({ id: slot.id, label: l, role, x: slot.x, y: slot.y, tone: tone ?? (i === steps.length - 1 ? "accent" : "base") });
  });
  let edges = steps.map((_, i) => ({ from: i === 0 ? "req" : SLOTS[i - 1].id, to: SLOTS[i].id }));
  let last: string = SLOTS[steps.length - 1].id;
  if (layout === "alternatives") {
    // 첫 두 갈래는 각각 실수와 토큰이다. 묶음 하나를 분포에서 뽑는 예도 따로 둔다.
    edges = [
      { from: "req", to: "s1" }, { from: "req", to: "s2" },
      { from: "req", to: "s3" }, { from: "s3", to: "s4" },
    ];
  } else if (layout === "quantize") {
    edges = [{ from: "req", to: "s1" }, { from: "req", to: "s3" }, { from: "s3", to: "s2" }, { from: "s3", to: "s4" }];
  } else if (layout === "methods") {
    nodes[4] = { ...nodes[4], x: C[0], y: R[1] };
    nodes[3] = { ...nodes[3], x: C[0], y: R[2], tone: "accent" };
    last = "s3";
    edges = [
      { from: "req", to: "s1" },
      { from: "s1", to: "s2" }, { from: "s1", to: "s4" },
      { from: "s2", to: "s3" }, { from: "s4", to: "s3" },
    ];
  } else if (layout === "chunks") {
    edges = [{ from: "req", to: "s1" }, { from: "req", to: "s3" }, { from: "s1", to: "s2" }, { from: "s3", to: "s2" }, { from: "s3", to: "s4" }];
  }
  return {
    label,
    title,
    subtitle,
    diagram: {
      nodes,
      edges,
      pulses: edges.filter(({ to }) => to === last).map((edge) => ({ ...edge, kind: "request" as const })),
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
      "+2cm를 나타내는 방법과 한 번에 예측할 길이를 정한다",
      "1절 · 연속값·토큰·묶음·분포",
      "+2cm 움직임",
      [["연속값", "실수 하나"], ["정수 bin", "256개 중 하나"], ["k step 묶음", "한 번에 여럿"], ["분포 표본", "묶음 하나를 뽑음"]],
      "연속값이나 토큰도 **여러 단계씩 묶어** 예측할 수 있다",
      "컵을 집는 한 축에서 20cm 범위의 +2cm 움직임은 연속값 하나로 낼 수도 있고, 256개 정수 bin 가운데 하나로 낼 수도 있다. 여러 단계를 한 번에 예측할 수도 있다. 예를 들어 행동 분포에서 k step 묶음 하나를 뽑는다. 앞 글이 정한 계약은 그대로 두고 그 계약을 채우는 모양만 고르는 것이다.",
      ["연속값", "정수 bin", "k step 묶음", "분포 표본"],
      "alternatives",
    ),
    scene(
      "연속·이산",
      "연속값은 정밀도를, 이산 bin은 언어모델 재사용을 얻는다",
      "2절 · 20cm 범위와 256 bin",
      "+2cm 움직임",
      [["연속값", "float 정밀도"], ["대표값 간격", "1/255, 약 0.78mm"], ["256개 번호", "+2cm는 153번"], ["같은 번호", "차이를 잃음", "warn"]],
      "**같은 번호**로 바뀐 값은 구별할 수 없다",
      "연속값을 실수로 내면 더 세밀하게 표현할 수 있다. 언어 모델의 어휘와 분류 손실을 재사용하려면 정수 번호를 예측한다. −10cm부터 +10cm까지 256개 번호를 붙인 이 예에서 대표값 간격은 20cm의 1/255인 약 0.78mm다. +2cm는 153번이다. 같은 번호에 속한 값들의 차이는 사라진다.",
      ["연속값", "256개 번호", "대표값 간격", "같은 번호"],
      "quantize",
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
      [["k=1", "step마다 호출"], ["성공률", "1%에서 44%"], ["k=100", "50Hz에서 2초"], ["재예측 평균", "지수 가중 평균"]],
      "묶음을 끝까지 실행하면 호출은 줄고 **새 관측은 늦게** 반영한다",
      "k=1은 매 step 모델을 부르고 성공률이 1퍼센트였지만, ACT의 k=100은 50Hz에서 2초 분량을 한 번에 내서 44퍼센트까지 올랐다. k=200과 400에서는 소폭 떨어졌다. chunk를 그대로 실행하면 open-loop 구간이 늘어나므로 매 step 새 chunk를 예측해 겹친 예측을 지수 가중 평균으로 섞는다.",
      ["k=1", "k=100", "성공률", "재예측 평균"],
      "chunks",
    ),
    scene(
      "분포",
      "정답이 둘이면 평균 대신 분포에서 표본 하나를 뽑는다",
      "5절 · Diffusion Policy와 π0",
      "+2cm 움직임",
      [["두 갈래 정답", "왼쪽·오른쪽"], ["Diffusion", "학습 100·추론 10"], ["표본 하나", "한 갈래를 고름"], ["π0 flow", "H=50, 10 step"]],
      "두 방법 모두 **표본**을 뽑을 때 여러 번 계산한다",
      "컵을 왼쪽과 오른쪽으로 돌아 잡는 두 갈래 정답의 평균 대신 분포에서 표본 하나를 뽑는다. Diffusion Policy는 학습 100 step DDPM, 추론 10 step DDIM으로 약 0.1초에 chunk를 만든다. π0는 H=50 chunk를 10 integration step으로 약 73ms에 만든다.",
      ["두 갈래 정답", "표본 하나", "Diffusion", "π0 flow"],
      "methods",
    ),
    scene(
      "비교",
      "네 방법은 서로 배타적이지 않아 조합으로 비교한다",
      "6절 · 정밀도·재사용·분포·추론 비용",
      "+2cm 움직임",
      [["직접 회귀", "MSE면 평균", "warn"], ["bin 문자열", "bin 폭이 한계", "warn"], ["chunk 길이", "k=400은 하락", "warn"], ["추론 step", "묶음을 뽑는 비용"]],
      "**무엇이 최신인지**가 아니라 축을 어떻게 조합했는지 본다",
      "직접 회귀로 평균제곱오차를 줄이면 조건부 평균을 얻고, bin 문자열로 바꾸면 한 번호에 속한 값의 차이가 사라진다. ACT 실험에서 chunk 길이가 400단계일 때는 100단계보다 성공한 비율이 낮았다. 토큰이나 분포를 예측할 때 모두 묶음 길이를 정할 수 있다. 분포에서 뽑을 때는 추론 step 수에 따른 비용도 살핀다.",
      ["직접 회귀", "bin 문자열", "chunk 길이", "추론 step"],
      "alternatives",
    ),
  ],
};
