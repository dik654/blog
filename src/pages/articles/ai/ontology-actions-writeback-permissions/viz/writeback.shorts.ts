import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
// 격자 상수는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: order(5절), merge(6절), reconcile(9절). 한 제품의 문서(2026-12-25 확인)가 말하는 순서를 단순화한 그림이다:
 * 되쓰기 호출이 다른 규칙보다 먼저이고, 실패하면 다른 변경이 없으며, 외부 호출은 성공했는데 온톨로지 변경이 실패하는 경우가 남는다.
 * 구매 시스템·요청 번호·대체 발주는 지어낸 예제(다온부품유통)다.
 */
const PERSON: ShortNode = { id: "person", label: "구매 담당", role: "행위 제출", x: C[0], y: R[0] };
const ACTION: ShortNode = { id: "action", label: "행위", role: "제출 기준 셋", x: C[0], y: R[1], tone: "accent" };
const EXT = (tone?: ShortNode["tone"], role = "요청 번호를 줌"): ShortNode => ({ id: "ext", label: "구매 시스템", role, x: C[1], y: R[1], tone });
const ONTO = (tone?: ShortNode["tone"], role = "새 발주를 적음"): ShortNode => ({ id: "onto", label: "온톨로지", role, x: C[1], y: R[2], tone });
const RECON: ShortNode = { id: "recon", label: "대사 작업", role: "짝 없는 요청", x: C[1], y: R[0], tone: "accent" };
const SRC: ShortNode = { id: "src", label: "원천 표", role: "ERP 약속 납기", x: C[1], y: R[3], tone: "store" };
const LOG: ShortNode = { id: "log", label: "행위 로그", role: "성공한 제출", x: C[0], y: R[2], tone: "store" };

export const ONTOLOGY_WRITEBACK_SHORT: ShortExplainerSpec = {
  id: "ontology-writeback-order",
  tag: "되쓰기 · 순서",
  question: "대체 발주 지시가 중간에 실패하면 구매 시스템과 온톨로지는 어떻게 될까?",
  scenes: [
    {
      label: "제출",
      title: "구매 담당이 행위를 제출합니다",
      subtitle: "조건을 못 채우면 여기서 멈춥니다",
      diagram: {
        nodes: [PERSON, ACTION],
        edges: [{ from: "person", to: "action", label: "제출" }],
        pulses: [{ from: "person", to: "action", kind: "request" }],
        marks: [{ x: 216, y: 40, text: "구매 그룹, 승인 조건,", anchor: "middle" }, { x: 216, y: 62, text: "발주 상태 OPEN", anchor: "middle" }],
        highlight: ["action"],
      },
      takeaway: "**제출 기준 셋**을 통과해야 합니다",
      narration: "구매 담당이 대체 발주 행위를 제출합니다. 제출자가 구매 그룹이고, 고른 조건이 승인됐고, 늦는 발주가 아직 OPEN인지 먼저 확인하고, 하나라도 어긋나면 여기서 멈춥니다.",
      mentions: ["구매 담당", "행위", "제출 기준 셋"],
    },
    {
      label: "호출",
      title: "구매 시스템을 먼저 부릅니다",
      subtitle: "성공하면 받은 요청 번호를 온톨로지에 적습니다",
      diagram: {
        nodes: [PERSON, ACTION, EXT(), ONTO()],
        edges: [{ from: "person", to: "action", dir: "none" }, { from: "action", to: "ext", dir: "none" }, { from: "ext", to: "onto", label: "번호", labelSide: "flip" }],
        pulses: [{ from: "action", to: "ext", kind: "request" }, { from: "ext", to: "onto", kind: "payload" }],
        highlight: ["ext", "onto"],
      },
      takeaway: "**먼저 호출**하고 성공해야 바꿉니다",
      narration: "행위는 온톨로지를 바꾸기 전에 구매 시스템에 구매 요청을 먼저 냅니다. 성공하면 돌려받은 요청 번호를 새 발주에 적고 옛 발주를 대체됨으로 바꿉니다.",
      mentions: ["구매 시스템", "온톨로지", "요청 번호"],
    },
    {
      label: "외부 실패",
      title: "구매 시스템이 실패하면 아무것도 안 바뀝니다",
      subtitle: "사용자는 오류를 보고, 온톨로지는 그대로입니다",
      diagram: {
        nodes: [PERSON, ACTION, EXT("warn", "오류를 돌려줌"), ONTO(undefined, "그대로")],
        edges: [{ from: "person", to: "action", dir: "none" }, { from: "action", to: "ext", dir: "none", dashed: true }, { from: "ext", to: "onto", dir: "none", dashed: true }],
        pulses: [{ from: "action", to: "ext", kind: "request" }],
        marks: [{ x: 80, y: 190, text: "오류, 변경 없음", anchor: "middle", tone: "warn" }],
        highlight: ["ext"],
      },
      takeaway: "외부가 실패하면 **변경이 없습니다**",
      narration: "구매 시스템이 오류를 돌려주면 행위는 거기서 멈추고 온톨로지는 바뀌지 않습니다. 사용자는 오류를 받으니 다시 시도하면 됩니다.",
      mentions: ["구매 시스템"],
    },
    {
      label: "내부 실패",
      title: "외부는 성공했는데 온톨로지가 실패하면",
      subtitle: "구매 시스템에는 요청이 있고 온톨로지에는 없습니다",
      diagram: {
        nodes: [PERSON, ACTION, EXT(undefined, "요청 REQ-0001"), ONTO("warn", "쓰기 실패"), RECON],
        edges: [{ from: "person", to: "action", dir: "none" }, { from: "action", to: "ext", dir: "none" }, { from: "ext", to: "onto", dir: "none", dashed: true }, { from: "recon", to: "ext", label: "조회", labelSide: "flip" }],
        pulses: [{ from: "recon", to: "ext", kind: "request" }],
        highlight: ["recon", "onto"],
      },
      takeaway: "어긋난 짝은 **대사 작업**이 찾습니다",
      narration: "구매 시스템에는 요청이 생겼는데 온톨로지 쓰기가 실패하면 두 곳이 어긋납니다. 문서도 이 경우가 남는다고 적기 때문에, 구매 시스템의 요청 가운데 짝이 없는 것을 찾아 맞추는 대사 작업이 따로 필요합니다.",
      mentions: ["대사 작업", "구매 시스템", "온톨로지"],
    },
    {
      label: "원천",
      title: "편집한 값과 원천 값이 한 속성으로 모입니다",
      subtitle: "기본은 편집한 값이 이깁니다",
      diagram: {
        nodes: [PERSON, ACTION, EXT(), ONTO(undefined, "약속 납기 01-22"), RECON, SRC],
        edges: [{ from: "person", to: "action", dir: "none" }, { from: "action", to: "ext", dir: "none" }, { from: "ext", to: "onto", dir: "none" }, { from: "recon", to: "ext", dir: "none" }, { from: "src", to: "onto", label: "01-15", labelSide: "flip" }],
        pulses: [{ from: "src", to: "onto", kind: "payload" }],
        highlight: ["src"],
      },
      takeaway: "편집 우선이면 **01-22**가 남습니다",
      narration: "영업 담당이 약속 납기를 01-22로 고치면 온톨로지에는 01-22가 있고 ERP 원천 표에는 아직 01-15가 있습니다. 기본 설정이 편집한 값을 이기게 하므로 원천이 01-15를 다시 보내도 01-22가 유지됩니다.",
      mentions: ["원천 표", "01-22", "01-15"],
    },
    {
      label: "로그",
      title: "성공한 제출은 로그에 한 줄씩 남습니다",
      subtitle: "실패한 제출은 로그에 없습니다",
      diagram: {
        nodes: [PERSON, ACTION, EXT(), ONTO(undefined, "약속 납기 01-22"), RECON, SRC, LOG],
        edges: [{ from: "person", to: "action", dir: "none" }, { from: "action", to: "ext", dir: "none" }, { from: "ext", to: "onto", dir: "none" }, { from: "recon", to: "ext", dir: "none" }, { from: "src", to: "onto", dir: "none" }, { from: "action", to: "log", label: "기록" }],
        pulses: [{ from: "action", to: "log", kind: "payload" }],
        marks: [{ x: 72, y: 246, text: "Q5: 지난 분기 지시", anchor: "middle" }],
        highlight: ["log"],
      },
      takeaway: "Q5의 답은 **행위 로그**에서 나옵니다",
      narration: "행위가 성공할 때마다 누가, 언제, 어떤 값으로 제출했는지가 행위 로그에 한 줄 남습니다. 지난 분기에 누가 어떤 대체 지시를 했는지 묻는 Q5는 이 로그가 있어야 답할 수 있습니다.",
      mentions: ["행위 로그", "Q5"],
    },
  ],
};
