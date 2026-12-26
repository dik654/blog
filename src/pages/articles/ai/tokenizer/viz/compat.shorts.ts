import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: #token-id-embedding-matrix 끝 문단(같은 ID 42107이 tokenizer A에서는 ▁안녕하세요, B에서는 다른 token).
 */
const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });
const STR: ShortNode = N("str", "토큰 문자열", "▁안녕하세요", C[0], R[0], "accent");
const ID: ShortNode = N("id", "번호", "ID 42107", C[1], R[0]);
const VOCAB: ShortNode = N("vocab", "vocab", "128,000개 항목", C[0], R[1], "muted");
const ROW: ShortNode = N("row", "임베딩 행", "E[42107]", C[1], R[1], "store");
const MEAN: ShortNode = N("mean", "학습된 뜻", "체크포인트의 벡터", C[1], R[2]);
const OTHER: ShortNode = N("other", "다른 vocab", "42107이 다른 토큰", C[0], R[2], "warn");

export const COMPAT_SHORT: ShortExplainerSpec = {
  id: "tokenizer-compat",
  tag: "번호의 뜻",
  question: "토큰 번호는 왜 체크포인트와 같은 버전이어야 할까?",
  scenes: [
    {
      label: "번호 매김",
      title: "토큰 문자열에 번호가 붙는다",
      subtitle: "vocabulary 안의 색인일 뿐이다",
      diagram: { nodes: [STR, ID, VOCAB], edges: [{ from: "str", to: "id" }, { from: "vocab", to: "id", dashed: true }], pulses: [{ from: "str", to: "id", kind: "request" }], highlight: ["str", "id"] },
      takeaway: "**번호**는 vocabulary 안의 색인이고 뜻이 없다",
      narration: "tokenizer는 토큰 문자열 ▁안녕하세요에 번호 42107을 매긴다. 번호는 vocabulary 안의 색인일 뿐 숫자 자체에 뜻이 실려 있지 않다.",
      mentions: ["토큰 문자열", "번호", "42107"],
    },
    {
      label: "행 꺼내기",
      title: "번호는 표의 행을 가리킨다",
      subtitle: "embedding matrix의 한 줄",
      diagram: { nodes: [STR, ID, VOCAB, ROW], edges: [{ from: "str", to: "id" }, { from: "id", to: "row" }], pulses: [{ from: "id", to: "row", kind: "request" }], highlight: ["row"] },
      takeaway: "모델은 **번호**로 **임베딩 행** 하나를 꺼낸다",
      narration: "모델은 번호 42107로 임베딩 표에서 E[42107] 한 행을 꺼낸다. 번호는 특정 표의 특정 행을 가리키는 주소이다.",
      mentions: ["번호", "임베딩 행", "E[42107]"],
    },
    {
      label: "뜻",
      title: "그 행의 숫자가 체크포인트가 배운 뜻이다",
      subtitle: "표와 번호가 같은 버전이어야 맞는다",
      diagram: { nodes: [STR, ID, VOCAB, ROW, MEAN], edges: [{ from: "str", to: "id" }, { from: "id", to: "row" }, { from: "row", to: "mean" }], pulses: [{ from: "row", to: "mean", kind: "payload" }], highlight: ["mean"] },
      takeaway: "**학습된 뜻**은 번호와 체크포인트가 맞아야 이어진다",
      narration: "그 행의 숫자들이 체크포인트가 학습으로 얻은 벡터, 곧 학습된 뜻이다. tokenizer 버전과 체크포인트가 정확히 맞아야 같은 번호가 같은 뜻으로 계산된다.",
      mentions: ["학습된 뜻", "번호"],
    },
    {
      label: "버전이 다르면",
      title: "vocabulary가 바뀌면 같은 행이 다른 토큰의 뜻이 된다",
      subtitle: "번호만 같다고 같은 입력이 아니다",
      diagram: { nodes: [STR, ID, VOCAB, ROW, MEAN, OTHER], edges: [{ from: "str", to: "id" }, { from: "id", to: "row" }, { from: "row", to: "mean" }, { from: "other", to: "row", dashed: true }], highlight: ["other"] },
      takeaway: "**다른 vocab**의 42107은 같은 행을 다른 토큰으로 읽는다",
      narration: "다른 vocab에서 번호 42107이 다른 토큰을 가리키면 모델은 같은 임베딩 행을 그 다른 토큰의 뜻으로 읽는다. 그래서 tokenizer와 체크포인트를 한 묶음으로 버전까지 맞춘다.",
      mentions: ["다른 vocab", "임베딩 행", "42107"],
    },
  ],
};
