import type { ShortExplainerSpec } from "@/components/viz/short-explainer-types";
// 격자 상수는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: overview(보충수 계량기) → small-case(열 1MW·1시간 계산).
 * 숫자는 ../../dc-water-use-cooling.tsx 머리 주석의 공유 숫자: 열 1MW를 1시간 증발로 버리면 1,488L,
 * 농축 배수 3이면 블로다운 744L와 보충수 2,232L, 6이면 블로다운 298L와 보충수 1,786L.
 */
export const EVAPORATION_WATER_SHORT: ShortExplainerSpec = {
  id: "dc-evaporation-water",
  tag: "물 사용량",
  question: "열 1MW를 한 시간 증발로 버리면 물이 얼마나 사라질까?",
  scenes: [
    {
      label: "열",
      title: "버릴 열은 1MW, 한 시간입니다",
      subtitle: "설명용 값, 설비 열은 무시",
      diagram: {
        nodes: [{ id: "heat", label: "열 1MW", role: "한 시간 3,600MJ", x: C[0], y: R[0], w: 284, tone: "accent" }],
        marks: [{ x: 144, y: 100, text: "서버 전기는 결국 열이 됩니다", anchor: "middle" }, { x: 144, y: 124, text: "1MW × 3,600초 = 3,600MJ", anchor: "middle", tone: "muted" }],
        highlight: ["heat"],
      },
      takeaway: "한 시간에 버릴 열은 **3,600MJ**입니다",
      narration: "열 1MW를 한 시간 동안 버린다고 두면 3,600MJ, 곧 3,600,000kJ입니다. 이 열을 옥상 장치가 물로 버릴 때 몇 리터가 사라지는지 셉니다.",
      mentions: ["열 1MW", "3,600MJ"],
    },
    {
      label: "냉각탑",
      title: "냉각탑이 열을 물에 실어 날립니다",
      subtitle: "충전재 위로 흘리고 바람을 붑니다",
      diagram: {
        nodes: [
          { id: "heat", label: "열 1MW", role: "한 시간", x: C[0], y: R[0] },
          { id: "tower", label: "냉각탑", role: "증발식", x: C[1], y: R[0], tone: "accent" },
        ],
        edges: [{ from: "heat", to: "tower" }],
        pulses: [{ from: "heat", to: "tower", kind: "payload" }],
        marks: [{ x: 144, y: 110, text: "데워진 물에 바람을 불어", anchor: "middle" }, { x: 144, y: 134, text: "물 일부가 열을 안고 날아감", anchor: "middle", tone: "muted" }],
        highlight: ["tower"],
      },
      takeaway: "**냉각탑**이 물 일부를 날려 열을 가져갑니다",
      narration: "냉각탑은 데워진 물을 흘리며 바람을 불어 일부를 날려 보내고, 날아가는 물이 열을 가져가 나머지 물이 식습니다.",
      mentions: ["냉각탑"],
    },
    {
      label: "증발",
      title: "증발만으로 한 시간에 1,488L가 사라집니다",
      subtitle: "물 1kg당 2,430kJ(30°C)",
      diagram: {
        nodes: [
          { id: "tower", label: "냉각탑", role: "증발식", x: C[0], y: R[0], tone: "muted" },
          { id: "evap", label: "증발", role: "1,488L/시간", x: C[1], y: R[0], tone: "accent" },
        ],
        edges: [{ from: "tower", to: "evap" }],
        pulses: [{ from: "tower", to: "evap", kind: "payload" }],
        marks: [{ x: 144, y: 110, text: "3,600,000 ÷ 2,430 = 1,482kg", anchor: "middle", tone: "muted" }, { x: 144, y: 134, text: "밀도로 나누면 약 1,488L", anchor: "middle", tone: "muted" }],
        highlight: ["evap"],
      },
      takeaway: "증발만 **1,488L**, 열 1kWh당 약 1.5L입니다",
      narration: "30°C에서 물 1kg이 증발하며 약 2,430kJ을 가져가니 3,600,000kJ을 나누면 약 1,482kg이고, 밀도로 나누면 증발은 1,488L/시간입니다.",
      mentions: ["증발", "1,488L/시간"],
    },
    {
      label: "농축 배수",
      title: "진해진 물을 일부러 버립니다",
      subtitle: "농축 배수 3(가정)이면 744L",
      diagram: {
        nodes: [
          { id: "tower", label: "냉각탑", role: "증발식", x: C[0], y: R[0], tone: "muted" },
          { id: "evap", label: "증발", role: "1,488L/시간", x: C[1], y: R[0], tone: "muted" },
          { id: "blow", label: "블로다운", role: "744L/시간", x: C[0], y: R[1], tone: "warn" },
        ],
        edges: [{ from: "tower", to: "evap", dir: "none" }, { from: "tower", to: "blow" }],
        pulses: [{ from: "tower", to: "blow", kind: "payload" }],
        marks: [{ x: 222, y: 100, text: "= 1,488 ÷ 2", anchor: "middle", tone: "muted" }],
        highlight: ["blow"],
      },
      takeaway: "농도를 맞추려 **744L**를 더 버립니다",
      narration: "증발하면 광물은 남아 물이 진해지므로 농축 배수 3에서는 증발량의 절반인 744L/시간을 버립니다. 이것이 블로다운입니다.",
      mentions: ["블로다운", "744L/시간"],
    },
    {
      label: "보충수",
      title: "새로 넣는 물은 둘을 합한 2,232L입니다",
      subtitle: "농축 배수를 6으로 올리면 1,786L",
      diagram: {
        nodes: [
          { id: "tower", label: "냉각탑", role: "증발식", x: C[0], y: R[0], tone: "muted" },
          { id: "evap", label: "증발", role: "1,488L/시간", x: C[1], y: R[0], tone: "muted" },
          { id: "blow", label: "블로다운", role: "744L/시간", x: C[0], y: R[1], tone: "muted" },
          { id: "make", label: "보충수", role: "2,232L/시간", x: C[1], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "tower", to: "evap", dir: "none" }, { from: "tower", to: "blow", dir: "none" }, { from: "blow", to: "make" }, { from: "evap", to: "make" }],
        pulses: [{ from: "blow", to: "make", kind: "payload" }],
        marks: [{ x: 144, y: 178, text: "농축 배수 6이면 1,786L", anchor: "middle", tone: "accent" }, { x: 144, y: 202, text: "3 → 6: 20% 감소", anchor: "middle", tone: "muted" }],
        highlight: ["make"],
      },
      takeaway: "보충수는 **2,232L**, 농도를 올리면 줄어듭니다",
      narration: "보충수는 증발 1,488L에 블로다운 744L를 더한 2,232L/시간입니다. 농축 배수를 6으로 올리면 1,786L로 20% 줄지만 증발분은 그대로 남습니다.",
      mentions: ["보충수", "2,232L/시간"],
    },
    {
      label: "건식",
      title: "냉각탑 대신 건식 냉각기를 올리면 0입니다",
      subtitle: "같은 열, 물 대신 바람으로 식힘",
      diagram: {
        nodes: [
          { id: "tower", label: "냉각탑", role: "증발식", x: C[0], y: R[0], tone: "muted" },
          { id: "dry", label: "건식 냉각기", role: "물 증발 0", x: C[1], y: R[0], tone: "accent" },
          { id: "fan", label: "팬 전력", role: "대신 늘어남", x: C[1], y: R[1], tone: "warn" },
        ],
        edges: [{ from: "tower", to: "dry", dir: "none" }, { from: "dry", to: "fan" }],
        pulses: [{ from: "dry", to: "fan", kind: "payload" }],
        marks: [{ x: 70, y: 100, text: "바꿔 올림", anchor: "middle", tone: "muted" }],
        highlight: ["dry", "fan"],
      },
      takeaway: "건식은 물이 **0**이고 대가를 전기로 냅니다",
      narration: "건식 냉각기는 관 속 물을 바깥 공기로 식히므로 증발이 없지만, 더운 날에는 팬 전력이 늘고 바깥 공기 온도 아래로는 못 식힙니다.",
      mentions: ["건식 냉각기", "팬 전력"],
    },
  ],
};
