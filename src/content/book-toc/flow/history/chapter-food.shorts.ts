import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { recordPath } from "./record-path.ts";

// 1장 먹을거리와 도시 · global-history/human-dispersal-foraging-and-social-networks → global-history/agriculture-settlement-and-neolithic-tradeoffs → global-history/cities-writing-rations-and-early-law
const draw = recordPath([
  ["채집과 교환", "가뭄 뒤 조달"],
  ["파종과 비축", "남겨 둔 씨앗"],
  ["도시의 배급", "창고 장부"],
], { path: ["역사", "2권 세계사", "먹을거리와 도시"], origin: { x: 222, y: 25 } });

export const HISTORY_CHAPTER_FOOD_SHORT: ShortExplainerSpec = {
  id: "hist-c-food",
  tag: "1장 먹을거리와 도시",
  question: "식량 100을 마련하면 전부 먹을 수 있을까?",
  scenes: [
    {
      label: "출발",
      title: "스무 명이 먹을 식량은 어디서 올까",
      subtitle: "1장 먹을거리와 도시 (가정)",
      diagram: draw(0, "식량 100", ["스무 명", "필요량 100"], ["식량을 구할 곳", "세 경로"]),
      takeaway: "식량을 구할 **세 경로**는 가뭄에 똑같이 흔들릴까?",
      narration: "(가정) 스무 명이 먹을 식량 100을 가까운 곳과 먼 계절 거처, 이웃과의 교환으로 구한다. 세 경로 가운데 집 근처에서 얻는 몫이 줄면 얼마나 모자랄까?",
      mentions: ["스무 명", "세 경로"],
    },
    {
      label: "채집과 교환",
      title: "가뭄 뒤 세 경로에서 85를 구했다",
      subtitle: "1.1 · 채집과 교환 (가정)",
      diagram: draw(1, "부족한 15", ["가까운 몫", "60 → 30"], ["먼 곳과 교환", "35 + 20"]),
      takeaway: "**가까운 몫**이 줄어 교환을 늘려도 15가 모자란다",
      narration: "(가정) 가뭄에 가까운 몫이 60에서 30으로 줄었다. 먼 곳에서 35를 얻고 교환으로 20을 더해도 합계는 85다. 평소 100을 채우려면 15가 더 필요하다.",
      mentions: ["가까운 몫", "35", "20"],
    },
    {
      label: "파종과 비축",
      title: "흉년에는 비축한 곡물을 꺼낸다",
      subtitle: "1.2 · 파종과 비축 (가정)",
      diagram: draw(2, "먹을 몫 55", ["이듬해 수확", "50 + 비축 20"], ["종자 15", "소비 가능 55"]),
      takeaway: "**종자 15**를 남기면 당장 먹을 몫은 55다",
      narration: "(가정) 정착한 마을에서는 수확 100 가운데 65를 먹고 종자 15와 비축 20을 남긴다. 이듬해 수확이 50이면 비축분을 다 꺼내도 씨앗을 빼고 먹을 몫은 55다.",
      mentions: ["종자 15", "비축 20", "55"],
    },
    {
      label: "도시의 배급",
      title: "창고와 배급 장부가 10만큼 어긋난다",
      subtitle: "1.3 · 도시의 배급 (가정)",
      diagram: draw(3, "기록 차이 10", ["노동자 배급", "40바구니"], ["장부 기재", "30바구니"], "compare"),
      takeaway: "**노동자 배급**을 누가 몇 바구니로 적었는지 대조한다",
      narration: "(가정) 도시 창고의 곡물 100바구니 중 노동자 배급 몫을 40바구니로 정했다. 서기관이 30바구니로 적었다면 왜 10바구니가 어긋나는지 계량 기준과 인장, 증언을 더 살펴야 한다.",
      mentions: ["노동자 배급", "40바구니", "30바구니"],
    },
  ],
};
