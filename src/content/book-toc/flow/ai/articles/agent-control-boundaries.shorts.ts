// 장면 1 overview, 장면 2 black-box, 장면 3 small-case, 장면 4 inside-control, 장면 5 why-control,
// 장면 6 workflow-agent, 장면 7 selection, 장면 8 paper-loop-control, 장면 9 loop-authority
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/agent-control-boundaries(3권 1부 3장). 장 층의 "루프 경계" 칸을 확대한 그림이다.
 * 주인공 "요청 하나"(화면 고장 고치기)는 왼쪽 위에 그대로 있고, 절을 지나며 탐색·검사·반영의 경계가 붙는다.
 * 숫자(파일 20개, 읽기 6회, 검사 2개, test-1)는 글의 설명용 가정이다.
 */
const ZOOM = { path: ["3권 에이전트", "루프 돌리기", "루프 경계"], origin: { x: 222, y: 25 } } as const;

const SLOT = {
  req: { label: "요청 하나", x: C[0], y: R[0] },
  find: { label: "원인 찾기", x: C[0], y: R[1] },
  check: { label: "검사", x: C[1], y: R[1] },
  cp: { label: "checkpoint", x: C[1], y: R[2] },
  apply: { label: "반영", x: C[0], y: R[2] },
  prod: { label: "prod-1", x: C[0], y: R[3] },
  doc: { label: "공식 설명", x: C[1], y: R[0] },
  rule: { label: "전체 규칙", x: C[1], y: R[3] },
} as const;
type Id = keyof typeof SLOT;

/** roles의 순서대로 상자를 그리고, 양 끝이 모두 있는 선만 잇는다. hi는 이번 장면에서 바뀐 상자다. */
function diagram(roles: Partial<Record<Id, string>>, hi: readonly Id[], from: Id, to: Id) {
  const ids = Object.keys(roles) as Id[];
  const nodes: ShortNode[] = ids.map((id) => ({ id, ...SLOT[id], role: roles[id], tone: hi.includes(id) ? "accent" : id === "prod" ? "warn" : "base" }));
  const edges: { from: Id; to: Id; dashed?: boolean; dir?: "none" }[] = [
    { from: "req", to: "find" },
    { from: "find", to: "check" },
    ...(roles.cp ? [{ from: "check" as const, to: "cp" as const }, { from: "cp" as const, to: "apply" as const }] : [{ from: "check" as const, to: "apply" as const }]),
    { from: "apply", to: "prod", dashed: true, dir: "none" },
    { from: "cp", to: "rule", dashed: true },
  ];
  return {
    nodes,
    edges: edges.filter((e) => ids.includes(e.from) && ids.includes(e.to)),
    pulses: [{ from, to, kind: from === "req" ? ("request" as const) : ("payload" as const) }],
    zoom: ZOOM,
    highlight: hi,
  };
}

const START = { req: "화면 고장", find: "어디인지 모름" };
const FLOW = { ...START, check: "순서는 정함", apply: "대상 확인" };
const CASE = { req: "파일 20개", find: "읽기 최대 6회", check: "2개 통과", apply: "test-1만" };
const INSIDE = { ...CASE, find: "읽은 것과 횟수", check: "수정 파일", apply: "대상과 버전" };
const WHY = { ...INSIDE, apply: "test-1만", prod: "허용 범위 밖" };
const KINDS = { ...WHY, find: "agent loop", check: "workflow", cp: "실행 직전 확인" };
const TRACE = { ...KINDS, find: "2회째에 발견", check: "2개 모두 통과", apply: "test-1에 반영", prod: "거부" };
const DOC = { ...TRACE, doc: "길을 고정할까" };
const RULE = { ...DOC, rule: "따로 검토" };

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-acb",
  tag: "루프 경계",
  question: "어디까지 맡길까?",
  scenes: [
    {
      label: "고장",
      title: "원인 파일은 미리 알 수 없다",
      subtitle: "1절 · 자유와 고정 사이",
      diagram: diagram(START, ["req", "find"], "req", "find"),
      takeaway: "**요청 하나**의 **원인 찾기**는 길을 모른다",
      narration: "요청 하나는 고장 난 화면을 고치는 일이다. 원인 찾기의 길은 미리 모르지만 뒤의 확인과 배포 순서는 정할 수 있다.",
      mentions: ["요청 하나", "원인 찾기"],
    },
    {
      label: "넘김",
      title: "찾은 결과는 정해진 검사에 넘긴다",
      subtitle: "2절 · 자리마다 다른 질문",
      diagram: diagram(FLOW, ["check", "apply"], "find", "check"),
      takeaway: "**검사** 뒤의 **반영**은 대상을 따로 묻는다",
      narration: "수정안은 정해 둔 검사를 지난다. 마지막 반영 자리는 지금 이 변경을 이 대상에 실행해도 되는지 확인한다.",
      mentions: ["검사", "반영"],
    },
    {
      label: "사례",
      title: "파일 20개 중 원인은 1개다",
      subtitle: "3절 · 작은 사례(가정)",
      diagram: diagram(CASE, ["req", "find"], "req", "find"),
      takeaway: "**원인 찾기**는 6회, **반영**은 1곳뿐이다",
      narration: "파일 20개에서 원인 찾기는 최대 6회 읽고, 검사 2개를 통과하면 시험용 test-1에만 반영한다. 모두 가정이다.",
      mentions: ["원인 찾기", "반영", "test-1"],
    },
    {
      label: "담당",
      title: "자리마다 보는 것이 다르다",
      subtitle: "4절 · 경로와 허용",
      diagram: diagram(INSIDE, ["find", "check", "apply"], "find", "check"),
      takeaway: "**반영**은 대상과 버전까지 본다",
      narration: "원인 찾기는 읽은 것과 횟수를 보고, 검사는 수정 파일을 받는다. 반영 자리는 검사 결과에 더해 대상과 버전을 본다.",
      mentions: ["원인 찾기", "검사", "반영"],
    },
    {
      label: "권한",
      title: "잘 찾았어도 운영에는 못 반영한다",
      subtitle: "5절 · 권한은 넓어지지 않는다",
      diagram: diagram(WHY, ["prod"], "check", "apply"),
      takeaway: "**prod-1**은 판단이 맞아 보여도 거부한다",
      narration: "원인을 찾다가 prod-1도 고치는 편이 빠르겠다고 판단해도, 허용된 반영 대상은 test-1뿐이다.",
      mentions: ["prod-1", "반영", "test-1"],
    },
    {
      label: "이름",
      title: "길마다 이름이 붙는다",
      subtitle: "6절 · workflow와 agent loop",
      diagram: diagram(KINDS, ["find", "check", "cp"], "check", "cp"),
      takeaway: "위험한 변경 앞에 **checkpoint**를 둔다",
      narration: "관측을 보고 고르는 원인 찾기는 agent loop, 정해 둔 검사는 workflow다. 반영 직전의 확인 지점이 checkpoint다.",
      mentions: ["checkpoint", "agent loop", "workflow"],
    },
    {
      label: "추적",
      title: "2회째에 찾고 검사 2개를 지난다",
      subtitle: "7절 · 남은 읽기 4회",
      diagram: diagram(TRACE, ["find", "apply", "prod"], "cp", "apply"),
      takeaway: "**checkpoint**를 지난 것만 test-1에 간다",
      narration: "읽기 2회째에 원인을 찾아 4회가 남는다. 검사가 모두 통과하면 checkpoint가 대상과 버전을 다시 보고 test-1에 반영하며 prod-1은 거부한다.",
      mentions: ["checkpoint", "test-1", "prod-1", "검사"],
    },
    {
      label: "원문",
      title: "길을 미리 고정할 수 있는가로 가른다",
      subtitle: "8절 · Anthropic의 설명",
      diagram: diagram(DOC, ["doc"], "find", "check"),
      takeaway: "**공식 설명**의 기준을 이 작업에 댄 예다",
      narration: "공식 설명은 길을 미리 고정하기 어려운 작업에 자율 선택을 쓰라고 한다. 이 작업을 둘로 나눈 것은 적용 예이며 실측이 아니다.",
      mentions: ["공식 설명"],
    },
    {
      label: "규칙",
      title: "한 번의 성공으로 규칙을 넓히지 않는다",
      subtitle: "9절 · 복구는 따로 확인",
      diagram: diagram(RULE, ["rule"], "cp", "rule"),
      takeaway: "**전체 규칙**은 별도 검토 뒤에 바꾼다",
      narration: "이번 작업은 자기 예산과 권한만 쓴다. 전체 규칙을 바꾸려면 검토와 비교 실행이 필요하고, 되돌릴 방법도 먼저 확인한다.",
      mentions: ["전체 규칙"],
    },
  ],
};
