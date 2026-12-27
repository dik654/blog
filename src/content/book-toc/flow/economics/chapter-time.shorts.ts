import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { choicePath } from "./choice-path.ts";

// 2장 시간과 효과 · institutions/population-migration-and-care → institutions/education-skills-and-signals → institutions/evidence-measurement-and-causality
const draw = choicePath([
  ["돌봄 시간", "두 시간 맡김"],
  ["교육 비용", "포기한 소득"],
  ["효과 비교", "같은 기간"],
], { path: ["경제학", "3권 제도와 생활", "시간과 효과"], origin: { x: 222, y: 99 } });

export const ECONOMICS_CHAPTER_TIME_SHORT: ShortExplainerSpec = {
  id: "econ-c-time",
  tag: "2장 시간과 효과",
  question: "늘어난 시간과 소득을 무엇과 비교해야 할까?",
  scenes: [
    {
      label: "출발",
      title: "일하는 시간을 어떻게 늘릴까",
      subtitle: "2장 시간과 효과 (가정)",
      diagram: draw(0, "하루 8시간", ["유급 노동", "4시간"], ["가족 돌봄", "4시간"], "compare"),
      takeaway: "**가족 돌봄**에 쓴 시간을 빼고 나면 네 시간이 남는다",
      narration: "(가정) 하루 8시간 중 4시간을 가족 돌봄에 쓴다. 두 일을 동시에 할 수 없고 통근과 휴식을 빼고 센다면 유급 노동에 쓸 시간은 4시간이다.",
      mentions: ["가족 돌봄", "유급 노동"],
    },
    {
      label: "돌봄 시간",
      title: "두 시간을 맡기면 가구 소득은 얼마나 늘까",
      subtitle: "2.1 · 돌봄 시간 (가정)",
      diagram: draw(1, "가족 돌봄", ["돌봄비", "두 시간 3만 원"], ["늘어난 소득", "두 시간 4만 원"], "compare"),
      takeaway: "일해서 번 돈에서 돌봄비를 빼면 **1만 원**이 남는다",
      narration: "(가정) 돌봄 두 시간을 시간당 1.5만 원에 맡기면 돌봄비는 3만 원이다. 그 시간에 시간당 2만 원으로 일하면 늘어난 소득은 4만 원이다. 통근비와 세금은 뺐다.",
      mentions: ["돌봄비", "늘어난 소득"],
    },
    {
      label: "교육 비용",
      title: "배우는 동안 벌지 못한 돈도 센다",
      subtitle: "2.2 · 교육 비용 (가정)",
      diagram: draw(2, "취업 1년 연기", ["학비 1000만 원", "소득 2000만 원"], ["합친 비용", "3000만 원"]),
      takeaway: "**학비**와 취업을 미뤄 포기한 소득을 합친다",
      narration: "(가정) 학비 1000만 원 외에 1년 동안 포기한 소득 2000만 원이 있다. 비용은 3000만 원이다. 졸업 뒤 임금 차이를 모두 교육 덕분으로 볼 수 있을까?",
      mentions: ["학비", "3000만 원"],
    },
    {
      label: "효과 비교",
      title: "장치를 달지 않은 집도 전기를 덜 썼다",
      subtitle: "2.3 · 효과 비교 (가정)",
      diagram: draw(3, "하루 전력 사용", ["설치 가구", "10에서 8kWh"], ["비교 가구", "10에서 9kWh"], "compare"),
      takeaway: "두 집단의 감소량 차이는 **하루 1kWh**다",
      narration: "(가정) 확인 방법을 전력 사용량으로 익힌다. 설치 가구는 하루 평균 2kWh, 비교 가구는 1kWh 줄었다. 장치가 없었다면 같은 추세였을지 따져야 한다.",
      mentions: ["설치 가구", "비교 가구"],
    },
  ],
};
