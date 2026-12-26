// 장면 1 overview, 장면 2 black-box, 장면 3 small-case, 장면 4 inside-decision, 장면 5 why-record, 장면 6 decision-terms, 장면 7 drivers, 장면 8 source-template, 장면 9 supersession, 장면 10 decision-limits
/**
 * 글 머리 큰 그림: ai/architecture-decision-records(3권 8장의 곁가지 글). 저장 파일을 나눈 결정 한 건(ADR-005)이 절을 지나며 기록되고 대체된다.
 * 장 흐름의 "세션 너머" 칸(C1·R0)에서 갈라지는 글이라 zoom.origin이 그 칸 가운데(222, 25)다. 주인공 "요청 하나"는 장 그림과 같은 이름·모양·색으로 남는다.
 * 첫 장면 뒤로는 요청 하나와 구체물 "ADR-005"이 그대로 있고, 절마다 상자 둘이 그 구체물에 무슨 일이 생기는지 보인다. 숫자는 글에 있는 값(설명용 가정 포함)만 쓴다.
 */
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const ZOOM = { path: ["3권 에이전트", "세션 너머", "갈라짐"], origin: { x: 222, y: 25 } } as const;

type Pair = readonly [label: string, role: string];

/** 요청 하나 → 구체물 → 이번 절의 두 상자. */
function scene(label: string, title: string, subtitle: string, thingRole: string, a: Pair, b: Pair, takeaway: string, narration: string, mentions: readonly string[]) {
  return {
    label,
    title,
    subtitle,
    diagram: {
      nodes: [
        { id: "req", label: "요청 하나", role: "ADR 배경 보고", x: C[0], y: R[0] },
        { id: "thing", label: "ADR-005", role: thingRole, x: C[0], y: R[1], tone: "base" as const },
        { id: "a", label: a[0], role: a[1], x: C[1], y: R[1], tone: "base" as const },
        { id: "b", label: b[0], role: b[1], x: C[1], y: R[2], tone: "accent" as const },
      ],
      edges: [{ from: "req", to: "thing" }, { from: "thing", to: "a" }, { from: "a", to: "b" }],
      pulses: [{ from: "a", to: "b", kind: "request" as const }],
      zoom: ZOOM,
      highlight: ["b"],
    },
    takeaway,
    narration,
    mentions,
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "art-adr",
  tag: "8장 갈라짐 · ADR",
  question: "왜 나눴는지 남길까?",
  scenes: [
    {
      label: "갈라짐",
      title: "세션 너머에서 갈라져 결정의 이유를 남긴다",
      subtitle: "1절 · 파일을 왜 나눴나",
      diagram: {
        nodes: [
          { id: "req", label: "요청 하나", role: "테스트 고쳐 줘", x: C[0], y: R[0] },
          { id: "main", label: "세션 너머", role: "메모와 색인", x: C[1], y: R[0], tone: "base" },
          { id: "thing", label: "ADR-005", role: "파일 분리 이유", x: C[1], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "req", to: "main" }, { from: "main", to: "thing", label: "갈라짐", dashed: true }],
        pulses: [{ from: "main", to: "thing", kind: "request" }],
        zoom: ZOOM,
        highlight: ["thing"],
      },
      takeaway: "**ADR-005**는 코드에 없는 선택 이유를 남긴다",
      narration: "요청 하나가 세션 너머로 왔다. 여기서 갈라져 저장 파일을 나눈 결정 하나를 ADR-005로 남기는 길을 본다.",
      mentions: ["요청 하나", "세션 너머", "ADR-005"],
    },
    scene("순서", "조건을 비교하고 비용까지 적는다", "2절 · 기록의 순서", "한 건의 기록", ["대안 비교", "같은 기준"], ["후속 비용", "해야 할 일"], "**대안 비교** 뒤에 **후속 비용**을 붙인다", "ADR-005에는 문제와 조건을 적고 대안 비교를 같은 기준으로 한 뒤 선택에 후속 비용을 붙인다.", ["ADR-005", "대안 비교", "후속 비용"]),
    scene("복구", "200개 중 A 하나만 되돌리고 싶다", "3절 · 작은 사례", "저장 선택", ["프로필 200", "파일 1개"], ["A만 복구", "목표"], "**A만 복구**하려면 복구 범위를 나눠야 한다", "프로필 200의 설정이 파일 1개에 있고 A만 잘못 바뀌었다. ADR-005의 목표는 A만 복구하는 것이다. 설명용 가정이다.", ["프로필 200", "A만 복구", "ADR-005"]),
    scene("갱신", "A 복구와 함께 갱신은 다른 문제다", "4절 · 파일을 나눈 뒤", "분리 파일 검토", ["A 파일", "복구 대상"], ["원자성", "남는 문제"], "**A 파일**을 나눠도 **원자성**은 남는다", "A 파일만 복구 대상으로 삼을 수 있어도 여러 프로필을 함께 갱신하는 원자성 문제는 남는다. ADR-005의 후속 일이다.", ["A 파일", "원자성", "ADR-005"]),
    scene("조건", "결론 한 줄에는 조건이 빠진다", "5절 · 왜 남기나", "결론만 있음", ["작업자 1개", "당시 조건"], ["재판단", "조건 변화"], "**작업자 1개**라는 조건이 있어야 다시 판단한다", "“프로필별 파일”만 남으면 작업자 1개라는 조건이 사라진다. ADR-005에 적어야 조건 변화 때 재판단할 수 있다.", ["작업자 1개", "재판단", "ADR-005"]),
    scene("이름", "선택을 보존하는 문서가 ADR이다", "6절 · 네 이름", "accepted", ["Context", "당시 제약"], ["Decision", "선택과 결과"], "**Context**와 **Decision**이 선택을 보존한다", "ADR-005의 Context에는 당시 제약을, Decision에는 채택한 선택과 결과를 담는다. accepted는 구현 완료 표시가 아니다.", ["ADR-005", "Context", "Decision"]),
    scene("비교", "세 대안에 같은 네 가지를 묻는다", "7절 · 세 대안", "분리 채택", ["세 대안", "1·200·DB"], ["남는 과제", "원자성"], "**세 대안**을 견준 뒤 **남는 과제**를 적는다", "세 대안에 복구·쓰기·이전·운영을 똑같이 묻는다. 지금의 작업자 수와 운영 시간을 근거로 ADR-005는 분리 파일을 택하고 남는 과제를 적는다.", ["세 대안", "남는 과제", "ADR-005"]),
    scene("원문", "다섯 필드에 실제 선택을 넣는다", "8절 · Nygard 원문", "다섯 필드", ["Status", "accepted"], ["Consequences", "비용과 과제"], "**Consequences**에는 불리한 결과도 넣는다", "ADR-005는 원문의 다섯 필드를 채운다. Status는 accepted이고 Consequences에는 파일 증가와 과제가 들어간다.", ["ADR-005", "Status", "Consequences"]),
    scene("대체", "작업자가 4개가 되면 새 기록으로", "9절 · ADR-006", "superseded", ["작업자 4개", "동시 쓰기"], ["ADR-006", "다시 비교"], "**ADR-006**이 대체해도 ADR-005는 남는다", "작업자 4개의 동시 쓰기가 필요해지면 ADR-006에서 다시 비교한다. 대체하면 ADR-005에 superseded와 링크를 붙인다.", ["작업자 4개", "ADR-006", "ADR-005"]),
    scene("확인", "합의해도 복구는 따로 확인한다", "10절 · 채택과 확인", "accepted", ["이전 확인", "개수와 내용"], ["A 복구", "검사 결과"], "**A 복구**는 합의와 별개로 확인한다", "ADR-005가 accepted여도 200개 이전 확인과 A 복구 결과, 중단 상태를 따로 검사해 기록에 연결한다.", ["ADR-005", "이전 확인", "A 복구"]),
  ],
};
