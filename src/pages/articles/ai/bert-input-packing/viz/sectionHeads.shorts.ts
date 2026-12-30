import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 절 머리 그림 3개: overview(#overview), special-tokens(#special-tokens), boundary(#boundary).
 * aligned-tensors 절은 기존 AlignedSlotsViz가 절 전체를 보이므로 그대로 절 머리에 둔다.
 * 개요는 세 벡터의 합과 PAD 키를 가리는 마스크를 나누어 보여 준다.
 * 값은 모두 본문에 있는 것이다: [CLS] A [SEP] B [SEP] [PAD], 네 tensor(input_ids·position_ids·token_type_ids·attention_mask),
 * PAD key의 logit에 −∞, 사전·길이·padding·type-vocab·shape/dtype/첫 fixture 값.
 */
const SLOTS = [
  { x: C[0], y: R[0] },
  { x: C[1], y: R[0] },
  { x: C[1], y: R[1] },
  { x: C[0], y: R[1] },
  { x: C[0], y: R[2] },
  { x: C[1], y: R[2] },
] as const;

const INPUT_SLOTS = [SLOTS[0], SLOTS[1], SLOTS[3], SLOTS[4], SLOTS[5], SLOTS[2]];

type Item = readonly [label: string, role: string, tone?: ShortNode["tone"]];
/** [상자 수, 버튼 이름, 제목, 부제, 결론, 설명] */
type Beat = readonly [use: number, label: string, title: string, subtitle: string, takeaway: string, narration: string];

const norm = (v: string) => v.replace(/\*\*/g, "").replace(/[\s·・]/g, "").toLowerCase();

function head(tag: string, question: string, items: readonly Item[], beats: readonly Beat[], separate = false): Omit<ShortExplainerSpec, "id"> {
  let before = 0;
  return {
    tag,
    question,
    scenes: beats.map(([use, label, title, subtitle, takeaway, narration]) => {
      const nodes: ShortNode[] = items.slice(0, use).map(([l, role, tone], i) => ({
        id: `n${i}`,
        label: l,
        role,
        x: (separate ? INPUT_SLOTS : SLOTS)[i].x,
        y: (separate ? INPUT_SLOTS : SLOTS)[i].y,
        tone: tone ?? (i === use - 1 ? "accent" : "base"),
      }));
      // 마스크는 PAD 키를 닫는다. 세 임베딩을 더하는 길과 분리한다.
      const links = separate
        ? [[0, 1], [0, 2], [3, 4], [0, 5], [1, 5], [2, 5]]
        : nodes.slice(1).map((_, i) => [i, i + 1]);
      const edges = links.filter(([, to]) => to < use).map(([from, to]) => ({ from: nodes[from].id, to: nodes[to].id }));
      const diagram: ShortDiagram = {
        nodes,
        edges,
        pulses: edges.filter(({ to }) => to === nodes[use - 1].id).map((edge) => ({ ...edge, kind: "payload" })),
        highlight: nodes.slice(before).map((n) => n.id),
      };
      before = use;
      const text = norm(takeaway + narration);
      return {
        label,
        title,
        subtitle,
        diagram,
        takeaway,
        narration,
        mentions: nodes.slice(use > 2 ? use - 2 : 0).map((n) => n.label).filter((l) => text.includes(norm(l))),
      };
    }),
  };
}

export const OVERVIEW_HEAD_SHORT: ShortExplainerSpec = { id: "bip-head-overview", ...head("네 입력", "토큰 줄 하나에 어떤 줄을 더 맞춰야 할까?", [
  ["토큰 줄", "[CLS] A [SEP]…"],
  ["위치 줄", "칸 순서"],
  ["구간 줄", "A·B 소속"],
  ["mask 줄", "PAD 칸은 0"],
  ["PAD key", "가중치 0"],
  ["세 줄 합", "e_i, 첫 층 입력"],
], [
  [3, "위치·구간", "토큰 줄의 각 칸에 위치 번호와 A·B 소속을 붙인다", "1절 · 위치 줄과 구간 줄", "**위치 줄**은 칸 순서, **구간 줄**은 A·B 소속이다", "[CLS] A [SEP] B [SEP] 뒤에 [PAD]를 붙인 토큰 줄이 먼저 있고, 각 실제 칸에는 절대 위치 번호를 붙인다. 원 BERT는 learned position table의 범위를 넘는 번호를 자동으로 외삽하지 않는다. 구간 줄은 [SEP]이 표시한 경계를 따라 A 쪽과 B 쪽을 token-type row로 가르며, checkpoint의 type-vocab 크기가 1이면 두 구간 ID를 가정하면 안 된다."],
  [5, "패딩", "attention mask는 내용이 아닌 PAD key만 닫는다", "1절 · mask 줄", "**mask 줄**은 PAD key의 logit에 −∞를 더한다", "실제 칸의 mask는 1이고 PAD 칸은 0이다. 0인 key의 logit에 −∞를 더하면 weight가 0이 된다. 어휘의 [MASK] token과 padding용 attention mask는 이름만 비슷한 다른 물체다."],
  [6, "합", "토큰·위치·구간 줄은 row를 조회해 더한다", "1절 · mask 줄은 합에 들어가지 않는다", "**세 줄 합** e_i가 첫 encoder layer의 입력이다", "토큰·위치·구간 줄은 embedding row를 하나씩 조회해 더한 세 줄 합 e_i가 되어 첫 encoder layer에 들어간다. mask 줄은 이 합에 들어가지 않고 attention score 단계에서 PAD key만 닫는다."],
], true) };

export const SPECIAL_TOKENS_HEAD_SHORT: ShortExplainerSpec = { id: "bip-head-special", ...head("특수 토큰", "[CLS]·[SEP]·[PAD]는 각각 무엇을 표시할까?", [
  ["[CLS]", "첫 칸"],
  ["[SEP]", "구간 끝"],
  ["[PAD]", "길이 맞춤"],
  ["ID 확인", "tokenizer config"],
  ["mask 0", "key에서 제외"],
], [
  [3, "세 토큰", "[CLS]는 첫 칸, [SEP]은 구간 끝, [PAD]는 길이를 맞추는 빈 칸이다", "2절 · 순서와 경계", "**[CLS]**는 첫 칸, **[SEP]**은 구간 끝, **[PAD]**는 빈 칸이다", "[CLS]는 sequence head가 읽을 첫 slot이고 [SEP]은 segment가 끝나는 자리를 표시한다. [PAD]는 batch의 길이를 맞추려고 채우는 빈 slot이다. 문장 쌍은 [CLS] A [SEP] B [SEP] 순서로 놓인다."],
  [4, "ID", "토큰 ID는 이름으로 추측하지 않는다", "2절 · ID 계약", "**ID 확인**은 이름이 아니라 설정 파일에서 한다", "어떤 token도 이름만 보고 ID를 추측하지 않는다. ID 확인은 tokenizer config에서 하고, 그 번호가 checkpoint의 embedding row와 맞아야 한다."],
  [5, "제외", "[PAD]는 내용이 아니므로 key에서 빠진다", "2절 · PAD가 3절로 이어지는 곳", "**mask 0**인 [PAD]는 key에서 빠진다", "[PAD]는 내용이 아니라서 attention_mask가 0이고, 그 칸은 key로 읽히지 않는다(3절)."],
]) };

export const BOUNDARY_HEAD_SHORT: ShortExplainerSpec = { id: "bip-head-boundary", ...head("입력 계약", "release 전에 무엇을 고정해야 같은 입력이 나올까?", [
  ["어휘표 버전", "special ID 포함"],
  ["최대 길이", "position 표 범위"],
  ["padding·자름", "train·serve 일치"],
  ["type 표", "row가 하나일 수도"],
  ["tensor 기록", "shape·dtype·값"],
], [
  [3, "고정", "어휘표 버전·최대 길이·padding 정책을 checkpoint와 함께 고정한다", "4절 · 고정할 항목", "**어휘표 버전**, **최대 길이**, **padding·자름**을 함께 고정한다", "Tokenizer revision, 곧 어휘표 버전은 vocabulary와 special-token ID를 checkpoint digest와 묶는다. 최대 길이는 position table의 범위와 task 증거가 남는 길이를 함께 보고 정한다. padding·자름은 left·right 정책과 label alignment를 train과 serve에서 맞춘다."],
  [4, "type", "type-vocab이 하나뿐인 checkpoint도 있다", "4절 · token_type_ids의 한계", "**type 표**의 row가 하나뿐일 수도 있다", "token_type_ids는 A·B 소속을 나타내지만 checkpoint에 type-vocab row가 하나뿐일 수도 있다. 그래서 type 표의 크기를 확인하기 전에는 두 구간 ID가 있다고 가정하지 않는다."],
  [5, "기록", "네 tensor의 shape·dtype·첫 값을 저장해 둔다", "4절 · tensor receipt", "**tensor 기록**으로 release 전 입력을 다시 대조한다", "tensor 기록, 곧 Tensor receipt는 네 tensor의 shape·dtype·첫 fixture 값을 저장한 것이다. Hugging Face 문서는 현재 API의 shape와 의미를 확인하는 출처일 뿐, 특정 checkpoint가 optional tensor를 모두 같은 방식으로 쓴다는 뜻은 아니다."],
]) };
