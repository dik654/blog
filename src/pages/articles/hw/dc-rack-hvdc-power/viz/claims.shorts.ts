import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });

/** 본문 대응: claims. 엔비디아가 말하는 50~54V 방식의 한계와 800V의 장점. */
export const CLAIMS_HEAD_SHORT: ShortExplainerSpec = {
  id: "dch-claims",
  tag: "랙 직류 배전",
  question: "50V는 어디서 막힐까?",
  scenes: [
    {
      label: "지금 랙",
      title: "NVL72는 랙 안에서 50V를 만든다",
      subtitle: "약 120kW ÷ 50V = 2,400A",
      diagram: {
        nodes: [N("shelf", "전력 선반", "8개, 33kW", C[0], R[0], "accent"), N("bar", "모선", "2,400A", C[1], R[0]), N("tray", "GPU 트레이", "50~51V", C[1], R[1])],
        edges: [{ from: "shelf", to: "bar" }, { from: "bar", to: "tray" }],
        pulses: [{ from: "shelf", to: "bar", kind: "payload" }],
        highlight: ["shelf"],
      },
      takeaway: "선반이 만든 직류를 **모선**이 나른다",
      narration: "랙 안 전력 선반 8개가 교류를 직류로 바꾸고, 모선이 GPU 트레이까지 전류를 나른다. 약 120kW면 2,400A다.",
      mentions: ["전력 선반", "모선", "2,400A"],
    },
    {
      label: "한계",
      title: "200kW 넘으면 한계라고 엔비디아가 말한다",
      subtitle: "2025년 5월 글의 주장",
      diagram: {
        nodes: [N("shelf", "전력 선반", "MW급 64U", C[0], R[0], "warn"), N("bar", "모선 구리", "최대 200kg", C[1], R[0]), N("space", "컴퓨트 자리", "남지 않음", C[1], R[1], "warn")],
        edges: [{ from: "shelf", to: "bar", dir: "none" }, { from: "bar", to: "space" }],
        highlight: ["space"],
      },
      takeaway: "MW급이면 **컴퓨트 자리**가 없다고 주장한다",
      narration: "MW급 Kyber를 54V로 하면 전력 선반만 64U를 차지해 컴퓨트 자리가 없고, 1MW 랙 모선에 구리가 최대 200kg 든다는 주장이다.",
      mentions: ["컴퓨트 자리", "64U", "모선"],
    },
    {
      label: "800V 장점",
      title: "800V는 85%, 5%, 45%를 내세운다",
      subtitle: "모두 최대·목표 값, 조건 자세히 없음",
      diagram: {
        nodes: [N("shelf", "800V 직류", "엔비디아", C[0], R[0], "accent"), N("bar", "전송 85%", "전력 증가", C[1], R[0]), N("space", "효율 5%", "종단 최대", C[1], R[1]), N("cu", "구리 45%", "절감", C[0], R[1])],
        edges: [{ from: "shelf", to: "bar" }, { from: "bar", to: "space", dir: "none" }, { from: "space", to: "cu", dir: "none" }],
        highlight: ["cu"],
      },
      takeaway: "값은 **방향**만 가리키는 신호다",
      narration: "엔비디아는 800V 직류가 같은 굵기로 전송 전력 85% 증가, 54V 대비 효율 최대 5%, 구리 45% 절감이라 말한다. 방향 신호로만 받고 값은 주장으로 적는다.",
      mentions: ["800V 직류", "85%", "5%", "45%"],
    },
  ],
};
