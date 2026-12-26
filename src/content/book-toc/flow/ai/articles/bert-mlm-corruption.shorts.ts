// 장면 1 overview, 장면 2 corruption, 장면 3 objective, 장면 4 boundary
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/bert-mlm-corruption(1권 3부 11장 11.3절). 장 층(chapter:encoder-bert)의 "MLM" 칸(C0·R1)을 확대한 그림이다.
 * 장면 i ↔ 본문 절(4개, 순서 그대로): 위 주석의 목록과 같다. paper-bert-mlm은 boundary 안의 인용 블록이라 절이 아니다.
 * 무대 틀: 주인공 "숫자 묶음"(속이 빈 분홍 원)은 장 층과 같은 자리(C0·R0)에 있다. 첫 장면은 장 층의 MLM 장면(원문 보존, 1,500 선택)과 이어진다.
 * 숫자는 모두 글에 있는 값이다: 선택 가능한 토큰 10,000개, 선택 15%인 1,500개, MASK 1,200·random 150·unchanged 150, 손실 L = −Σ_{i∈M} log p(x_i | x̃).
 * 질문 하나: 양쪽을 보는 인코더가 정답을 베끼지 못하게 하려면?
 */
const ZOOM = { path: ["1권 이론", "트랜스포머", "인코더와 BERT"], origin: { x: 66, y: 99 } } as const;

const norm = (v: string) => v.replace(/\*\*/g, "").replace(/[\s·・]/g, "").toLowerCase();
type Spec = readonly [label: string, role: string, tone?: ShortNode["tone"]];
const SLOTS = [
  { id: "s1", x: C[1], y: R[0] },
  { id: "s2", x: C[1], y: R[1] },
  { id: "s3", x: C[0], y: R[1] },
] as const;

/** 숫자 묶음(req)에서 시작해 s1→s2→s3으로 이어지는 같은 길. 마지막 상자가 이번 장면의 새 요소다. */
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
  const nodes: ShortNode[] = [{ id: "req", label: "숫자 묶음", role: reqRole, x: C[0], y: R[0], tone: "accent" }];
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
      pulses: [{ from: steps.length > 1 ? SLOTS[steps.length - 2].id : "req", to: last, kind: "payload" as const }],
      zoom: ZOOM,
      highlight: [last],
    },
    takeaway,
    narration,
    mentions: mentions.filter((m) => norm(takeaway + narration).includes(norm(m))),
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-bert-mlm",
  tag: "MLM 오염",
  question: "양쪽을 보는 인코더가 정답을 베끼지 못하게 하려면?",
  scenes: [
    scene(
      "개요",
      "정답은 보존하고 모델이 보는 입력만 오염시킨다",
      "1절 · 베끼기 막기",
      "토큰 줄",
      [["복사 지름길", "그대로 보이면 베낌", "warn"], ["정답 보존", "오염 전 ID"], ["오염 입력", "모델이 보는 줄"]],
      "**오염**은 입력에만 하고 정답은 그대로 둔다",
      "숫자 묶음은 토큰 줄이고 줄마다 정답 토큰 ID가 있다. 양방향 인코더가 원래 토큰을 그대로 본 채 그 ID를 맞히면 복사 지름길이 생긴다. 그래서 오염 전 정답은 보존하고, 모델에 보여 주는 오염 입력만 바꾼다.",
      ["숫자 묶음", "복사 지름길", "정답 보존", "오염 입력"],
    ),
    scene(
      "오염",
      "10,000개에서 1,500개를 고르고 1,200·150·150으로 나눈다",
      "2절 · 두 번의 뽑기",
      "토큰 10,000개",
      [["15% 선택", "10,000의 1,500"], ["80·10·10", "M 안의 비율"]],
      "**15%**를 먼저 고르고 그 안에서 80·10·10으로 나눈다",
      "숫자 묶음에서 선택 가능한 토큰은 10,000개이고, 먼저 15%인 1,500개를 정답 위치로 고른다. 그다음 이 1,500개 안에서만 MASK 1,200개, random 150개, 그대로 150개로 입력을 나눈다. 80·10·10은 전체가 아니라 선택된 위치 안의 비율이고, 실제 배치의 개수는 기대값과 다를 수 있다.",
      ["숫자 묶음", "15% 선택", "80·10·10"],
    ),
    scene(
      "손실",
      "손실은 선택 위치의 원래 토큰 확률에만 붙는다",
      "3절 · 전체를 읽고 일부만 채점",
      "오염 입력",
      [["전체 읽기", "오염 입력 x̃"], ["선택 위치만", "M에서만 합"], ["−log p", "정답 확률의 벌점"]],
      "손실은 **선택 위치**에만 붙는다",
      "모델은 오염된 입력 x̃ 전체를 양쪽으로 읽지만 정답은 선택된 위치에만 있다. 선택 위치만 원래 토큰의 확률 p에 −log p를 취해 더한다. 그래서 MLM은 전체 시퀀스의 우도도, 왼쪽에서 오른쪽으로 가는 다음 토큰 우도도 아니다.",
      ["숫자 묶음", "전체 읽기", "선택 위치만", "−log p"],
    ),
    scene(
      "기록",
      "원 논문 값과 후속 정책은 자동으로 같지 않아 recipe로 남긴다",
      "4절 · 동적 마스킹과 제외 규칙",
      "오염된 묶음",
      [["원 BERT 값", "15%·80·10·10"], ["후속 recipe", "자동으로 같지 않음", "warn"], ["recipe 기록", "마스킹·제외 규칙"]],
      "동적 마스킹과 제외 규칙은 **recipe 기록**에 남긴다",
      "원 BERT가 정한 것은 15%를 고르는 일과 선택된 위치의 80·10·10 오염, 마스크된 토큰 예측이다. 실제 개수나 후속 동적 마스킹 recipe가 자동으로 같다는 뜻은 아니다. 그래서 동적 마스킹, random 토큰 정책, 특수 토큰 제외를 recipe 기록으로 남긴다.",
      ["숫자 묶음", "원 BERT 값", "후속 recipe", "recipe 기록"],
    ),
  ],
};
