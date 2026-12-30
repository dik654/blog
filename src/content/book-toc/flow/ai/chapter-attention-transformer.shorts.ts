import type { ShortExplainerSpec, ShortNode } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";

/**
 * 3부 9장 ‘어텐션에서 트랜스포머까지’ 흐름. 부 층 9장 칸(C1·R0)의 확대다: zoom.origin이 그 상자 가운데(222, 25)이고 경로는 "1권 이론 › 트랜스포머 › 어텐션에서 트랜스포머까지"이다.
 * 장면 i ↔ 본문 절: 9.1 attention-theory, 9.2 transformer-architecture (맨 앞 장면은 도입, target null).
 * 숫자는 모두 해당 글에 있는 값이다: 9.1은 점수 log 2와 0에서 weight 2/3·1/3, 값 (3, 0)·(0, 6)을 섞어 (2, 2), 9.2는 토큰 셋 [BOS, 나는, 밥을]과 어휘 128,000개.
 * 두 글의 예시 값은 서로 다르다. 주인공 ‘토큰 벡터’는 같은 분홍 원 점으로 이어지고 칸마다 값만 바뀐다.
 * 무대 틀: 토큰 벡터는 C0·R0, 절 상자는 시계 방향으로 굽는 같은 길(C1·R0, C1·R1)에 놓는다.
 */
const ZOOM = { path: ["1권 이론", "트랜스포머", "어텐션에서 트랜스포머까지"], origin: { x: 222, y: 25 } } as const;
const BUNDLE = (role: string, tone: ShortNode["tone"] = "accent", label = "토큰 벡터"): ShortNode => ({ id: "bundle", label, role, x: C[0], y: R[0], tone });
const ATT = (tone: ShortNode["tone"] = "muted", role = "볼 위치를 고름"): ShortNode => ({ id: "att", label: "어텐션 이론", role, x: C[1], y: R[0], tone });
const ARC = (tone: ShortNode["tone"] = "muted", role = "블록을 쌓음"): ShortNode => ({ id: "arc", label: "트랜스포머", role, x: C[1], y: R[1], tone });

export const ATTENTION_TRANSFORMER_FLOW_SHORT: ShortExplainerSpec = {
  id: "flow-attention",
  tag: "9장 어텐션",
  question: "토큰은 서로를 얼마나 보고, 쌓으면 뭐가 될까?",
  scenes: [
    {
      label: "토큰 벡터",
      title: "토큰마다 다른 토큰의 값을 얼마나 섞을지 정한다",
      subtitle: "장의 흐름: 어텐션 한 번을 보고, 그것을 쌓은 구조를 본다",
      diagram: { nodes: [BUNDLE("질의·키·값"), ATT(), ARC()], zoom: ZOOM, highlight: ["bundle"] },
      takeaway: "**토큰 벡터**를 섞는 비중을 먼저 정하고, 그 계산을 쌓는다",
      narration: "각 토큰을 벡터로 나타낸다. 어텐션 이론 절은 각 키를 질의와 비교해 각 값의 비중을 정하고 섞는 계산 한 번을 보이고, 트랜스포머 절은 그 계산을 블록으로 쌓아 다음 토큰의 점수까지 잇는다.",
      mentions: ["토큰 벡터", "어텐션 이론", "트랜스포머"],
    },
    {
      label: "어텐션 이론",
      title: "점수 log 2와 0은 비중 2/3과 1/3이 되어 값을 (2, 2)로 섞는다",
      subtitle: "9.1절 · 점수에서 비중으로, 비중으로 섞은 값까지",
      diagram: {
        nodes: [BUNDLE("점수 log 2·0", "base", "질의와 키"), ATT("accent", "2/3·1/3 → (2, 2)"), ARC()],
        edges: [{ from: "bundle", to: "att" }],
        pulses: [{ from: "bundle", to: "att", kind: "request" }],
        zoom: ZOOM,
        highlight: ["att"],
      },
      takeaway: "**어텐션**은 점수를 비중으로 바꿔 값을 가중합한다",
      narration: "질의 하나가 키 두 개와 견준 점수가 log 2와 0이면, softmax가 비중 2/3과 1/3을 만든다. 값 (3, 0)과 (0, 6)을 이 비중으로 섞으면 (2, 2)가 된다. 이 절은 점수를 매기는 방식이 Bahdanau의 작은 신경망에서 내적과 √dₖ 나눗셈, 같은 입력에서 만든 Q·K·V로 바뀌어 온 길도 따라간다.",
      mentions: ["어텐션", "log 2", "2/3", "(2, 2)"],
    },
    {
      label: "트랜스포머",
      title: "토큰 셋 [BOS, 나는, 밥을]에서 어휘 128,000개의 점수가 나온다",
      subtitle: "9.2절 · 입력, 위치, 어텐션 블록, 출력 점수",
      diagram: {
        nodes: [BUNDLE("[BOS, 나는, 밥을]", "base", "토큰 줄"), ATT(), ARC("accent", "점수 128,000개")],
        edges: [{ from: "bundle", to: "att" }, { from: "att", to: "arc" }],
        pulses: [{ from: "att", to: "arc", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["arc"],
      },
      takeaway: "**트랜스포머**는 어텐션과 앞먹임을 쌓아 다음 토큰의 점수를 낸다",
      narration: "이번 절은 새 예시로 토큰 셋 [BOS, 나는, 밥을]을 쓴다. 토큰 번호에 위치 정보를 얹고, 어텐션이 토큰 사이를 섞고, 앞먹임 계산이 각 토큰의 값을 고치는 블록을 쌓는다. 끝에서 어휘 128,000개에 대한 점수가 나오고, 그 점수로 학습과 규모를 따진다.",
      mentions: ["[BOS, 나는, 밥을]", "트랜스포머", "128,000"],
    },
  ],
};
