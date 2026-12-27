import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { recordPath } from "./record-path.ts";

// 역사 목차 · sources → world → economies
const draw = recordPath([
  ["사료 읽기", "치료비의 뜻"],
  ["세계사", "창고와 배급"],
  ["경제사", "남은 재고"],
]);

export const HISTORY_BOOK_SHORT: ShortExplainerSpec = {
  id: "hist-book",
  tag: "역사 목차",
  question: "돌에 새긴 숫자로 당시 사람들의 살림을 알 수 있을까?",
  scenes: [
    {
      label: "출발",
      title: "수의사에게 은을 얼마나 줬을까",
      subtitle: "역사 목차",
      diagram: draw(0, "얼마를 줬을까", ["수의사 몫", "은 1/6세켈"], ["알고 싶은 것", "실제 받은 돈"]),
      takeaway: "돌에 적힌 **수의사 몫**과 손에 쥔 돈을 구분해 보자",
      narration: "소나 양을 치료한 수의사 몫으로 은 1/6세켈이 돌에 새겨져 있다. 그날 수의사가 실제 받은 돈도 그만큼이었을까?",
      mentions: ["수의사 몫", "은 1/6세켈", "실제 받은 돈"],
    },
    {
      label: "사료 읽기",
      title: "그 숫자를 적은 까닭을 찾는다",
      subtitle: "1권 · 사료 읽기",
      diagram: draw(1, "법이 정한 액수", ["비문의 숫자", "은 1/6세켈"], ["지급 규정", "실제 지급 미상"]),
      takeaway: "**지급 규정**은 얼마를 주라고 정했는지 알려 준다",
      narration: "함무라비 법전에 적힌 은 1/6세켈은 지급 규정이다. 실제로 얼마나 건넸는지 알려면 거래 기록이 더 필요하다. 먼저 숫자를 남긴 사람이 무슨 일을 했는지 짚는 까닭이다.",
      mentions: ["은 1/6세켈", "지급 규정"],
    },
    {
      label: "세계사",
      title: "곡물을 나누는 사람과 적는 사람을 찾는다",
      subtitle: "2권 · 세계사 (가정)",
      diagram: draw(2, "배급과 기록", ["노동자 몫", "40바구니"], ["창고 장부", "30바구니"], "compare"),
      takeaway: "**창고 장부**와 노동자 몫이 다르면 배급 경로를 되짚는다",
      narration: "(가정) 고대 도시에서 노동자 몫으로 40바구니를 정했는데 창고 장부에는 30바구니가 적혔다. 수확에서 창고를 거쳐 사람에게 가기까지 어느 지점에서 수가 달라졌는지 살핀다.",
      mentions: ["창고 장부", "40바구니", "30바구니"],
    },
    {
      label: "경제사",
      title: "지금 꺼내 쓸 수 있는 곡물은 얼마일까",
      subtitle: "3권 · 경제사 (가정)",
      diagram: draw(3, "남은 몫", ["창고 재고", "1,200자루"], ["배정 뒤 잔량", "50자루"]),
      takeaway: "**창고 재고**에서 쓸 곳이 정해진 몫을 빼 본다",
      narration: "(가정) 창고 재고 1,200자루에서 파종과 가뭄에 대비해 150자루를 남기고 일한 사람에게 1,000자루를 배정했다. 쓸 곳이 정해지지 않은 50자루까지 세면 누구 몫을 합친 숫자인지 드러난다.",
      mentions: ["창고 재고", "1,200자루", "50자루"],
    },
  ],
};
