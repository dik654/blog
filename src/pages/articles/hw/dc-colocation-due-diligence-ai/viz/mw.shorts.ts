import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
// 격자 상수는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: three-numbers(세 숫자) · rack-kw(랙당 kW).
 * 숫자는 ../../dc-colocation-due-diligence-ai.tsx 머리 주석의 공유 숫자. 모두 설명용 가정이며 어느 센터의 값도 아니다.
 * 요청·제어(분홍 원)와 실제로 옮겨지는 값(하늘색 네모)을 나눠 그린다.
 */

/* ---------- 100MW는 어느 100MW인가 ---------- */
const BROCHURE = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "brochure", label: "소개서", role, x: C[0], y: R[0], tone });
const INTAKE = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "intake", label: "수전 용량", role, x: C[1], y: R[0], tone });
const CONTRACT = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "contract", label: "계약 전력", role, x: C[1], y: R[1], tone });
const ITLOAD = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "itload", label: "IT 부하", role, x: C[0], y: R[1], tone });
const RACK = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "rack", label: "랙", role, x: C[0], y: R[2], tone });

export const MW_THREE_NUMBERS_SHORT: ShortExplainerSpec = {
  id: "dc-mw-three-numbers",
  tag: "센터 고르기",
  question: "100MW는 어느 100MW인가?",
  scenes: [
    {
      label: "수전",
      title: "소개서의 100MW는 받을 수 있는 크기",
      subtitle: "설명용 가정: 건물이 받도록 지은 설비 용량",
      diagram: {
        nodes: [BROCHURE("100MW 센터", "accent"), INTAKE("100MW", "accent"), ITLOAD("아직 모름", "muted")],
        edges: [{ from: "brochure", to: "intake" }],
        pulses: [{ from: "brochure", to: "intake", kind: "payload" }],
        highlight: ["intake"],
      },
      takeaway: "소개서의 100MW가 **수전 용량**일 때가 많습니다",
      narration: "소개서에 100MW라고 적혀 있어도 그 숫자가 무엇의 크기인지는 따로 적혀 있지 않은 경우가 많고, 가정으로 둔 이 예에서는 건물이 받도록 지은 수전 용량이 100MW입니다.",
      mentions: ["소개서", "수전 용량", "100MW"],
    },
    {
      label: "계약",
      title: "한전과 계약한 값은 더 작을 수 있다",
      subtitle: "계약하지 않은 용량은 쓸 수 없습니다",
      diagram: {
        nodes: [BROCHURE("100MW 센터"), INTAKE("100MW"), CONTRACT("80MW 계약", "accent")],
        edges: [{ from: "brochure", to: "intake" }, { from: "intake", to: "contract" }],
        pulses: [{ from: "intake", to: "contract", kind: "payload" }],
        highlight: ["contract"],
      },
      takeaway: "한전과 맺은 **계약 전력**이 쓸 수 있는 한도입니다",
      narration: "건물이 100MW를 받도록 지어졌어도 한전과 계약한 전력이 80MW라면 쓸 수 있는 전기는 80MW이고, 나머지 20MW는 평가를 통과해 계약을 늘릴 때까지 비어 있습니다.",
      mentions: ["계약 전력", "80MW"],
    },
    {
      label: "IT 부하",
      title: "서버에 닿는 전기는 또 줄어든다",
      subtitle: "냉각과 변환 손실, 여유분이 먼저 가져갑니다",
      diagram: {
        nodes: [INTAKE("100MW"), CONTRACT("80MW 계약"), ITLOAD("서버 50MW", "accent")],
        edges: [{ from: "intake", to: "contract" }, { from: "contract", to: "itload" }],
        pulses: [{ from: "contract", to: "itload", kind: "payload" }],
        highlight: ["itload"],
      },
      takeaway: "서버가 쓸 수 있는 **IT 부하**는 더 작습니다",
      narration: "계약한 80MW 가운데 냉각 설비와 변환 손실, 남겨 둔 여유분이 먼저 가져가고 나면 서버에 닿는 IT 부하는 50MW라고 가정해 볼 수 있습니다.",
      mentions: ["IT 부하", "50MW"],
    },
    {
      label: "랙",
      title: "랙 몇 대인지는 랙 한 대의 크기로 나눈다",
      subtitle: "랙 한 대를 130kW로 가정",
      diagram: {
        nodes: [CONTRACT("80MW 계약"), ITLOAD("서버 50MW"), RACK("384대 = 130kW씩", "accent")],
        edges: [{ from: "contract", to: "itload" }, { from: "itload", to: "rack" }],
        pulses: [{ from: "itload", to: "rack", kind: "payload" }],
        highlight: ["rack"],
      },
      takeaway: "100MW 센터에 AI 랙은 **384대**쯤입니다",
      narration: "서버 몫 50MW를 한 대 130kW로 가정한 AI 랙으로 나누면 384대 남짓이고, 처음 들은 100MW만 보고 상상한 랙 수보다 한참 적습니다.",
      mentions: ["랙", "384대", "130kW"],
    },
  ],
};

/* ---------- 랙당 10kW는 평균인가 상한인가 ---------- */
const CONTRACT_DOC = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "doc", label: "계약서", role, x: C[0], y: R[0], tone });
const ROW = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "row", label: "열", role, x: C[1], y: R[0], tone });
const AIRACK = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "ai", label: "AI 랙", role, x: C[0], y: R[1], tone });
const ONE = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "one", label: "랙 한 대", role, x: C[1], y: R[1], tone });
const ZONE = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "zone", label: "고밀도 구역", role, x: C[1], y: R[2], tone });

export const RACK_KW_SHORT: ShortExplainerSpec = {
  id: "dc-rack-kw-limit",
  tag: "센터 고르기",
  question: "랙당 10kW는 평균일까 상한일까?",
  scenes: [
    {
      label: "계약서",
      title: "계약서에 랙당 10kW라고 적혀 있다",
      subtitle: "설명용 가정: 한 열은 랙 10대",
      diagram: {
        nodes: [CONTRACT_DOC("랙당 10kW", "accent"), ROW("랙 10대"), AIRACK("한 대 130kW")],
        edges: [],
        highlight: ["doc"],
      },
      takeaway: "계약서의 **랙당 10kW**가 무엇인지 되묻습니다",
      narration: "계약서에 랙당 10kW라고 적혀 있고 한 열에 랙이 10대 있다고 하면, 여기에 한 대 130kW짜리 AI 랙을 놓겠다는 계획이 이 문장과 부딪치는지부터 물어야 합니다.",
      mentions: ["계약서", "랙당 10kW", "AI 랙"],
    },
    {
      label: "평균",
      title: "평균이라면 열 전체의 합이 한도다",
      subtitle: "10kW × 10대 = 100kW",
      diagram: {
        nodes: [CONTRACT_DOC("랙당 10kW"), ROW("합 100kW가 한도", "accent"), AIRACK("한 대 130kW")],
        edges: [{ from: "doc", to: "row" }],
        pulses: [{ from: "doc", to: "row", kind: "payload" }],
        highlight: ["row"],
      },
      takeaway: "평균이면 열 전체는 **100kW**까지입니다",
      narration: "10kW가 평균이라면 한 열은 10대 × 10kW인 100kW까지 쓸 수 있고, 어떤 랙은 이보다 더 쓰고 어떤 랙은 덜 써도 합만 맞으면 됩니다.",
      mentions: ["열", "100kW"],
    },
    {
      label: "130kW",
      title: "AI 랙 한 대가 열의 한도를 넘는다",
      subtitle: "평균으로 읽어도 130 > 100",
      diagram: {
        nodes: [ROW("합 100kW가 한도", "warn"), AIRACK("한 대 130kW", "accent"), CONTRACT_DOC("랙당 10kW")],
        edges: [{ from: "ai", to: "row" }],
        pulses: [{ from: "ai", to: "row", kind: "payload" }],
        highlight: ["ai"],
      },
      takeaway: "평균으로 읽어도 **130kW 한 대**가 열을 넘깁니다",
      narration: "평균으로 넉넉하게 읽어도 AI 랙 하나가 130kW라서 열의 한도 100kW를 혼자 넘어서고, 나머지 9대를 비워 둔다 해도 모자랍니다.",
      mentions: ["AI 랙", "130kW", "100kW"],
    },
    {
      label: "상한",
      title: "상한이라면 한 대도 못 들어간다",
      subtitle: "랙 한 대가 10kW를 넘을 수 없다",
      diagram: {
        nodes: [AIRACK("한 대 130kW", "warn"), ONE("상한 10kW", "accent"), ROW("합 100kW가 한도", "muted")],
        edges: [{ from: "ai", to: "one" }],
        pulses: [{ from: "ai", to: "one", kind: "payload" }],
        highlight: ["one"],
      },
      takeaway: "상한이면 **랙 한 대**가 10kW를 넘을 수 없습니다",
      narration: "10kW가 랙 한 대의 상한이라면 130kW짜리 랙은 열이 아무리 비어 있어도 들어갈 수 없는데, 같은 문장이 평균이냐 상한이냐에 따라 이렇게 결론이 갈립니다.",
      mentions: ["랙 한 대", "10kW"],
    },
    {
      label: "구역",
      title: "그러니 고밀도 구역을 따로 묻는다",
      subtitle: "구역 한도와 랙 수를 서면으로 받는다",
      diagram: {
        nodes: [AIRACK("한 대 130kW"), ONE("상한 10kW", "muted"), ZONE("한도 kW·랙 수", "accent")],
        edges: [{ from: "ai", to: "zone" }],
        pulses: [{ from: "ai", to: "zone", kind: "request" }],
        highlight: ["zone"],
      },
      takeaway: "**고밀도 구역**의 한도와 랙 수를 문서로 받습니다",
      narration: "그래서 AI 랙을 넣을 센터에는 고밀도 구역이 따로 있는지, 그 구역의 전력 한도가 몇 kW이고 랙이 몇 대까지 들어가는지를 계약 문서로 받아야 합니다.",
      mentions: ["고밀도 구역", "AI 랙"],
    },
  ],
};
