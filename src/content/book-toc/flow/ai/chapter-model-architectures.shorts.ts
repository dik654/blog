import type { ShortScene, ShortExplainerSpec, ShortNode } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";
import { withBranches } from "./chapter-branches.ts";

/**
 * 5부 19장 ‘최신 모델 구조’ 흐름. 부 층 19장 칸(C1·R3)의 확대다: zoom.origin이 그 상자 가운데(222, 247)이고 경로는 "1권 이론 › 넓히기 › 최신 모델 구조"이다.
 * 장면 i ↔ 본문 글: 19.1 kimi-k3-architecture, 19.2 motif-3-architecture (맨 앞 장면은 도입, target null).
 * 숫자는 모두 해당 글에 있는 값이다: 19.1은 93층 가운데 MLA 24층, token 하나당 27KiB, 19.2는 314B 가운데 13.2B 활성, routed expert 384개 중 8개.
 * 주인공은 ‘토큰 하나’(분홍 원 점)이다. 이 장에서는 앞 장의 부품이 실제 모델의 어느 축을 지나는지 따라간다.
 * 무대 틀: 상자 3개를 위에서 아래로 굽는 길(토큰 하나 C0·R0 → Kimi K3 C1·R0 → Motif 3 C1·R1)에 처음부터 놓는다.
 */
const ZOOM = { path: ["1권 이론", "넓히기", "최신 모델 구조"], origin: { x: 222, y: 247 } } as const;

const TOKEN = (role: string, tone: ShortNode["tone"] = "base"): ShortNode => ({ id: "token", label: "토큰 하나", role, x: C[0], y: R[0], tone });
const KIMI = (tone: ShortNode["tone"] = "muted", role = "축 셋으로 읽기"): ShortNode => ({ id: "kimi", label: "Kimi K3", role, x: C[1], y: R[0], tone });
const MOTIF = (tone: ShortNode["tone"] = "muted", role = "부품 셋과 MOPD"): ShortNode => ({ id: "motif", label: "Motif 3", role, x: C[1], y: R[1], tone });

export const MODEL_ARCHITECTURES_FLOW_SHORT: ShortExplainerSpec = {
  id: "flow-model-arch",
  tag: "19장 최신 모델 구조",
  question: "앞 장의 부품은 실제 모델 안에서 어떻게 조합되어 한 토큰을 처리할까?",
  scenes: ([
    {
      label: "토큰 하나",
      title: "토큰 하나가 모델 구조의 어느 축을 지나는지 따라간다",
      subtitle: "장의 흐름: 두 모델의 구조 읽기",
      diagram: { nodes: [TOKEN("입력", "accent"), KIMI(), MOTIF()], zoom: ZOOM, highlight: ["token"] },
      takeaway: "**토큰 하나**가 모델 안의 어느 축을 지나는지 본다",
      narration: "앞 장까지 모은 부품이 실제 모델에서 어떻게 조합되는지 두 모델의 구조 글로 읽는다. 한 토큰이 과거 토큰, 이전 층, 전문가 사이를 어떻게 오가는지가 두 글에 공통으로 붙는 질문이다.",
      mentions: ["토큰", "구조"],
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
      narration: "이 글은 2.8T라는 크기보다 한 토큰이 과거 토큰, 이전 층, 전문가 사이를 어떻게 이동하는지를 먼저 나눈다. 공개 구성은 KDA 69층과 MLA 24층으로 총 93층이고, 문맥 길이에 따라 커지는 기록은 MLA 24층에만 쌓인다. 토큰 하나당 27KiB라 1M 토큰 문맥이면 27GiB다.",
      mentions: ["Kimi K3", "24층"],
    },
    {
      label: "Motif 3",
      title: "314B 가운데 토큰 하나는 13.2B만 쓰고 전문가 384개 중 8개를 지난다",
      subtitle: "19.2절 · 어텐션, 잔차, 정규화, 후처리 학습",
      diagram: {
        nodes: [TOKEN("입력", "muted"), KIMI("muted", "MLA 24층"), MOTIF("accent", "13.2B 활성")],
        edges: [{ from: "token", to: "kimi" }, { from: "kimi", to: "motif" }],
        pulses: [{ from: "kimi", to: "motif", kind: "request" }],
        zoom: ZOOM,
        highlight: ["motif"],
      },
      takeaway: "**Motif 3**는 구조와 후처리 학습을 함께 설계한 MoE다",
      narration: "이 글은 전체 가중치 314B와 토큰당 활성 13.2B를 서로 다른 장부로 읽는다. 희소층에서는 토큰 하나가 routed expert 384개 중 8개와 shared expert 1개를 지난다. 구조는 GDLA 어텐션, 변형 mHC 잔차, 전문가별 PolyNorm 순서로 읽고, 마지막에 일곱 specialist를 MOPD로 통합하는 후처리 학습을 본다.",
      mentions: ["Motif 3", "13.2B"],
    },
  ] satisfies ShortScene[]).map(withBranches("model-architectures")),
};
