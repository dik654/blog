import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { recordPath } from "./record-path.ts";

// 1부 생산과 결제 · exchange → debt
const draw = recordPath([
  ["곡물과 교역", "빚을 갚는 때"],
  ["산업과 외채", "수입 대금"],
], { path: ["역사", "경제사", "생산과 결제"], origin: { x: 222, y: 25 } });

export const HISTORY_PART_PAYMENT_SHORT: ShortExplainerSpec = {
  id: "hist-p-payment",
  tag: "1부 생산과 결제",
  question: "받기로 한 돈이 있어도 제때 갚지 못하는 까닭은?",
  scenes: [
    {
      label: "출발",
      title: "물건을 보낸 날과 대금을 받는 날",
      subtitle: "1부 생산과 결제",
      diagram: draw(0, "지급 기한", ["오늘", "물건을 보냄"], ["거래 대금", "나중에 지급"]),
      takeaway: "**대금**을 받기 전에 갚을 돈이 있을 수 있다",
      narration: "상인이 오늘 물건을 보내더라도 대금은 나중에 들어온다. 수확을 기다려 빚을 갚기로 한 사람과, 수입 대금을 곧장 치러야 하는 나라의 장부를 차례로 펼친다.",
      mentions: ["오늘", "나중", "대금"],
    },
    {
      label: "곡물과 교역",
      title: "수확 때 갚을 빚을 따로 떼어 본다",
      subtitle: "1장 · 곡물과 교역",
      diagram: draw(1, "기한을 나눔", ["은 6미나", "다음 수확 때"], ["먼저 2미나", "남은 4미나"]),
      takeaway: "**은 6미나** 가운데 먼저 갚을 2미나를 가른다",
      narration: "고대 점토판의 약속대로 은 6미나 중 3분의 1을 다음 수확 때 갚는다면 먼저 2미나를 갚고 남은 4미나는 뒤에 갚는다. 손에 쥔 돈과 돌려받을 몫을 구분하는 출발점이다.",
      mentions: ["은 6미나", "다음 수확 때", "남은 4미나"],
    },
    {
      label: "산업과 외채",
      title: "수출 대금 100으로 감당하던 수입액이 불어난다",
      subtitle: "2장 · 산업과 외채 (가정)",
      diagram: draw(2, "외화의 부족", ["수출 100", "수입 90"], ["석유 값 두 배", "수입 130"]),
      takeaway: "**석유 값**이 두 배로 뛰면 외화 30이 모자란다",
      narration: "(가정) 수출 100에 수입 90이던 나라에서 석유 값이 두 배가 된다. 석유에 40 대신 80을 쓰고 다른 수입이 50으로 같으면 130이 필요하다. 모자란 외화를 빌리면 다음번에는 이자도 치러야 한다.",
      mentions: ["수출 100", "수입 90", "석유 값"],
    },
  ],
};
