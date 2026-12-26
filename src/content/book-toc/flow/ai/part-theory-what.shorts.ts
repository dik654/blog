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
  question: "문장 한 줄은 1부의 두 장을 어떻게 지나갈까?",
  scenes: [
    {
      label: "문장",
      title: "문장 한 줄로 모델이 하는 일을 먼저 따라간다",
      subtitle: "부의 흐름: 토큰 하나가 나오는 길을 보고, 번호가 벡터가 되는 길을 본다",
      diagram: { nodes: [REQ("글자 그대로"), K1(), K2()], zoom: ZOOM, highlight: ["req"] },
      takeaway: "**문장**이 번호가 되고 벡터가 되고 토큰이 된다",
      narration: "1부는 모델이 하는 일을 이론에 들어가기 전에 한 번 따라가 본다. 문장 한 줄이 번호가 되고, 단어 벡터가 되고, 다음 토큰 하나가 뽑히는 순서다.",
      mentions: ["문장", "토큰 하나", "단어 벡터"],
    },
    {
      label: "1장",
      title: "문장이 토큰 번호로 바뀌고 모델이 다음 토큰을 고른다",
      subtitle: "다음 층에서 확대: 1장의 본문 절 세 개",
      diagram: {
        nodes: [REQ("번호로 바뀜"), K1("accent"), K2()],
        edges: [{ from: "req", to: "c1" }],
        pulses: [{ from: "req", to: "c1", kind: "request" }],
        zoom: ZOOM,
        highlight: ["c1"],
      },
      takeaway: "**토큰 하나**는 큰 그림, 토크나이저, 샘플링을 거쳐 나온다",
      narration: "1장에서 문장은 토크나이저가 만든 토큰 번호가 되고, 모델이 계산해 다음 토큰의 분포를 내면 샘플링이 거기서 하나를 고른다. 절은 큰 그림에서 토크나이저, 샘플링 순서로 이어진다.",
      mentions: ["토큰 하나", "문장"],
    },
    {
      label: "2장",
      title: "토큰 번호가 의미를 담은 숫자 행이 된다",
      subtitle: "다음 층에서 확대: 2장의 본문 절 두 개",
      diagram: {
        nodes: [REQ("토큰 번호"), K1(), K2("accent")],
        edges: [{ from: "c1", to: "c2", label: "번호" }],
        pulses: [{ from: "c1", to: "c2", kind: "request" }],
        zoom: ZOOM,
        highlight: ["c2"],
      },
      takeaway: "**단어 벡터**는 번호로 표의 행을 꺼낸 것이다",
      narration: "토큰 번호는 단어의 뜻이 아니라 수가 저장된 표의 자리를 찾는 주소다. 2장은 그 표의 행이 학습으로 어떻게 단어의 뜻을 담는 숫자가 되는지, Word2Vec과 분포 의미론의 동시 발생 행렬로 보여 준다.",
      mentions: ["단어 벡터", "번호", "토큰 번호"],
    },
  ],
};
