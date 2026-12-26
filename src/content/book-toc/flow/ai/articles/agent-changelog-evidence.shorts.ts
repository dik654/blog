// 장면 1 overview, 장면 2 black-box, 장면 3 small-case, 장면 4 inside-entry, 장면 5 why-entry, 장면 6 entry-terms, 장면 7 publication, 장면 8 entry-source, 장면 9 links, 장면 10 entry-limits
/**
 * 글 머리 큰 그림: ai/agent-changelog-evidence(3권 8장의 곁가지 글). 빈 결과 덮어쓰기를 고친 항목 하나가 절을 지나며 Unreleased에서 버전 절로 간다.
 * 장 흐름의 "세션 너머" 칸(C1·R0)에서 갈라지는 글이라 zoom.origin이 그 칸 가운데(222, 25)다. 주인공 "요청 하나"는 장 그림과 같은 이름·모양·색으로 남는다.
 * 첫 장면 뒤로는 요청 하나와 구체물 "수정 항목"이 그대로 있고, 절마다 상자 둘이 그 구체물에 무슨 일이 생기는지 보인다. 숫자는 글에 있는 값(설명용 가정 포함)만 쓴다.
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
        { id: "req", label: "요청 하나", role: "바뀐 것 알려 줘", x: C[0], y: R[0] },
        { id: "thing", label: "수정 항목", role: thingRole, x: C[0], y: R[1], tone: "base" as const },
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
  id: "art-changelog",
  tag: "8장 갈라짐 · 변경",
  question: "무엇이 달라졌나?",
  scenes: [
    {
      label: "갈라짐",
      title: "세션 너머에서 갈라져 변화를 공개 기록으로",
      subtitle: "1절 · 사용자가 알 것",
      diagram: {
        nodes: [
          { id: "req", label: "요청 하나", role: "테스트 고쳐 줘", x: C[0], y: R[0] },
          { id: "main", label: "세션 너머", role: "메모와 색인", x: C[1], y: R[0], tone: "base" },
          { id: "thing", label: "수정 항목", role: "덮어쓰기 오류", x: C[1], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "req", to: "main" }, { from: "main", to: "thing", label: "갈라짐", dashed: true }],
        pulses: [{ from: "main", to: "thing", kind: "request" }],
        zoom: ZOOM,
        highlight: ["thing"],
      },
      takeaway: "**수정 항목**은 달라진 동작을 알려 준다",
      narration: "요청 하나가 세션 너머로 왔다. 여기서 갈라져 빈 결과 덮어쓰기를 고친 수정 항목 하나를 따라간다.",
      mentions: ["요청 하나", "세션 너머", "수정 항목"],
    },
    scene("순서", "영향, 검사, 공개 상태를 잇는다", "2절 · 싣는 순서", "덮어쓰기 차단", ["영향 선택", "누가 알아야"], ["공개 확인", "날짜·버전"], "**영향 선택** 다음에 검사, 그리고 **공개 확인**", "수정 항목은 영향 선택에서 시작해 검사를 거치고, 공개 확인 뒤에 날짜와 버전을 붙인다.", ["수정 항목", "영향 선택", "공개 확인"]),
    scene("사례", "빈 결과가 기록 12개를 지웠다", "3절 · 4가지 검사", "12개 보존", ["빈 결과 0개", "보존"], ["불완전 5개", "보존"], "**빈 결과 0개**와 **불완전 5개**는 보존한다", "수정 항목의 사례에서 빈 결과 0개와 불완전 5개는 기존 12개를 보존하고, 검증한 전체 12개만 교체한다. 설명용 가정이다.", ["빈 결과 0개", "불완전 5개", "수정 항목"]),
    scene("연결", "결과 뒤에 검사와 공개 위치를 둔다", "4절 · 완료를 합치지 않기", "짧은 항목", ["검사 4개", "실행과 코드"], ["공개 버전", "따로 확인"], "**검사 4개**가 통과해도 공개는 따로다", "수정 항목에는 결과와 영향을 적고 검사 4개와 공개 버전을 상세 기록에 잇는다.", ["수정 항목", "검사 4개", "공개 버전"]),
    scene("필요", "횟수가 아니라 동작 변화를 적는다", "5절 · 무엇을 싣나", "12개 보존", ["들여쓰기", "3번 고침"], ["실행 기록", "과정 보관"], "**들여쓰기**보다 보존된 12개가 필요한 기록이다", "들여쓰기 3번은 대개 사용자 항목에서 뺀다. 수정 항목은 동작 변화를 적고 과정은 실행 기록에 남긴다.", ["들여쓰기", "수정 항목", "실행 기록"]),
    scene("이름", "Changelog 항목과 공개 상태", "6절 · 네 이름", "Fixed", ["Unreleased", "다음 공개"], ["근거 링크", "같은 식별자"], "**Unreleased**와 **근거 링크**를 이름으로 구분한다", "버전별로 알릴 변화를 남기는 문서가 Changelog다. 수정 항목은 Unreleased에 있다가 근거 링크를 달고 공개된다.", ["Unreleased", "근거 링크", "수정 항목"]),
    scene("상태", "검사 4/4여도 아직 Unreleased", "7절 · run-1842", "Unreleased", ["4/4 통과", "run-1842"], ["배포 확인", "2026-04-16"], "**배포 확인** 뒤에야 버전 아래로 옮긴다", "run-1842의 4/4 통과 뒤에도 수정 항목은 Unreleased다. 배포 확인을 하면 2026-04-16의 v1.4.0 아래로 옮긴다. 설명용 날짜다.", ["4/4 통과", "배포 확인", "수정 항목", "2026-04-16"]),
    scene("원문", "공식 예시의 Fixed에 해당한다", "8절 · Keep a Changelog", "1.1.0 예시", ["버전 절", "날짜 있음"], ["Fixed", "오류 수정"], "고친 오류는 **Fixed**에 넣는다", "수정 항목은 원문 예시의 구분을 따라 버전 절의 Fixed에 들어간다. 원문은 버전과 절을 링크할 수 있게 하라고 한다.", ["수정 항목", "버전 절", "Fixed"]),
    scene("고정", "자료를 옮겨도 같은 검사로 돌아간다", "9절 · 링크", "고정 식별자", ["revision", "고정 코드"], ["결과 hash", "같은 자료"], "**결과 hash**로 같은 검사인지 확인한다", "수정 항목은 main 링크가 아니라 고정 revision과 결과 hash로 잇고, 보존과 권한의 담당자를 정한다.", ["수정 항목", "revision", "결과 hash"]),
    scene("한계", "통과한 네 조건 밖은 따로 본다", "10절 · 남은 문제", "4/4까지", ["동시 쓰기", "검증 안 함"], ["저장 중단", "검증 안 함"], "**동시 쓰기**와 **저장 중단**은 남아 있다", "수정 항목이 통과한 검사는 정한 예시까지다. 동시 쓰기와 저장 중단, 다른 형식은 검증하지 않았다.", ["수정 항목", "동시 쓰기", "저장 중단"]),
  ],
};
