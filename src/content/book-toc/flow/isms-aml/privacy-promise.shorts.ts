import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { trace } from "./trace.ts";

export const PRIVACY_CHAPTER = {
  id: "review-privacy-promise", tag: "5장 보관", question: "주소는 언제 지울까?",
  scenes: trace("보관한 주소", "지난주 사본", {
    title: "지난주 주소가 백업에도 남았다", subtitle: "목적과 보관할 기간을 먼저 찾는다",
    compare: ["같은 정보의 두 사본", "운영 서버", "현재 자료", "백업", "지난주 사본"],
    takeaway: "**보관한 주소** 한 건에 어떤 처리 목적이 붙어 있는지 찾는다.",
    narration: "운영 서버의 배송 주소를 지웠다. 지난주 사본을 복구하면 옛 주소가 다시 나타날 수 있다. 어떤 기준으로 지웠는지 기록이 필요하다.",
    mentions: ["보관한 주소"],
  }, [
    {
      target: "isms-aml/isms-privacy-policy", node: ["안내 대조", "보관한 주소", "알린 목적"],
      title: "주소를 받을 때 무엇을 알렸을까?", subtitle: "이용자에게 보인 문구와 처리를 비교한다",
      compare: ["주소를 받는 이유", "화면 안내", "배송", "실제 처리", "배송"],
      takeaway: "이용자에게 **알린 목적**을 실제 자료의 쓰임과 대조한다.",
      narration: "주문 화면에는 배송에 쓴다고 적었다. 그 주소가 실제로 전달되는 곳과 이용 기간을 찾아 화면의 설명과 일치하는지 본다.",
      mentions: ["알린 목적"],
    },
    {
      target: "isms-aml/isms-privacy-lifecycle", node: ["파기 확인", "알린 목적", "처리 결과"],
      title: "삭제 뒤에 사본을 복구했다", subtitle: "보관할 이유가 끝난 항목을 다시 확인한다",
      compare: ["다시 살펴볼 두 곳", "원래 자료", "삭제 기록", "복구 사본", "재반영 확인"],
      takeaway: "**처리 결과**가 원래 자료와 복구한 사본에서 일치하는지 본다.",
      narration: "배송이 끝난 뒤에도 별도로 보관해야 할 정보가 있는지 확인한다. 보관할 이유가 끝나 지운 정보라면 복구한 사본을 다시 쓸 때도 그 결정이 반영됐는지 살핀다.",
      mentions: ["처리 결과"],
    },
  ], { path: ["1권 운영 기록", "2부 자료", "5장 보관"], origin: { x: 66, y: 99 } }),
} satisfies ShortExplainerSpec;
