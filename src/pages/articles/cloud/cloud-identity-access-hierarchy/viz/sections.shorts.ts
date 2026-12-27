import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * cloud-identity-access-hierarchy의 절 머리 흐름 그림. 절 안의 기존 그림이 절 전체를 보이지 않는 절에만 둔다
 * (picture·mechanism·comparison은 기존 Viz가 맡는다). 주인공은 글 머리 그림과 같은 "요청 하나"다.
 */
const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });
const P = (role: string): ShortNode => N("req", "요청 하나", role, C[0], R[0], "accent");

/* 1절 overview */
export const CID_OVERVIEW: ShortExplainerSpec = {
  id: "cid-overview",
  tag: "1절 403",
  question: "Admin인데 왜?",
  scenes: [
    {
      label: "거부",
      title: "객체 하나를 읽자 403이 돌아온다",
      subtitle: "로그인은 성공",
      diagram: { nodes: [P("객체 읽기"), N("deny", "403", "거부됨", C[1], R[1], "warn")], edges: [{ from: "req", to: "deny" }], pulses: [{ from: "req", to: "deny", kind: "request" }] },
      takeaway: "**요청 하나**가 **403**으로 막혔다",
      narration: "(가정) 콘솔에 로그인했고 역할 이름에도 Admin이 있는데, 특정 객체를 읽는 요청 하나가 403을 받았다.",
      mentions: ["요청 하나", "403"],
    },
    {
      label: "대조",
      title: "다른 요청은 성공해서 더 헷갈린다",
      subtitle: "버킷과 목록",
      diagram: { nodes: [P("객체 읽기"), N("deny", "403", "거부됨", C[1], R[0], "warn"), N("ok", "다른 조회", "버킷·목록 성공", C[1], R[1], "store")], edges: [{ from: "req", to: "deny" }], highlight: ["ok"] },
      takeaway: "**다른 조회**가 된다고 이 객체가 되는 것은 아니다",
      narration: "다른 버킷은 읽혔고 같은 사용자의 목록 조회도 성공했다. 다른 조회의 성공은 이 객체 읽기의 근거가 되지 않는다.",
      mentions: ["다른 조회"],
    },
    {
      label: "네 값",
      title: "주체·행동·대상·조건을 먼저 고정한다",
      subtitle: "넓은 권한은 나중에",
      diagram: { nodes: [P("객체 읽기"), N("deny", "403", "거부됨", C[1], R[0], "warn"), N("four", "네 값", "주체·행동 등", C[0], R[1], "accent"), N("find", "정책 추적", "어디서 막혔나", C[0], R[2])], edges: [{ from: "req", to: "four" }, { from: "four", to: "find" }], pulses: [{ from: "four", to: "find", kind: "request" }], highlight: ["four", "find"] },
      takeaway: "**네 값**을 고정한 뒤 **정책 추적**을 시작한다",
      narration: "권한을 더 붙이면 원인이 가려질 수 있다. 주체, 행동, 대상 자원, 조건이라는 네 값을 고정하고 허용 정책과 상위 제한·명시적 거부를 정책 추적으로 따라간다.",
      mentions: ["네 값", "정책 추적"],
    },
  ],
};

/* 2절 black-box */
export const CID_GATES: ShortExplainerSpec = {
  id: "cid-gates",
  tag: "2절 세 관문",
  question: "무엇을 차례로?",
  scenes: [
    {
      label: "신원",
      title: "먼저 누구인지 확인한다",
      subtitle: "비밀번호·보안 키·조직 계정",
      diagram: { nodes: [P("로그인"), N("who", "신원 확인", "주체를 확인", C[1], R[1])], edges: [{ from: "req", to: "who" }], pulses: [{ from: "req", to: "who", kind: "request" }] },
      takeaway: "**신원 확인**이 첫 관문이다",
      narration: "비밀번호나 보안 키, 조직 계정으로 누가 보낸 요청인지부터 가리는 것이 신원 확인이다.",
      mentions: ["신원 확인"],
    },
    {
      label: "판정",
      title: "행동과 대상을 정책에 넣는다",
      subtitle: "허용 또는 거절",
      diagram: { nodes: [P("행동·대상"), N("who", "신원 확인", "주체를 확인", C[1], R[0]), N("judge", "권한 판정", "정책에 대입", C[1], R[1], "accent")], edges: [{ from: "req", to: "who" }, { from: "who", to: "judge" }], pulses: [{ from: "who", to: "judge", kind: "request" }], highlight: ["judge"] },
      takeaway: "**권한 판정**은 로그인과 별개의 관문이다",
      narration: "권한 판정은 상위 규칙이 금지하면 아래 팀이 허용해도 막을 수 있고, 상위가 열어 둬도 개별 주체에게 권한이 없으면 통과시키지 않는다.",
      mentions: ["권한 판정"],
    },
    {
      label: "기록",
      title: "결과를 남겨야 경로를 복원한다",
      subtitle: "누가·언제·무엇·결과",
      diagram: { nodes: [P("결과 받음"), N("who", "신원 확인", "주체를 확인", C[1], R[0]), N("judge", "권한 판정", "정책에 대입", C[1], R[1]), N("log", "감사 기록", "요청과 결과", C[1], R[2], "store")], edges: [{ from: "req", to: "who" }, { from: "who", to: "judge" }, { from: "judge", to: "log" }], pulses: [{ from: "judge", to: "log", kind: "payload" }], highlight: ["log"] },
      takeaway: "**감사 기록**이 있어야 사고 뒤에 되짚을 수 있다",
      narration: "누가 언제 어떤 요청을 했고 결과가 무엇이었는지를 감사 기록에 남긴다.",
      mentions: ["감사 기록"],
    },
  ],
};

/* 3절 case */
export const CID_CASE: ShortExplainerSpec = {
  id: "cid-case",
  tag: "3절 세 묶음",
  question: "36개를 어떻게?",
  scenes: [
    {
      label: "행동",
      title: "저장소 2개에 가능한 행동이 12개다",
      subtitle: "설명용 가정",
      diagram: { nodes: [N("store", "저장소 2개", "대상", C[0], R[0], "muted"), N("acts", "행동 12개", "읽기·쓰기·삭제", C[1], R[1], "accent")], edges: [{ from: "store", to: "acts" }] },
      takeaway: "**저장소 2개**에서 **행동 12개**가 나온다",
      narration: "(가정) 저장소 2개에 읽기·쓰기·삭제를 두 종류씩 두어 가능한 행동 12개가 있다고 하자.",
      mentions: ["저장소 2개", "행동 12개"],
    },
    {
      label: "사람별",
      title: "3명에게 따로 붙이면 36개 결정이다",
      subtitle: "3 × 12",
      diagram: { nodes: [N("store", "저장소 2개", "대상", C[0], R[0], "muted"), N("acts", "행동 12개", "읽기·쓰기·삭제", C[1], R[0]), N("dev", "개발자 3명", "하나씩 부여", C[0], R[1]), N("many", "36개 결정", "따로 관리", C[1], R[1], "warn")], edges: [{ from: "acts", to: "many" }, { from: "dev", to: "many" }], highlight: ["dev", "many"] },
      takeaway: "**개발자 3명**이면 **36개 결정**을 관리한다",
      narration: "개발자 3명에게 행동 12개를 하나씩 붙이면 36개 결정을 따로 관리해야 한다.",
      mentions: ["개발자 3명", "36개 결정"],
    },
    {
      label: "묶음",
      title: "역할 세 개에 행동을 묶는다",
      subtitle: "읽기·배포·감사",
      diagram: { nodes: [N("acts", "행동 12개", "읽기·쓰기·삭제", C[1], R[0]), N("dev", "개발자 3명", "소속만 관리", C[0], R[1]), N("role", "역할 3개", "읽기·배포·감사", C[1], R[1], "accent")], edges: [{ from: "acts", to: "role" }, { from: "dev", to: "role" }], pulses: [{ from: "dev", to: "role", kind: "request" }], highlight: ["role"] },
      takeaway: "**역할 3개**를 두면 팀 이동은 소속만 바꾼다",
      narration: "읽기·배포·감사 역할 3개를 만들면 개발자 3명의 팀 이동은 이전 역할에서 빼고 새 역할에 넣는 일이 된다. 묶음이 크면 실제 작업 단위로 쪼갠다.",
      mentions: ["역할 3개", "개발자 3명"],
    },
  ],
};

/* 5절 need */
export const CID_NEED: ShortExplainerSpec = {
  id: "cid-need",
  tag: "5절 짧은 자격",
  question: "자격은 어떻게?",
  scenes: [
    {
      label: "사람",
      title: "사람은 다중 인증을 거쳐 역할을 고른다",
      subtitle: "조직의 로그인 정책",
      diagram: { nodes: [N("human", "사람", "다중 인증", C[0], R[0], "accent"), N("role", "역할 선택", "짧은 권한", C[1], R[1])], edges: [{ from: "human", to: "role" }], pulses: [{ from: "human", to: "role", kind: "request" }] },
      takeaway: "**사람**은 로그인 정책을 거쳐 **역할 선택**을 한다",
      narration: "사람은 다중 인증과 조직의 로그인 정책을 통과한 뒤 역할 선택으로 권한을 받는다.",
      mentions: ["사람", "역할 선택"],
    },
    {
      label: "프로그램",
      title: "프로그램은 실행 위치의 신원을 쓴다",
      subtitle: "오래 사는 키는 피한다",
      diagram: { nodes: [N("human", "사람", "다중 인증", C[0], R[0]), N("role", "역할 선택", "짧은 권한", C[1], R[0]), N("app", "프로그램", "실행 위치 신원", C[0], R[1], "accent"), N("short", "짧은 자격", "곧 만료", C[1], R[1], "store")], edges: [{ from: "human", to: "role" }, { from: "app", to: "short" }], pulses: [{ from: "app", to: "short", kind: "payload" }], highlight: ["app", "short"] },
      takeaway: "**프로그램**은 **짧은 자격**을 받는 편이 낫다",
      narration: "프로그램은 실행 위치에 연결된 신원으로 짧은 자격을 받는 편이 낫다. 코드 저장소의 비밀 키는 한번 복사되면 회수하기 어렵다.",
      mentions: ["프로그램", "짧은 자격"],
    },
    {
      label: "좁히기",
      title: "짧아도 넓으면 위험하다",
      subtitle: "긴급 권한은 따로",
      diagram: { nodes: [N("app", "프로그램", "실행 위치 신원", C[0], R[1]), N("short", "짧은 자격", "곧 만료", C[1], R[1], "store"), N("limit", "네 가지 제한", "수명·행동 등", C[1], R[2], "accent"), N("sos", "긴급 권한", "따로 두고 검토", C[0], R[2], "warn")], edges: [{ from: "app", to: "short" }, { from: "short", to: "limit" }], highlight: ["limit", "sos"] },
      takeaway: "**네 가지 제한**을 함께 걸고 **긴급 권한**은 분리한다",
      narration: "수명, 허용 행동, 대상 자원, 발급 조건이라는 네 가지 제한을 함께 좁힌다. 긴급 권한은 평상시 권한과 분리하고 사용 뒤 기록을 검토한다.",
      mentions: ["네 가지 제한", "긴급 권한"],
    },
  ],
};

/* 6절 names */
export const CID_NAMES: ShortExplainerSpec = {
  id: "cid-names",
  tag: "6절 이름",
  question: "이름은 무엇일까?",
  scenes: [
    {
      label: "인증",
      title: "주체를 확인하는 일이 인증이다",
      subtitle: "Authentication",
      diagram: { nodes: [P("로그인"), N("authn", "인증", "주체 확인", C[1], R[1], "accent")], edges: [{ from: "req", to: "authn" }], pulses: [{ from: "req", to: "authn", kind: "request" }] },
      takeaway: "**인증**은 주체를 확인하는 데서 끝난다",
      narration: "요청 하나를 보낸 주체가 누구인지 확인하는 일을 인증이라고 부른다.",
      mentions: ["인증", "요청 하나"],
    },
    {
      label: "인가",
      title: "해도 되는지 판정하는 일이 인가다",
      subtitle: "Authorization",
      diagram: { nodes: [P("삭제하려 함"), N("authn", "인증", "주체 확인", C[1], R[0]), N("authz", "인가", "행동 판정", C[1], R[1], "accent")], edges: [{ from: "req", to: "authn" }, { from: "authn", to: "authz" }], pulses: [{ from: "authn", to: "authz", kind: "request" }], highlight: ["authz"] },
      takeaway: "**인증** 성공은 삭제 **인가**의 증거가 아니다",
      narration: "확인된 주체가 그 행동을 해도 되는지 판정하는 일이 인가다. 인증과 섞으면 로그인 성공을 삭제 권한으로 착각한다.",
      mentions: ["인가", "인증"],
    },
    {
      label: "최소",
      title: "필요한 만큼만 여는 것이 최소 권한이다",
      subtitle: "Least Privilege",
      diagram: { nodes: [P("삭제하려 함"), N("authn", "인증", "주체 확인", C[1], R[0]), N("authz", "인가", "행동 판정", C[1], R[1]), N("least", "최소 권한", "행동·자원 제한", C[0], R[1], "accent")], edges: [{ from: "req", to: "authn" }, { from: "authn", to: "authz" }, { from: "authz", to: "least" }], highlight: ["least"] },
      takeaway: "**최소 권한**은 AWS와 Azure에서 조합이 다르다",
      narration: "업무에 필요한 행동과 자원만 허용하는 원칙이 최소 권한이다. AWS는 조직·계정과 IAM으로, Azure는 테넌트·범위와 Entra ID·RBAC로 만든다.",
      mentions: ["최소 권한"],
    },
  ],
};

/* 8절 source */
export const CID_SOURCE: ShortExplainerSpec = {
  id: "cid-source",
  tag: "8절 AWS",
  question: "AWS에서는?",
  scenes: [
    {
      label: "계정",
      title: "계정이 자원·청구·권한의 경계다",
      subtitle: "그 안에서 판정",
      diagram: { nodes: [P("AWS 자원"), N("acct", "AWS 계정", "강한 경계", C[1], R[1], "accent")], edges: [{ from: "req", to: "acct" }] },
      takeaway: "**AWS 계정**이 권한을 가르는 강한 경계다",
      narration: "요청 하나는 AWS 계정이라는 자원·청구·권한의 경계 안에서 판정된다.",
      mentions: ["AWS 계정", "요청 하나"],
    },
    {
      label: "정책",
      title: "상위 정책은 줄이고 역할 정책이 허용한다",
      subtitle: "상위는 권한을 안 준다",
      diagram: { nodes: [P("AWS 자원"), N("acct", "AWS 계정", "강한 경계", C[1], R[0]), N("scp", "상위 정책", "최대 범위", C[0], R[1]), N("iam", "IAM 역할", "실제 허용", C[1], R[1], "accent")], edges: [{ from: "scp", to: "iam" }], pulses: [{ from: "scp", to: "iam", kind: "request" }], highlight: ["scp", "iam"] },
      takeaway: "**상위 정책**만으로는 권한이 생기지 않는다",
      narration: "상위 정책은 계정 안에서 허용할 수 있는 최대 범위를 제한하고, IAM 역할의 정책이 실제 요청을 허용한다.",
      mentions: ["상위 정책", "IAM 역할"],
    },
    {
      label: "임시",
      title: "앱은 역할을 맡아 임시 자격을 받는다",
      subtitle: "장기 키를 복사하지 않는다",
      diagram: { nodes: [P("앱의 요청"), N("acct", "AWS 계정", "강한 경계", C[1], R[0]), N("iam", "IAM 역할", "앱이 맡음", C[1], R[1]), N("temp", "임시 자격", "교체·추적 쉬움", C[1], R[2], "store")], edges: [{ from: "iam", to: "temp" }], pulses: [{ from: "iam", to: "temp", kind: "payload" }], highlight: ["temp"] },
      takeaway: "**임시 자격**은 장기 키보다 교체하고 추적하기 쉽다",
      narration: "애플리케이션은 실행 자원에 연결된 IAM 역할을 맡아 임시 자격을 받을 수 있다.",
      mentions: ["임시 자격", "IAM 역할"],
    },
  ],
};

/* 10절 limits */
export const CID_LIMITS: ShortExplainerSpec = {
  id: "cid-limits",
  tag: "10절 한계",
  question: "역할은 몇 개가?",
  scenes: [
    {
      label: "하나",
      title: "모두를 관리자 하나에 넣는다면",
      subtitle: "수는 줄고 위험은 커진다",
      diagram: { nodes: [P("개발자 모두"), N("one", "관리자 하나", "위험이 커짐", C[1], R[1], "warn")], edges: [{ from: "req", to: "one" }] },
      takeaway: "**관리자 하나**는 관리만 편할 뿐이다",
      narration: "모든 개발자를 관리자 하나에 넣으면 역할 수는 줄지만 위험은 커진다.",
      mentions: ["관리자 하나"],
    },
    {
      label: "행동마다",
      title: "행동 하나마다 역할을 만든다면",
      subtitle: "검토가 어려워진다",
      diagram: { nodes: [P("개발자 모두"), N("one", "관리자 하나", "위험이 커짐", C[1], R[0], "warn"), N("many", "행동마다", "변경이 어려움", C[1], R[1], "warn"), N("job", "직무와 수명", "사용 기록 반영", C[0], R[1], "accent")], edges: [{ from: "req", to: "job" }], pulses: [{ from: "req", to: "job", kind: "request" }], highlight: ["many", "job"] },
      takeaway: "**직무와 수명**을 기준으로 묶고 다듬는다",
      narration: "행동마다 역할을 만들면 변경과 검토가 어렵다. 실제 직무와 수명을 보고 묶은 뒤 사용 기록으로 다듬는다.",
      mentions: ["행동마다", "직무와 수명"],
    },
    {
      label: "가능·허용",
      title: "기술로 되는 일과 해도 되는 일은 다르다",
      subtitle: "도구는 대신하지 못한다",
      diagram: { nodes: [P("기술로 가능"), N("tool", "모의·검토", "도움만 준다", C[1], R[0]), N("org", "조직의 판단", "데이터·업무 맥락", C[0], R[1], "accent")], edges: [{ from: "req", to: "org" }], highlight: ["org"] },
      takeaway: "**조직의 판단**은 정책 시뮬레이터가 대신하지 않는다",
      narration: "정책 시뮬레이터와 접근 검토를 모의·검토에 쓰더라도 데이터 분류와 업무 맥락은 조직의 판단에 남는다.",
      mentions: ["모의·검토", "조직의 판단"],
    },
  ],
};
