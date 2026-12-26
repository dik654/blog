import type { ShortScene, ShortExplainerSpec, ShortNode } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";
import { withBranches } from "./chapter-branches.ts";

// 1부 그림의 ‘단어 벡터’ 칸을 펼친다. 두 글의 예시 표는 서로 독립적이다.
// 위쪽은 word2vec #case의 입력 표, 아래쪽은 distributional-semantics #overview의 관측 횟수다.
const zoom = { path: ["1권 이론", "하는 일", "단어 벡터"], origin: { x: 222, y: 99 } } as const;
const cat: ShortNode = { id: "cat", label: "cat", role: "단어 번호 2", x: C[0], y: R[0], tone: "accent" };
const table: ShortNode = { id: "table", label: "Word2Vec", role: "입력 표의 2번 행", x: C[1], y: R[0] };
const row: ShortNode = { id: "row", label: "입력 벡터", role: "[1, 2, 0]", x: C[1], y: R[1], tone: "store" };
const kitty: ShortNode = { id: "kitty", label: "고양이", role: "반려·먹이·공전", x: C[0], y: R[2], tone: "accent" };
const tally: ShortNode = { id: "tally", label: "분포 의미론", role: "함께 나온 횟수", x: C[1], y: R[2] };
const counts: ShortNode = { id: "counts", label: "빈도 벡터", role: "[4, 3, 0]", x: C[1], y: R[3], tone: "store" };
const lookup = [{ from: "cat", to: "table" }, { from: "table", to: "row" }];

export const WORD_VECTORS_FLOW_SHORT: ShortExplainerSpec = {
  id: "flow-word-vectors",
  tag: "2장 단어 벡터",
  question: "고양이를 숫자 세 개로 나타낼 때 그 수는 어디서 올까?",
  scenes: ([
    {
      label: "두 예시",
      title: "표에서 값을 읽을 수도, 이웃을 직접 셀 수도 있다",
      subtitle: "위는 영어 예문, 아래는 한국어 예문을 쓴다",
      diagram: {
        nodes: [cat, { ...table, tone: "muted" }, kitty, { ...tally, tone: "muted" }],
        zoom,
        highlight: ["cat", "kitty"],
      },
      takeaway: "**cat**은 번호로 찾고 **고양이**는 주변 단어를 센다",
      narration: "첫 예시에서는 cat에 단어 번호 2를 붙였다. Word2Vec이 이 번호로 표에서 무엇을 읽는지 본다. 다음 예시에서는 분포 의미론의 한 방법으로 고양이와 함께 나온 단어를 센다.",
      mentions: ["cat", "단어 번호 2", "Word2Vec", "고양이", "분포 의미론"],
    },
    {
      label: "행 읽기",
      title: "cat의 번호 2로 입력 표에서 세 수를 꺼낸다",
      subtitle: "2.1절 · Word2Vec에서 단어 쌍을 고르고 표 읽기",
      diagram: {
        nodes: [cat, table, row, { ...kitty, tone: "muted" }, { ...tally, tone: "muted" }],
        edges: lookup,
        pulses: [{ from: "cat", to: "table", kind: "request" }, { from: "table", to: "row", kind: "payload" }],
        zoom,
        highlight: ["table", "row"],
      },
      takeaway: "**입력 벡터**는 2번 행에 적힌 **[1, 2, 0]**이다",
      narration: "Word2Vec 예시에서 cat을 입력으로 쓰면 입력 표의 2번 행을 읽는다. 그 행에 적힌 세 수가 입력 벡터다. 여기서는 읽는 순서를 보려고 표의 값을 미리 정해 두었다.",
      mentions: ["Word2Vec", "cat", "입력 표의 2번 행", "입력 벡터", "[1, 2, 0]"],
    },
    {
      label: "횟수 세기",
      title: "고양이 옆에 반려는 네 번, 먹이는 세 번 나왔다",
      subtitle: "2.2절 · 분포 의미론에서 관측한 횟수로 벡터 만들기",
      diagram: {
        nodes: [{ ...cat, tone: "muted" }, { ...table, tone: "muted" }, { ...row, tone: "muted" }, kitty, tally, counts],
        edges: [...lookup, { from: "kitty", to: "tally" }, { from: "tally", to: "counts" }],
        pulses: [{ from: "kitty", to: "tally", kind: "request" }, { from: "tally", to: "counts", kind: "payload" }],
        zoom,
        highlight: ["tally", "counts"],
      },
      takeaway: "**빈도 벡터**의 세 수 **[4, 3, 0]**은 각각 횟수다",
      narration: "분포 의미론 예시에서는 고양이와 함께 나온 횟수를 반려·먹이·공전 순서로 적는다. 반려는 네 번, 먹이는 세 번 나왔다. 공전은 한 번도 나오지 않아 마지막에 0을 쓴다.",
      mentions: ["분포 의미론", "고양이", "함께 나온 횟수", "반려·먹이·공전", "빈도 벡터", "[4, 3, 0]"],
    },
  ] satisfies ShortScene[]).map(withBranches("word-vectors")),
};
