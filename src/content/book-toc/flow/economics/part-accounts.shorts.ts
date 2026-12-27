import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { choicePath } from "./choice-path.ts";

// 3부 회사의 자금 · equity → budget → delivery → filings
const draw = choicePath([
  ["지분과 약속", "처음 받는 돈"],
  ["운영 자금", "쓸 수 있는 돈"],
  ["계약과 검수", "입금이 밀리면"],
  ["회사의 기록", "나갈 돈"],
], { path: ["경제학", "기업과 가게", "회사의 자금"], origin: { x: 66, y: 99 } });

export const ECONOMICS_PART_ACCOUNTS_SHORT: ShortExplainerSpec = {
  id: "econ-p-accounts",
  tag: "3부 회사의 자금",
  question: "회사 통장에 들어오는 돈에는 어떤 약속이 붙을까?",
  scenes: [
    {
      label: "출발",
      title: "회사가 새 주식을 팔아 20억 원을 받는다",
      subtitle: "3부 회사의 자금 (가정)",
      diagram: draw(0, "신주 대금", ["투자 전 가치", "80억 원"], ["투자 뒤 가치", "100억 원"]),
      takeaway: "새로 들어온 **20억 원**을 포함해 지분을 계산한다",
      narration: "(가정) 투자 전 가치 80억 원에 신주 대금 20억 원을 더했다. 투자 뒤 가치가 100억 원이라면 새 투자자는 얼마를 가질까?",
      mentions: ["투자 전 가치", "투자 뒤 가치"],
    },
    {
      label: "지분과 약속",
      title: "지분은 투자 뒤 가치로 나눈다",
      subtitle: "5장 · 지분과 약속 (가정)",
      diagram: draw(1, "투자 뒤 100억", ["신주 대금", "20억 원"], ["투자자 지분", "20%"]),
      takeaway: "**20억 원**을 100억 원으로 나누면 20%다",
      narration: "(가정) 신주 대금 20억 원을 받고 투자자 지분이 20%가 됐다. 연구비를 받으면 지분도 또 내주게 될까?",
      mentions: ["신주 대금", "투자자 지분"],
    },
    {
      label: "운영 자금",
      title: "연구에 쓸 돈과 운영비를 나눈다",
      subtitle: "6장 · 운영 자금 (가정)",
      diagram: draw(2, "월 순유출 2억", ["사용 가능 현금", "30억 원"], ["버티는 기간", "15개월"]),
      takeaway: "매달 **2억 원**이 줄어드는 속도로 가용 현금을 나눈다",
      narration: "(가정) 연구 목적으로 묶인 돈을 빼고 사용 가능 현금이 30억 원이라고 하자. 매달 2억 원씩 줄어들면 15개월을 버틴다.",
      mentions: ["사용 가능 현금", "15개월"],
    },
    {
      label: "계약과 검수",
      title: "검수가 달을 넘기면 그만큼 더 기다린다",
      subtitle: "7장 · 계약과 검수 (가정)",
      diagram: draw(3, "다음 달 말", ["11월 검수", "12월 말 입금"], ["12월 검수", "1월 말 입금"], "compare"),
      takeaway: "**다음 달 말**에 대금을 받는 계약이라면 입금도 한 달 밀린다",
      narration: "(가정) 검수한 다음 달 말에 받는 약정이다. 11월 검수를 12월로 미루면 12월 말 입금도 다음 해 1월 말로 밀린다.",
      mentions: ["11월 검수", "12월 말 입금"],
    },
    {
      label: "회사의 기록",
      title: "한꺼번에 나갈 돈을 구분한다",
      subtitle: "8장 · 회사의 기록 (가정)",
      diagram: draw(4, "반기 납부", ["매달 모은 돈", "440만 원"], ["여섯 달 합계", "2640만 원"]),
      takeaway: "납부일까지 보관한 돈도 이미 **쓸 곳이 정해져** 있다",
      narration: "(가정) 반기 납부를 승인받은 회사의 예다. 매달 모은 돈 440만 원을 여섯 달 동안 쌓으면 한 번에 낼 세금이 2640만 원이다.",
      mentions: ["매달 모은 돈", "2640만 원"],
    },
  ],
};
