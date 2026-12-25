import type { ShortExplainerSpec } from "@/components/viz/short-explainer-types";
// 격자 상수는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: overview(랙 네 자리 중 한 자리) → black-box(세 이름) → small-case(20.4kPa와 10.2kPa) → design-values(5~12kPa, 역산) → other-loads(배관·CDU).
 * 숫자는 ../../dc-floor-load-structure.tsx 머리 주석의 공유 숫자와 같다: 1,500kg(가정), 0.72m², 1.44m², 20.4kPa, 10.2kPa, 5~12kPa, 5kPa면 랙당 약 3m².
 * 요청(분홍 원)은 쓰지 않고 실제로 옮겨지는 무게(하늘색 네모)만 그린다.
 */
export const FLOOR_LOAD_SHORT: ShortExplainerSpec = {
  id: "dc-floor-load",
  tag: "바닥 하중과 구조",
  question: "1.5톤 랙은 바닥을 얼마나 누를까?",
  scenes: [
    {
      label: "랙",
      title: "가득 찬 AI 랙은 약 1.5톤입니다",
      subtitle: "설명용 가정입니다",
      diagram: {
        nodes: [{ id: "rack", label: "AI 랙", role: "가득 찬 수랭 랙 1,500kg", x: C[0], y: R[0], w: 284, tone: "accent" }],
        marks: [{ x: 144, y: 100, text: "폭 0.6m × 깊이 1.2m", anchor: "middle" }, { x: 144, y: 124, text: "무게는 가정한 값", anchor: "middle", tone: "muted" }],
        highlight: ["rack"],
      },
      takeaway: "가득 찬 AI 랙은 약 **1.5톤**입니다(가정)",
      narration: "수랭 AI 랙을 가득 채우면 1,500kg이라고 가정합니다. 공급자 문서에서 무게를 확인하지 못해 설명용으로 둔 값입니다.",
      mentions: ["AI 랙", "1,500kg"],
    },
    {
      label: "발자국",
      title: "발자국으로 나누면 20.4kPa입니다",
      subtitle: "랙이 선 자리 0.72m²",
      diagram: {
        nodes: [
          { id: "rack", label: "AI 랙", role: "1,500kg", x: C[0], y: R[0] },
          { id: "foot", label: "발자국", role: "0.72m²", x: C[1], y: R[0], tone: "accent" },
        ],
        edges: [{ from: "rack", to: "foot", label: "무게" }],
        pulses: [{ from: "rack", to: "foot", kind: "payload" }],
        marks: [{ x: 222, y: 100, text: "20.4kPa", anchor: "middle", tone: "accent" }, { x: 222, y: 124, text: "2,083kg/m²", anchor: "middle", tone: "muted" }],
        highlight: ["foot"],
      },
      takeaway: "발자국으로 나누면 **20.4kPa**입니다",
      narration: "1,500kg을 발자국 0.72m²로 나누면 1m²당 2,083kg의 무게가 실리고, kPa로 바꾸면 20.4kPa입니다. 이 값이 발자국 기준 면하중입니다.",
      mentions: ["발자국", "무게", "20.4kPa"],
    },
    {
      label: "분담",
      title: "통로 절반씩 더하면 10.2kPa입니다",
      subtitle: "앞뒤 통로 각 1.2m, 마주 보는 열과 반씩(가정)",
      diagram: {
        nodes: [
          { id: "foot", label: "발자국", role: "0.72m²", x: C[0], y: R[0], tone: "muted" },
          { id: "share", label: "분담 면적", role: "1.44m²", x: C[1], y: R[0], tone: "accent" },
        ],
        edges: [{ from: "foot", to: "share", label: "통로" }],
        pulses: [{ from: "foot", to: "share", kind: "payload" }],
        marks: [{ x: 222, y: 100, text: "10.2kPa", anchor: "middle", tone: "accent" }, { x: 222, y: 124, text: "1,042kg/m²", anchor: "middle", tone: "muted" }],
        highlight: ["share"],
      },
      takeaway: "통로 절반씩 더하면 **10.2kPa**입니다",
      narration: "방 바닥의 평균과 견주려면 랙 앞뒤 통로의 절반씩을 랙 몫으로 더합니다. 분담 면적 1.44m²로 나누면 10.2kPa입니다.",
      mentions: ["분담 면적", "통로", "10.2kPa"],
    },
    {
      label: "허용",
      title: "기준표의 바닥은 5~12kPa입니다",
      subtitle: "표준 해설 기사에서 확인한 값",
      diagram: {
        nodes: [
          { id: "share", label: "분담 면적", role: "10.2kPa", x: C[0], y: R[0] },
          { id: "limit", label: "바닥 허용", role: "5~12kPa", x: C[1], y: R[0], tone: "accent" },
        ],
        edges: [{ from: "share", to: "limit", label: "비교" }],
        pulses: [{ from: "share", to: "limit", kind: "payload" }],
        marks: [{ x: 144, y: 100, text: "5 → 4.1배 7.2 → 1.4배", anchor: "middle" }, { x: 144, y: 124, text: "12 → 들어옴", anchor: "middle", tone: "muted" }],
        highlight: ["limit"],
      },
      takeaway: "기준표의 바닥은 **5~12kPa**입니다",
      narration: "표준을 해설한 기사에는 전산실 바닥이 5~12kPa로 나옵니다. 바닥 허용값과 비교하면 10.2kPa는 12kPa에는 들어오고 5kPa와 7.2kPa는 넘습니다.",
      mentions: ["바닥 허용", "5~12kPa", "비교"],
    },
    {
      label: "역산",
      title: "5kPa 바닥이면 랙 한 대에 약 3m²입니다",
      subtitle: "14.7kN ÷ 5kPa = 2.94m²",
      diagram: {
        nodes: [
          { id: "limit", label: "바닥 허용", role: "5kPa", x: C[0], y: R[0] },
          { id: "area", label: "랙 한 대 몫", role: "약 3m²", x: C[1], y: R[0], tone: "accent" },
        ],
        edges: [{ from: "limit", to: "area", label: "역산" }],
        pulses: [{ from: "limit", to: "area", kind: "payload" }],
        marks: [{ x: 144, y: 100, text: "발자국 0.72m²의 네 배", anchor: "middle" }, { x: 144, y: 124, text: "네 자리에 한 대", anchor: "middle", tone: "warn" }],
        highlight: ["area"],
      },
      takeaway: "약한 바닥이면 **네 자리에 한 대**만 놓습니다",
      narration: "5kPa 바닥에서 평균을 넘지 않으려면 랙 한 대 몫으로 약 3m²가 필요합니다. 발자국의 네 배라서 네 자리에 한 대만 놓습니다.",
      mentions: ["랙 한 대 몫", "약 3m²", "네 자리에 한 대"],
    },
    {
      label: "배관",
      title: "물 찬 배관과 CDU도 같은 건물에 실립니다",
      subtitle: "랙 말고 더해지는 것",
      diagram: {
        nodes: [
          { id: "pipe", label: "배관·CDU", role: "랙 밖 무게", x: C[0], y: R[0], tone: "accent" },
          { id: "limit", label: "바닥 허용", role: "5~12kPa", x: C[1], y: R[0] },
        ],
        edges: [{ from: "pipe", to: "limit", label: "무게" }],
        pulses: [{ from: "pipe", to: "limit", kind: "payload" }],
        marks: [{ x: 144, y: 100, text: "이 계산에는 빠져 있음", anchor: "middle", tone: "warn" }],
        highlight: ["pipe"],
      },
      takeaway: "**배관과 CDU**의 무게도 같은 바닥에 더해집니다",
      narration: "수랭이면 배관과 열 교환 장치 CDU가 랙 밖에서 무게를 더합니다. 배관·CDU의 무게는 바닥 허용값과 견줘야 하지만 이 글의 계산에는 들어 있지 않습니다.",
      mentions: ["배관·CDU", "무게", "바닥 허용"],
    },
  ],
};
