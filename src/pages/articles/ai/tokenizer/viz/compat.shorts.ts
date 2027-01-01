import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: #token-id-embedding-matrix 끝 문단(같은 ID 42107이 tokenizer A에서는 ▁안녕하세요, B에서는 다른 token).
 */
const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });
const STR: ShortNode = N("str", "토큰 문자열", "▁안녕하세요", C[0], R[0], "accent");
const ID: ShortNode = N("id", "번호", "ID 42107", C[1], R[0]);
const VOCAB: ShortNode = N("vocab", "어휘표 A", "128,000개 항목", C[0], R[1], "muted");
const ROW: ShortNode = N("row", "임베딩 행", "E[42107]", C[1], R[1], "store");
const MEAN: ShortNode = N("mean", "학습한 조각", "▁안녕하세요", C[1], R[2]);
const OTHER: ShortNode = N("other", "불일치", "입력과 벡터", C[0], R[2], "warn");

export const COMPAT_SHORT: ShortExplainerSpec = {
  id: "tokenizer-compat",
  tag: "번호의 뜻",
  question: "어휘표를 바꾸면 같은 번호로도 왜 뜻이 어긋날까?",
  scenes: [
    {
      label: "번호 매김",
      title: "어휘표에서 토큰 번호를 찾는다",
      subtitle: "어휘표 A에서 ‘▁안녕하세요’는 42107번이다",
      diagram: { nodes: [STR, ID, VOCAB], edges: [{ from: "str", to: "id" }, { from: "vocab", to: "id", dashed: true }], pulses: [{ from: "str", to: "id", kind: "request" }], highlight: ["str", "id"] },
      takeaway: "**번호**는 어휘표에서 토큰을 찾는 데 쓰는 값이다",
      narration: "어휘표 A에 항목이 128,000개 있고 토큰 문자열 ‘▁안녕하세요’의 번호는 42107이라고 가정한다. 숫자 자체에는 이 조각의 뜻이 담겨 있지 않다.",
      mentions: ["토큰 문자열", "어휘표 A", "번호", "42107"],
    },
    {
      label: "행 꺼내기",
      title: "번호는 표의 행을 가리킨다",
      subtitle: "42107번 행을 E[42107]로 쓴다",
      diagram: { nodes: [STR, ID, VOCAB, ROW], edges: [{ from: "str", to: "id" }, { from: "id", to: "row" }], pulses: [{ from: "id", to: "row", kind: "request" }], highlight: ["row"] },
      takeaway: "모델은 **번호**로 **임베딩 행** 하나를 꺼낸다",
      narration: "모델이 받은 번호는 42107이다. 이 번호로 임베딩 표에서 찾은 행이 E[42107]이다.",
      mentions: ["번호", "임베딩 행", "E[42107]"],
    },
    {
      label: "뜻",
      title: "42107번 행에는 어떤 벡터가 들어 있을까?",
      subtitle: "어휘표 A로 학습한 모델을 쓴다",
      diagram: { nodes: [STR, ID, VOCAB, ROW, MEAN], edges: [{ from: "str", to: "id" }, { from: "id", to: "row" }, { from: "row", to: "mean" }], pulses: [{ from: "row", to: "mean", kind: "payload" }], highlight: ["mean"] },
      takeaway: "**E[42107]**에는 ‘▁안녕하세요’의 벡터가 들어 있다",
      narration: "어휘표 A로 학습할 때 42107번에 해당한 조각은 ‘▁안녕하세요’다. 모델의 체크포인트에는 이 조각을 나타내도록 학습한 벡터가 임베딩 행 E[42107]에 저장돼 있다.",
      mentions: ["어휘표 A", "임베딩 행", "E[42107]", "▁안녕하세요"],
    },
    {
      label: "버전이 다르면",
      title: "어휘표만 바꾸면 모델의 42107번 행은 그대로다",
      subtitle: "어휘표 B에서는 다른 조각이 42107번이다",
      diagram: {
        nodes: [
          { ...STR, role: "다른 조각", tone: "warn" },
          ID,
          { ...VOCAB, label: "어휘표 B", role: "42107번 배정" },
          ROW, MEAN, OTHER,
        ],
        edges: [{ from: "str", to: "id" }, { from: "vocab", to: "id", dashed: true }, { from: "id", to: "row" }, { from: "row", to: "mean" }, { from: "mean", to: "other" }, { from: "vocab", to: "other", dashed: true }],
        pulses: [{ from: "id", to: "row", kind: "request" }],
        highlight: ["str", "row", "other"],
      },
      takeaway: "**다른 조각**에 42107번을 매겨도 **E[42107]**은 그대로다",
      narration: "어휘표 B에서 다른 조각에 42107번을 매겼다고 가정한다. 모델의 임베딩 행 E[42107]에는 여전히 ‘▁안녕하세요’의 벡터가 들어 있다. 입력한 조각과 모델이 학습한 조각 사이의 불일치를 막으려면 토크나이저와 체크포인트의 버전을 맞춰야 한다.",
      mentions: ["어휘표 B", "다른 조각", "임베딩 행", "E[42107]", "▁안녕하세요", "불일치"],
    },
  ],
};
