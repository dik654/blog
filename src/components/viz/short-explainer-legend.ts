import { CATEGORY_DOMAIN, type DomainSlug } from "../../content/domains.ts";
import type { ShortPulseKind } from "./short-explainer-types.ts";

type Legend = Readonly<Record<ShortPulseKind, string>>;

// 위쪽 원은 검토 순서를, 아래쪽 네모는 비교하거나 계산하는 값을 가리킨다.
const BY_DOMAIN: Record<DomainSlug, Legend> = {
  cs: { request: "요청·제어 신호", payload: "옮겨지는 데이터" },
  electronics: { request: "살펴볼 곳", payload: "계산한 값" },
  history: { request: "사료에 던질 질문", payload: "대조할 내용" },
  philosophy: { request: "검토할 주장", payload: "검토 결과" },
  politics: { request: "결정 과정", payload: "결정의 결과" },
  law: { request: "판단 순서", payload: "판단의 근거" },
  economics: { request: "선택의 기준", payload: "비교할 값" },
  finance: { request: "확인 순서", payload: "거래 금액" },
};

export function pulseLegend(category?: string): Legend {
  if (category === "ai") return { request: "입력·요청", payload: "전달되는 값" };
  if (category === "isms-aml") return { request: "확인 순서", payload: "대조할 기록" };
  if (category === "p2p") return { request: "요청", payload: "받은 조각" };
  if (category === "blockchain") return { request: "읽는 순서", payload: "확인할 값" };
  return BY_DOMAIN[(category ? CATEGORY_DOMAIN[category] : undefined) ?? "cs"];
}
