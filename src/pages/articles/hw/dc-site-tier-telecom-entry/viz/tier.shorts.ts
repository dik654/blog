import type { ShortExplainerSpec } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: small-case(등급이 설비 대수를 정한다). IT 1,000kW, UPS 모듈 250kW(가정).
 * N = 4대, N+1 = 5대(125%), 2N = 8대(200%, 평소 각 측 50%), 2(N+1) = 10대(250%).
 * N·N+1·2N 표기는 Uptime 설명 페이지에 없고 일반 용어 풀이다.
 */
export const TIER_PATHS_SHORT: ShortExplainerSpec = {
  id: "dc-tier-paths",
  tag: "등급과 설비",
  question: "등급을 올리면 UPS가 몇 대 더 필요할까?",
  scenes: [
    {
      label: "부하",
      title: "IT 부하 1,000kW를 UPS가 받쳐야 합니다",
      subtitle: "모듈 하나 250kW(가정)",
      diagram: {
        nodes: [{ id: "load", label: "IT 부하", role: "1,000kW", x: C[0], y: R[0], w: 284, tone: "accent" }],
        marks: [{ x: 144, y: 100, text: "UPS 모듈은 하나에 250kW", anchor: "middle" }, { x: 144, y: 124, text: "1,000 ÷ 250 = 4대가 N", anchor: "middle", tone: "muted" }],
        highlight: ["load"],
      },
      takeaway: "부하를 받치는 데 필요한 **N은 4대**입니다",
      narration: "IT 부하 1,000kW를 모듈 하나 250kW짜리 UPS로 받치려면 4대가 필요하고, 이 대수를 N이라 부릅니다.",
      mentions: ["IT 부하", "1,000kW"],
    },
    {
      label: "N",
      title: "4대면 부하는 받치지만 하나만 고장 나도 모자랍니다",
      subtitle: "여유가 없는 구성",
      diagram: {
        nodes: [
          { id: "load", label: "IT 부하", role: "1,000kW", x: C[0], y: R[0], tone: "muted" },
          { id: "ups", label: "UPS 4대", role: "N, 1,000kW", x: C[1], y: R[0], tone: "accent" },
        ],
        edges: [{ from: "ups", to: "load", label: "전력" }],
        pulses: [{ from: "ups", to: "load", kind: "payload" }],
        marks: [{ x: 144, y: 100, text: "한 대 고장 → 750kW만 남음", anchor: "middle", tone: "warn" }],
        highlight: ["ups"],
      },
      takeaway: "N만 두면 모듈 하나의 고장이 곧 **부족**입니다",
      narration: "UPS 4대만 두면 부하는 받치지만 한 대가 고장 나면 750kW만 남아 부하를 다 받치지 못합니다.",
      mentions: ["UPS 4대"],
    },
    {
      label: "N+1",
      title: "한 대를 더하면 설치 용량이 125%입니다",
      subtitle: "5대, 1,250kW",
      diagram: {
        nodes: [
          { id: "load", label: "IT 부하", role: "1,000kW", x: C[0], y: R[0], tone: "muted" },
          { id: "ups", label: "UPS 4대", role: "N, 1,000kW", x: C[1], y: R[0], tone: "muted" },
          { id: "spare", label: "예비 1대", role: "N+1, 125%", x: C[1], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "ups", to: "load", dir: "none" }, { from: "spare", to: "ups", label: "대기" }],
        highlight: ["spare"],
      },
      takeaway: "**N+1**은 한 대를 더해 한 번의 고장을 견딥니다",
      narration: "예비 1대를 더하면 5대로 설치 용량이 1,250kW, 부하의 125%가 되고 한 대가 고장 나거나 정비에 들어가도 4대가 부하를 받칩니다.",
      mentions: ["예비 1대", "125%"],
    },
    {
      label: "2N",
      title: "경로를 통째로 둘로 나누면 200%입니다",
      subtitle: "각 경로 4대, 모두 8대",
      diagram: {
        nodes: [
          { id: "pa", label: "경로 A", role: "4대, 평소 50%", x: C[0], y: R[0], tone: "accent" },
          { id: "pb", label: "경로 B", role: "4대, 평소 50%", x: C[1], y: R[0], tone: "accent" },
          { id: "load", label: "IT 부하", role: "서버 전원 둘", x: C[0], y: R[1], w: 284, tone: "muted" },
        ],
        edges: [{ from: "pa", to: "load" }, { from: "pb", to: "load" }],
        pulses: [{ from: "pa", to: "load", kind: "payload" }, { from: "pb", to: "load", kind: "payload" }],
        marks: [{ x: 144, y: 196, text: "설치 8대 = 부하의 200%", anchor: "middle", tone: "accent" }],
        highlight: ["pa", "pb"],
      },
      takeaway: "**2N**은 설치 용량이 부하의 200%입니다",
      narration: "경로 A와 경로 B에 각각 4대씩 8대를 두고 서버 전원 둘을 나눠 꽂으면 평소에는 각 경로가 500kW, 50%만 지고 한 경로 전체가 멈춰도 다른 경로가 받칩니다.",
      mentions: ["경로 A", "경로 B", "200%"],
    },
    {
      label: "정비",
      title: "한 경로를 정비하는 동안 남은 경로는 100%입니다",
      subtitle: "그때 한 대가 고장 나면 750kW",
      diagram: {
        nodes: [
          { id: "pa", label: "경로 A", role: "정비 중", x: C[0], y: R[0], tone: "muted" },
          { id: "pb", label: "경로 B", role: "100%, 여유 0", x: C[1], y: R[0], tone: "warn" },
          { id: "load", label: "IT 부하", role: "1,000kW", x: C[1], y: R[1], tone: "muted" },
        ],
        edges: [{ from: "pb", to: "load", label: "1,000kW" }],
        pulses: [{ from: "pb", to: "load", kind: "payload" }],
        marks: [{ x: 70, y: 100, text: "A는 멈춤", anchor: "middle", tone: "muted" }],
        highlight: ["pb"],
      },
      takeaway: "정비 중의 **2N**은 남은 쪽에 여유가 없습니다",
      narration: "경로 A를 정비하는 동안 경로 B 4대가 1,000kW를 혼자 받쳐 여유 0이고, 그 사이 한 대가 고장 나면 750kW만 남습니다.",
      mentions: ["정비 중", "여유 0"],
    },
    {
      label: "2(N+1)",
      title: "각 경로에 예비를 더하면 250%입니다",
      subtitle: "10대, 설치 2,500kW",
      diagram: {
        nodes: [
          { id: "pa", label: "경로 A", role: "5대", x: C[0], y: R[0], tone: "accent" },
          { id: "pb", label: "경로 B", role: "5대", x: C[1], y: R[0], tone: "accent" },
          { id: "load", label: "IT 부하", role: "설치 250%", x: C[0], y: R[1], w: 284, tone: "muted" },
        ],
        edges: [{ from: "pa", to: "load", dir: "none" }, { from: "pb", to: "load", dir: "none" }],
        marks: [{ x: 144, y: 190, text: "정비 중에도 한 번 더 견딤", anchor: "middle", tone: "accent" }],
        highlight: ["pa", "pb"],
      },
      takeaway: "**2(N+1)**은 정비 중의 고장까지 견디는 값으로 설비가 250%입니다",
      narration: "경로 A와 경로 B에 예비를 한 대씩 더해 10대, 250%가 되면 한 경로를 정비하는 중에 남은 경로의 한 대가 고장 나도 4대가 남아 부하를 받칩니다.",
      mentions: ["경로 A", "경로 B", "250%"],
    },
  ],
};
