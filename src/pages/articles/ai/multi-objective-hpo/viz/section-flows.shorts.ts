import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** ai/multi-objective-hpo의 절 머리 흐름 그림. 구체물은 손실·지연·메모리를 잰 후보 A·B·C·D이고, 값은 해당 절 본문의 설명용 가정이다. */
type Step = readonly [box: string, role: string, label: string, title: string, subtitle: string, takeaway: string, narration: string];
const SLOTS = [
  { id: "s1", x: C[1], y: R[1] },
  { id: "s2", x: C[0], y: R[1] },
  { id: "s3", x: C[0], y: R[2] },
  { id: "s4", x: C[1], y: R[2] },
] as const;

/** 출발 상자에서 장면마다 상자를 하나씩 잇는다. 마지막 상자가 이번 장면의 새 요소다. */
function flow(start: string, startRole: string, steps: readonly Step[]) {
  return steps.map(([box, , label, title, subtitle, takeaway, narration], index) => {
    const nodes: ShortNode[] = [{ id: "start", label: start, role: startRole, x: C[0], y: R[0], tone: "base" }];
    steps.slice(0, index + 1).forEach(([l, role], i) => nodes.push({ ...SLOTS[i], label: l, role, tone: i === index ? "accent" : "base" }));
    const edges = steps.slice(0, index + 1).map((_, i) => ({ from: i === 0 ? "start" : SLOTS[i - 1].id, to: SLOTS[i].id }));
    const last = edges[edges.length - 1];
    return { label, title, subtitle, diagram: { nodes, edges, pulses: [{ ...last, kind: "request" as const }], highlight: [last.to] }, takeaway, narration, mentions: [box] };
  });
}

export const MOH_OVERVIEW: ShortExplainerSpec = {
  id: "moh-over",
  tag: "1절 출발",
  question: "무엇을 정해야 하나?",
  scenes: flow("후보 여럿", "잰 값이 다름", [
    ["낮은 손실", "느릴 수 있음", "손실", "손실만 낮아도 못 쓸 수 있다", "1절 · 문제", "**낮은 손실**만으로는 고를 수 없다", "낮은 손실의 모델이 너무 느리거나 장치에 안 들어갈 수 있다."],
    ["빠른 모델", "오차가 클 수", "속도", "빠른 모델은 오차가 클 수 있다", "1절 · 반대쪽", "**빠른 모델**에도 대가가 있다", "빠른 모델은 오차가 클 수 있다."],
    ["먼저 정하기", "한도와 우선", "기준", "합치기 전에 기준부터 정한다", "1절 · 기준", "숫자를 더하기 전에 **먼저 정하기**가 있다", "숫자를 합치기 전에 쓸 수 있는 조건과 무게를 먼저 정하기로 한다."],
  ]),
};

export const MOH_BOX: ShortExplainerSpec = {
  id: "moh-box",
  tag: "2절 거르기",
  question: "어떤 순서로 거르나?",
  scenes: flow("후보 전부", "같은 조건 측정", [
    ["필수 한도", "어기면 탈락", "한도", "필수 한도를 어기면 뺀다", "2절 · 한도", "**필수 한도**를 먼저 적용한다", "측정한 후보에서 필수 한도를 어긴 것부터 뺀다."],
    ["뒤지는 후보", "모든 면에서", "제외", "모든 면에서 뒤지면 뺀다", "2절 · 지배", "**뒤지는 후보**를 다음에 뺀다", "모든 목표에서 나을 것 없이 하나 이상 더 나빠 뒤지는 후보를 제외한다."],
    ["반복 측정", "남은 후보", "측정", "남은 후보는 다시 재 본다", "2절 · 반복", "남은 후보에 **반복 측정**을 한다", "남은 후보는 반복 측정으로 검토한다."],
    ["선택 기준", "미리 정함", "선택", "미리 정한 기준으로 고른다", "2절 · 선택", "마지막은 미리 정한 **선택 기준**이다", "남은 상충 관계에서 선택 기준에 따라 이유를 남긴다."],
  ]),
};

export const MOH_ROLE: ShortExplainerSpec = {
  id: "moh-role",
  tag: "4절 세 칸",
  question: "값과 한도는 같나?",
  scenes: flow("잰 값", "손실·지연·메모리", [
    ["방향·단위", "작게 or 크게", "방향", "값마다 방향과 단위를 적는다", "4절 · 방향", "비교 전에 **방향·단위**를 맞춘다", "값마다 방향·단위를 적고 처리량처럼 클수록 좋은 값은 방향을 맞춘다."],
    ["한도", "16GB", "허용", "한도는 쓸 수 있는지를 정한다", "4절 · 허용", "**한도**는 가부를 정한다", "16GB 한도는 후보를 쓸 수 있는지 정한다."],
    ["선호", "적게 쓰길", "선호", "목표값은 쓸 후보끼리의 차이다", "4절 · 선호", "적은 메모리 **선호**는 다른 역할이다", "적게 쓰길 바라는 선호는 쓸 수 있는 후보 사이의 차이를 본다."],
    ["상쇄 없음", "위반은 탈락", "위반", "다른 축이 좋아도 위반은 남는다", "4절 · 상쇄", "필수 위반은 **상쇄 없음**이다", "필수 위반은 다른 축의 좋은 숫자로 덮을 수 없으니 상쇄 없음이다."],
  ]),
};

export const MOH_NAMES: ShortExplainerSpec = {
  id: "moh-names",
  tag: "6절 이름",
  question: "비교의 이름은?",
  scenes: flow("후보 비교", "손실·지연·메모리", [
    ["objective", "평가량", "objective", "작게·크게 만들 양이 objective다", "6절 · 목표", "만들려는 평가량이 **objective**다", "작게 또는 크게 만들 평가량을 objective라 한다."],
    ["dominance", "지배 관계", "dominance", "모두 안 나쁘고 하나는 낫다", "6절 · 지배", "그 관계가 **dominance**다", "모든 목표에서 나쁘지 않고 하나가 더 좋으면 dominance다."],
    ["frontier", "남은 집합", "frontier", "지배되지 않은 후보의 집합", "6절 · 경계", "남은 집합이 Pareto **frontier**다", "다른 후보에 지배되지 않은 후보의 집합이 Pareto frontier다."],
  ]),
};

export const MOH_DOM: ShortExplainerSpec = {
  id: "moh-dom",
  tag: "7절 축 비교",
  question: "누가 누구를 지배?",
  scenes: flow("A(.20,10,4)", "손실·지연·메모리", [
    ["A와 B", "세 축 비교", "A·B", "세 축 모두 A가 작다", "7절 · A와 B", "**A와 B**에서는 A가 지배한다", "A와 B를 보면 0.20≤0.22, 10≤12, 4≤5이고 엄격히 작은 축이 있다."],
    ["A와 C", "손실 축 거짓", "A·C", "손실에서 A는 C보다 크다", "7절 · A와 C", "**A와 C**는 A가 C를 지배하지 못한다", "A와 C에서는 0.20≤0.18이 거짓이다."],
    ["C와 A", "지연 축 거짓", "C·A", "C도 A를 지배하지 못한다", "7절 · 반대쪽", "**C와 A**도 지연에서 막힌다", "C와 A는 15≤10이 거짓이라 C가 A를 지배하지 않는다."],
    ["같은 값", "서로 지배 X", "동점", "값이 같으면 지배가 없다", "7절 · 동점", "완전한 **같은 값**은 지배하지 않는다", "두 후보가 같은 값이면 엄격히 작은 축이 없다."],
  ]),
};

export const MOH_DOC: ShortExplainerSpec = {
  id: "moh-doc",
  tag: "8절 공식 문서",
  question: "문서의 검사는?",
  scenes: flow("best_trials", "Optuna 4.5.0", [
    ["all(이하)", "모든 축", "all", "모든 축이 이하여야 한다", "8절 · all", "**all(이하)**이 첫 조건이다", "문서의 all(이하)은 모든 축의 이하를 요구한다."],
    ["any(미만)", "한 축 이상", "any", "적어도 한 축은 엄격히 작다", "8절 · any", "**any(미만)**이 둘째 조건이다", "any(미만)은 적어도 한 축의 미만을 요구한다."],
    ["A·B 참", "셋 다 참", "A·B", "A와 B에서는 모두 참이다", "8절 · 대입", "**A·B 참**으로 A가 B를 지배한다", "t0에 A, t1에 B를 넣으면 A·B 참이고 A와 C는 하나가 거짓이다."],
    ["방향 확인", "최소·최대", "방향", "예제는 방향이 우리와 다르다", "8절 · 튜토리얼", "원문 줄은 **방향 확인** 뒤에 쓴다", "공식 예제는 FLOPS 최소, 정확도 최대라 방향 확인이 필요하다."],
  ]),
};

export const MOH_REPEAT: ShortExplainerSpec = {
  id: "moh-repeat",
  tag: "9절 반복",
  question: "열 번 중 여섯 번?",
  scenes: flow("A 대 B", "지배 관계", [
    ["열 번 반복", "같은 절차", "반복", "같은 절차로 열 번 잰다", "9절 · 반복", "**열 번 반복**해 흔들림을 본다", "A와 B를 같은 절차로 열 번 반복해 잰다."],
    ["6/10 = 0.6", "1·0 합", "비율", "지배를 1·0으로 적어 나눈다", "9절 · 비율", "**6/10 = 0.6**은 관측 비율이다", "지배를 1이나 0으로 적어 더해 6/10 = 0.6을 얻는다. 가정이다."],
    ["확률 아님", "미래 60% X", "한계", "0.6은 미래 확률이 아니다", "9절 · 한계", "0.6은 확정 **확률 아님**", "열 번에서 얻은 0.6은 확정 확률 아님을 기억한다. 앞으로도 60%라는 보장은 없다."],
    ["변동 원인", "seed·부하", "원인", "seed와 시스템 부하는 다르다", "9절 · 원인", "**변동 원인**을 나눠 적는다", "학습 seed와 시스템 부하라는 변동 원인을 구분해 기록한다."],
  ]),
};

export const MOH_RECORD: ShortExplainerSpec = {
  id: "moh-record",
  tag: "11절 선택",
  question: "둘 중 왜 C인가?",
  scenes: flow("남은 A·C", "상충", [
    ["사전 정책", "80ms·손실", "정책", "정책을 먼저 정해 둔다", "11절 · 정책", "**사전 정책**은 80ms 안 최소 손실이다", "사전 정책을 80ms 안에서 손실 최소로 둔다."],
    ["C 선택", "0.18", "선택", "A와 C는 모두 통과한다", "11절 · 선택", "손실 0.18이라 **C 선택**이다", "A와 C가 80ms를 통과해 0.18인 C 선택이 된다. 가정이다."],
    ["다른 정책", "속도 우선", "반대", "우선이 바뀌면 선택도 바뀐다", "11절 · 대안", "**다른 정책**이면 달라질 수 있다", "빠른 응답이 우선인 다른 정책이면 선택이 달라질 수 있다."],
    ["선택 기록", "기준·되돌림", "기록", "근거와 되돌릴 후보를 남긴다", "11절 · 기록", "**선택 기록**에 기준을 남긴다", "방향, 한도, 반복 결과, 기준과 되돌릴 후보를 선택 기록에 남긴다."],
  ]),
};

export const MOH_QUIZ: ShortExplainerSpec = {
  id: "moh-quiz",
  tag: "12절 확인",
  question: "셋을 가를 수 있나?",
  scenes: flow("A·B·C", "비교 끝", [
    ["지배 축", "A와 C", "첫째", "A가 C를 못 누르는 축", "12절 · 7절 복습", "**지배 축**을 되짚는다", "A가 C를 지배하지 못하게 하는 지배 축을 찾는다."],
    ["순환", "X→Y→Z→X", "둘째", "순환해도 지우지 않는다", "12절 · 10절 복습", "**순환**은 삭제 근거가 아니다", "순환이 생기면 세 후보를 지워도 되는지 따진다."],
    ["80ms 정책", "C 또는 A", "셋째", "정책이 누구를 고르나", "12절 · 11절 복습", "**80ms 정책**의 선택을 되짚는다", "80ms 정책이 A와 C 중 누구를 고르는지 답한다."],
  ]),
};
