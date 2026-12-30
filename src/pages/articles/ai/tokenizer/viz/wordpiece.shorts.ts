import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: #wordpiece. 값은 글의 unhappiness 추적(cursor 0 un, cursor 2 ##happi, cursor 7 ##ness)과 [UNK] 정책.
 */
const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });
const WORD: ShortNode = N("word", "단어", "unhappiness", C[0], R[0], "accent");
const RANGE: ShortNode = N("range", "탐색 범위", "공백·구두점 규칙", C[1], R[0]);
const LIST: ShortNode = N("list", "조각 목록", "vocabulary 조각", C[0], R[1], "muted");
const C0: ShortNode = N("c0", "커서 0", "un", C[1], R[1], "store");
const C2: ShortNode = N("c2", "커서 2", "##happi", C[0], R[2], "store");
const C7: ShortNode = N("c7", "커서 7", "##ness", C[1], R[2], "store");
const UNK: ShortNode = N("unk", "[UNK]", "단어 전체로", C[0], R[3], "warn");

export const WORDPIECE_SHORT: ShortExplainerSpec = {
  id: "tokenizer-wordpiece",
  tag: "WordPiece 한 판",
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
      title: "현재 위치에서 가장 긴 조각을 고른다",
      subtitle: "longest-match-first",
      diagram: { nodes: [WORD, RANGE, LIST, C0], edges: [{ from: "range", to: "c0" }], pulses: [{ from: "range", to: "c0", kind: "request" }], highlight: ["c0"] },
      takeaway: "**커서 0**에서 vocabulary의 가장 긴 조각 un을 고른다",
      narration: "커서 0에서 시작하는 조각 가운데 vocabulary에 있는 가장 긴 것은 un이다. 고른 조각 뒤로 커서를 옮겨 같은 일을 반복한다.",
      mentions: ["커서 0", "un"],
    },
    {
      label: "커서 2·7",
      title: "커서를 옮기며 ## 조각을 이어 붙인다",
      subtitle: "## 는 단어 시작이 아니라는 표시이다",
      diagram: { nodes: [WORD, RANGE, LIST, C0, C2, C7], edges: [{ from: "range", to: "c0" }, { from: "c0", to: "c2" }, { from: "c2", to: "c7" }], pulses: [{ from: "c2", to: "c7", kind: "request" }], highlight: ["c2", "c7"] },
      takeaway: "**커서 2**와 **커서 7**이 ##happi와 ##ness를 고른다",
      narration: "커서 2에서 ##happi, 커서 7에서 ##ness를 골라 un ##happi ##ness가 된다. ##는 형태소 표시가 아니라 단어의 시작이 아니라는 vocabulary의 관례이다.",
      mentions: ["커서 2", "커서 7", "##happi", "##ness"],
    },
    {
      label: "UNK",
      title: "남은 ness를 읽을 조각이 없다면 어떻게 될까?",
      subtitle: "다른 어휘표로 unhappiness를 읽는 예",
      diagram: {
        nodes: [WORD, RANGE, LIST, C0, C2, N("c7", "커서 7", "맞는 조각 없음", C[1], R[2], "warn"), UNK],
        edges: [{ from: "word", to: "range" }, { from: "range", to: "c0" }, { from: "c0", to: "c2" }, { from: "c2", to: "c7" }, { from: "c7", to: "unk", dashed: true }],
        pulses: [{ from: "c7", to: "unk", kind: "request" }],
        highlight: ["c7", "unk"],
      },
      takeaway: "전통적인 BERT 방식은 **단어** 전체를 **[UNK]** 하나로 바꿀 수 있다",
      narration: "다른 어휘표에서 un과 ##happi까지 찾았지만 커서 7에서 남은 ness를 읽을 조각이 없다고 하자. 전통적인 BERT 방식은 앞서 찾은 조각도 버리고 단어 전체를 [UNK]로 바꿀 수 있다. 바이트로 대체하는 방식과 결과가 다를 수 있으므로 어휘표에 없는 글자도 넣어 확인한다.",
      mentions: ["커서 7", "[UNK]", "단어"],
    },
  ],
};
