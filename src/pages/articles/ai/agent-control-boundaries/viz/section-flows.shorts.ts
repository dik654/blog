import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * ai/agent-control-boundaries의 절 머리 흐름 그림. 7절은 기존 ControlTraceViz가 절 전체를 보인다.
 * 숫자(파일 20개, 읽기 6회, 검사 2개, test-1)는 모두 본문의 설명용 가정 값이다.
 */
const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });

/* 1절 overview */
const OV_REQ = N("req", "요청 하나", "화면 고치기", C[0], R[0], "accent");
const OV_CAUSE = N("cause", "원인 파일", "미리 모름", C[0], R[1], "warn");
const OV_ORDER = N("order", "검사·배포", "순서를 정함", C[1], R[1], "store");
export const ACB_OVERVIEW: ShortExplainerSpec = {
  id: "acb-overview",
  tag: "1절 경계",
  question: "어디까지 맡길까?",
  scenes: [
    {
      label: "고장",
      title: "원인이 어느 파일인지 모른다",
      subtitle: "고장 난 화면",
      diagram: { nodes: [OV_REQ, OV_CAUSE], edges: [{ from: "req", to: "cause" }] },
      takeaway: "**원인 파일**은 미리 알 수 없다",
      narration: "요청 하나는 고장 난 화면을 고치는 일이다. 원인 파일이 어디인지는 시작할 때 알 수 없다.",
      mentions: ["요청 하나", "원인 파일"],
    },
    {
      label: "순서",
      title: "뒤의 순서는 정해 둘 수 있다",
      subtitle: "검사한 뒤 배포한다",
      diagram: { nodes: [OV_REQ, OV_CAUSE, OV_ORDER], edges: [{ from: "req", to: "cause" }], highlight: ["order"] },
      takeaway: "**검사·배포** 순서는 미리 정할 수 있다",
      narration: "고친 결과를 검사·배포하는 순서는 정해 둘 수 있다. 원인 파일은 여전히 모른다.",
      mentions: ["검사·배포", "원인 파일"],
    },
    {
      label: "나눔",
      title: "한 작업을 두 구간으로 나눈다",
      subtitle: "위험한 행동 앞에서 다시 확인",
      diagram: { nodes: [OV_REQ, OV_CAUSE, OV_ORDER, N("split", "구간 나누기", "탐색과 규칙", C[1], R[0], "accent")], edges: [{ from: "req", to: "cause" }, { from: "req", to: "split" }, { from: "split", to: "order" }], highlight: ["split"] },
      takeaway: "**구간 나누기**로 탐색과 통제를 함께 얻는다",
      narration: "모두 맡기면 확인할 경우가 늘고 모두 고정하면 예상 밖 원인을 놓친다. 그래서 구간 나누기를 하고 위험한 행동 직전에 다시 확인한다.",
      mentions: ["구간 나누기"],
    },
  ],
};

/* 2절 black-box */
const HO_FIND = N("find", "원인 찾기", "더 볼 것 선택", C[0], R[0], "accent");
const HO_FIX = N("fix", "수정안", "고친 결과", C[0], R[1]);
const HO_CHECK = N("check", "정한 검사", "기준을 적용", C[1], R[1], "store");
export const ACB_HANDOFF: ShortExplainerSpec = {
  id: "acb-handoff",
  tag: "2절 넘김",
  question: "누가 무엇을 묻나?",
  scenes: [
    {
      label: "찾기",
      title: "먼저 원인을 찾아 고친다",
      subtitle: "무엇을 더 볼까?",
      diagram: { nodes: [HO_FIND, HO_FIX], edges: [{ from: "find", to: "fix" }], pulses: [{ from: "find", to: "fix", kind: "payload" }] },
      takeaway: "**원인 찾기**가 **수정안**을 만든다",
      narration: "원인 찾기 자리는 무엇을 더 볼지 고르고 수정안을 만든다.",
      mentions: ["원인 찾기", "수정안"],
    },
    {
      label: "검사",
      title: "결과는 정해 둔 검사로 간다",
      subtitle: "통과인가?",
      diagram: { nodes: [HO_FIND, HO_FIX, HO_CHECK], edges: [{ from: "find", to: "fix" }, { from: "fix", to: "check" }], pulses: [{ from: "fix", to: "check", kind: "payload" }], highlight: ["check"] },
      takeaway: "**정한 검사**가 통과 여부를 돌려준다",
      narration: "정한 검사는 수정안을 받아 이미 정해 둔 기준을 적용한다.",
      mentions: ["정한 검사", "수정안"],
    },
    {
      label: "반영",
      title: "반영 전에는 대상을 따로 본다",
      subtitle: "여기에 실행해도 되나?",
      diagram: { nodes: [HO_FIND, HO_FIX, HO_CHECK, N("apply", "반영 확인", "대상과 범위", C[1], R[0], "accent")], edges: [{ from: "find", to: "fix" }, { from: "fix", to: "check" }, { from: "check", to: "apply" }], pulses: [{ from: "check", to: "apply", kind: "request" }], highlight: ["apply"] },
      takeaway: "**반영 확인**은 품질이 아니라 대상을 묻는다",
      narration: "반영 확인 자리는 지금 이 변경을 이 대상에 실행해도 되는지 따로 묻는다.",
      mentions: ["반영 확인"],
    },
  ],
};

/* 3절 small-case */
const CA_FILES = N("files", "파일 20개", "원인은 1개", C[0], R[0], "accent");
const CA_READ = N("read", "읽기 한도", "최대 6회", C[0], R[1]);
const CA_CHECK = N("check", "검사 2개", "통과해야 반영", C[1], R[1], "store");
const CA_TARGET = N("target", "반영 대상", "시험 서비스 1개", C[1], R[0]);
export const ACB_CASE: ShortExplainerSpec = {
  id: "acb-case",
  tag: "3절 작은 사례",
  question: "무엇이 제한될까?",
  scenes: [
    {
      label: "탐색",
      title: "원인 1개를 6회 안에 찾는다",
      subtitle: "숫자는 가정",
      diagram: { nodes: [CA_FILES, CA_READ] },
      takeaway: "**파일 20개** 중 원인은 1개, **읽기 한도**는 6회",
      narration: "파일 20개 중 문제 원인은 1개에 있고, 읽기 한도는 최대 6회다. 모두 설명을 위한 가정이다.",
      mentions: ["파일 20개", "읽기 한도"],
    },
    {
      label: "조건",
      title: "반영에도 조건이 붙는다",
      subtitle: "검사 뒤 대상 1곳",
      diagram: { nodes: [CA_FILES, CA_READ, CA_CHECK, CA_TARGET], edges: [{ from: "check", to: "target" }], highlight: ["check", "target"] },
      takeaway: "**검사 2개**를 지나야 **반영 대상**에 간다",
      narration: "검사 2개를 통과해야 시험용 서비스 1개인 반영 대상에 반영한다. 가정이다.",
      mentions: ["검사 2개", "반영 대상"],
    },
    {
      label: "첫 결과",
      title: "첫 파일에 원인이 없다면",
      subtitle: "경로만 달라진다",
      diagram: { nodes: [CA_FILES, CA_READ, CA_CHECK, CA_TARGET, N("first", "첫 파일", "원인 없음", C[0], R[2], "warn")], edges: [{ from: "check", to: "target" }], highlight: ["first"] },
      takeaway: "**첫 파일** 결과는 경로를 바꿔도 조건은 못 바꾼다",
      narration: "첫 파일에 원인이 없으면 다음 선택은 그 결과에 따라 달라진다. 검사 2개가 통과해야 한다는 조건은 그대로다.",
      mentions: ["첫 파일", "검사 2개"],
    },
  ],
};

/* 4절 inside-control */
const IN_SEEK = N("seek", "탐색 담당", "읽은 파일 확인", C[0], R[0], "accent");
const IN_LEFT = N("left", "읽기 횟수", "6회 중 쓴 수", C[0], R[1]);
const IN_TEST = N("test", "검사 담당", "파일·검사 2개", C[1], R[0], "store");
const IN_SHIP = N("ship", "반영 담당", "결과·대상·버전", C[1], R[1], "accent");
export const ACB_INSIDE: ShortExplainerSpec = {
  id: "acb-inside",
  tag: "4절 세 담당",
  question: "누가 무엇을 볼까?",
  scenes: [
    {
      label: "탐색",
      title: "탐색 담당은 읽은 것과 횟수를 본다",
      subtitle: "다음 경로를 정한다",
      diagram: { nodes: [IN_SEEK, IN_LEFT] },
      takeaway: "**탐색 담당**은 **읽기 횟수**를 확인한다",
      narration: "탐색 담당은 지금까지 읽은 파일과 읽기 횟수, 곧 남은 6회 중 이미 쓴 수를 본다.",
      mentions: ["탐색 담당", "읽기 횟수"],
    },
    {
      label: "검사",
      title: "검사 담당은 수정 파일을 받는다",
      subtitle: "정해 둔 검사 2개",
      diagram: { nodes: [IN_SEEK, IN_LEFT, IN_TEST], edges: [{ from: "seek", to: "test" }], pulses: [{ from: "seek", to: "test", kind: "payload" }], highlight: ["test"] },
      takeaway: "**검사 담당**은 정해 둔 검사를 돌린다",
      narration: "검사 담당은 수정된 파일과 정해 둔 검사 2개를 받는다.",
      mentions: ["검사 담당"],
    },
    {
      label: "반영",
      title: "반영 담당은 범위까지 확인한다",
      subtitle: "대상 1개와 버전",
      diagram: { nodes: [IN_SEEK, IN_LEFT, IN_TEST, IN_SHIP], edges: [{ from: "seek", to: "test" }, { from: "test", to: "ship" }], pulses: [{ from: "test", to: "ship", kind: "payload" }], highlight: ["ship"] },
      takeaway: "**반영 담당**은 대상과 버전도 승인 범위인지 본다",
      narration: "반영 담당은 검사 결과에 더해 대상 1개와 변경 버전이 승인 범위인지 확인한다.",
      mentions: ["반영 담당"],
    },
    {
      label: "어긋남",
      title: "통과해도 다른 대상은 안 된다",
      subtitle: "품질과 권한은 다르다",
      diagram: { nodes: [IN_SEEK, IN_LEFT, IN_TEST, IN_SHIP, N("other", "다른 대상", "잘못된 실행", C[1], R[2], "warn")], edges: [{ from: "seek", to: "test" }, { from: "test", to: "ship" }, { from: "ship", to: "other", dashed: true }], highlight: ["other"] },
      takeaway: "**다른 대상**에 반영하면 통과한 수정안도 잘못이다",
      narration: "검사를 통과한 수정안도 다른 대상에 반영하면 잘못된 실행이다. 품질 검사는 실행 권한을 대신하지 못한다.",
      mentions: ["다른 대상"],
    },
  ],
};

/* 5절 why-control */
const WH_JUDGE = N("judge", "빠른 판단", "운영도 고치자", C[0], R[0], "accent");
const WH_PROD = N("prod", "운영 서비스", "허용 범위 밖", C[0], R[1], "warn");
const WH_ONE = N("one", "대상 1개", "권한 좁히기", C[1], R[0], "store");
export const ACB_WHY: ShortExplainerSpec = {
  id: "acb-why",
  tag: "5절 권한",
  question: "권한도 넓어지나?",
  scenes: [
    {
      label: "판단",
      title: "운영도 고치면 빠르겠다는 생각",
      subtitle: "맞아 보여도 실행 못 한다",
      diagram: { nodes: [WH_JUDGE, WH_PROD], edges: [{ from: "judge", to: "prod", dashed: true }] },
      takeaway: "**빠른 판단**이 맞아 보여도 운영 반영은 못 한다",
      narration: "빠른 판단이 타당해 보여도, 읽기와 시험용 반영만 허용된 작업에서는 운영 서비스에 반영할 수 없다.",
      mentions: ["빠른 판단", "운영 서비스"],
    },
    {
      label: "좁히기",
      title: "실행 권한을 대상 1개로 좁힌다",
      subtitle: "번지는 범위가 준다",
      diagram: { nodes: [WH_JUDGE, WH_PROD, WH_ONE], edges: [{ from: "judge", to: "prod", dashed: true }, { from: "judge", to: "one" }], highlight: ["one"] },
      takeaway: "**대상 1개**로 좁히면 번지는 범위가 준다",
      narration: "실행 권한을 대상 1개로 좁히면 실수가 번지는 범위도 줄어든다.",
      mentions: ["대상 1개"],
    },
    {
      label: "남는 것",
      title: "그 1개 안의 실수는 남는다",
      subtitle: "확인과 복구가 필요",
      diagram: { nodes: [WH_JUDGE, WH_PROD, WH_ONE, N("left", "범위 안 실수", "남을 수 있다", C[1], R[1], "warn"), N("guard", "확인과 복구", "실행 전과 후", C[1], R[2])], edges: [{ from: "judge", to: "prod", dashed: true }, { from: "judge", to: "one" }, { from: "one", to: "left" }, { from: "left", to: "guard" }], highlight: ["left", "guard"] },
      takeaway: "**범위 안 실수**에는 **확인과 복구**가 필요하다",
      narration: "좁혀도 범위 안 실수까지 사라지지는 않는다. 실행 전 확인과 복구 경로, 곧 확인과 복구가 모두 필요하다.",
      mentions: ["범위 안 실수", "확인과 복구"],
    },
  ],
};

/* 6절 workflow-agent */
const KI_WF = N("wf", "workflow", "코드가 정한 길", C[0], R[0]);
const KI_LOOP = N("loop", "agent loop", "모델이 고름", C[0], R[1], "accent");
const KI_CP = N("cp", "checkpoint", "실행 직전 확인", C[1], R[1], "store");
const KI_LEAST = N("least", "최소 권한", "필요한 것만", C[1], R[2]);
const KI_RADIUS = N("radius", "피해 범위", "남는 피해", C[0], R[2], "warn");
export const ACB_KINDS: ShortExplainerSpec = {
  id: "acb-kinds",
  tag: "6절 이름",
  question: "경로는 누가 정하나?",
  scenes: [
    {
      label: "두 경로",
      title: "정해진 길과 고르는 길",
      subtitle: "한 작업에 함께 둔다",
      diagram: { nodes: [KI_WF, KI_LOOP] },
      takeaway: "**workflow**는 미리, **agent loop**는 관측 뒤에",
      narration: "workflow는 개발자가 순서와 분기를 미리 정하고, agent loop는 관측을 읽은 모델이 다음 행동을 고른다.",
      mentions: ["workflow", "agent loop"],
    },
    {
      label: "검사 지점",
      title: "위험한 변경 앞에서 멈춰 본다",
      subtitle: "대상·변경·허용 조건",
      diagram: { nodes: [KI_WF, KI_LOOP, KI_CP], edges: [{ from: "loop", to: "cp" }], pulses: [{ from: "loop", to: "cp", kind: "request" }], highlight: ["cp"] },
      takeaway: "**checkpoint**는 실행 직전의 검사 지점이다",
      narration: "위험한 변경 직전에 checkpoint를 둔다. 매번 사람의 새 승인이 필요한 것은 아니다.",
      mentions: ["checkpoint"],
    },
    {
      label: "범위",
      title: "권한을 좁혀도 피해는 남는다",
      subtitle: "범위를 먼저 줄인다",
      diagram: { nodes: [KI_WF, KI_LOOP, KI_CP, KI_LEAST, KI_RADIUS], edges: [{ from: "loop", to: "cp" }, { from: "least", to: "radius" }], highlight: ["least", "radius"] },
      takeaway: "**최소 권한**은 **피해 범위**를 줄일 뿐 없애지 않는다",
      narration: "최소 권한은 이번 작업에 필요한 자원만 허용해 피해 범위를 좁힌다. 범위 안의 피해는 남는다.",
      mentions: ["최소 권한", "피해 범위"],
    },
    {
      label: "규칙",
      title: "전체 규칙 개선은 따로 돈다",
      subtitle: "검토와 비교 실행",
      diagram: { nodes: [KI_WF, KI_LOOP, KI_CP, KI_LEAST, KI_RADIUS, N("rule", "전체 규칙", "따로 검토", C[1], R[0], "muted")], edges: [{ from: "loop", to: "cp" }, { from: "least", to: "radius" }, { from: "cp", to: "rule", dashed: true }], highlight: ["rule"] },
      takeaway: "**전체 규칙**은 한 번의 결과로 넓히지 않는다",
      narration: "이번 작업의 반복과 전체 규칙 개선은 나눈다. 공통 규칙은 별도 검토와 비교 실행을 거쳐 바꾼다.",
      mentions: ["전체 규칙"],
    },
  ],
};

/* 8절 paper-loop-control */
const AL_READ = N("read", "파일 읽기", "6회까지", C[0], R[0], "accent");
const AL_PATCH = N("patch", "수정안", "버전 고정", C[0], R[1]);
const AL_REQ = N("must", "필수 검사", "2개 모두", C[1], R[1], "store");
const AL_FAIL = N("fail", "실패 반환", "하나라도 불합격", C[1], R[0], "warn");
export const ACB_ALGO: ShortExplainerSpec = {
  id: "acb-algo",
  tag: "8절 절차",
  question: "절차는 어떻게 도나?",
  scenes: [
    {
      label: "탐색",
      title: "원인을 모르면 더 읽는다",
      subtitle: "새 관측으로 다음을 고른다",
      diagram: { nodes: [AL_READ, AL_PATCH], edges: [{ from: "read", to: "patch" }], pulses: [{ from: "read", to: "patch", kind: "payload" }] },
      takeaway: "**파일 읽기** 뒤 **수정안** 버전을 고정한다",
      narration: "원인을 모르고 읽기가 6회 미만인 동안 파일 읽기를 반복하고, 원인을 찾으면 수정안을 만든다.",
      mentions: ["파일 읽기", "수정안"],
    },
    {
      label: "검사",
      title: "필수 검사는 건너뛰지 않는다",
      subtitle: "하나라도 실패하면 끝",
      diagram: { nodes: [AL_READ, AL_PATCH, AL_REQ, AL_FAIL], edges: [{ from: "read", to: "patch" }, { from: "patch", to: "must" }, { from: "must", to: "fail", dashed: true }], highlight: ["must"] },
      takeaway: "**필수 검사**를 모두 통과 못 하면 **실패 반환**",
      narration: "필수 검사 2개가 모두 통과하지 않으면 실패 반환으로 끝난다.",
      mentions: ["필수 검사", "실패 반환"],
    },
    {
      label: "반영",
      title: "대상이 test-1이어야 반영한다",
      subtitle: "실제 결과를 기록",
      diagram: { nodes: [AL_READ, AL_PATCH, AL_REQ, AL_FAIL, N("tgt", "대상 확인", "test-1만", C[1], R[2], "accent"), N("rec", "반영·기록", "실제 버전", C[0], R[2], "store")], edges: [{ from: "read", to: "patch" }, { from: "patch", to: "must" }, { from: "must", to: "fail", dashed: true }, { from: "must", to: "tgt" }, { from: "tgt", to: "rec" }], pulses: [{ from: "tgt", to: "rec", kind: "payload" }], highlight: ["tgt", "rec"] },
      takeaway: "**대상 확인**을 지나야 **반영·기록**한다",
      narration: "대상 확인에서 test-1이 아니면 거부한다. 맞으면 반영·기록으로 실제 버전을 남긴다.",
      mentions: ["대상 확인", "반영·기록"],
    },
  ],
};

/* 9절 loop-authority */
const SC_RUN = N("run", "이번 작업", "자기 예산·권한", C[0], R[0], "accent");
const SC_MANY = N("many", "여러 작업", "결과 모음", C[0], R[1], "muted");
const SC_REVIEW = N("review", "검토와 비교", "별도 실행", C[1], R[1]);
const SC_RULE = N("rule", "공통 규칙", "바로 안 넓힘", C[1], R[0], "store");
export const ACB_SCOPE: ShortExplainerSpec = {
  id: "acb-scope",
  tag: "9절 주기",
  question: "규칙은 언제 바꿀까?",
  scenes: [
    {
      label: "두 주기",
      title: "작업 안 반복과 여러 작업",
      subtitle: "쓰는 권한이 다르다",
      diagram: { nodes: [SC_RUN, SC_MANY] },
      takeaway: "**이번 작업**은 자기 예산과 권한만 쓴다",
      narration: "이번 작업 안의 반복은 그 예산과 권한만 쓴다. 전체를 바꾸는 판단은 여러 작업의 결과를 보고 한다.",
      mentions: ["이번 작업", "여러 작업"],
    },
    {
      label: "개선",
      title: "규칙 변경은 검토를 거친다",
      subtitle: "한 번의 평가로는 부족",
      diagram: { nodes: [SC_RUN, SC_MANY, SC_REVIEW, SC_RULE], edges: [{ from: "many", to: "review" }, { from: "review", to: "rule" }], pulses: [{ from: "many", to: "review", kind: "payload" }], highlight: ["review", "rule"] },
      takeaway: "**공통 규칙**은 **검토와 비교** 뒤에 바꾼다",
      narration: "검토와 비교 실행을 거쳐야 공통 규칙을 바꾼다. 한 번의 모델 평가로 곧바로 넓히지 않는다.",
      mentions: ["검토와 비교", "공통 규칙"],
    },
    {
      label: "복구",
      title: "좁은 권한도 복구를 보장 못 한다",
      subtitle: "반영 전에 확인",
      diagram: { nodes: [SC_RUN, SC_MANY, SC_REVIEW, SC_RULE, N("prev", "이전 버전", "되돌릴 방법", C[0], R[2], "warn")], edges: [{ from: "many", to: "review" }, { from: "review", to: "rule" }], highlight: ["prev"] },
      takeaway: "반영 전에 **이전 버전**과 되돌릴 방법을 확인한다",
      narration: "최소 권한과 checkpoint는 복구를 보장하지 않는다. 그래서 반영 전에 이전 버전과 되돌릴 방법을 확인한다.",
      mentions: ["이전 버전"],
    },
  ],
};
