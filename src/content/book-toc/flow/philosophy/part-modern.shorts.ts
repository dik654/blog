import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { claimDiagram } from "./claim-diagram.ts";

// 철학 › 3권 철학사 › 근대와 그 이후 · 도입 뒤 3장 땅과 관찰 → 4장 경험과 관점
const diagram = claimDiagram([
  { label: "땅과 관찰", before: "빈 땅 100ha", after: "계절마다 다른 쓰임" },
  { label: "경험과 관점", before: "응시자 100명", after: "준비 조건의 차이" },
], {
  path: ["철학", "3권 철학사", "근대와 그 이후"],
  origin: { x: 222, y: 99 },
});

export const PHILOSOPHY_MODERN_FLOW_SHORT: ShortExplainerSpec = {
  id: "ph-modern",
  tag: "2부 근대와 그 이후",
  question: "기록에 없는 일은 없던 일일까?",
  scenes: [
    {
      label: "첫 판단",
      title: "지도에 건물이 보이지 않는다",
      subtitle: "(가정) 국가가 빈 땅으로 분류한 100ha",
      diagram: diagram(0, "아무도 안 쓴다", [
        "지도에서 ‘빈 땅’이라 부른 곳", "하루의 관찰", "건물이 없다", "더 강한 주장", "쓰는 이가 없다",
      ]),
      takeaway: "**빈 땅**이라는 말에는 어느 시기에 봤다는 조건이 빠졌다.",
      narration: "국가 지도에 건물이 보이지 않는 곳을 빈 땅 100ha로 표시했다. 다른 시기에 그 땅을 찾았던 사람들의 기록까지 살피면 어떨까?",
      mentions: ["빈 땅", "100ha"],
    },
    {
      label: "3장",
      title: "20ha는 땅이 회복되도록 비워 뒀다",
      subtitle: "3장 · 땅과 관찰 (가정)",
      diagram: diagram(1, "쉬게 둔 땅도 있다", [
        "공동체가 이용하는 100ha", "경작과 채집", "60ha", "물길·의례와 회복", "20ha씩",
      ]),
      takeaway: "원주민 공동체의 **계절**별 기록을 겹치니 빈터의 뜻이 달라진다.",
      narration: "땅에 쓰임이 없다는 판단을 원주민 공동체의 계절별 기록과 대조한다. 경작과 채집에 60ha를 쓰고 물길과 의례에 20ha를 두며 나머지 20ha는 회복을 기다린다. 소유권과 동의 문제는 또 따로 남는다.",
      mentions: ["계절", "20ha"],
    },
    {
      label: "4장",
      title: "같은 시험지로는 보이지 않는 것",
      subtitle: "4장 · 경험과 관점 (가정)",
      diagram: diagram(2, "누구의 경험인가", [
        "응시자 100명의 시험", "같은 조건", "합격선", "40명의 경험", "40명의 언어 차별",
      ]),
      takeaway: "**40명**이 겪은 언어 차별도 준비 조건에 들어간다.",
      narration: "어느 시기에 누가 무엇을 기록했는지 사람의 능력을 평가할 때도 물어보자. 응시자 100명 중 40명이 언어 차별을 겪었다면 합격선 하나로 준비 조건의 차이를 알 수는 없다.",
      mentions: ["40명", "준비 조건"],
    },
  ],
};
