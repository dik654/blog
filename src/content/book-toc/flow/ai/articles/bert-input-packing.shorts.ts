// 장면 1 overview, 장면 2 special-tokens, 장면 3 aligned-tensors, 장면 4 boundary
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/bert-input-packing(1권 3부 11장 11.2절). 장 층(chapter:encoder-bert)의 "입력 포장" 칸(C1·R1)을 확대한 그림이다.
 * 장면 i ↔ 본문 절(4개, 순서 그대로): 위 주석의 목록과 같다. paper-bert-input은 boundary 안의 인용 블록이라 절이 아니다.
 * 무대 틀: 주인공 "숫자 묶음"(속이 빈 분홍 원)은 장 층과 같은 자리(C0·R0)에 있고 이 글의 값은 [CLS] A [SEP] B [SEP] [PAD] 여섯 칸이다.
 * 앞 칸(BERT)에서 받는 것은 PAD만 빼고 읽는 인코더가 필요로 하는 입력이고, 다음 칸(MLM)에 넘기는 것은 정렬된 네 tensor다.
 * 숫자는 모두 글에 있는 값이다: 여섯 칸, 네 tensor(input_ids·position_ids·token_type_ids·attention_mask), e_i = E_tok[x_i] + E_pos[i] + E_seg[s_i],
 * PAD key의 logit에 −∞(weight 0).
 * 질문 하나: 한 문장 쌍을 읽을 때 토큰 번호 말고 왜 세 줄이 더 필요한가?
 */
const ZOOM = { path: ["1권 이론", "트랜스포머", "인코더와 BERT"], origin: { x: 222, y: 99 } } as const;

const norm = (v: string) => v.replace(/\*\*/g, "").replace(/[\s·・]/g, "").toLowerCase();
type Spec = readonly [label: string, role: string, tone?: ShortNode["tone"]];
const SLOTS = [
  { id: "s1", x: C[1], y: R[0] },
  { id: "s2", x: C[1], y: R[1] },
  { id: "s3", x: C[0], y: R[1] },
  { id: "s4", x: C[0], y: R[2] },
] as const;

/** 숫자 묶음(req)에서 시작해 s1→s2→s3→s4로 이어지는 같은 길. 마지막 상자가 이번 장면의 새 요소다. */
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
  id: "flow-bert-input-packing",
  tag: "BERT 입력 포장",
  question: "한 문장 쌍을 읽을 때 토큰 번호 말고 왜 세 줄이 더 필요할까?",
  scenes: [
    scene(
      "개요",
      "토큰 한 줄이 같은 길이의 네 줄로 늘어난다",
      "1절 · 네 tensor 한 줄",
      "여섯 칸",
      [["input_ids", "토큰 번호"], ["세 줄", "위치·소속·mask"]],
      "토큰 번호 한 줄에 **세 줄**을 더 맞춘다",
      "숫자 묶음은 여섯 칸의 토큰 줄이고, 그 칸마다 input_ids는 토큰 번호만 담는다. 이것만으로는 칸의 순서도, 어느 문장 소속인지도, 내용인지 PAD인지도 말해 주지 않는다. 그래서 position_ids·token_type_ids·attention_mask 세 줄을 더해 같은 길이의 네 tensor로 맞춘다.",
      ["숫자 묶음", "input_ids", "세 줄"],
    ),
    scene(
      "특수 토큰",
      "[CLS]는 첫 칸, [SEP]은 구간 끝, [PAD]는 길이를 맞추는 빈 칸이다",
      "2절 · 순서와 경계",
      "여섯 칸",
      [["[CLS]", "첫 칸"], ["[SEP]", "구간 끝"], ["[PAD]", "길이 맞춤", "warn"]],
      "**[PAD]**는 내용이 아니라 길이를 맞추는 칸이다",
      "숫자 묶음의 첫 칸 [CLS]는 sequence head가 읽을 자리이고, [SEP]은 segment가 끝나는 자리를 표시한다. [PAD]는 batch 길이를 맞추는 빈 칸이어서 내용으로 읽지 않는다. 어떤 token도 이름만 보고 ID를 추측하지 않고 tokenizer config에서 확인한다.",
      ["숫자 묶음", "[CLS]", "[SEP]", "[PAD]"],
    ),
    scene(
      "정렬",
      "세 row를 더한 e_i가 첫 층에 들어가고 PAD 열은 −∞로 닫힌다",
      "3절 · e_i = E_tok[x_i] + E_pos[i] + E_seg[s_i]",
      "네 줄",
      [["세 row 합", "e_i로 더함"], ["mask 줄", "더하지 않음"], ["PAD 열", "logit −∞", "warn"]],
      "**mask 줄**은 더하는 값이 아니라 PAD key를 닫는 값이다",
      "숫자 묶음의 토큰·위치·소속 줄은 칸마다 embedding row를 하나씩 조회하고, 세 row 합 e_i가 첫 encoder layer로 들어간다. mask 줄은 이 합에 들어가지 않는다. attention score 단계에서 mask가 0인 PAD 열의 logit을 −∞로 닫아 weight를 0으로 만든다.",
      ["숫자 묶음", "세 row 합", "mask 줄", "PAD 열"],
    ),
    scene(
      "경계",
      "Tokenizer·길이·padding·type·기록은 checkpoint별 입력 계약이다",
      "4절 · release 전에 고정할 것",
      "네 tensor",
      [["사전 판본", "special ID 포함"], ["최대 길이", "position 표 범위"], ["padding·자름", "train·serve 일치"], ["tensor 기록", "shape·dtype·값"]],
      "**사전 판본**과 **tensor 기록**을 release 전에 고정한다",
      "숫자 묶음이 같은 네 tensor로 만들어지려면 사전 판본, 최대 길이, padding·자름 정책을 checkpoint와 함께 고정해야 한다. tensor 기록에는 네 tensor의 shape·dtype·첫 fixture 값을 저장한다. 특정 checkpoint가 optional tensor를 모두 같은 방식으로 쓴다는 뜻은 아니다.",
      ["숫자 묶음", "사전 판본", "padding·자름", "tensor 기록"],
    ),
  ],
};
