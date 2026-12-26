import type { ShortScene, ShortExplainerSpec, ShortNode } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";
import { withBranches } from "./chapter-branches.ts";

/**
 * 장 층(1권 1부 1장 토큰 하나가 나오기까지) 흐름. 부 층 1장 장면(C1·R0)의 확대다: zoom.origin이 그 상자 가운데(222, 25)이고 경로가 "1권 이론 › 하는 일 › 토큰 하나"다.
 * 장면 i ↔ 본문 절: 1.1 llm-token-big-picture, 1.2 tokenizer, 1.3 llm-sampling-strategies (맨 앞 장면은 도입, target null).
 * 숫자는 모두 해당 절 글에 있는 값이다: 어휘 128,000(ID 0~127,999), 설명용 다섯 토큰 분포 [0.50, 0.20, 0.15, 0.10, 0.05]와 top-k=2·top-p=0.8.
 * 무대 틀: 문장은 위 층과 같은 자리(C0·R0)와 같은 분홍 원 점이고, 절 상자는 같은 굽는 길(C1·R0, C1·R1, C0·R1)에 놓는다.
 */
const ZOOM = { path: ["1권 이론", "하는 일", "토큰 하나"], origin: { x: 222, y: 25 } } as const;
const REQ = (role: string, tone: ShortNode["tone"] = "accent"): ShortNode => ({ id: "req", label: "문장", role, x: C[0], y: R[0], tone });
const S1 = (tone: ShortNode["tone"] = "muted", role = "벡터와 층"): ShortNode => ({ id: "s1", label: "큰 그림", role, x: C[1], y: R[0], tone });
const S2 = (tone: ShortNode["tone"] = "muted", role = "문자열 → 번호"): ShortNode => ({ id: "s2", label: "토크나이저", role, x: C[1], y: R[1], tone });
const S3 = (tone: ShortNode["tone"] = "muted", role = "하나를 고름"): ShortNode => ({ id: "s3", label: "샘플링", role, x: C[0], y: R[1], tone });

export const TOKEN_TO_NEXT_TOKEN_FLOW_SHORT: ShortExplainerSpec = {
  id: "flow-token-next",
  tag: "1장 토큰 하나",
  question: "문장 한 줄은 어떤 단계를 거쳐 다음 토큰 하나가 될까?",
  scenes: ([
    {
      label: "문장",
      title: "문장 한 줄이 모델에 들어간다",
      subtitle: "장의 흐름: 번호가 되고, 벡터가 되고, 토큰 하나가 뽑힌다",
      diagram: { nodes: [REQ("글자 그대로"), S1(), S2(), S3()], zoom: ZOOM, highlight: ["req"] },
      takeaway: "**문장**은 글자 그대로 들어와 토큰 하나로 나간다",
      narration: "문장 한 줄은 모델에 글자 그대로 들어온다. 이 장은 큰 그림, 토크나이저, 샘플링 세 절로 문장이 번호가 되고 벡터를 거쳐 토큰 하나로 뽑히기까지를 한 번 따라간다.",
      mentions: ["문장", "큰 그림", "토크나이저", "샘플링"],
    },
    {
      label: "큰 그림",
      title: "번호가 된 문장이 벡터와 수십 개 층을 지나 토큰 하나가 된다",
      subtitle: "1.1절 · 토큰 하나가 나오기까지",
      diagram: {
        nodes: [REQ("번호 → 벡터"), S1("accent", "한 번에 토큰 하나"), S2(), S3()],
        edges: [{ from: "req", to: "s1" }],
        pulses: [{ from: "req", to: "s1", kind: "request" }],
        zoom: ZOOM,
        highlight: ["s1"],
      },
      takeaway: "한 번 돌면 **큰 그림**에서 토큰 하나가 나온다",
      narration: "서버는 문장의 글자를 숫자로 바꾸고, 숫자 수천 개짜리 벡터를 수십 개 층에 통과시킨 뒤 점수를 내서 토큰 하나를 고른다. 이 한 바퀴가 돌 때마다 토큰이 하나씩 나온다.",
      mentions: ["문장", "큰 그림", "토큰 하나"],
    },
    {
      label: "번호",
      title: "문자열이 토큰 조각으로 잘리고 어휘의 번호를 받는다",
      subtitle: "1.2절 · 토크나이저",
      diagram: {
        nodes: [REQ("번호 열"), S1(), S2("accent", "어휘 128,000개"), S3()],
        edges: [{ from: "req", to: "s2" }],
        pulses: [{ from: "req", to: "s2", kind: "request" }],
        zoom: ZOOM,
        highlight: ["s2"],
      },
      takeaway: "**토크나이저**는 문자열을 어휘의 번호 열로 바꾼다",
      narration: "토크나이저는 문자열을 다듬고 끊어서 어휘에 있는 토큰을 고르고, 그 토큰의 정수 번호를 돌려준다. 어휘 128,000개이면 그 문장은 번호 열이 되고 번호는 0부터 127,999까지이고, 번호는 임베딩 표의 행을 가리키는 주소일 뿐 뜻이 아니다.",
      mentions: ["토크나이저", "어휘 128,000개", "번호 열"],
    },
    {
      label: "고르기",
      title: "점수가 확률 분포가 되고 거기서 토큰 하나를 고른다",
      subtitle: "1.3절 · Sampling 전략",
      diagram: {
        nodes: [REQ("확률 분포", "muted"), S1(), S2(), S3("accent", "top-k·top-p"), { id: "tok", label: "다음 토큰", role: "고른 토큰 하나", x: C[0], y: R[2], tone: "store" }],
        edges: [{ from: "s2", to: "s3" }, { from: "s3", to: "tok" }],
        pulses: [{ from: "s3", to: "tok", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["s3", "tok"],
      },
      takeaway: "**샘플링**은 분포에서 남길 후보를 정하고 토큰 하나를 뽑는다",
      narration: "다섯 토큰의 분포가 [0.50, 0.20, 0.15, 0.10, 0.05]일 때 top-k·top-p 중 top-k=2는 A·B만, top-p=0.8은 누적 0.85가 되는 A·B·C까지 남긴다. 샘플링은 모델의 점수를 바꾸지 않고 남은 후보에서 다음 토큰을 고른다.",
      mentions: ["샘플링", "다음 토큰", "top-k·top-p"],
    },
  ] satisfies ShortScene[]).map(withBranches("token-to-next-token")),
};
