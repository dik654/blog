import type { ShortExplainerSpec, ShortNode } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";

/**
 * 권 층(3권 에이전트) 흐름. 책 층 3권 장면(C0·R1)의 확대다: zoom.origin이 그 상자 가운데(66, 99)이고 경로 맨 위가 "3권 에이전트"다.
 * 본문 대응: 책 목차 원장 3권의 다섯 부(agents-loop → agents-context → agents-capabilities → agents-safety → agents-operate).
 * 읽은 부는 1부뿐이다. 2~5부 칸은 부 제목과 요약 범위 안에서만 쓴다.
 * 주인공 ‘요청 하나’는 책 층·2권과 같은 자리(C0·R0)의 같은 분홍 원 점이고, 부 상자는 같은 굽는 길을 따라 놓는다.
 */
const ZOOM = { path: ["3권 에이전트"], origin: { x: 66, y: 99 } } as const;
const SLOTS = [
  { id: "req", label: "요청 하나", role: "도구 결과 붙음", x: C[0], y: R[0] },
  { id: "p1", label: "루프 돌리기", role: "도구 하나 붙이기", x: C[1], y: R[0] },
  { id: "p2", label: "창 관리", role: "창에 둘 것", x: C[1], y: R[1] },
  { id: "p3", label: "능력 붙이기", role: "도구·절차·위임", x: C[0], y: R[1] },
  { id: "p4", label: "손 묶기", role: "승인과 격리", x: C[0], y: R[2] },
  { id: "p5", label: "오래 돌리기", role: "재고 고치기", x: C[1], y: R[2] },
] as const;

/** active번째 칸을 켠다(0은 출발점). 지나온 칸은 base, 남은 칸은 muted이고 선은 켜진 칸까지만 잇는다. roles는 이 장면에서 바뀌는 칸의 말이다. */
function focus(active: number, roles: Partial<Record<number, string>> = {}) {
  const nodes = SLOTS.map((slot, i): ShortNode => ({
    ...slot,
    role: roles[i] ?? slot.role,
    tone: i === active ? "accent" : i < active ? "base" : "muted",
  }));
  const edges = SLOTS.slice(1, active + 1).map((slot, i) => ({ from: SLOTS[i].id, to: slot.id }));
  const last = edges[edges.length - 1];
  return { nodes, edges, pulses: last ? [{ ...last, kind: "request" as const }] : [], zoom: ZOOM, highlight: [SLOTS[active].id] };
}

export const AGENTS_VOLUME_FLOW_SHORT: ShortExplainerSpec = {
  id: "flow-agents-vol",
  tag: "3권 에이전트",
  question: "요청은 어떤 길을 도나?",
  scenes: [
    {
      label: "되돌아옴",
      title: "도구를 실행한 결과가 다음 모델 호출의 입력이 된다",
      subtitle: "권의 흐름: 루프에서 운영까지",
      diagram: focus(0),
      takeaway: "**요청 하나**에 여러 번의 모델 호출이 필요할 수 있다",
      narration: "2권에서 살핀 서버가 도구 호출을 담은 응답을 보냈다고 하자. 프로그램은 도구를 실행한 뒤 도구 결과를 다음 입력에 붙인다. 3권에서는 요청 하나를 처리할 때 이 과정을 어떻게 반복하고, 기록을 관리하고, 결과를 확인할지 살펴본다.",
      mentions: ["요청 하나", "도구 결과"],
    },
    {
      label: "1부",
      title: "도구 하나를 붙여 루프가 도는 것부터 본다",
      subtitle: "다음 층에서 확대: 1부의 네 장",
      diagram: focus(1, { 0: "테스트 고쳐 줘" }),
      takeaway: "**루프 돌리기**에서 호출 계약과 루프의 경계를 정한다",
      narration: "요청 하나는 실패한 테스트를 고쳐 달라는 말로 루프 돌리기에 들어온다. 도구를 부르는 약속을 정하고, 루프가 필요 없는 때와 생각에 계산을 더 쓰는 방법까지 가린다.",
      mentions: ["요청 하나", "루프 돌리기"],
    },
    {
      label: "2부",
      title: "긴 작업에서는 창이 차올라 무엇을 둘지 정한다",
      subtitle: "2부 · 창의 크기와 입력 비용, 도구, 세션 기록",
      diagram: focus(2, { 0: "기록이 길어짐" }),
      takeaway: "**창 관리**는 차오르는 창과 세션 너머의 기억을 다룬다",
      narration: "테스트를 고치는 일이 40턴까지 길어지면 같은 기록이 매번 입력에 들어간다. 창 관리에서는 남길 기록을 골라 토큰 수를 줄이는 일과 캐시로 비용을 낮추는 일을 구분한다. 도구가 많거나 새 세션을 열 때 무엇을 읽을지도 정한다.",
      mentions: ["창 관리"],
    },
    {
      label: "3부",
      title: "남이 만든 도구와 절차와 다른 일꾼을 붙인다",
      subtitle: "다음 층에서 확대: 3부의 세 장",
      diagram: focus(3, { 0: "할 일이 넓어짐" }),
      takeaway: "**능력 붙이기**는 연결, 꾸러미, 나눠 맡기기다",
      narration: "요청이 요구하는 일이 넓어지면 남이 만든 도구를 연결하고, 절차를 꾸러미로 만들고, 일을 다른 에이전트에 나눠 맡긴다. 이것이 능력 붙이기 부다. 부 요약만 읽고 쓴 칸이다.",
      mentions: ["능력 붙이기"],
    },
    {
      label: "4부",
      title: "명령을 실행하기 전에 승인과 격리로 손을 묶는다",
      subtitle: "다음 층에서 확대: 4부의 두 장",
      diagram: focus(4, { 0: "명령을 실행함" }),
      takeaway: "**손 묶기**는 할 수 있는 일과 해도 되는 일을 제한한다",
      narration: "도구가 명령을 실행하게 되면 손 묶기가 필요하다. 승인과 격리를 따로 두고, 읽은 글이 명령이 되는 것을 막는 경계를 본다. 부 요약만 읽고 쓴 칸이다.",
      mentions: ["손 묶기", "승인과 격리"],
    },
    {
      label: "5부",
      title: "긴 실행을 이어 붙이고 좋아졌는지 재고 고친다",
      subtitle: "5부 · 실행 조건과 결과 검증, 실패 뒤의 판단",
      diagram: focus(5, { 0: "여러 번 실행" }),
      takeaway: "**오래 돌리기**는 이어 붙이고, 재고, 원인을 좁힌다",
      narration: "오래 돌리기에서는 화면 수정을 맡기기 전에 언제 끝낼지 정한다. 코드 수정 예시로는 검사 결과와 실행 기록을 대조한다. 마지막으로 응답이 끊긴 경우에 이미 처리된 일인지 먼저 확인한다.",
      mentions: ["오래 돌리기"],
    },
  ],
};
