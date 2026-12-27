import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { choicePath } from "./choice-path.ts";

// 2부 가게의 하루 · sales → partners
const draw = choicePath([
  ["필요한 매출", "월세 충당"],
  ["개업과 운영", "첫 매출 전"],
], { path: ["경제학", "기업과 가게", "가게의 하루"], origin: { x: 222, y: 99 } });

export const ECONOMICS_PART_STORE_SHORT: ShortExplainerSpec = {
  id: "econ-p-store",
  tag: "2부 가게의 하루",
  question: "하루에 몇 건을 팔아야 가게 비용을 낼 수 있을까?",
  scenes: [
    {
      label: "출발",
      title: "가게 앞을 지난 사람 중 몇 명이 살까",
      subtitle: "2부 가게의 하루 (가정)",
      diagram: draw(0, "점포 후보", ["통행 1000명", "5% 입장"], ["입장 50명", "40% 구매"]),
      takeaway: "**입장 50명** 중 40%가 사면 하루 주문은 20건이다",
      narration: "(가정) 하루 통행 1000명 중 5%가 들어오고 그중 40%가 한 건씩 주문한다. 하루 주문 20건으로 비용을 얼마나 낼 수 있을까?",
      mentions: ["통행 1000명", "40%"],
    },
    {
      label: "필요한 매출",
      title: "문을 한 달 열어도 고정비에 못 미친다",
      subtitle: "3장 · 필요한 매출 (가정)",
      diagram: draw(1, "하루 주문 20건", ["한 건에 남는 돈", "6000원"], ["30일간 합계", "360만 원"]),
      takeaway: "매달 **800만 원**이 들지만 한 달에 모인 돈은 360만 원이다",
      narration: "(가정) 한 건에 8000원을 받고 2000원을 쓰면 6000원이 남는다. 매일 20건씩 30일 동안 팔면 고정비 800만 원 가운데 360만 원을 충당한다.",
      mentions: ["6000원", "360만 원"],
    },
    {
      label: "개업과 운영",
      title: "손님이 오기 전에도 돈이 나간다",
      subtitle: "4장 · 개업과 운영 (가정)",
      diagram: draw(2, "공사 기간 30일", ["시설 공사", "4800만 원"], ["월세까지", "5000만 원"]),
      takeaway: "공사 중에도 월세를 낸다면 **개업 전 지출**이 더 커진다",
      narration: "(가정) 이번에는 개업 전 30일을 본다. 시설 공사 4800만 원을 모두 내고 같은 기간 월세 200만 원까지 내면 두 항목에만 5000만 원이 든다.",
      mentions: ["시설 공사", "5000만 원"],
    },
  ],
};
