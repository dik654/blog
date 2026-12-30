import type { ShortScene, ShortExplainerSpec, ShortNode } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";
import { withBranches } from "./chapter-branches.ts";

/**
 * 5부 19장 ‘최신 모델 구조’ 흐름. 부 층 19장 칸(C1·R3)의 확대다: zoom.origin이 그 상자 가운데(222, 247)이고 경로는 "1권 이론 › 늘리고 바꾸기 › 최신 모델 구조"이다.
 * 장면 i ↔ 본문 글: 19.1 kimi-k3-architecture, 19.2 motif-3-architecture (맨 앞 장면은 도입, target null).
 * 숫자는 모두 해당 글에 있는 값이다: 19.1은 93층 가운데 MLA 24층, token 하나당 27KiB, 19.2는 314B 가운데 13.2B 활성, routed expert 384개 중 8개.
 * 주인공은 ‘토큰 하나’(분홍 원 점)이다. 이 장에서는 두 모델이 각각 토큰을 처리하는 방식을 비교한다.
 * 무대 틀: 토큰 하나(C0·R0)를 Kimi K3(C1·R0)와 Motif 3(C1·R1)에 각각 넣는다.
 */
const ZOOM = { path: ["1권 이론", "늘리고 바꾸기", "최신 모델 구조"], origin: { x: 222, y: 247 } } as const;

const TOKEN = (role: string, tone: ShortNode["tone"] = "base"): ShortNode => ({ id: "token", label: "토큰 하나", role, x: C[0], y: R[0], tone });
const KIMI = (tone: ShortNode["tone"] = "muted", role = "축 셋으로 읽기"): ShortNode => ({ id: "kimi", label: "Kimi K3", role, x: C[1], y: R[0], tone });
const MOTIF = (tone: ShortNode["tone"] = "muted", role = "부품 셋과 MOPD"): ShortNode => ({ id: "motif", label: "Motif 3", role, x: C[1], y: R[1], tone });

export const MODEL_ARCHITECTURES_FLOW_SHORT: ShortExplainerSpec = {
  id: "flow-model-arch",
  tag: "19장 최신 모델 구조",
  question: "Kimi K3와 Motif 3는 각각 토큰 하나를 어떻게 처리할까?",
  scenes: ([
    {
      label: "토큰 하나",
      title: "토큰 하나를 처리할 때 두 모델은 무엇을 쓸까?",
      subtitle: "Kimi K3와 Motif 3의 구조 비교",
      diagram: { nodes: [TOKEN("입력", "accent"), KIMI(), MOTIF()], zoom: ZOOM, highlight: ["token"] },
      takeaway: "**토큰 하나**를 두 모델에서 각각 처리해 본다",
      narration: "두 모델이 각각 토큰 하나를 처리할 때 과거 토큰과 이전 층, 전문가 사이에서 어떤 정보가 오가는지 구조를 비교한다.",
      mentions: ["토큰 하나", "구조"],
    },
    {
      label: "Kimi K3",
      title: "93층 가운데 길이에 따라 커지는 기록은 MLA 24층에만 쌓인다",
      subtitle: "19.1절 · 과거, 이전 층, 전문가의 세 축",
      diagram: {
        nodes: [TOKEN("입력", "base"), KIMI("accent", "MLA 24층"), MOTIF()],
        edges: [{ from: "token", to: "kimi" }],
        pulses: [{ from: "token", to: "kimi", kind: "request" }],
        zoom: ZOOM,
        highlight: ["kimi"],
      },
      takeaway: "**Kimi K3**는 과거·층·전문가를 서로 다른 축으로 나눠 읽는다",
      narration: "이 글은 2.8T라는 크기보다 한 토큰이 과거 토큰, 이전 층, 전문가 사이를 어떻게 이동하는지를 먼저 나눈다. 공개 구성은 KDA 69층과 MLA 24층으로 총 93층이고, 문맥 길이에 따라 커지는 기록은 MLA 24층에만 쌓인다. BF16으로 계산하면 토큰당 27KiB다. 공개된 최대 길이 1,048,576토큰을 채우면 MLA 기록은 27GiB가 된다.",
      mentions: ["Kimi K3", "24층"],
    },
    {
      label: "Motif 3",
      title: "314B 가운데 토큰 하나는 13.2B만 쓰고 선택형 전문가 384개 중 8개를 거친다",
      subtitle: "19.2절 · 어텐션, 잔차, 정규화, 후처리 학습",
      diagram: {
        nodes: [TOKEN("입력", "base"), KIMI("muted", "MLA 24층"), MOTIF("accent", "13.2B 활성")],
        edges: [{ from: "token", to: "motif" }],
        pulses: [{ from: "token", to: "motif", kind: "request" }],
        zoom: ZOOM,
        highlight: ["motif"],
      },
      takeaway: "**Motif 3**는 구조와 후처리 학습을 함께 설계한 MoE다",
      narration: "전체 가중치는 314B이고 토큰 하나를 처리할 때는 13.2B를 쓴다. 희소층에서는 선택형 전문가(routed expert) 384개 중 8개와 공통 전문가(shared expert) 1개를 거친다. 구조는 GDLA 어텐션, 변형 mHC 잔차, 전문가별 PolyNorm 순서로 읽고, 마지막에 일곱 specialist를 MOPD로 통합하는 후처리 학습을 본다.",
      mentions: ["Motif 3", "13.2B"],
    },
  ] satisfies ShortScene[]).map(withBranches("model-architectures")),
};
