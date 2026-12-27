// 장면 1 overview, 장면 2 black-box, 장면 3 small-case, 장면 4 inside-objectives, 장면 5 why-separate, 장면 6 pareto-terms, 장면 7 dominance, 장면 8 paper-multiobjective-optuna, 장면 9 uncertainty, 장면 10 tolerance-boundary, 장면 11 selection-receipt, 장면 12 prediction-questions
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/multi-objective-hpo(4권 1부 6.1의 곁가지). 장 흐름의 "설정 고르기" 칸에서 갈라진다.
 * 구체물은 후보를 채점하는 ‘자료 한 행’이고, 손실·지연·메모리와 반복 횟수는 모두 본문의 설명용 가정이다.
 */
const ZOOM = { path: ["자료에서 모델", "탐색·앙상블", "설정 고르기", "다목적"], origin: { x: 222, y: 25 } } as const;

type Box = readonly [label: string, role: string, tone?: ShortNode["tone"]];
const SLOTS = [
  { id: "a", x: C[1], y: R[0] },
  { id: "b", x: C[1], y: R[1] },
  { id: "c", x: C[0], y: R[1] },
  { id: "d", x: C[0], y: R[2] },
] as const;

/** 자료 한 행에서 a→b→c→d로 이어지는 같은 길. */
function scene(label: string, title: string, subtitle: string, rowRole: string, boxes: readonly Box[], takeaway: string, narration: string, mentions: readonly string[]) {
  const nodes: ShortNode[] = [{ id: "row", label: "자료 한 행", role: rowRole, x: C[0], y: R[0], tone: "accent" }];
  boxes.forEach(([l, role, tone], i) => nodes.push({ ...SLOTS[i], label: l, role, tone: tone ?? (i === boxes.length - 1 ? "accent" : "base") }));
  const edges = boxes.map((_, i) => ({ from: i === 0 ? "row" : SLOTS[i - 1].id, to: SLOTS[i].id }));
  const last = edges[edges.length - 1];
  return { label, title, subtitle, diagram: { nodes, edges, pulses: [{ ...last, kind: "request" as const }], zoom: ZOOM, highlight: [last.to] }, takeaway, narration, mentions };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "moh-art",
  tag: "6.1 더 읽기",
  question: "무엇을 남길까?",
  scenes: [
    scene("갈라짐", "점수 하나가 아니라 세 값을 본다", "1절 · 갈라지는 곳", "손실을 잼", [["세 가지 값", "손실·지연·메모리"], ["선택 이유", "남기기"]], "**세 가지 값**에서 **선택 이유**를 남긴다", "자료 한 행으로 잰 손실에 지연과 메모리를 더해 세 가지 값을 보고 선택 이유를 남긴다.", ["세 가지 값", "선택 이유"]),
    scene("거르기", "한도 다음에 지배, 반복, 선택", "2절 · 순서", "같은 조건", [["필수 한도", "먼저"], ["뒤지는 후보", "제외"], ["반복 측정", "남은 것"], ["선택 기준", "미리 정함"]], "**필수 한도** 뒤에 **선택 기준**까지 간다", "필수 한도, 뒤지는 후보 제외, 반복 측정, 선택 기준 순서로 거른다.", ["필수 한도", "뒤지는 후보", "반복 측정", "선택 기준"]),
    scene("사례", "D는 빠지고 A와 C가 남는다", "3절 · 네 후보", "손실을 냄", [["D 18GB", "한도 초과", "warn"], ["A·B", "A가 모두 작음"], ["B 탈락", "뒤짐"], ["A·C 남음", "서로 장점"]], "**D 18GB**가 빠지고 **A·C 남음**", "D 18GB는 한도를 넘고 A·B에서는 B 탈락, 그리고 A·C 남음이다. 가정이다.", ["D 18GB", "A·B", "B 탈락", "A·C 남음"]),
    scene("세 칸", "목표값, 허용, 선호는 다른 역할", "4절 · 분리", "값을 냄", [["목표값", "방향·단위"], ["허용 여부", "16GB"], ["선호", "적게"]], "**허용 여부**와 **선호**를 섞지 않는다", "목표값, 허용 여부, 선호를 다른 칸에 둔다.", ["목표값", "허용 여부", "선호"]),
    scene("단위", "단위를 바꾸면 합의 순위가 바뀐다", "5절 · ms와 초", "지연을 잼", [["ms 합", "A 14.2 1위"], ["초 합", "C 3.195 1위"], ["근거 필요", "가중 합"]], "**ms 합**과 **초 합**의 1위가 다르다", "ms 합에서는 A가, 초 합에서는 C가 1위라 근거 필요하다.", ["ms 합", "초 합", "근거 필요"]),
    scene("이름", "목표, 지배, 경계에 이름이 붙는다", "6절 · 세 이름", "측정 대상", [["objective", "평가량"], ["dominance", "지배"], ["frontier", "남은 집합"]], "**frontier**는 지배되지 않은 집합이다", "objective를 견줘 dominance를 판정하고 남은 frontier를 본다.", ["objective", "dominance", "frontier"]),
    scene("지배", "A는 B를 누르고 C는 못 누른다", "7절 · 세 축", "값을 견줌", [["A≻B", "세 축 모두"], ["A⊁C", "손실 거짓"], ["C⊁A", "지연 거짓"]], "**A≻B**지만 **A⊁C**, **C⊁A**다", "A≻B는 참이고, A⊁C와 C⊁A라서 A·C는 어느 쪽도 앞서지 못한다.", ["A≻B", "A⊁C", "C⊁A"]),
    scene("문서", "공식 문서도 all과 any를 본다", "8절 · best_trials", "방향을 맞춤", [["all 이하", "모든 축"], ["any 미만", "한 축 이상"], ["최소·최대", "방향 확인"]], "**all 이하**와 **any 미만**을 함께 본다", "all 이하와 any 미만을 검사하고 최소·최대 방향을 확인한다.", ["all 이하", "any 미만", "최소·최대"]),
    scene("반복", "열 번 중 여섯 번이면 0.6이다", "9절 · 흔들림", "반복해 잼", [["열 번", "같은 절차"], ["6번 지배", "0.6"], ["확정 아님", "미래 확률", "warn"]], "**6번 지배**의 0.6은 **확정 아님**", "열 번 잰 결과 6번 지배면 0.6이지만 확정 아님이다.", ["열 번", "6번 지배", "확정 아님"]),
    scene("순환", "허용폭을 넣으면 X→Y→Z→X가 돈다", "10절 · 허용폭 1", "세 축을 잼", [["X>Y", "완화 규칙"], ["Y>Z", "완화 규칙"], ["Z>X", "순환"], ["삭제 금지", "셋 다", "warn"]], "**Z>X**까지 돌아 **삭제 금지**다", "X>Y, Y>Z, Z>X로 순환하므로 삭제 금지다.", ["X>Y", "Y>Z", "Z>X", "삭제 금지"]),
    scene("선택", "80ms 정책이면 C를 고른다", "11절 · 사전 정책", "최종 근거", [["A와 C", "함께 남음"], ["80ms", "최소 손실"], ["C 0.18", "선택"], ["기록", "기준·되돌림"]], "**80ms** 안에서는 **C 0.18**을 고른다", "A와 C 가운데 80ms 안 손실 최소인 C 0.18을 고르고 기록한다.", ["A와 C", "80ms", "C 0.18", "기록"]),
  ],
};
