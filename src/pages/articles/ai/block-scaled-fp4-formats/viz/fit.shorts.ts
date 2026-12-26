import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 본문 대응: overview — 27B 밀집 모델과 24GB 카드(설명용 가정). 1GB = 10^9바이트. */
const CARD: ShortNode = { id: "card", label: "카드", role: "24GB", x: C[1], y: R[0], tone: "store" };
const W = (role: string, tone: ShortNode["tone"]): ShortNode => ({ id: "w", label: "가중치", role, x: C[0], y: R[0], tone });

export const FP4_FIT_SHORT: ShortExplainerSpec = {
  id: "fp4-fit-memory",
  tag: "4비트 · 메모리",
  question: "27B가 24GB에 들어갈까?",
  scenes: [
    {
      label: "16비트",
      title: "16비트면 54GB라 넘친다",
      subtitle: "27 × 10⁹ × 2바이트",
      diagram: {
        nodes: [W("54GB", "warn"), CARD],
        edges: [{ from: "w", to: "card" }],
        marks: [{ x: 144, y: R[1] + 24, text: "24GB보다 30GB 많다", tone: "warn", anchor: "middle" }],
        highlight: ["w"],
      },
      takeaway: "**가중치** 54GB는 카드에 담기지 않는다",
      narration: "270억 개 파라미터를 16비트로 저장하면 가중치가 54GB라 24GB 카드 한 장에 들어가지 않는다.",
      mentions: ["가중치", "카드"],
    },
    {
      label: "8비트",
      title: "8비트로 줄여도 27GB다",
      subtitle: "아직 3GB 넘친다",
      diagram: {
        nodes: [W("27GB", "warn"), CARD],
        edges: [{ from: "w", to: "card" }],
        marks: [{ x: 144, y: R[1] + 24, text: "KV와 실행 버퍼 자리도 없음", tone: "warn", anchor: "middle" }],
        highlight: ["w"],
      },
      takeaway: "**8비트**로도 카드에는 못 들어간다",
      narration: "8비트로 줄이면 27GB인데, 24GB 카드에는 여전히 넘치고 KV 캐시를 둘 자리도 없다.",
      mentions: ["27GB", "카드"],
    },
    {
      label: "4.5비트",
      title: "4.5비트면 15.2GB라 8.8GB가 남는다",
      subtitle: "27 × 10⁹ × 4.5 ÷ 8",
      diagram: {
        nodes: [W("15.2GB", "accent"), CARD, { id: "rest", label: "남는 자리", role: "8.8GB", x: C[1], y: R[1], tone: "accent" }],
        edges: [{ from: "w", to: "card" }, { from: "card", to: "rest" }],
        marks: [{ x: 70, y: R[1] + 24, text: "KV·버퍼 몫", tone: "muted", anchor: "middle" }],
        highlight: ["rest"],
      },
      takeaway: "4비트 근처에서야 **남는 자리**가 생긴다",
      narration: "값당 4.5비트면 가중치가 약 15.2GB이고, 남는 자리 8.8GB가 KV 캐시와 실행 버퍼 몫이 된다. 설명용 가정이다.",
      mentions: ["남는 자리", "가중치"],
    },
  ],
};
