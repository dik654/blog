import type { ShortExplainerSpec } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: hand(2절)·real(3절)·trend(4절)·outside(5절). 은닉 2,048·전문가 중간 1,024·64개 중 8개(가정): 6,291,456 × 64 = 402,653,184, × 8 = 50,331,648(12.5%).
 * DeepSeek-V3(카드·config): 총 671B·활성 37B, 전문가 하나 44,040,192, 58개 MoE 층, 재계산 670.9B·36.5B, 활성 중 전문가 외 몫 약 13.5B.
 */
export const TOTAL_ACTIVE_POOL_SHORT: ShortExplainerSpec = {
  id: "total-active-pool",
  tag: "총량 대 활성량 · 전문가 풀",
  question: "671B 모델이 37B 모델만큼 빠르다는 말은 무엇을 세는 것일까?",
  scenes: [
    {
      label: "전문가 풀",
      title: "한 층에 전문가 64개를 두고 토큰마다 8개만 씁니다",
      subtitle: "은닉 2,048·전문가 중간 1,024(가정)",
      diagram: {
        nodes: [
          { id: "pool", label: "전문가 64개", role: "층마다 한 벌", x: C[0], y: R[0], tone: "accent" },
          { id: "sel", label: "고른 8개", role: "토큰마다 다름", x: C[1], y: R[0], tone: "accent" },
        ],
        edges: [{ from: "pool", to: "sel" }],
        marks: [{ x: 144, y: 118, text: "고르는 쪽은 라우터", anchor: "middle", tone: "muted" }],
        highlight: ["pool", "sel"],
      },
      takeaway: "한 층의 전문가는 **64개 중 8개**만 일합니다",
      narration: "층마다 전문가 64개가 한 벌로 놓여 있고, 토큰마다 라우터가 고른 8개만 일합니다.",
      mentions: ["전문가 64개", "고른 8개"],
    },
    {
      label: "장부 둘",
      title: "메모리는 64개분, 계산은 8개분입니다",
      subtitle: "전문가 하나가 6,291,456개, 한 층에 402,653,184 대 50,331,648",
      diagram: {
        nodes: [
          { id: "pool", label: "전문가 64개", role: "층마다 한 벌", x: C[0], y: R[0], tone: "base" },
          { id: "sel", label: "고른 8개", role: "토큰마다 다름", x: C[1], y: R[0], tone: "base" },
          { id: "mem", label: "메모리", role: "64개분 402.7M", x: C[0], y: R[1], tone: "accent" },
          { id: "comp", label: "계산", role: "8개분 50.3M", x: C[1], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "pool", to: "sel" }],
        highlight: ["mem", "comp"],
      },
      takeaway: "12.5%만 **계산**에 쓰입니다",
      narration: "모든 전문가를 올려 두어야 하니 메모리는 64개분인 402.7M이고, 토큰 하나의 계산은 고른 8개분인 50.3M으로 12.5%입니다.",
      mentions: ["메모리", "계산"],
    },
    {
      label: "실제 모델",
      title: "실제 모델의 설정으로 같은 계산을 해도 카드와 맞습니다",
      subtitle: "전문가 44,040,192개씩, 58개 층, 층마다 257개",
      diagram: {
        nodes: [
          { id: "pool", label: "전문가 64개", role: "층마다 한 벌", x: C[0], y: R[0], tone: "base" },
          { id: "sel", label: "고른 8개", role: "토큰마다 다름", x: C[1], y: R[0], tone: "base" },
          { id: "mem", label: "메모리", role: "64개분 402.7M", x: C[0], y: R[1], tone: "base" },
          { id: "comp", label: "계산", role: "8개분 50.3M", x: C[1], y: R[1], tone: "base" },
          { id: "real", label: "DeepSeek-V3 총 671B", role: "활성 37B, 카드 표기", x: C[0], y: R[2], w: 284, tone: "accent" },
        ],
        edges: [{ from: "pool", to: "sel" }],
        highlight: ["real"],
      },
      takeaway: "설정으로 재계산하면 **670.9B와 36.5B**입니다",
      narration: "DeepSeek-V3 총 671B 모델의 설정값으로 전문가 풀, 어텐션, 밀집 층, 출력 층을 모두 더하면 총 670.9B, 활성 36.5B가 나와 카드의 총 671B와 활성 37B에 맞습니다.",
      mentions: ["DeepSeek-V3 총 671B"],
    },
    {
      label: "고정 몫",
      title: "전문가를 아무리 늘려도 항상 쓰는 몫은 남습니다",
      subtitle: "활성 36.5B 가운데 전문가가 아닌 부분이 약 13.5B입니다",
      diagram: {
        nodes: [
          { id: "pool", label: "전문가 64개", role: "층마다 한 벌", x: C[0], y: R[0], tone: "base" },
          { id: "sel", label: "고른 8개", role: "토큰마다 다름", x: C[1], y: R[0], tone: "base" },
          { id: "mem", label: "메모리", role: "64개분 402.7M", x: C[0], y: R[1], tone: "base" },
          { id: "comp", label: "계산", role: "8개분 50.3M", x: C[1], y: R[1], tone: "base" },
          { id: "real", label: "DeepSeek-V3 총 671B", role: "활성 37B, 카드 표기", x: C[0], y: R[2], w: 284, tone: "base" },
          { id: "fix", label: "항상 쓰는 몫", role: "어텐션 등 13.5B", x: C[0], y: R[3], tone: "accent" },
        ],
        edges: [{ from: "pool", to: "sel" }],
        highlight: ["fix"],
      },
      takeaway: "활성량의 **37%**는 전문가가 아닙니다",
      narration: "활성 36.5B에서 선택된 전문가가 23.0B이고 나머지 13.5B는 어텐션과 밀집 층과 출력 층이라서, 전문가 수를 늘려도 이 항상 쓰는 몫은 줄지 않습니다.",
      mentions: ["항상 쓰는 몫"],
    },
    {
      label: "표 밖으로",
      title: "총량을 늘리는 다른 길은 행렬 곱이 없는 표입니다",
      subtitle: "조회 주소가 입력 토큰으로 정해져 가속기 밖에 둘 수 있습니다",
      diagram: {
        nodes: [
          { id: "pool", label: "전문가 64개", role: "층마다 한 벌", x: C[0], y: R[0], tone: "base" },
          { id: "sel", label: "고른 8개", role: "토큰마다 다름", x: C[1], y: R[0], tone: "base" },
          { id: "mem", label: "메모리", role: "64개분 402.7M", x: C[0], y: R[1], tone: "base" },
          { id: "comp", label: "계산", role: "8개분 50.3M", x: C[1], y: R[1], tone: "base" },
          { id: "real", label: "DeepSeek-V3 총 671B", role: "활성 37B, 카드 표기", x: C[0], y: R[2], w: 284, tone: "base" },
          { id: "fix", label: "항상 쓰는 몫", role: "어텐션 등 13.5B", x: C[0], y: R[3], tone: "base" },
          { id: "ext", label: "가속기 밖 표", role: "주소는 입력 토큰", x: C[1], y: R[3], tone: "accent" },
        ],
        edges: [{ from: "pool", to: "sel" }],
        highlight: ["ext"],
      },
      takeaway: "표는 **가속기 밖**에서 미리 가져옵니다",
      narration: "전문가는 층의 은닉 상태를 본 뒤에야 고르지만, 이 가속기 밖 표의 조회 주소는 입력 토큰만으로 정해져 계산 전에 미리 가져올 수 있습니다.",
      mentions: ["가속기 밖 표"],
    },
  ],
};
