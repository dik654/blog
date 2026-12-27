import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { choicePath } from "./choice-path.ts";

// 경제학 목차 · market → enterprise → living
const draw = choicePath([
  ["시장과 경제", "포기한 빵"],
  ["기업과 가게", "입금까지"],
  ["제도와 생활", "공동 비용"],
]);

export const ECONOMICS_BOOK_SHORT: ShortExplainerSpec = {
  id: "econ-book",
  tag: "경제학 목차",
  question: "빵집이 하루를 쓰려면 어떤 비용을 세야 할까?",
  scenes: [
    {
      label: "출발",
      title: "같은 오후를 두 번 쓸 수 있을까",
      subtitle: "경제학 목차 (가정)",
      diagram: draw(0, "하루 8시간", ["빵 한 판", "1시간"], ["케이크 하나", "2시간"], "compare"),
      takeaway: "케이크 하나를 굽는 동안 **빵 두 판**을 구울 수 있다",
      narration: "(가정) 빵 한 판에는 1시간, 케이크 하나에는 2시간이 걸린다. 두 가지를 동시에 구울 수 없다면 하루를 어떻게 나눌까?",
      mentions: ["1시간", "2시간"],
    },
    {
      label: "시장과 경제",
      title: "같은 케이크를 누가 구울까",
      subtitle: "1권 · 시장과 경제 (가정)",
      diagram: draw(1, "케이크 하나", ["가온의 빵집", "빵 2판 포기"], ["나루의 빵집", "빵 1판 포기"], "compare"),
      takeaway: "**나루**가 케이크를 구우면 포기하는 빵이 적다",
      narration: "(가정) 케이크 하나를 굽기 위해 가온은 빵 2판을, 나루는 빵 1판을 포기한다. 이 차이 덕분에 둘이 교환해서 함께 이득을 볼 수 있다.",
      mentions: ["가온", "나루"],
    },
    {
      label: "기업과 가게",
      title: "팔고 나면 통장에 얼마가 찍힐까",
      subtitle: "2권 · 기업과 가게 (가정)",
      diagram: draw(2, "언제 받을까", ["카드 결제", "하루 16만 원"], ["이틀 뒤 입금", "15만6800원"]),
      takeaway: "손님이 결제한 돈에서 **수수료**를 뺀 뒤 입금된다",
      narration: "(가정) 카드 결제 16만 원에서 수수료 2%를 빼면 이틀 뒤 입금될 돈은 15만6800원이다.",
      mentions: ["카드 결제", "이틀 뒤 입금"],
    },
    {
      label: "제도와 생활",
      title: "거리 청소비는 누가 낼까",
      subtitle: "3권 · 제도와 생활 (가정)",
      diagram: draw(3, "함께 쓴다면", ["가게 10곳", "각각 2만 원"], ["거리 청소", "16만 원 지출"]),
      takeaway: "가게가 함께 쓰는 거리에는 **비용을 나눌 규칙**도 필요하다",
      narration: "(가정) 가게 10곳이 2만 원씩 모으면 거리 청소에 16만 원을 쓰고 4만 원이 남는다. 몇 곳이 내지 않아도 청소할 수 있을까?",
      mentions: ["가게 10곳", "거리 청소"],
    },
  ],
};
