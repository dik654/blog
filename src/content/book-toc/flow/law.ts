import { LAW_BOOK_FLOW_SHORT } from "./law/book.shorts.ts";
import { LAW_RULES_FLOW_SHORT } from "./law/volume-rules.shorts.ts";
import { LAW_DISPUTES_FLOW_SHORT } from "./law/volume-disputes.shorts.ts";
import { LAW_APPLICATION_FLOW_SHORT } from "./law/part-application.shorts.ts";
import { LAW_SHOP_FLOW_SHORT } from "./law/part-shop.shorts.ts";
import { LAW_VALIDITY_FLOW_SHORT } from "./law/chapter-validity.shorts.ts";
import { LAW_RIGHTS_FLOW_SHORT } from "./law/chapter-rights.shorts.ts";
import { LAW_PUNISHMENT_FLOW_SHORT } from "./law/chapter-punishment.shorts.ts";
import { LAW_SETTLEMENT_FLOW_SHORT } from "./law/chapter-settlement.shorts.ts";
import { flowKey, type BookFlowEntry } from "./types.ts";

/** 법 대분류의 아홉 글을 domain-reading-paths 순서로 연결한다. */
const entries: readonly BookFlowEntry[] = [
  {
    layer: "book",
    id: "legal-system",
    spec: LAW_BOOK_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "law-rules" },
      { target: "law-disputes" },
    ],
  },
  {
    layer: "volume",
    id: "law-rules",
    spec: LAW_RULES_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "law-application" },
      { target: null },
    ],
  },
  {
    layer: "volume",
    id: "law-disputes",
    spec: LAW_DISPUTES_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "law-shop" },
      { target: null },
    ],
  },
  {
    layer: "part",
    id: "law-application",
    spec: LAW_APPLICATION_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "law-validity" },
      { target: "law-rights" },
    ],
  },
  {
    layer: "part",
    id: "law-shop",
    spec: LAW_SHOP_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "law-punishment" },
      { target: "law-settlement" },
    ],
  },
  {
    layer: "chapter",
    id: "law-validity",
    spec: LAW_VALIDITY_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "what-makes-law-law", position: { input: "10만 원 요구", label: "법의 효력", output: "권한의 근거" } },
      { target: "rules-standards-and-interpretation", position: { input: "빙판길 시속 95km", label: "규칙과 기준", output: "숫자와 안전 기준" } },
      { target: "precedent-and-legal-change", position: { input: "전동 킥보드 판례", label: "판례 읽기", output: "구급차와 다른 점" } },
    ],
  },
  {
    layer: "chapter",
    id: "law-rights",
    spec: LAW_RIGHTS_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "private-law/contract-and-enforceable-promise", position: { input: "이행 이익 100", label: "계약과 배상", output: "배상액에 따른 선택" } },
      { target: "private-law/property-and-entitlement", position: { input: "도로 부지 200필지", label: "재산의 보호", output: "협상 비용과 평가 오차" } },
      { target: "private-law/tort-and-accident-cost", position: { input: "사고 손해 1,000", label: "사고 예방", output: "기본 조치 때 합계 80" } },
    ],
  },
  {
    layer: "chapter",
    id: "law-punishment",
    spec: LAW_PUNISHMENT_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "criminal-law/crime-and-punishment-purpose", position: { input: "H의 이익 8", label: "형벌의 목적", output: "모형의 기대 제재 9" } },
      { target: "criminal-law/procedure-and-proof", position: { input: "H의 출입 기록", label: "증명의 기준", output: "증거와 남은 의심" } },
    ],
  },
  {
    layer: "chapter",
    id: "law-settlement",
    spec: LAW_SETTLEMENT_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "dispute-resolution/settlement-and-access", position: { input: "1,200만 원 청구", label: "합의 범위", output: "456만~848만 원" } },
      { target: null },
    ],
  },
];

export const LAW_BOOK_FLOW: Readonly<Record<string, BookFlowEntry>> = Object.fromEntries(
  entries.map((entry) => [flowKey(entry.layer, entry.id), entry]),
);
