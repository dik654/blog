// 장면 1 overview, 장면 2 black-box, 장면 3 small-case, 장면 4 inside-history, 장면 5 why-state, 장면 6 search-terms, 장면 7 proposal-loop, 장면 8 tpe, 장면 9 paper-tpe, 장면 10 paper-optuna, 장면 11 parallel-boundary, 장면 12 prediction-questions
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/adaptive-hyperparameter-search(4권 1부 6.1의 곁가지). 장 흐름의 "설정 고르기" 칸에서 갈라진다.
 * 구체물은 학습 설정을 채점하는 ‘자료 한 행’이고, 손실·밀도·비율은 모두 본문의 설명용 가정이다.
 */
const ZOOM = { path: ["자료에서 모델", "탐색·앙상블", "설정 고르기", "다음 제안"], origin: { x: 222, y: 25 } } as const;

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
  id: "ahs-art",
  tag: "6.1 더 읽기",
  question: "다음엔 무엇을?",
  scenes: [
    scene("이어서", "앞선 결과로 다음 시도를 고른다", "1절 · 갈라지는 곳", "설정 채점에 씀", [["지난 결과", "설정과 점수"], ["다음 시도", "무작위 대신"]], "**지난 결과**를 보고 **다음 시도**를 고른다", "자료 한 행으로 채점한 지난 결과를 적어 두면 다음 시도를 더 좁혀 고를 수 있다.", ["지난 결과", "다음 시도"]),
    scene("왕복", "이력에서 제안하고 결과를 되돌린다", "2절 · 한 바퀴", "채점에 씀", [["이력", "설정·결과"], ["제안", "다음 설정"], ["실행·평가", "실제로 학습"], ["상태", "성공·중단·실패"]], "**제안**은 **실행·평가**를 거쳐 돌아온다", "이력에서 제안을 만들고 실행·평가를 한 뒤 상태를 붙여 되돌린다.", ["이력", "제안", "실행·평가", "상태"]),
    scene("두 후보", "손실 네 개로 무리를 나눠 둘을 본다", "3절 · 6 대 2", "손실을 냄", [["손실 넷", ".40 .25 .20 .35"], ["경계 0.30", "좋은 둘"], ["P는 6", ".30 ÷ .05"], ["Q는 2", ".20 ÷ .10"]], "**P는 6**, **Q는 2**라 P를 먼저 본다", "손실 넷을 경계 0.30으로 나누고 가정한 밀도를 넣으면 P는 6, Q는 2다.", ["손실 넷", "경계 0.30", "P는 6", "Q는 2"]),
    scene("한 행", "점수에는 학습량과 상태가 붙는다", "4절 · 이력 한 행", "점수를 만듦", [["설정", "무엇을"], ["점수", "관측값"], ["학습량", "얼마나"], ["실행 상태", "왜 비었나"]], "**실행 상태**까지 있어야 행이 완성된다", "설정, 점수, 학습량, 실행 상태를 한 행에 적어 중단과 실패를 가른다.", ["설정", "점수", "학습량", "실행 상태"]),
    scene("실패", "실패에 가짜 점수를 붙이지 않는다", "5절 · 빈 점수", "학습 중 멈춤", [["메모리 부족", "실패"], ["점수 없음", "관측 안 됨"], ["큰 손실", "채우지 않음", "warn"], ["원인 보존", "처리는 따로"]], "**큰 손실**로 바꾸지 않고 **원인 보존**을 한다", "메모리 부족이면 점수 없음일 수 있다. 큰 손실을 채우지 않고 원인 보존을 한다.", ["메모리 부족", "점수 없음", "큰 손실", "원인 보존"]),
    scene("이름", "기록, 근사, 가치에 이름이 붙는다", "6절 · 세 이름", "관측이 됨", [["history", "관측 기록"], ["surrogate", "근사 모델"], ["acquisition", "가치 규칙"]], "**history**에서 **acquisition**까지 잇는다", "history를 surrogate가 근사하고 acquisition이 다음 후보의 가치를 매긴다.", ["history", "surrogate", "acquisition"]),
    scene("추적", "완료 넷만 계산에 쓰고 P를 고른다", "7절 · 제안 시점", "같은 평가 조건", [["완료 넷", "두 분포"], ["남은 셋", "상태 그대로"], ["P 먼저", "6 > 2"], ["새 행", "결과가 와야"]], "**P 먼저** 돌려야 **새 행**이 생긴다", "완료 넷으로 분포를 만들고 남은 셋은 상태를 지킨다. P 먼저 실행해 새 행을 받는다.", ["완료 넷", "남은 셋", "P 먼저", "새 행"]),
    scene("비율", "좋은 밀도를 나머지 밀도로 나눈다", "8절 · l ÷ g", "손실이 갈림", [["l", "손실<0.30"], ["g", "나머지"], ["l ÷ g", "P 6, Q 2"]], "**l ÷ g**가 큰 쪽을 먼저 본다", "손실 0.30 미만으로 l, 나머지로 g를 만들고 l ÷ g를 견준다.", ["l", "g", "l ÷ g"]),
    scene("원문", "원문 식에 비율 6과 2를 넣는다", "9절 · γ=0.5", "비율로 바뀜", [["γ=0.5", "좋은 비중"], ["P는 12/7", "≈1.7143"], ["Q는 4/3", "≈1.3333"]], "**P는 12/7**, **Q는 4/3**이므로 비교값이 더 큰 P를 먼저 살핀다", "γ=0.5일 때 비율 6과 2를 각각 식에 넣으면 P는 12/7, Q는 4/3이다. 실제 손실이 얼마나 줄어들지는 실행해서 확인한다.", ["γ=0.5", "P는 12/7", "Q는 4/3"]),
    scene("구현", "기본 초기 관측은 네 개가 아니라 10이다", "10절 · 4.5.0", "네 번만 관측", [["Optuna 4.5", "l/g 최대"], ["초기 10회", "기본값"], ["네 개 계산", "가정일 뿐", "warn"]], "**초기 10회**라 **네 개 계산**은 가정이다", "Optuna 4.5의 기본은 초기 10회이므로 네 개 계산을 실제 실행 결과라 부르지 않는다.", ["Optuna 4.5", "초기 10회", "네 개 계산"]),
    scene("경계", "제안했다고 실행 가능이 보장되지 않는다", "11절 · 따로 검사", "평가에 남음", [["벌점", "실행 중 근처"], ["사후 제약", "성공 뒤 평가"], ["실행 전 검사", "타입·자원"], ["별도 평가", "최종 후보"]], "**실행 전 검사**와 **별도 평가**를 따로 둔다", "벌점과 사후 제약만으로는 부족해 실행 전 검사와 별도 평가를 둔다.", ["벌점", "사후 제약", "실행 전 검사", "별도 평가"]),
  ],
};
