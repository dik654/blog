import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { choicePath } from "./choice-path.ts";

// 4장 경제 지표 · macro/aggregation-and-composition → macro/why-per-head-stalls → macro/what-the-price-level-hides → macro/who-counts-as-unemployed
const draw = choicePath([
  ["절약과 소득", "다시 쓰는 몫"],
  ["한 사람 몫", "인구로 나눔"],
  ["돈의 회전", "거래액 계산"],
  ["실업률", "분모를 확인"],
], { path: ["경제학", "1권 시장과 경제", "경제 지표"], origin: { x: 222, y: 25 } });

export const ECONOMICS_CHAPTER_AGGREGATE_SHORT: ShortExplainerSpec = {
  id: "econ-c-aggregate",
  tag: "4장 경제 지표",
  question: "한 나라의 합계에서 개인의 몫을 읽으려면 무엇을 더 알아야 할까?",
  scenes: [
    {
      label: "출발",
      title: "남긴 돈과 투자한 돈이 같다",
      subtitle: "4장 경제 지표 (가정)",
      diagram: draw(0, "한 해 소득", ["소득 250", "소비 220"], ["저축 30", "투자 30"]),
      takeaway: "**소득 250**에서 소비 220을 빼면 저축 30이다",
      narration: "(가정) 정부와 나라 밖 거래를 뺀 모형이다. 소득 250 가운데 소비 220을 빼면 저축 30이 남고 투자 30과 같다. 사람들이 더 아끼면 어떻게 될까?",
      mentions: ["소득 250", "저축 30"],
    },
    {
      label: "절약과 소득",
      title: "모두가 아껴도 저축이 늘지 않을 수 있다",
      subtitle: "4.1 · 절약과 소득 (가정)",
      diagram: draw(1, "투자 30 고정", ["줄인 지출", "처음 10"], ["줄어든 소득", "모두 50"]),
      takeaway: "소득이 **200**으로 줄어도 소비가 170이면 저축은 30이다",
      narration: "(가정) 소득 변화의 80%만큼 소비를 조정한다. 처음 10을 덜 쓰면 다음에는 8을 덜 쓰고 그 뒤로도 줄어든다. 투자 30이 고정된 이 모형에서 소득은 모두 50 줄어든다.",
      mentions: ["처음 10", "모두 50"],
    },
    {
      label: "한 사람 몫",
      title: "수확이 늘어도 모자란다는 계산은 왜 나왔을까",
      subtitle: "4.2 · 한 사람 몫 (가정)",
      diagram: draw(2, "초기 몫 1", ["100년 뒤 인구", "1억 1200만 명"], ["식량", "3500만 명분"], "compare"),
      takeaway: "100년 뒤 한 사람 몫은 처음의 **약 0.31배**다",
      narration: "(가정) 맬서스는 700만 명에서 출발해 25년마다 인구는 두 배, 식량은 700만 명분씩 는다고 놓았다. 100년 뒤 식량 3500만 명분을 인구 1억 1200만 명으로 나눈 결과다.",
      mentions: ["인구", "식량"],
    },
    {
      label: "돈의 회전",
      title: "같은 돈이 여러 손을 거친다",
      subtitle: "4.3 · 돈의 회전 (가정)",
      diagram: draw(3, "피셔의 예", ["돈 500만 달러", "연 20회 사용"], ["한 해 거래액", "1억 달러"]),
      takeaway: "**거래액**만 보고 물가가 변한 원인을 정할 수 없다",
      narration: "(가정) 돈 500만 달러가 한 해에 스무 번씩 쓰이면 거래액은 1억 달러다. 돈이 오간 횟수와 사고판 수량을 함께 봐야 물가가 얼마나 바뀌었는지 읽을 수 있다.",
      mentions: ["500만 달러", "1억 달러"],
    },
    {
      label: "실업률",
      title: "실업자 아홉 명을 몇 명으로 나눌까",
      subtitle: "4.4 · 실업률 (가정)",
      diagram: draw(4, "100명 중", ["취업 60명", "실업 9명"], ["노동력 69명", "실업률 13.0%"]),
      takeaway: "취업자와 실업자를 더한 **69명**이 분모다",
      narration: "(가정) 100명 가운데 일자리가 없고 일을 찾았으며 일을 시작할 수 있는 실업자가 9명이다. 취업 60명과 실업 9명을 합친 노동력 69명으로 9명을 나누면 약 13.0%다.",
      mentions: ["취업 60명", "실업 9명", "69명"],
    },
  ],
};
