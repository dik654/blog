import type { ShortExplainerSpec } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: closed-loop(칩 직접 수냉이 물을 줄이는 논리).
 * 서버 쪽 물은 닫힌 순환이라 줄지 않고, 물이 사라지는 곳은 열을 바깥에 버리는 마지막 한 칸이다.
 * 증발식 냉각탑이면 사라지고 건식 냉각기면 사라지지 않는다. 더운 물을 써도 되는 칩 직접 수냉은 외기만으로 식힐 수 있는 시간이 길다(해석).
 */
export const CLOSED_LOOP_WATER_SHORT: ShortExplainerSpec = {
  id: "dc-closed-loop-water",
  tag: "물 사용량",
  question: "칩을 물로 식히면 물을 더 쓸까, 덜 쓸까?",
  scenes: [
    {
      label: "닫힌 물",
      title: "서버 안의 물은 닫힌 고리를 돕니다",
      subtitle: "칩 → 콜드플레이트 → CDU → 다시 칩",
      diagram: {
        nodes: [
          { id: "chip", label: "칩", role: "열을 냄", x: C[0], y: R[0] },
          { id: "loop", label: "닫힌 물", role: "줄지 않음", x: C[1], y: R[0], tone: "accent" },
        ],
        edges: [{ from: "chip", to: "loop", dir: "both" }],
        pulses: [{ from: "chip", to: "loop", kind: "payload" }],
        marks: [{ x: 144, y: 100, text: "공사 때 한 번 채우면 계속 돕니다", anchor: "middle", tone: "muted" }],
        highlight: ["loop"],
      },
      takeaway: "서버 쪽 **닫힌 물**은 줄지 않습니다",
      narration: "칩에서 열을 받은 물은 열교환 장치까지 갔다가 되돌아오는 닫힌 고리를 돌기 때문에 증발해서 줄지 않습니다.",
      mentions: ["칩", "닫힌 물"],
    },
    {
      label: "건물 물",
      title: "열은 CDU에서 건물 쪽 물로 넘어갑니다",
      subtitle: "열만 건너고 물은 섞이지 않습니다",
      diagram: {
        nodes: [
          { id: "loop", label: "닫힌 물", role: "서버 쪽", x: C[0], y: R[0], tone: "muted" },
          { id: "cdu", label: "CDU", role: "열 넘김", x: C[1], y: R[0], tone: "accent" },
          { id: "fac", label: "건물 물", role: "시설 냉수", x: C[1], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "loop", to: "cdu" }, { from: "cdu", to: "fac" }],
        pulses: [{ from: "cdu", to: "fac", kind: "payload" }],
        highlight: ["cdu", "fac"],
      },
      takeaway: "열은 **건물 쪽 물**로 넘어갑니다",
      narration: "CDU의 열교환기에서 서버 쪽 열이 건물 물, 곧 시설 냉수로 넘어가고, 이 물이 옥상까지 열을 나릅니다.",
      mentions: ["CDU", "건물 물"],
    },
    {
      label: "마지막 칸",
      title: "물이 사라지는 곳은 열을 버리는 마지막 칸입니다",
      subtitle: "냉각탑이면 증발, 건식이면 0",
      diagram: {
        nodes: [
          { id: "fac", label: "건물 물", role: "시설 냉수", x: C[0], y: R[0], tone: "muted" },
          { id: "tower", label: "냉각탑", role: "증발로 사라짐", x: C[1], y: R[0], tone: "warn" },
          { id: "dry", label: "건식 냉각기", role: "사라지지 않음", x: C[1], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "fac", to: "tower" }, { from: "fac", to: "dry" }],
        pulses: [{ from: "fac", to: "dry", kind: "payload" }],
        highlight: ["tower", "dry"],
      },
      takeaway: "물 사용은 **마지막 칸**에서 갈립니다",
      narration: "건물 쪽 물이 열을 바깥에 버리는 마지막 장치가 증발식 냉각탑이면 물이 사라지고, 건식 냉각기면 사라지지 않습니다.",
      mentions: ["냉각탑", "건식 냉각기"],
    },
    {
      label: "따뜻한 물",
      title: "칩 직접 수냉은 따뜻한 물로도 됩니다",
      subtitle: "공급 온도를 높인 설계가 있음(공급자 자료)",
      diagram: {
        nodes: [
          { id: "warm", label: "따뜻한 물", role: "높인 공급 온도", x: C[0], y: R[0], tone: "accent" },
          { id: "air", label: "바깥 공기", role: "보통 더 낮음", x: C[1], y: R[0], tone: "muted" },
        ],
        edges: [{ from: "warm", to: "air" }],
        pulses: [{ from: "warm", to: "air", kind: "payload" }],
        marks: [{ x: 144, y: 100, text: "물이 더울수록 공기로 식히기 쉽다", anchor: "middle", tone: "muted" }],
        highlight: ["warm"],
      },
      takeaway: "물이 따뜻하면 **공기만으로** 식힐 수 있습니다",
      narration: "칩 직접 수냉은 공급 물이 따뜻한 물이어도 되는 설계가 있고, 물이 따뜻할수록 바깥 공기와의 온도차가 커져 증발 없이 건식으로 식히는 시간이 늘어납니다.",
      mentions: ["따뜻한 물", "바깥 공기"],
    },
    {
      label: "더운 날",
      title: "가장 더운 날만 물이나 전기가 더 듭니다",
      subtitle: "일부 설계는 그날만 물을 씀(공급자 주장)",
      diagram: {
        nodes: [
          { id: "air", label: "바깥 공기", role: "한여름 낮", x: C[0], y: R[0], tone: "muted" },
          { id: "hot", label: "더운 날", role: "보조가 필요", x: C[1], y: R[0], tone: "warn" },
          { id: "help", label: "보조", role: "물 또는 냉동기", x: C[1], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "air", to: "hot", dir: "none" }, { from: "hot", to: "help" }],
        pulses: [{ from: "hot", to: "help", kind: "payload" }],
        highlight: ["hot", "help"],
      },
      takeaway: "더운 날의 **보조**가 물과 전기를 가릅니다",
      narration: "연중 대부분은 바깥 공기만으로 충분하지만 가장 더운 날에는 보조가 필요하고, 그 보조를 물로 하면 물을 조금 쓰고 냉동기로 하면 전력이 늡니다.",
      mentions: ["더운 날", "보조"],
    },
  ],
};
