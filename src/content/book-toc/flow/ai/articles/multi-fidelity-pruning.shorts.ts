// 장면 1 overview, 장면 2 black-box, 장면 3 small-case, 장면 4 inside-rungs, 장면 5 why-coordinate, 장면 6 pruning-terms, 장면 7 successive-halving, 장면 8 resource-accounting, 장면 9 paper-hyperband, 장면 10 false-prune-audit, 장면 11 boundary, 장면 12 prediction-questions
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/multi-fidelity-pruning(4권 1부 6.1의 곁가지). 장 흐름의 "설정 고르기" 칸에서 갈라진다.
 * 구체물은 후보 설정을 학습시키는 ‘자료 한 행’이고, 점수·자원·감사 수치는 모두 본문의 설명용 가정이다.
 */
const ZOOM = { path: ["자료에서 모델", "탐색·앙상블", "설정 고르기", "자원 배분"], origin: { x: 222, y: 25 } } as const;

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
  id: "mfp-art",
  tag: "6.1 더 읽기",
  question: "어디까지 돌릴까?",
  scenes: [
    scene("갈라짐", "모두 끝까지 돌리기 전에 고른다", "1절 · 갈라지는 곳", "학습에 쓰임", [["후보 아홉", "설정 A~I"], ["일부만 더", "자원 아끼기"]], "**후보 아홉** 가운데 **일부만 더** 학습한다", "자료 한 행으로 학습할 후보 아홉 가운데 일부만 더 돌려 자원을 아낀다.", ["후보 아홉", "일부만 더"]),
    scene("왕복", "같은 지점에서 견주고 남긴다", "2절 · 한 바퀴", "같은 시험", [["첫 지점", "모두 실행"], ["비교", "같은 진척"], ["일부 남김", "다음 자원"], ["놓침 조사", "끝까지 확인"]], "**일부 남김** 뒤에도 **놓침 조사**를 한다", "첫 지점까지 돌려 비교하고 일부 남김을 한 뒤 놓침 조사를 한다.", ["첫 지점", "비교", "일부 남김", "놓침 조사"]),
    scene("선발", "1·3·9단위로 셋, 하나를 남긴다", "3절 · 9→3→1", "갱신 1,000번", [["1단위", "A~I 점수"], ["3단위", "A·B·C"], ["9단위", "A만 0.70"]], "**9단위**에 가는 것은 A 하나다", "1단위에서 A~I를 보고 3단위에는 A·B·C, 9단위에는 A만 간다. 가정이다.", ["1단위", "3단위", "9단위"]),
    scene("관측", "후보·진척·상태를 함께 적는다", "4절 · 표를 나눔", "점수를 만듦", [["1단위 표", "아홉"], ["3단위 표", "셋"], ["중단 이유", "규칙"], ["실행 오류", "따로", "warn"]], "**1단위 표**와 **3단위 표**를 섞지 않는다", "1단위 표와 3단위 표를 나누고 중단 이유와 실행 오류를 구분한다.", ["1단위 표", "3단위 표", "중단 이유", "실행 오류"]),
    scene("좌표", "epoch가 같아도 갱신 수는 다르다", "5절 · 배치", "한 바퀴 돎", [["배치 32", "갱신 잦음"], ["배치 128", "갱신 드묾"], ["갱신 수", "공통 좌표"]], "**갱신 수**를 공통 좌표로 삼는다", "배치 32와 배치 128은 갱신이 달라 갱신 수를 공통 좌표로 삼는다.", ["배치 32", "배치 128", "갱신 수"]),
    scene("이름", "깊이, 지점, 정책에 이름이 붙는다", "6절 · 세 이름", "깊이를 더함", [["fidelity", "평가 깊이"], ["rung", "비교 지점"], ["pruning", "중단 정책"]], "**rung**마다 **pruning**을 정한다", "fidelity는 깊이, rung은 비교 지점, pruning은 중단 정책이다.", ["fidelity", "rung", "pruning"]),
    scene("축소", "후보는 ÷3, 목표는 ×3이 된다", "7절 · η=3", "목표까지 학습", [["9@1", "첫 rung"], ["3@3", "둘째"], ["1@9", "마지막"]], "**9@1**에서 **1@9**까지 셋으로 나눈다", "후보 수와 누적 목표가 9@1, 3@3, 1@9로 바뀐다.", ["9@1", "3@3", "1@9"]),
    scene("비용", "새로 쓰는 양은 21단위다", "8절 · 이어 학습", "이어서 씀", [["이어 학습", "9+6+6=21"], ["다시 시작", "9+9+9=27"], ["전부 9", "81단위"]], "**이어 학습**은 21, **다시 시작**은 27이다", "이어 학습은 21, 다시 시작은 27이고, 전부 9를 채우면 81단위다.", ["이어 학습", "다시 시작", "전부 9"]),
    scene("원문", "원문 반복에도 9·3·1이 나온다", "9절 · Hyperband", "자원이 됨", [["알고리즘 1", "안쪽 반복"], ["n=9, η=3", "r=1"], ["9·3·1", "1·3·9"], ["전체 아님", "bracket 하나", "warn"]], "**9·3·1** 경로는 Hyperband **전체 아님**", "알고리즘 1에 n=9, η=3을 넣으면 9·3·1이 나오지만 전체 아님을 기억한다.", ["알고리즘 1", "n=9, η=3", "9·3·1", "전체 아님"]),
    scene("감사", "확인한 20개 중 4개를 놓쳤다", "10절 · 4/20", "끝까지 확인", [["중단 100", "결과 모름"], ["표본 20", "끝까지"], ["채택 4", "20%"], ["80개", "모름", "warn"]], "분모는 **표본 20**이라 **채택 4**는 20%다", "중단 100 가운데 표본 20을 끝까지 돌려 채택 4를 얻었다. 80개는 모른다.", ["중단 100", "표본 20", "채택 4", "80개"]),
    scene("늦은 상승", "B는 0.85로 기준을 넘는다", "11절 · 재개", "9단위까지 감", [["B 0.63", "3단위 중단"], ["B 0.85", "기준 0.80"], ["상태 복구", "갱신기·난수"], ["독립 평가", "최종 확인"]], "**B 0.85**는 놓친 후보다", "B 0.63에서 멈췄지만 따로 돌리면 B 0.85다. 상태 복구와 독립 평가를 살핀다.", ["B 0.63", "B 0.85", "상태 복구", "독립 평가"]),
  ],
};
