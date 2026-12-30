import type { ShortExplainerSpec, ShortNode } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";

/**
 * 5부 18장 ‘작은 모델’ 흐름. 5부 그림의 18장 칸(C1·R2)의 확대다: zoom.origin이 그 상자 가운데(222, 173)이고 경로는 "1권 이론 › 늘리고 바꾸기 › 작은 모델"이다.
 * 장면 i ↔ 본문 절: 18.1 small-language-model-design (맨 앞 장면은 도입, target null).
 * 숫자는 해당 글에 있는 값이다: 1B 모델의 단어표 3억 200만 대 나머지 층 6억 9,800만(약 30%), 270억 모델은 14억 남짓으로 약 5%.
 * 주인공 ‘모델 설정’은 앞 장에서 이어받은 분홍 원 점이고, 이 장에서는 설정 파일의 숫자로 파라미터를 세는 값이다.
 * 무대 틀: 상자 4개를 시계 방향 한 길로 처음부터 놓는다(모델 설정 C0·R0 → 작은 모델 C1·R0 → 예산표 C1·R1 → 구조 읽기 C0·R1). 장면은 도입 1 + 글 칸 1 + 넘김 1 = 3개다.
 */
const ZOOM = { path: ["1권 이론", "늘리고 바꾸기", "작은 모델"], origin: { x: 222, y: 173 } } as const;
const BUNDLE = (role: string, tone: ShortNode["tone"] = "accent"): ShortNode => ({ id: "bundle", label: "모델 설정", role, x: C[0], y: R[0], tone });
const SMALL = (tone: ShortNode["tone"] = "muted", role = "예산을 세어 정하기"): ShortNode => ({ id: "small", label: "작은 모델", role, x: C[1], y: R[0], tone });
const BUDGET = (tone: ShortNode["tone"] = "muted", role = "항목별 파라미터"): ShortNode => ({ id: "budget", label: "예산표", role, x: C[1], y: R[1], tone });
const NEXT = (tone: ShortNode["tone"] = "muted"): ShortNode => ({ id: "next", label: "구조 읽기", role: "19장 모델 구조", x: C[0], y: R[1], tone });
export const SMALL_MODELS_FLOW_SHORT: ShortExplainerSpec = {
  id: "flow-small-models",
  tag: "18장 작은 모델",
  question: "작은 모델은 무엇이 다를까?",
  scenes: [
    {
      label: "모델 설정",
      title: "모델 설정을 보고 단어표와 각 층에 쓰는 파라미터를 센다",
      subtitle: "장의 흐름: 단어표·깊이·폭·저장량",
      diagram: { nodes: [BUNDLE("단어표와 층"), SMALL(), BUDGET(), NEXT()], zoom: ZOOM, highlight: ["bundle"] },
      takeaway: "**작은 모델**에서 단어표가 차지하는 몫을 센다",
      narration: "앞 장까지는 모델을 키우거나 생각을 길게 쓰는 쪽을 보았다. 이 장은 반대로 크기를 줄일 때 어디에서 예산이 쓰이는지를 설정 파일의 숫자로 센다.",
      mentions: ["작은 모델"],
    },
    {
      label: "작은 모델",
      title: "10억 중 단어표 3억 200만, 나머지 6억 9,800만",
      subtitle: "18.1절 · 줄이면 큰 모델에서 묻히던 항목이 드러난다",
      diagram: {
        nodes: [BUNDLE("단어표와 층", "base"), SMALL("accent", "단어표 3억 200만"), BUDGET(), NEXT()],
        edges: [{ from: "bundle", to: "small" }],
        pulses: [{ from: "bundle", to: "small", kind: "request" }],
        zoom: ZOOM,
        highlight: ["small"],
      },
      takeaway: "**작은 모델**은 단어표 같은 항목이 예산 한 덩어리가 된다",
      narration: "10억짜리 모델은 토큰 번호를 벡터로 바꾸는 표가 3억 200만 개로 전체의 약 30%이고, 270억짜리 모델은 같은 표가 14억 남짓으로 5% 정도다. 그래서 작은 모델은 큰 모델의 축소판이 아니다. 단어표, 깊이와 폭, 맥락 저장량, 먹인 토큰 수를 설정 파일의 숫자로 하나씩 세어 정해야 한다.",
      mentions: ["작은 모델", "3억 200만"],
    },
    {
      label: "예산표",
      title: "센 숫자를 예산표에 모으면 다음 장이 구조를 읽을 수 있다",
      subtitle: "18.1절 끝 · 단어표·층·저장량을 한 표로",
      diagram: {
        nodes: [BUNDLE("단어표와 층", "base"), SMALL("muted", "단어표 3억 200만"), BUDGET("accent", "단어표 약 30%"), NEXT()],
        edges: [{ from: "bundle", to: "small" }, { from: "small", to: "budget" }],
        pulses: [{ from: "small", to: "budget", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["budget"],
      },
      takeaway: "**예산표**가 다음 장의 구조 읽기에 숫자를 넘긴다",
      narration: "단어표 3억 200만 개와 나머지 층 6억 9,800만 개처럼 항목별로 센 숫자가 예산표다. 이 표가 있으면 다음 장에서 실제 모델의 구조를 읽을 때 각 부품이 예산의 몇 퍼센트를 쓰는지 바로 따질 수 있다.",
      mentions: ["예산표", "3억 200만"],
    },
  ],
};
