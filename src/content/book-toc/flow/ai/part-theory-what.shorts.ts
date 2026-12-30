import type { ShortExplainerSpec, ShortNode } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";

/**
 * 부 층(1권 1부 모델이 하는 일을 먼저 본다) 흐름. 권 층 1부 장면(C1·R0)의 확대다: zoom.origin이 그 상자 가운데(222, 25)이고 경로가 "1권 이론 › 하는 일"이다.
 * 본문 대응: 책 목차 원장 1부의 두 장(token-to-next-token → word-vectors)과 장 요약, 2장은 word2vec·distributional-semantics 글의 첫 부분.
 * 무대 틀: 문장은 위 층과 같은 자리(C0·R0)이고, 장 상자는 같은 굽는 길(C1·R0, C1·R1)에 같은 모양·색으로 놓는다.
 */
const ZOOM = { path: ["1권 이론", "하는 일"], origin: { x: 222, y: 25 } } as const;
const REQ = (role: string, tone: ShortNode["tone"] = "accent"): ShortNode => ({ id: "req", label: "문장", role, x: C[0], y: R[0], tone });
const K1 = (tone: ShortNode["tone"] = "muted", role = "문장 → 토큰"): ShortNode => ({ id: "c1", label: "토큰 하나", role, x: C[1], y: R[0], tone });
const K2 = (tone: ShortNode["tone"] = "muted", role = "번호 → 숫자 행"): ShortNode => ({ id: "c2", label: "단어 벡터", role, x: C[1], y: R[1], tone });

export const THEORY_WHAT_FLOW_SHORT: ShortExplainerSpec = {
  id: "flow-theory-what",
  tag: "1부 하는 일",
  question: "모델은 문장을 어떻게 읽고 다음 토큰을 고를까?",
  scenes: [
    {
      label: "문장",
      title: "다음 토큰을 고르는 과정에서 벡터가 어디에 쓰일까?",
      subtitle: "모델의 전체 계산과 단어 벡터",
      diagram: { nodes: [REQ("글자 그대로"), K1(), K2()], zoom: ZOOM, highlight: ["req"] },
      takeaway: "**문장**을 번호로 바꾸고 벡터를 읽어 다음 토큰을 고른다",
      narration: "문장 한 줄이 들어오면 토큰 번호마다 벡터를 읽고 모델이 계산한 점수로 다음 토큰 하나를 고른다. 2장에서는 번호로 벡터를 읽는 단계로 돌아가 단어 벡터를 예로 살펴본다.",
      mentions: ["문장", "토큰 하나", "단어 벡터"],
    },
    {
      label: "1장",
      title: "문장이 토큰 번호로 바뀌고 모델이 다음 토큰을 고른다",
      subtitle: "1장 · 계산의 큰 그림과 토크나이저, 샘플링",
      diagram: {
        nodes: [REQ("번호로 바뀜"), K1("accent"), K2()],
        edges: [{ from: "req", to: "c1" }],
        pulses: [{ from: "req", to: "c1", kind: "request" }],
        zoom: ZOOM,
        highlight: ["c1"],
      },
      takeaway: "문장에 이어 쓸 **토큰 하나**를 확률에 따라 고른다",
      narration: "토크나이저가 문장을 토큰 번호의 줄로 바꾼다. 모델이 다음 토큰의 확률 분포를 계산하면 샘플링으로 토큰 하나를 고른다.",
      mentions: ["토큰 하나", "문장"],
    },
    {
      label: "2장",
      title: "cat의 단어 번호 2로 표에서 벡터를 읽는다",
      subtitle: "2장 · Word2Vec과 분포 의미론",
      diagram: {
        nodes: [REQ("cat의 번호 2"), K1(), K2("accent")],
        edges: [{ from: "req", to: "c2" }],
        pulses: [{ from: "req", to: "c2", kind: "request" }],
        zoom: ZOOM,
        highlight: ["c2"],
      },
      takeaway: "**단어 벡터**를 읽을 때 번호는 표에서 행을 찾는 주소다",
      narration: "토큰 번호로 표를 읽는 과정을 별도의 단어 예로 보자. Word2Vec 예시에서 cat의 번호는 2다. 입력 표의 2번 행에서 세 수를 읽으면 단어 벡터가 된다. 분포 의미론의 다른 예에서는 한국어 문장에서 고양이와 함께 나온 단어를 센다.",
      mentions: ["단어 벡터", "번호", "cat"],
    },
  ],
};
