// 장면 1 overview, 2 black-box, 3 small-case, 4 inside-comparison, 5 why-parity, 6 feedback-terms, 7 agreement, 8 paper-validation-feedback, 9 adaptation, 10 boundary, 11 prediction-questions
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 글 머리 큰 그림: ai/validation-feedback-audit. 곁가지(더 읽기). */
const ZOOM = { path: ["4권 만들기", "자료에서 모델", "검증 설계", "점수 감사"], origin: { x: 222, y: 25 } } as const;

type Scene = readonly [label: string, title: string, subtitle: string, objectRole: string, box: string, role: string, takeaway: string, narration: string];

const SLOTS = [[C[1], R[1]], [C[0], R[1]], [C[0], R[2]], [C[1], R[2]], [C[1], R[3]], [C[0], R[3]]] as const;

/** 한 묶음 안에서는 상자가 하나씩 늘고, 새 묶음은 앞 묶음의 마지막 상자를 이어받아 다시 시작한다. */
function phase(list: readonly Scene[], carry: readonly [string, string] | null) {
  return list.map(([label, title, subtitle, objectRole, box, , takeaway, narration], index) => {
    const boxes: (readonly [string, string, string])[] = list.slice(0, index + 1).map((s, i) => [`${s[4]}-${i}`, s[4], s[5]]);
    if (carry) boxes.unshift(["carry", carry[0], carry[1]]);
    const nodes: ShortNode[] = [
      { id: "obj", label: "후보 A~E", role: objectRole, x: C[0], y: R[0], tone: "store" },
      ...boxes.map(([id, l, r], i): ShortNode => ({ id, label: l, role: r, x: SLOTS[i][0], y: SLOTS[i][1], tone: i === boxes.length - 1 ? "accent" : "base" })),
    ];
    const ids = nodes.map((n) => n.id);
    const edges = ids.slice(1).map((to, i) => ({ from: ids[i], to }));
    const last = edges[edges.length - 1];
    return {
      label,
      title,
      subtitle,
      diagram: { nodes, edges, pulses: [{ ...last, kind: "request" as const }], zoom: ZOOM, highlight: [last.to] },
      takeaway,
      narration,
      mentions: [box],
    };
  });
}

const PHASE_1: readonly Scene[] = [
  ["두 차이", "점수 하락과 순서 바뀜은 다르다", "1절 · 문제", "두 점수표", "값과 순서", "따로 본다", "**값과 순서**를 따로 따진다", "후보 A~E의 두 점수표를 값과 순서로 나눠 본다."],
  ["맞춤", "후보와 계산 조건부터 맞춘다", "2절 · 순서", "ID를 맞춤", "조건 맞춤", "지표·행", "**조건 맞춤**이 비교보다 먼저다", "후보 A~E를 같은 ID로 잇는 조건 맞춤부터 한다."],
  ["사례", "B/C와 D/E만 뒤집힌다", "3절 · 다섯 후보", "A는 −0.04", "뒤집힌 쌍", "B/C·D/E", "**뒤집힌 쌍**은 둘뿐이다", "후보 A~E의 순서에서 뒤집힌 쌍은 B/C와 D/E다."],
  ["보관", "값과 방향을 따로 보관한다", "4절 · 비교", "버전을 붙임", "두 가지 비교", "값·부호", "**두 가지 비교**를 섞지 않는다", "후보 A~E마다 점수를 붙이고 두 가지 비교를 한다."],
  ["대조", "행이 어긋났는지 먼저 본다", "5절 · 원인", "행을 대조", "구현 점검", "행·방향", "**구현 점검**이 분포 가설보다 앞이다", "후보 A~E의 점수가 다르면 구현 점검부터 한다."],
  ["이름", "세 가지에 이름을 붙인다", "6절 · 용어", "값과 쌍", "세 용어", "차이·일치", "**세 용어**는 차이·일치·적응을 가른다", "후보 A~E의 비교에 세 용어를 붙인다."],
];

const PHASE_2: readonly Scene[] = [
  ["일치율", "열 쌍 중 여덟 쌍이 같다", "7절 · 계산", "10쌍 비교", "8/10", "일치율 0.8", "**8/10**이 방향 일치율이다", "후보 A~E의 열 쌍 가운데 방향이 같은 것은 8/10이다."],
  ["Ladder", "충분히 나아져야 공개 값이 바뀐다", "8절 · 원문 규칙", "B→A→C", "공개 갱신", "0.26→0.24", "**공개 갱신**은 문턱을 넘을 때만 한다", "후보 A~E 중 B, A, C를 차례로 내면 공개 갱신은 A에서만 일어난다."],
  ["수정", "고친 계기도 기록한다", "9절 · 적응", "행 버그", "수정 이력", "본 점수", "**수정 이력**에 본 점수를 잇는다", "후보 A~E의 점수를 보고 고친 것은 수정 이력에 남긴다."],
  ["한계", "0.8은 다음 순서를 보장하지 않는다", "10절 · 한계", "이번 비교", "안 쓴 자료", "마지막 평가", "**안 쓴 자료**로 마지막 평가를 한다", "후보 A~E의 0.8을 넘어 안 쓴 자료에서 다시 본다."],
];

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-vfa-art",
  tag: "3장 더 읽기",
  question: "점수가 어긋나면 무엇부터?",
  scenes: [...phase(PHASE_1, null), ...phase(PHASE_2, ["세 용어", "차이·일치"])],
};
