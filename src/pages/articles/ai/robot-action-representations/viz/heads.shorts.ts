import type { ShortExplainerSpec, ShortNode, ShortScene } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 절 머리 그림 4개(2·3·5·6절). 4절 chunking은 기존 RobotActionRepresentationsViz가 절 전체를 보여서 h2 바로 아래로 올렸고,
 * 1절은 기존 EmbodiedProcessOverviewViz가 h2 아래에 있다.
 * 본문 대응: continuous-vs-discrete / pose-and-text-actions / diffusion-and-flow-heads / comparison-and-boundary.
 * 주인공은 글 머리와 같은 한 축의 +2cm 움직임이다. 모든 숫자는 글에 있는 값이거나 그 값으로 계산한 값이다.
 */
const MOVE = (role: string, tone: ShortNode["tone"] = "base"): ShortNode => ({ id: "m", label: "+2cm 움직임", role, x: C[0], y: R[0], tone });
/** 2x2 격자를 시계 방향으로 도는 칸: 오른쪽 위, 오른쪽 아래, 왼쪽 아래 */
const SLOT = [
  { x: C[1], y: R[0] },
  { x: C[1], y: R[1] },
  { x: C[0], y: R[1] },
] as const;

const norm = (v: string) => v.replace(/\*\*/g, "").replace(/[\s·・]/g, "").toLowerCase();
type Step = readonly [id: string, label: string, role: string, tone?: ShortNode["tone"]];

/** 서로 다른 방법을 비교하는 장면에서는 입력이나 묶음으로 향하는 길을 나눈다. */
type Path = "chain" | "choices" | "combine" | "limits";
function chain(moveRole: string, steps: readonly Step[], path: Path = "chain") {
  const nodes: ShortNode[] = [MOVE(moveRole)];
  steps.forEach(([id, label, role, tone], i) => {
    nodes.push({ id, label, role, ...SLOT[i], tone: tone ?? (i === steps.length - 1 ? "accent" : "base") });
  });
  const ids = ["m", ...steps.map((s) => s[0])];
  let edges = steps.map((_, i) => ({ from: ids[i], to: ids[i + 1] }));
  if (path === "choices") {
    edges = steps.map(([to]) => ({ from: "m", to }));
  } else if (path === "combine") {
    const sources = ["txt", "dist"];
    nodes[2] = { ...nodes[2], ...SLOT[2] };
    nodes[3] = { ...nodes[3], ...SLOT[1] };
    edges = [...sources.map((to) => ({ from: "m", to })), ...sources.map((from) => ({ from, to: "chunk" }))];
  } else if (path === "limits") {
    edges = [{ from: "m", to: "chunk" }, { from: "chunk", to: "len" }, { from: "m", to: "bin" }];
  }
  const last = steps[steps.length - 1][0];
  return {
    nodes,
    edges,
    pulses: edges.filter(({ to }) => to === last).map((edge) => ({ ...edge, kind: "request" as const })),
    highlight: [last],
  };
}

const scene = (s: Omit<ShortScene, "diagram"> & { move: string; steps: readonly Step[]; path?: Path }): ShortScene => {
  const { move, steps, path, mentions, ...rest } = s;
  const text = norm(rest.takeaway + rest.narration);
  return { ...rest, mentions: mentions.filter((m) => text.includes(norm(m))), diagram: chain(move, steps, path) };
};

export const CONTINUOUS_DISCRETE_SHORT: ShortExplainerSpec = {
  id: "act-continuous-bin",
  tag: "2절 · 연속과 이산",
  question: "연속값과 bin 중 무엇을 맞바꾸는가?",
  scenes: [
    scene({
      label: "연속값",
      title: "연속값은 +2cm를 실수 그대로 낸다",
      subtitle: "delta position이나 joint velocity",
      move: "20cm 범위 한 축",
      steps: [["cont", "연속값", "float 실수"], ["voc", "언어 vocab", "그대로 못 씀", "warn"]],
      takeaway: "정밀도는 **float**만큼 높다",
      narration: "연속값은 delta position이나 joint velocity 같은 값을 실수 벡터로 그대로 낸다. 표현 정밀도는 float 정밀도만큼 높다. 대신 정수 token만 다루는 언어모델의 vocabulary와 cross-entropy loss는 그대로 쓰지 못한다.",
      mentions: ["연속값", "float", "언어 vocab"],
    }),
    scene({
      label: "bin",
      title: "한 축의 움직임을 0부터 255 중 한 번호로 나타낸다",
      subtitle: "RT-2는 이 정수를 token처럼 예측한다",
      move: "20cm 범위 한 축",
      steps: [["cont", "연속값", "float 실수", "muted"], ["bins", "256개 번호", "정수 index"], ["head", "next-token", "head 재사용"]],
      takeaway: "정수로 바꾸면 **언어모델의 head**를 재사용한다",
      narration: "한 축의 움직임을 256개 번호 중 하나로 나타낸다. RT-2는 이 정수를 language token처럼 예측해 image-text 데이터로 미리 학습된 VLM의 next-token 예측 head를 그대로 쓴다.",
      mentions: ["256개 번호", "next-token"],
    }),
    scene({
      label: "간격",
      title: "256개 대표값 사이에는 255개 간격이 있다",
      subtitle: "20cm ÷ 255 ≈ 0.78mm",
      move: "20cm 범위 한 축",
      steps: [["bins", "256개 번호", "+2cm는 153번", "muted"], ["width", "대표값 간격", "1/255, 약 0.78mm"], ["lost", "같은 번호", "차이를 잃음", "warn"]],
      takeaway: "**같은 번호**에 속한 두 값은 구별할 수 없다",
      narration: "이 글의 식처럼 −10cm와 +10cm 사이에 양 끝을 포함해 256개 번호를 매긴다. 대표값 간격은 20cm의 1/255인 약 0.78mm다. +2cm에 해당하는 153번처럼 같은 번호를 받은 값들의 차이는 사라진다. 정교한 힘 제어에는 이 간격이 거칠 수 있다.",
      mentions: ["256개 번호", "대표값 간격", "같은 번호"],
    }),
  ],
};

export const POSE_TEXT_SHORT: ShortExplainerSpec = {
  id: "act-pose-text",
  tag: "3절 · pose와 문자열",
  question: "pose 숫자는 어떻게 token 문자열이 되는가?",
  scenes: [
    scene({
      label: "6-DoF",
      title: "손끝의 위치 3개와 회전 3개가 6-DoF pose다",
      subtitle: "x, y, z와 roll, pitch, yaw",
      move: "손끝이 가야 할 곳",
      steps: [["pose", "6-DoF pose", "위치 3·회전 3"], ["six", "숫자 6개", "x·y·z·각도 3"], ["how", "표현 방법", "아직 정해지지 않음", "warn"]],
      takeaway: "숫자 6개만으로는 **표현 방법**이 정해지지 않는다",
      narration: "end-effector pose는 그리퍼가 있어야 할 위치(x, y, z) 세 자유도와 방향(roll, pitch, yaw) 세 자유도를 합친 6-DoF pose다. 숫자 6개로 충분하다는 사실이 표현 방법까지 정하지는 않는다.",
      mentions: ["6-DoF pose", "숫자 6개", "표현 방법"],
    }),
    scene({
      label: "quaternion",
      title: "회전은 quaternion 4개로 쓰고 길이 1을 지킨다",
      subtitle: "roll·pitch·yaw의 gimbal lock을 피한다",
      move: "손끝이 가야 할 곳",
      steps: [["pose", "6-DoF pose", "위치 3·회전 3", "muted"], ["quat", "quaternion", "숫자 4개"], ["norm", "unit norm", "길이 1 제약", "warn"]],
      takeaway: "자유도 3개를 숫자 4개로 쓰므로 **unit norm** 제약이 따른다",
      narration: "roll·pitch·yaw를 그대로 쓰면 gimbal lock이라는 특이점이 생겨서 실무에서는 숫자 4개(qx, qy, qz, qw)인 quaternion을 더 많이 쓴다. 자유도 3개를 숫자 4개로 쓰므로 unit norm 제약이 항상 따라붙는다.",
      mentions: ["quaternion", "unit norm"],
    }),
    scene({
      label: "8차원",
      title: "pose에 그리퍼와 종료 신호를 더해 정수 8개로 만든다",
      subtitle: "RT-2의 coordinate-as-text",
      move: "손끝이 가야 할 곳",
      steps: [["pose", "6-DoF pose", "위치 3·회전 3", "muted"], ["act8", "8차원 행동", "그리퍼·종료 추가"], ["ints", "정수 8개", "차원마다 256 bin"]],
      takeaway: "정수 8개를 **공백으로 이어** 문자열을 만든다",
      narration: "RT-2는 6-DoF delta pose에 그리퍼 상태와 episode 종료 신호를 더한 8차원 행동을 차원마다 256 bin으로 나눠 정수 8개로 바꾸고, 공백으로 이어 문자열로 낸다. 논문의 예시 문자열에는 정수가 7개만 적혀 있다.",
      mentions: ["8차원 행동", "정수 8개", "256 bin"],
    }),
    scene({
      label: "한계",
      title: "문자열이 올바른 정수열이어도 실행 가능한 행동은 아니다",
      subtitle: "tokenizer 재사용과 안전의 차이",
      move: "손끝이 가야 할 곳",
      steps: [["ints", "정수 8개", "차원마다 256 bin", "muted"], ["vocab", "기존 token", "tokenizer 재사용"], ["safe", "실행 가능?", "kinematics·충돌", "warn"]],
      takeaway: "문법이 맞는 것과 **실행 가능**한 것은 다르다",
      narration: "VLM의 기존 tokenizer와 vocabulary를 그대로 재사용하는 것이 장점이다. PaLI-X는 bin 값을 숫자 token에 직접 대응하고, PaLM-E는 가장 적게 쓰이는 token 256개를 행동 vocabulary로 덮어쓴다. 문자열이 문법적으로 유효해도 kinematics나 충돌까지 유효한 것은 아니다.",
      mentions: ["기존 token", "tokenizer 재사용", "kinematics"],
    }),
  ],
};

export const DIFFUSION_FLOW_SHORT: ShortExplainerSpec = {
  id: "act-diffusion-flow",
  tag: "5절 · 분포에서 뽑기",
  question: "정답이 둘일 때 평균 대신 무엇을 내는가?",
  scenes: [
    scene({
      label: "평균",
      title: "컵을 왼쪽으로 돌지 오른쪽으로 돌지 둘 다 그럴듯하다",
      subtitle: "두 시연의 비율이 같고 평균제곱오차를 줄이는 경우",
      move: "컵을 돌아 잡기",
      steps: [["two", "두 갈래 정답", "왼쪽·오른쪽"], ["reg", "회귀 정책", "MSE 최소화"], ["avg", "평균 행동", "어느 쪽도 아님", "warn"]],
      takeaway: "두 정답의 **평균**은 어색한 행동이다",
      narration: "컵을 왼쪽으로 돌아 잡는 시연과 오른쪽으로 돌아 잡는 시연이 같은 비율이라고 하자. 회귀 정책이 두 갈래 정답에 대해 평균제곱오차를 최소화하면 어느 시연과도 다른 평균 행동을 낸다.",
      mentions: ["두 갈래 정답", "회귀 정책", "평균 행동"],
    }),
    scene({
      label: "표본",
      title: "분포 전체에서 표본 하나를 뽑는다",
      subtitle: "Diffusion Policy와 π0의 flow head",
      move: "컵을 돌아 잡기",
      steps: [["two", "두 갈래 정답", "왼쪽·오른쪽", "muted"], ["dist", "조건부 분포", "같은 관측의 행동들"], ["pick", "표본 하나", "한 갈래를 따름"]],
      takeaway: "평균 대신 **조건부 분포**에서 표본을 뽑는다",
      narration: "Diffusion Policy와 π0의 flow-matching head는 평균 대신 같은 관측에서 나올 수 있는 행동들의 조건부 분포에서 표본을 뽑아 이 문제를 피한다. 표본 하나는 두 갈래 가운데 한쪽을 따른다.",
      mentions: ["두 갈래 정답", "조건부 분포", "표본 하나"],
    }),
    scene({
      label: "Denoising",
      title: "noise에서 시작해 여러 번 걷어 내며 chunk를 만든다",
      subtitle: "학습 100 step DDPM, 추론 10 step DDIM",
      move: "컵을 돌아 잡기",
      steps: [["dist", "조건부 분포", "같은 관측의 행동들", "muted"], ["dif", "Denoising", "학습 100·추론 10"], ["lat", "지연", "약 0.1초"]],
      takeaway: "추론은 **10 step**, 약 0.1초에 chunk 하나를 만든다",
      narration: "Diffusion Policy는 순수 noise에서 시작해 denoising을 반복한다. 학습은 100 step DDPM으로 하고 추론은 DDIM 10 step만 밟아 약 0.1초 지연으로 chunk 하나를 만든다. 실행 길이는 여러 task에서 8 step 근처가 가장 좋았다.",
      mentions: ["Denoising", "지연"],
    }),
    scene({
      label: "flow",
      title: "π0는 flow matching으로 같은 일을 10 step에 한다",
      subtitle: "H=50, 50Hz에서 0.5초마다 새 chunk",
      move: "컵을 돌아 잡기",
      steps: [["dist", "조건부 분포", "같은 관측의 행동들", "muted"], ["flow", "π0 flow", "H=50, 10 step"], ["ms", "추론 시간", "약 73ms"]],
      takeaway: "**73ms**는 새 chunk를 내는 주기보다 짧다",
      narration: "π0 flow는 chunk 길이 H=50에서 순수 noise로 시작해 10 integration step을 밟는다. 50Hz 로봇은 0.5초, 20Hz 로봇은 0.8초마다 새 chunk를 추론하고, 저자 측정으로 RTX 4090에서 전체 추론 시간이 약 73ms다.",
      mentions: ["π0 flow", "추론 시간"],
    }),
    scene({
      label: "학습",
      title: "정답과 noise를 섞은 상태에서 정답으로 가는 속도를 배운다",
      subtitle: "A^τ = τA_t + (1−τ)ε",
      move: "컵을 돌아 잡기",
      steps: [["flow", "π0 flow", "H=50, 10 step", "muted"], ["mix", "섞은 상태", "τ 비율로 섞음"], ["vel", "목표 속도", "A_t − ε"]],
      takeaway: "정답 하나가 아니라 **되돌리는 방향**을 회귀한다",
      narration: "π0 flow는 정답 chunk와 noise를 τ 비율로 섞은 상태에서, 그 상태를 정답 쪽으로 되돌리는 목표 속도 A_t−ε를 회귀한다. 모델이 낸 속도와 목표 속도의 차이를 제곱해 벌점으로 쓴다.",
      mentions: ["π0 flow", "섞은 상태", "목표 속도"],
    }),
  ],
};

export const COMPARE_SHORT: ShortExplainerSpec = {
  id: "act-compare-axes",
  tag: "6절 · 비교",
  question: "네 방법은 무엇을 맞바꾸는가?",
  scenes: [
    scene({
      label: "네 방법",
      path: "choices",
      title: "정밀도·재사용·다중 모드·추론 비용으로 네 방법을 비교한다",
      subtitle: "직접 회귀, 문자열, 분포",
      move: "한 축 +2cm",
      steps: [["reg", "직접 회귀", "한 번에 실수"], ["txt", "bin 문자열", "token으로 예측"], ["dist", "분포 head", "표본을 뽑음"]],
      takeaway: "각 방법은 **정밀도·재사용·추론 비용**이 서로 다르다",
      narration: "직접 회귀로 한 번에 실수 벡터를 낼 수 있다. 평균제곱오차를 최소화하면 조건부 평균이 나온다. bin 문자열은 언어모델을 재사용하지만 bin 폭보다 정밀하지 못하다. 분포 head는 표본을 뽑지만 추론에 여러 step이 필요하다.",
      mentions: ["직접 회귀", "bin 문자열", "분포 head"],
    }),
    scene({
      label: "별도 축",
      path: "combine",
      title: "chunking은 어느 방법과도 함께 쓰는 별도의 축이다",
      subtitle: "여러 timestep을 한 번에 예측",
      move: "한 축 +2cm",
      steps: [["txt", "bin 문자열", "token으로 예측", "muted"], ["dist", "분포 head", "표본을 뽑음", "muted"], ["chunk", "chunking", "k step을 묶음"]],
      takeaway: "**최신 여부**가 아니라 축의 조합으로 비교한다",
      narration: "chunking은 discrete token 예측에도, 분포 head를 쓰는 diffusion·flow 예측에도 함께 쓸 수 있는 별도의 축이다. 그래서 어느 것이 최신이냐가 아니라 이 축들을 어떻게 조합했느냐로 비교해야 한다.",
      mentions: ["bin 문자열", "분포 head", "chunking"],
    }),
    scene({
      label: "실패",
      path: "limits",
      title: "번호를 줄이면 정밀도가, 재예측을 늦추면 반응성이 떨어진다",
      subtitle: "ACT에서 chunk를 400 step까지 늘린 경우",
      move: "한 축 +2cm",
      steps: [["chunk", "묶음 실행", "끝까지 실행할 때", "muted"], ["len", "묶음 길이", "반응성 손실", "warn"], ["bin", "번호 개수", "해상도 손실", "warn"]],
      takeaway: "묶음을 끝까지 실행하면 **재예측이 늦어진다**",
      narration: "번호 개수를 줄이면 어휘 수는 줄지만 세밀한 움직임을 구별하기 어려워진다. 한 묶음을 끝까지 실행한다면 묶음 길이가 길수록 새 관측을 늦게 반영한다. ACT 실험에서 400단계 묶음은 100단계 묶음보다 성공률이 낮았다.",
      mentions: ["번호 개수", "묶음 길이"],
    }),
  ],
};
