import type { ShortScene, ShortExplainerSpec, ShortNode } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";
import { withBranches } from "./chapter-branches.ts";

/**
 * 장 층(1권 1부 1장 토큰 하나가 나오기까지) 흐름. 부 층 1장 장면(C1·R0)의 확대다: zoom.origin이 그 상자 가운데(222, 25)이고 경로가 "1권 이론 › 하는 일 › 토큰 하나"다.
 * 장면 i ↔ 본문 절: 1.1 llm-token-big-picture, 1.2 tokenizer, 1.3 llm-sampling-strategies (맨 앞 장면은 도입, target null).
 * 숫자는 모두 해당 절 글에 있는 값이다: 어휘 128,000(ID 0~127,999), 설명용 다섯 토큰 분포 [0.50, 0.20, 0.15, 0.10, 0.05]와 top-k=2·top-p=0.8.
 * 무대 틀: 입력은 위 층과 같은 자리(C0·R0)에서 출발하고, 절 상자는 같은 굽는 길(C1·R0, C1·R1, C0·R1)에 놓는다.
 */
const ZOOM = { path: ["1권 이론", "하는 일", "토큰 하나"], origin: { x: 222, y: 25 } } as const;
const REQ = (role: string, tone: ShortNode["tone"] = "accent"): ShortNode => ({ id: "req", label: "문장", role, x: C[0], y: R[0], tone });
const S1 = (tone: ShortNode["tone"] = "muted", role = "벡터와 층"): ShortNode => ({ id: "s1", label: "큰 그림", role, x: C[1], y: R[0], tone });
const S2 = (tone: ShortNode["tone"] = "muted", role = "문자열 → 번호"): ShortNode => ({ id: "s2", label: "토크나이저", role, x: C[1], y: R[1], tone });
const S3 = (tone: ShortNode["tone"] = "muted", role = "하나를 고름"): ShortNode => ({ id: "s3", label: "샘플링", role, x: C[0], y: R[1], tone });

export const TOKEN_TO_NEXT_TOKEN_FLOW_SHORT: ShortExplainerSpec = {
  id: "flow-token-next",
  tag: "1장 토큰 하나",
  question: "문장 한 줄을 입력하면 다음 토큰은 어떻게 정해질까?",
  scenes: ([
    {
      label: "문장",
      title: "문장 한 줄을 토큰 번호로 바꿔 모델에 넣는다",
      subtitle: "토큰 번호에서 벡터를 찾고 다음 토큰을 고른다",
      diagram: { nodes: [REQ("글자 그대로"), S1(), S2(), S3("muted", "다음 토큰 선택")], zoom: ZOOM, highlight: ["req"] },
      takeaway: "모델은 **문장** 뒤에 올 토큰마다 점수를 매긴다",
      narration: "큰 그림에서 문장 한 줄을 넣고 다음 토큰을 얻기까지의 과정을 살핀다. 이어서 토크나이저가 문장을 토큰 번호로 바꾸는 과정과 샘플링으로 다음 토큰을 뽑는 과정을 들여다본다.",
      mentions: ["문장", "큰 그림", "토크나이저", "샘플링"],
    },
    {
      label: "큰 그림",
      title: "모델은 토큰 번호로 벡터를 찾고 다음 토큰의 점수를 계산한다",
      subtitle: "1.1절 · 토큰 하나가 나오기까지",
      diagram: {
        nodes: [REQ("토큰 번호"), S1("accent", "벡터 → 점수"), S2(), S3()],
        edges: [{ from: "req", to: "s1" }],
        pulses: [{ from: "req", to: "s1", kind: "request" }],
        zoom: ZOOM,
        highlight: ["s1"],
      },
      takeaway: "모델이 낸 **점수**를 바탕으로 토큰 하나를 고른다",
      narration: "큰 그림을 따라가 보자. 문장을 토큰 번호로 바꾸면 모델은 번호에 맞는 벡터를 찾는다. 여러 층을 거쳐 계산한 점수로 다음에 올 토큰 하나를 고른다. 고른 토큰을 문장 끝에 붙이고 이 과정을 반복한다.",
      mentions: ["문장", "큰 그림", "벡터", "점수"],
    },
    {
      label: "번호",
      title: "토크나이저는 문자열을 나눠 각 조각의 번호를 찾는다",
      subtitle: "1.2절 · 어휘가 128,000개라면 번호는 0부터 127,999까지다",
      diagram: {
        nodes: [REQ("문자열"), S1(), S2("accent", "문자열 → 번호 열"), S3()],
        edges: [{ from: "req", to: "s2" }],
        pulses: [{ from: "req", to: "s2", kind: "request" }],
        zoom: ZOOM,
        highlight: ["s2"],
      },
      takeaway: "**토크나이저**가 돌려준 번호로 임베딩 표의 행을 찾는다",
      narration: "토크나이저는 문자열을 다듬고 어휘표에 있는 토큰으로 나눈다. 어휘가 128,000개라면 각 토큰은 0부터 127,999 사이의 번호를 받는다. 각 번호는 임베딩 표의 행을 가리킨다. 모델은 이 번호 열에 맞춰 벡터를 꺼낸다.",
      mentions: ["토크나이저", "문자열", "번호 열"],
    },
    {
      label: "고르기",
      title: "모델의 점수를 확률로 바꿔 다음 토큰을 뽑는다",
      subtitle: "1.3절 · 샘플링할 후보를 남기는 두 가지 방법",
      diagram: {
        nodes: [{ id: "dist", label: "모델 출력", role: "확률 분포", x: C[0], y: R[0], tone: "base" }, S1(), S2(), S3("accent", "top-k·top-p"), { id: "tok", label: "다음 토큰", role: "고른 토큰 하나", x: C[0], y: R[2], tone: "store" }],
        edges: [{ from: "dist", to: "s3" }, { from: "s3", to: "tok" }],
        pulses: [{ from: "dist", to: "s3", kind: "request" }, { from: "s3", to: "tok", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["s3", "tok"],
      },
      takeaway: "후보를 좁힌 뒤 **샘플링**으로 **다음 토큰**을 뽑는다",
      narration: "모델 출력에서 얻은 확률 분포를 보자. A부터 E까지 다섯 토큰의 확률이 차례로 0.50, 0.20, 0.15, 0.10, 0.05다. top-k·top-p는 후보를 좁히는 기준이 다르다. top-k가 2이면 확률이 높은 A와 B만 남는다. top-p가 0.8이면 누적 확률이 0.85가 되는 C까지 남는다. 남은 확률의 합이 1이 되도록 조정하고 다음 토큰을 뽑는다.",
      mentions: ["확률 분포", "샘플링", "다음 토큰", "top-k·top-p"],
    },
  ] satisfies ShortScene[]).map(withBranches("token-to-next-token")),
};
