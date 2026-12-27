import { POLITICS_BOOK_FLOW_SHORT } from "./politics/book.shorts.ts";
import { POLITICS_DECISIONS_FLOW_SHORT } from "./politics/volume-decisions.shorts.ts";
import { POLITICS_REPRESENTATION_FLOW_SHORT } from "./politics/volume-representation.shorts.ts";
import { POLITICS_LIMITS_FLOW_SHORT } from "./politics/part-limits.shorts.ts";
import { POLITICS_PRACTICE_FLOW_SHORT } from "./politics/part-practice.shorts.ts";
import { POLITICS_STATE_FLOW_SHORT } from "./politics/chapter-state.shorts.ts";
import { POLITICS_CHECKS_FLOW_SHORT } from "./politics/chapter-checks.shorts.ts";
import { POLITICS_VOTES_FLOW_SHORT } from "./politics/chapter-votes.shorts.ts";
import { POLITICS_ENFORCEMENT_FLOW_SHORT } from "./politics/chapter-enforcement.shorts.ts";
import { flowKey, type BookFlowEntry } from "./types.ts";

/** 정치 대분류의 아홉 글을 domain-reading-paths 순서로 연결한다. */
const entries: readonly BookFlowEntry[] = [
  {
    layer: "book",
    id: "polity",
    spec: POLITICS_BOOK_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "pol-decisions" },
      { target: "pol-representation" },
    ],
  },
  {
    layer: "volume",
    id: "pol-decisions",
    spec: POLITICS_DECISIONS_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "pol-limits" },
      { target: null },
    ],
  },
  {
    layer: "volume",
    id: "pol-representation",
    spec: POLITICS_REPRESENTATION_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "pol-practice" },
      { target: null },
    ],
  },
  {
    layer: "part",
    id: "pol-limits",
    spec: POLITICS_LIMITS_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "pol-state" },
      { target: "pol-checks" },
    ],
  },
  {
    layer: "part",
    id: "pol-practice",
    spec: POLITICS_PRACTICE_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "pol-votes" },
      { target: "pol-enforcement" },
    ],
  },
  {
    layer: "chapter",
    id: "pol-state",
    spec: POLITICS_STATE_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "collective-choice-problem", position: { input: "기여 비용 10", label: "공동 부담", output: "5명과 100명의 차이" } },
      { target: "state-and-legitimacy", position: { input: "인구 1천만 명", label: "국가의 힘", output: "최소 순응률 95%" } },
    ],
  },
  {
    layer: "chapter",
    id: "pol-checks",
    spec: POLITICS_CHECKS_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "constitution/constitutionalism-and-separation", position: { input: "90일 폐쇄 명령 E", label: "권력 견제", output: "견제와 집행 보류" } },
      { target: "constitution/government-forms", position: { input: "예산안 P 부결", label: "정부의 존속", output: "정부 존속의 조건" } },
    ],
  },
  {
    layer: "chapter",
    id: "pol-votes",
    spec: POLITICS_VOTES_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "elections/electoral-systems", position: { input: "세 정당의 900표", label: "의석 배분", output: "9석을 나눈 두 결과" } },
      { target: "elections/voting-paradoxes", position: { input: "세 번의 2 대 1", label: "다수결 순환", output: "표결 순서별 승자" } },
      { target: "elections/parties-and-interest-groups", position: { input: "후보 공약 48칸", label: "정당과 단체", output: "정당 공약 12칸" } },
    ],
  },
  {
    layer: "chapter",
    id: "pol-enforcement",
    spec: POLITICS_ENFORCEMENT_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "governance/bureaucracy-and-implementation", position: { input: "검사관 10명과 20일", label: "현장 점검", output: "빠른 검사와 정밀 검사" } },
      { target: "governance/international-anarchy", position: { input: "순찰선 제한 약속", label: "국가 간 협력", output: "위반을 막을 조건" } },
    ],
  },
];

export const POLITICS_BOOK_FLOW: Readonly<Record<string, BookFlowEntry>> = Object.fromEntries(
  entries.map((entry) => [flowKey(entry.layer, entry.id), entry]),
);
