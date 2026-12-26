import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { flowScene } from "./sceneKit.ts";

/** 본문 대응: #overview — 수량만 온 주문에서 무엇이 비어 있는지 */
export const REQUEST_FLOW: ShortExplainerSpec = {
  id: "b300-request",
  tag: "B300 128 설계",
  question: "주문에 무엇이 빠졌나?",
  scenes: [
    flowScene(
      { label: "주문", title: "수량만 먼저 도착한 주문", subtitle: "가정의 설치 요청",
        takeaway: "먼저 온 것은 **GPU 128개**라는 수량이다",
        narration: "(가정) 고객이 B300 128개를 설치해 달라고 했다. 이 요청 하나에 담긴 것은 GPU 128개라는 수량과 설치 요청이고, 견적 일정까지 잡혔다.",
        mentions: ["요청 하나", "GPU 128개", "설치 요청"] },
      [
        ["req", "요청 하나", "GPU 128개", 0, 0, "accent"],
        ["site", "설치 요청", "견적 일정", 1, 0, "accent"],
      ],
      ["req>site"],
      ["req", "site"],
      "견적 일정만 잡힌 상태",
    ),
    flowScene(
      { label: "빈칸", title: "성공 조건은 적혀 있지 않다", subtitle: "무엇을 언제까지",
        takeaway: "**완료 조건**과 복구 조건이 비어 있다",
        narration: "어떤 모델을 언제까지 학습할지, 128개를 한 작업이 함께 쓸지, 64개로 먼저 가동해도 되는지가 완료 조건에 해당하는데 비어 있다. 장애 뒤 몇 시간 안에 돌아와야 하는지를 정하는 복구 조건도 없다.",
        mentions: ["완료 조건", "복구 조건"] },
      [
        ["req", "요청 하나", "GPU 128개", 0, 0, "base"],
        ["site", "설치 요청", "견적 일정", 1, 0, "base"],
        ["goal", "완료 조건", "모델·기한?", 1, 1, "accent"],
        ["back", "복구 조건", "몇 시간?", 0, 1, "accent"],
      ],
      ["req>site", "site>goal", "goal>back"],
      ["goal", "back"],
    ),
    flowScene(
      { label: "성급한 목록", title: "수량부터 적으면 빈칸이 남는다", subtitle: "서버 16대와 스위치",
        takeaway: "**장비 목록**은 그럴듯해도 남는 빈칸이 많다",
        narration: "서버 16대와 스위치 수부터 적으면 장비 목록은 나온다. 하지만 저장 처리량, 포트 수, 랙 전력, 냉각, 검수 기준은 남는 빈칸이다.",
        mentions: ["장비 목록", "남는 빈칸", "16대"] },
      [
        ["req", "요청 하나", "GPU 128개", 0, 0, "base"],
        ["site", "설치 요청", "견적 일정", 1, 0, "base"],
        ["goal", "완료 조건", "모델·기한?", 1, 1, "warn"],
        ["back", "복구 조건", "몇 시간?", 0, 1, "warn"],
        ["list", "장비 목록", "16대·스위치", 0, 2, "accent"],
        ["hole", "남는 빈칸", "전력·냉각", 1, 2, "accent"],
      ],
      ["req>site", "site>goal", "goal>back", "back>list", "list>hole"],
      ["list", "hole"],
    ),
    flowScene(
      { label: "바른 순서", title: "조건에서 발주 구성으로", subtitle: "이 글이 따라가는 길",
        takeaway: "**완료 조건**이 정해져야 발주 구성이 나온다",
        narration: "그래서 순서를 바꾼다. 128개라는 주문을 고객의 완료 조건으로 바꾸고, 그 조건에서 발주 구성을 끌어낸다.",
        mentions: ["완료 조건", "발주 구성"] },
      [
        ["req", "요청 하나", "GPU 128개", 0, 0, "base"],
        ["site", "설치 요청", "견적 일정", 1, 0, "base"],
        ["goal", "완료 조건", "모델·기한?", 1, 1, "accent"],
        ["back", "복구 조건", "몇 시간?", 0, 1, "warn"],
        ["list", "장비 목록", "16대·스위치", 0, 2, "base"],
        ["hole", "남는 빈칸", "전력·냉각", 1, 2, "warn"],
        ["order", "발주 구성", "조건에서 도출", 0, 3, "accent"],
      ],
      ["req>site", "site>goal", "goal>back", "back>list", "list>order"],
      ["order", "goal"],
    ),
  ],
};
