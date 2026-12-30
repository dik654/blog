import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: #wordpiece. 값은 글의 unhappiness 추적(cursor 0 un, cursor 2 ##happi, cursor 7 ##ness)과 [UNK] 정책.
 */
const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });
const WORD: ShortNode = N("word", "단어", "unhappiness", C[0], R[0], "accent");
const RANGE: ShortNode = N("range", "탐색 범위", "공백·구두점 규칙", C[1], R[0]);
const LIST: ShortNode = N("list", "조각 목록", "어휘표의 항목", C[0], R[1], "muted");
const C0: ShortNode = N("c0", "커서 0", "un", C[1], R[1], "store");
const C2: ShortNode = N("c2", "커서 2", "##happi", C[0], R[2], "store");
const C7: ShortNode = N("c7", "커서 7", "##ness", C[1], R[2], "store");
const UNK: ShortNode = N("unk", "[UNK]", "단어 전체로", C[0], R[3], "warn");

export const WORDPIECE_SHORT: ShortExplainerSpec = {
  id: "tokenizer-wordpiece",
  tag: "WordPiece",
  question: "WordPiece는 한 단어를 어떤 순서로 조각낼까?",
  scenes: [
    {
      label: "탐색 범위",
      title: "먼저 단어의 경계를 정한다",
      subtitle: "공백·구두점 규칙이 범위를 만든다",
      diagram: { nodes: [WORD, RANGE, LIST], edges: [{ from: "word", to: "range" }, { from: "list", to: "range", dashed: true }], pulses: [{ from: "word", to: "range", kind: "request" }], highlight: ["word", "range"] },
      takeaway: "**탐색 범위**가 정해져야 조각 찾기가 시작된다",
      narration: "BERT 방식은 공백과 구두점 규칙으로 탐색 범위를 먼저 정한다. 이 범위 안의 단어 unhappiness에서 조각을 찾는다.",
      mentions: ["단어", "탐색 범위"],
    },
    {
      label: "커서 0",
      title: "맞는 조각 중 가장 긴 것을 고른다",
      subtitle: "커서 0에서 일치하는 가장 긴 조각은 un",
      diagram: { nodes: [WORD, RANGE, LIST, C0], edges: [{ from: "range", to: "c0" }], pulses: [{ from: "range", to: "c0", kind: "request" }], highlight: ["c0"] },
      takeaway: "**커서 0**에서 un을 읽고 두 칸 간다",
      narration: "커서 0에서 시작하는 조각 가운데 어휘표에 있는 가장 긴 것은 un이다. 고른 조각 뒤로 커서를 옮겨 같은 일을 반복한다.",
      mentions: ["커서 0", "un"],
    },
    {
      label: "커서 2·7",
      title: "##가 붙은 조각을 이어 간다",
      subtitle: "##는 단어 중간에서 시작하는 조각에 붙는다",
      diagram: { nodes: [WORD, RANGE, LIST, C0, C2, C7], edges: [{ from: "range", to: "c0" }, { from: "c0", to: "c2" }, { from: "c2", to: "c7" }], pulses: [{ from: "c2", to: "c7", kind: "request" }], highlight: ["c2", "c7"] },
      takeaway: "**커서 2**에서 ##happi를, **커서 7**에서 ##ness를 고른다",
      narration: "커서 2에서 ##happi, 커서 7에서 ##ness를 골라 un ##happi ##ness가 된다. ##는 이 조각이 단어 중간에서 시작한다는 어휘표의 표시다. 형태소 경계와 일치할 필요는 없다.",
      mentions: ["커서 2", "커서 7", "##happi", "##ness"],
    },
    {
      label: "UNK",
      title: "커서 7에서 막히면?",
      subtitle: "남은 ness를 읽을 조각이 없는 경우",
      diagram: {
        nodes: [WORD, RANGE, LIST, C0, C2, N("c7", "커서 7", "맞는 조각 없음", C[1], R[2], "warn"), UNK],
        edges: [{ from: "word", to: "range" }, { from: "range", to: "c0" }, { from: "c0", to: "c2" }, { from: "c2", to: "c7" }, { from: "c7", to: "unk", dashed: true }],
        pulses: [{ from: "c7", to: "unk", kind: "request" }],
        highlight: ["c7", "unk"],
      },
      takeaway: "BERT는 **단어** 전체를 **[UNK]**로 바꾼다",
      narration: "다른 어휘표에서 un과 ##happi까지 찾았지만 커서 7에서 남은 ness를 읽을 조각이 없다고 하자. 전통적인 BERT 방식은 앞서 찾은 조각도 버리고 단어 전체를 [UNK]로 바꿀 수 있다. 바이트로 대체하는 방식과 결과가 다를 수 있으므로 어휘표에 없는 글자도 넣어 확인한다.",
      mentions: ["커서 7", "[UNK]", "단어"],
    },
  ],
};
