import type { ShortEdge, ShortExplainerSpec, ShortNode, ShortTone } from "@/components/viz/short-explainer-types";
// 격자 상수는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 절 머리 흐름 그림. 4절(picture)은 ScopeReachViz가 절 전체를 보이므로 여기에 없다.
 * 숫자와 사례는 모두 본문(azureData.ts)에 있는 값이다.
 */
type Row = 0 | 1 | 2 | 3;
const N = (id: string, label: string, role: string, col: 0 | 1, row: Row, tone?: ShortTone): ShortNode => ({
  id,
  label,
  role,
  x: C[col],
  y: R[row],
  ...(tone ? { tone } : {}),
});
const WIDE = (id: string, label: string, role: string, row: Row, tone?: ShortTone): ShortNode => ({
  id,
  label,
  role,
  x: 2,
  y: R[row],
  w: 284,
  ...(tone ? { tone } : {}),
});
const E = (from: string, to: string): ShortEdge => ({ from, to });

// ── 1. overview ─────────────────────────────────────────────
const RES = N("res", "실습 자원", "방금 만듦", 0, 0, "accent");
const OWN = N("own", "개인 구독", "놓인 곳", 1, 0, "warn");
const OTHER = N("other", "다른 범위", "경보·잠금", 0, 1, "store");
const TEAM = N("team", "팀 구독", "팀이 보던 곳", 1, 1, "muted");
const COST = N("cost", "비용", "계속 늘어남", 1, 1, "warn");

export const AZ900_START_SHORT: ShortExplainerSpec = {
  id: "az900-start",
  tag: "1절 · 사고",
  question: "왜 비용이 새었나?",
  scenes: [
    {
      label: "놓인 곳",
      title: "자원이 개인 구독에 놓였다",
      subtitle: "팀이 보던 곳이 아니다",
      diagram: { nodes: [RES, OWN, TEAM], edges: [E("res", "own")], highlight: ["own"] },
      takeaway: "**실습 자원**이 **개인 구독**에 들어갔다",
      narration: "실습 자원을 만들었는데 팀이 보던 곳이 아니라 개인 구독에 놓였다. 기능은 정상이었다.",
      mentions: ["실습 자원", "개인 구독"],
    },
    {
      label: "통제",
      title: "경보와 잠금은 다른 곳에 있었다",
      subtitle: "범위가 어긋났다",
      diagram: { nodes: [RES, OWN, TEAM, OTHER], edges: [E("res", "own")], highlight: ["other"] },
      takeaway: "**다른 범위**의 **경보·잠금**은 이 자원에 닿지 않았다",
      narration: "예산 경보와 삭제 잠금은 다른 범위에 있었다. 그래서 경보·잠금이 이 자원을 지켜 주지 못했다.",
      mentions: ["다른 범위", "경보·잠금"],
    },
    {
      label: "비용",
      title: "며칠 뒤에야 비용이 드러난다",
      subtitle: "눈치채지 못한 동안",
      diagram: { nodes: [RES, OWN, OTHER, COST], edges: [E("res", "own")], highlight: ["cost"] },
      takeaway: "**비용**은 눈치채지 못한 채 계속 늘었다",
      narration: "며칠 동안 아무 이상이 보이지 않는 사이 비용이 계속 늘었다. 이름을 외우는 것만으로는 막지 못한다.",
      mentions: ["비용", "계속 늘"],
    },
  ],
};

// ── 2. black-box ────────────────────────────────────────────
const ONE: ShortNode = { id: "one", label: "Azure 자원", role: "하나", x: 80, y: R[0], tone: "accent" };
const PLACE = N("place", "위치", "리전·가용 영역", 0, 1);
const TREE = N("tree", "계층", "그룹·구독", 1, 1);
const GUARD = N("guard", "접근과 규칙", "역할·Policy", 0, 2, "store");
const SEE = N("see", "배포 뒤 확인", "비용·상태·성능", 1, 2);

export const AZ900_BOUNDS_SHORT: ShortExplainerSpec = {
  id: "az900-bounds",
  tag: "2절 · 틀",
  question: "자원을 둘러싼 것은?",
  scenes: [
    {
      label: "위치",
      title: "자원은 어딘가에 놓인다",
      subtitle: "리전과 가용 영역",
      diagram: { nodes: [ONE, PLACE], highlight: ["place"] },
      takeaway: "**Azure 자원**의 **위치**는 리전·가용 영역이다",
      narration: "Azure 자원 하나는 먼저 위치를 갖는다. 리전·가용 영역이 그 자리다.",
      mentions: ["Azure 자원", "위치", "리전·가용 영역"],
    },
    {
      label: "계층",
      title: "관리는 겹친 묶음 안에서 한다",
      subtitle: "리소스 그룹·구독·관리 그룹",
      diagram: { nodes: [ONE, PLACE, TREE], highlight: ["tree"] },
      takeaway: "**계층**은 리소스 그룹·구독·관리 그룹이다",
      narration: "위치와 별개로 계층이 있다. 리소스 그룹, 구독, 관리 그룹 안에서 자원을 관리한다.",
      mentions: ["계층", "구독"],
    },
    {
      label: "규칙",
      title: "누가 손대고 무엇이 허용되나",
      subtitle: "신원·역할과 Policy",
      diagram: { nodes: [ONE, PLACE, TREE, GUARD], highlight: ["guard"] },
      takeaway: "**접근과 규칙**은 역할, Policy, 잠금, 태그가 돕는다",
      narration: "접근과 규칙은 따로 정한다. 신원과 역할이 접근을 정하고 Policy와 잠금, 태그가 운영 규칙을 돕는다.",
      mentions: ["접근과 규칙", "Policy"],
    },
    {
      label: "확인",
      title: "배포한 뒤에도 계속 본다",
      subtitle: "권고·사건·지표는 다른 질문",
      diagram: { nodes: [ONE, PLACE, TREE, GUARD, SEE], highlight: ["see"] },
      takeaway: "**배포 뒤 확인**은 비용·상태·성능을 본다",
      narration: "배포 뒤 확인이 남는다. Advisor의 권고, Service Health의 공급자 사건, Monitor의 지표와 로그는 답하는 질문이 다르다.",
      mentions: ["배포 뒤 확인"],
    },
  ],
};

// ── 3. case ─────────────────────────────────────────────────
const DT = N("dt", "개발팀", "자원 10개", 0, 0, "accent");
const OT = N("ot", "운영팀", "자원 10개", 1, 0, "accent");
const DG = N("dg", "dev 그룹", "리소스 그룹", 0, 1);
const PG = N("pg", "prod 그룹", "리소스 그룹", 1, 1);
const BUDGET = WIDE("budget", "월 예산 100만원", "team·environment 태그", 2, "store");
const ROLE = N("role", "역할 할당", "권한", 0, 3);
const LOCK = N("lock", "Policy·잠금", "규칙·삭제 보호", 1, 3);
const TEAMS = [E("dt", "dg"), E("ot", "pg")];

export const AZ900_CASE_SHORT: ShortExplainerSpec = {
  id: "az900-case",
  tag: "3절 · 작은 사례",
  question: "두 팀을 어떻게 나눌까?",
  scenes: [
    {
      label: "두 팀",
      title: "팀마다 자원이 10개다",
      subtitle: "모두 20개",
      diagram: { nodes: [DT, OT, { ...BUDGET, role: "두 팀 합계" }], highlight: ["dt", "ot"] },
      takeaway: "**개발팀**과 **운영팀**의 자원은 모두 20개다",
      narration: "개발팀과 운영팀이 각각 자원 10개를 쓴다고 가정한다. 합치면 20개다.",
      mentions: ["개발팀", "운영팀", "자원 10개"],
    },
    {
      label: "묶기",
      title: "팀별 리소스 그룹에 넣는다",
      subtitle: "dev와 prod",
      diagram: { nodes: [DT, OT, DG, PG, { ...BUDGET, role: "두 팀 합계" }], edges: TEAMS, highlight: ["dg", "pg"] },
      takeaway: "**dev 그룹**과 **prod 그룹**으로 가른다",
      narration: "두 팀을 별도 리소스 그룹으로 묶는다. 개발은 dev 그룹, 운영은 prod 그룹이다.",
      mentions: ["dev 그룹", "prod 그룹", "리소스 그룹"],
    },
    {
      label: "예산",
      title: "태그를 붙여 팀별 비용을 본다",
      subtitle: "전체 월 100만원",
      diagram: { nodes: [DT, OT, DG, PG, BUDGET], edges: TEAMS, highlight: ["budget"] },
      takeaway: "**월 예산 100만원**은 태그·예산·경보로 추적한다",
      narration: "전체 월 예산 100만원이다. team·environment 태그를 붙이면 비용을 팀별로 볼 수 있다.",
      mentions: ["월 예산 100만원", "team·environment 태그"],
    },
    {
      label: "장치",
      title: "태그만으로 접근은 막히지 않는다",
      subtitle: "권한과 규칙은 따로",
      diagram: { nodes: [DT, OT, DG, PG, BUDGET, ROLE, LOCK], edges: TEAMS, highlight: ["role", "lock"] },
      takeaway: "권한은 **역할 할당**, 규칙과 보호는 **Policy·잠금**",
      narration: "태그는 접근을 막지 않는다. 권한은 역할 할당이 정하고, Policy·잠금이 구성 규칙과 삭제 보호를 맡는다.",
      mentions: ["역할 할당", "Policy·잠금", "삭제 보호"],
    },
  ],
};

// ── 5. need ─────────────────────────────────────────────────
const Q1 = N("q1", "고칠 점?", "비용·보안 등", 0, 0, "muted");
const ADV = N("adv", "Advisor", "권고", 1, 0, "accent");
const Q2 = N("q2", "규칙 위반?", "평가·차단", 0, 1, "muted");
const POL = N("pol", "Policy", "평가·거부·수정", 1, 1, "accent");
const Q3 = N("q3", "지우는 실수?", "삭제·변경", 0, 2, "muted");
const LCK = N("lck", "Resource Lock", "보호", 1, 2, "accent");
const SH = N("sh", "Service Health", "Azure의 문제", 0, 3, "store");
const MON = N("mon", "Azure Monitor", "내 자원 지표", 1, 3, "store");

export const AZ900_TOOLS_SHORT: ShortExplainerSpec = {
  id: "az900-tools",
  tag: "5절 · 관리 도구",
  question: "어느 도구가 답할까?",
  scenes: [
    {
      label: "권고",
      title: "고칠 점을 알려 주는 도구",
      subtitle: "막지는 않는다",
      diagram: { nodes: [Q1, ADV, Q2, Q3], edges: [E("q1", "adv")], highlight: ["adv"] },
      takeaway: "**Advisor**는 개선점을 **권고**한다",
      narration: "Advisor는 비용·보안·안정성·성능 등을 살펴 개선점을 알려 주는 권고 도구다.",
      mentions: ["Advisor", "권고"],
    },
    {
      label: "강제",
      title: "규칙을 따르는지 평가하는 도구",
      subtitle: "설정에 따라 막고 고친다",
      diagram: { nodes: [Q1, ADV, Q2, POL, Q3], edges: [E("q1", "adv"), E("q2", "pol")], highlight: ["pol"] },
      takeaway: "**Policy**는 평가하고 설정에 따라 막거나 고친다",
      narration: "Policy는 자원이 규칙을 따르는지 평가한다. 설정에 따라 막고 고칠 수도 있다.",
      mentions: ["Policy", "평가"],
    },
    {
      label: "보호",
      title: "실수로 지우지 못하게 하는 장치",
      subtitle: "삭제와 변경",
      diagram: { nodes: [Q1, ADV, Q2, POL, Q3, LCK], edges: [E("q1", "adv"), E("q2", "pol"), E("q3", "lck")], highlight: ["lck"] },
      takeaway: "**Resource Lock**은 우발적 삭제·변경을 막는다",
      narration: "Resource Lock은 우발적 삭제나 변경을 막는 보호 장치다.",
      mentions: ["Resource Lock", "삭제"],
    },
    {
      label: "공급자",
      title: "Azure 서비스의 문제를 알리는 곳",
      subtitle: "계획된 유지 관리도",
      diagram: { nodes: [Q1, ADV, Q2, POL, Q3, LCK, SH], edges: [E("q1", "adv"), E("q2", "pol"), E("q3", "lck")], highlight: ["sh"] },
      takeaway: "**Service Health**는 Azure 서비스·리전의 문제다",
      narration: "Service Health는 Azure 서비스·리전의 문제와 계획된 유지 관리를 다룬다.",
      mentions: ["Service Health"],
    },
    {
      label: "내 자원",
      title: "내 자원의 지표와 로그를 보는 곳",
      subtitle: "‘상태’를 섞지 않는다",
      diagram: { nodes: [Q1, ADV, Q2, POL, Q3, LCK, SH, MON], edges: [E("q1", "adv"), E("q2", "pol"), E("q3", "lck")], highlight: ["mon"] },
      takeaway: "**Azure Monitor**는 내 자원의 지표·로그·경보다",
      narration: "Azure Monitor는 내 자원의 지표·로그·경보를 다룬다. Service Health와 답하는 질문이 다르다.",
      mentions: ["Azure Monitor", "Service Health"],
    },
  ],
};

// ── 6. names ────────────────────────────────────────────────
const D1 = WIDE("d1", "클라우드 개념", "25~30%", 0, "accent");
const D2 = WIDE("d2", "아키텍처와 서비스", "35~40%", 1, "accent");
const D3 = WIDE("d3", "관리와 거버넌스", "30~35%", 2, "accent");
const RUN = N("run", "실행·망·저장", "VM·VNet·Blob", 0, 3, "store");
const ID = N("who", "신원·권한", "Entra·RBAC", 1, 3, "store");

export const AZ900_NAMES_SHORT: ShortExplainerSpec = {
  id: "az900-names",
  tag: "6절 · 공식 영역",
  question: "세 영역의 비중은?",
  scenes: [
    {
      label: "개념",
      title: "첫 영역은 클라우드 개념이다",
      subtitle: "25~30%",
      diagram: { nodes: [D1, { ...D2, tone: "muted" }, { ...D3, tone: "muted" }], highlight: ["d1"] },
      takeaway: "**클라우드 개념**은 25~30%다",
      narration: "공식 영역 가운데 클라우드 개념의 비중은 25~30%다.",
      mentions: ["클라우드 개념", "25~30%"],
    },
    {
      label: "구조",
      title: "가장 큰 영역은 구조와 서비스다",
      subtitle: "35~40%",
      diagram: { nodes: [D1, D2, { ...D3, tone: "muted" }], highlight: ["d2"] },
      takeaway: "**아키텍처와 서비스**는 35~40%다",
      narration: "Azure 아키텍처와 서비스는 35~40%를 차지한다.",
      mentions: ["아키텍처와 서비스", "35~40%"],
    },
    {
      label: "관리",
      title: "관리 영역도 3분의 1 안팎이다",
      subtitle: "30~35%",
      diagram: { nodes: [D1, D2, D3], highlight: ["d3"] },
      takeaway: "**관리와 거버넌스**는 30~35%라 버릴 수 없다",
      narration: "Azure 관리와 거버넌스는 30~35%다. 어느 영역도 4분의 1보다 작지 않다.",
      mentions: ["관리와 거버넌스", "30~35%"],
    },
    {
      label: "서비스",
      title: "대표 서비스는 역할로 묶는다",
      subtitle: "이름은 역할 다음에",
      diagram: { nodes: [D1, D2, D3, RUN, ID], highlight: ["run", "who"] },
      takeaway: "**실행·망·저장**과 **신원·권한**처럼 묶어 외운다",
      narration: "실행·망·저장에는 VM, VNet, Blob 같은 이름을, 신원·권한에는 Entra ID와 RBAC를 붙인다.",
      mentions: ["실행·망·저장", "신원·권한"],
    },
  ],
};

// ── 7. mechanism ────────────────────────────────────────────
const VERB = N("verb", "문제 동사", "배포를 막는다", 0, 0, "accent");
const SCOPE = N("scope", "적용 범위", "여러 구독", 1, 0, "accent");
const ANSWER = WIDE("answer", "Azure Policy", "관리 그룹에 적용", 1, "store");
const PICKS = WIDE("answer", "후보 네 개", "Policy·Advisor·Lock·RBAC", 1, "muted");
const NADV = N("nadv", "Advisor", "권고라 탈락", 0, 2, "muted");
const NLOCK = N("nlock", "Lock", "삭제·변경 보호", 1, 2, "muted");
const NRBAC = N("nrbac", "RBAC", "누가 무엇을", 0, 3, "muted");

export const AZ900_SOLVE_SHORT: ShortExplainerSpec = {
  id: "az900-solve",
  tag: "7절 · 판단",
  question: "보기를 어떻게 좁힐까?",
  scenes: [
    {
      label: "동사",
      title: "먼저 문제의 동사를 본다",
      subtitle: "제품명보다 앞",
      diagram: { nodes: [VERB, PICKS], highlight: ["verb"] },
      takeaway: "**문제 동사**는 ‘**배포를 막는다**’다",
      narration: "문제 동사는 ‘배포를 막는다’다.",
      mentions: ["문제 동사", "배포를 막는다"],
    },
    {
      label: "범위",
      title: "다음에 적용 범위를 본다",
      subtitle: "몇 곳에 영향을 주나",
      diagram: { nodes: [VERB, SCOPE, PICKS], highlight: ["scope"] },
      takeaway: "**적용 범위**는 **여러 구독**이다",
      narration: "적용 범위는 여러 구독이다. 상위에서 구성 규칙을 걸 도구가 필요하다.",
      mentions: ["적용 범위", "여러 구독"],
    },
    {
      label: "남기기",
      title: "규칙을 상위 범위에 거는 도구",
      subtitle: "남는 답",
      diagram: { nodes: [VERB, SCOPE, ANSWER], highlight: ["answer"] },
      takeaway: "답은 **관리 그룹에 적용**하는 **Azure Policy**다",
      narration: "비용 권고나 삭제 보호가 아니므로 관리 그룹에 적용할 수 있는 Azure Policy를 남긴다.",
      mentions: ["Azure Policy", "관리 그룹에 적용"],
    },
    {
      label: "탈락",
      title: "남지 않는 보기의 이유를 적는다",
      subtitle: "권고와 보호",
      diagram: { nodes: [VERB, SCOPE, ANSWER, NADV, NLOCK], highlight: ["nadv", "nlock"] },
      takeaway: "**Advisor**는 권고, **Lock**은 삭제·변경 보호다",
      narration: "Advisor는 권고라서, Lock은 삭제·변경 보호라서 이 문제의 답이 아니다.",
      mentions: ["Advisor", "Lock", "삭제·변경 보호"],
    },
    {
      label: "권한",
      title: "권한 도구도 질문이 다르다",
      subtitle: "RBAC",
      diagram: { nodes: [VERB, SCOPE, ANSWER, NADV, NLOCK, NRBAC], highlight: ["nrbac"] },
      takeaway: "**RBAC**는 **누가 무엇을** 할지 정한다",
      narration: "RBAC는 누가 무엇을 할지 정하는 도구라 배포 규칙의 답에서 빠진다.",
      mentions: ["RBAC", "누가 무엇을"],
    },
  ],
};

// ── 8. source ───────────────────────────────────────────────
const GUIDE = WIDE("guide", "공식 가이드", "2026년 7월 기준", 0, "accent");
const LIST = WIDE("list", "나열한 항목", "책임·계층·관측 등", 1);
const EN = N("en", "영문 시험", "먼저 바뀜", 0, 2, "store");
const KO = N("ko", "번역판", "약 8주 뒤", 1, 2);
const DIFF = WIDE("diff", "변경표", "영어 최신 가이드", 3, "warn");

export const AZ900_GUIDE_SHORT: ShortExplainerSpec = {
  id: "az900-guide",
  tag: "8절 · 근거",
  question: "범위는 어디서 볼까?",
  scenes: [
    {
      label: "가이드",
      title: "공식 가이드의 날짜부터 본다",
      subtitle: "2026년 7월",
      diagram: { nodes: [GUIDE, { ...LIST, tone: "muted" }], highlight: ["guide"] },
      takeaway: "**공식 가이드**는 **2026년 7월 기준**이다",
      narration: "Microsoft의 공식 가이드는 2026년 7월 기준 범위를 밝힌다.",
      mentions: ["공식 가이드", "2026년 7월 기준"],
    },
    {
      label: "항목",
      title: "영역 안의 항목을 구체적으로 적는다",
      subtitle: "학습표에 맞춘다",
      diagram: { nodes: [GUIDE, LIST], edges: [E("guide", "list")], highlight: ["list"] },
      takeaway: "**나열한 항목**에 학습표를 맞춘다",
      narration: "나열한 항목은 공유 책임, 클라우드 모델, 자원 계층, 실행·망·저장·신원, 비용과 관측이다.",
      mentions: ["나열한 항목"],
    },
    {
      label: "번역",
      title: "영문이 먼저 바뀐다",
      subtitle: "번역판은 늦을 수 있다",
      diagram: { nodes: [GUIDE, LIST, EN, KO], edges: [E("guide", "list"), E("en", "ko")], highlight: ["en", "ko"] },
      takeaway: "**번역판**은 **약 8주 뒤** 갱신될 수 있다",
      narration: "영문 시험이 먼저 바뀌고 번역판은 약 8주 뒤 갱신될 수 있다고 안내한다.",
      mentions: ["영문 시험", "번역판", "약 8주 뒤"],
    },
    {
      label: "변경표",
      title: "한국어 응시자도 영어 변경표를 본다",
      subtitle: "접수 전에",
      diagram: { nodes: [GUIDE, LIST, EN, KO, DIFF], edges: [E("guide", "list"), E("en", "ko")], highlight: ["diff"] },
      takeaway: "**영어 최신 가이드**의 **변경표**를 확인한다",
      narration: "한국어로 응시할 때도 영어 최신 가이드의 변경표를 확인한다.",
      mentions: ["영어 최신 가이드", "변경표"],
    },
  ],
};

// ── 9. comparison ───────────────────────────────────────────
const RG = N("rg", "리소스 그룹", "수명과 관리", 0, 0);
const SB = N("sb", "구독", "청구·할당량", 1, 0);
const MG = N("mg", "관리 그룹", "거버넌스", 0, 1);
const SZ = N("sz", "Set ≠ Zone", "Availability", 1, 1, "warn");
const PUB = N("pub", "Public", "인터넷 주소", 0, 2, "accent");
const PRI = N("pri", "Private", "VNet 사설 주소", 1, 2, "accent");
const VPN = N("vpn", "VPN Gateway", "암호화 터널", 0, 3, "store");
const ER = N("er", "ExpressRoute", "통신사 사설선", 1, 3, "store");

export const AZ900_COMPARE_SHORT: ShortExplainerSpec = {
  id: "az900-compare",
  tag: "9절 · 비교",
  question: "헷갈리는 쌍은?",
  scenes: [
    {
      label: "묶음",
      title: "리소스 그룹과 구독은 경계가 다르다",
      subtitle: "수명과 청구",
      diagram: { nodes: [RG, SB, { ...MG, tone: "muted" }], highlight: ["rg", "sb"] },
      takeaway: "**리소스 그룹**은 수명, **구독**은 청구의 경계다",
      narration: "리소스 그룹은 자원의 수명과 관리를 묶고, 구독은 청구·할당량·권한 범위의 큰 경계다.",
      mentions: ["리소스 그룹", "구독"],
    },
    {
      label: "상위",
      title: "여러 구독을 묶는 계층과 헷갈리는 두 이름",
      subtitle: "거버넌스와 가용성",
      diagram: { nodes: [RG, SB, MG, SZ], highlight: ["mg", "sz"] },
      takeaway: "**관리 그룹**은 여러 구독을 묶고, **Set ≠ Zone**이다",
      narration: "관리 그룹은 여러 구독에 거버넌스를 적용한다. Availability Set과 Availability Zone은 같은 말이 아니다.",
      mentions: ["관리 그룹", "Availability"],
    },
    {
      label: "끝점",
      title: "서비스에 닿는 주소가 다르다",
      subtitle: "공개와 사설",
      diagram: { nodes: [RG, SB, MG, SZ, PUB, PRI], highlight: ["pub", "pri"] },
      takeaway: "**Public**은 인터넷, **Private**는 VNet 안 주소다",
      narration: "Public Endpoint는 인터넷 주소에서 닿게 하고, Private Endpoint는 VNet 안에 사설 주소를 만든다.",
      mentions: ["Public", "Private", "인터넷 주소"],
    },
    {
      label: "망 연결",
      title: "다른 망을 잇는 길도 다르다",
      subtitle: "터널과 사설 연결",
      diagram: { nodes: [RG, SB, MG, SZ, PUB, PRI, VPN, ER], highlight: ["vpn", "er"] },
      takeaway: "**VPN Gateway**는 터널, **ExpressRoute**는 사설선",
      narration: "VPN Gateway는 공용 인터넷 위의 암호화 터널이고, ExpressRoute는 공용 인터넷을 거치지 않는 연결이다.",
      mentions: ["VPN Gateway", "ExpressRoute"],
    },
  ],
};

// ── 10. limits ──────────────────────────────────────────────
const C900 = N("c900", "AZ-900", "설명 능력", 0, 0);
const BUILD = N("build", "직접 구성", "Bicep·CLI", 1, 0, "accent");
const RECORD = N("record", "삭제·복구", "기록 남김", 1, 1, "store");
const C104 = N("c104", "AZ-104", "관리자 직무", 0, 1, "accent");
const C305 = N("c305", "AZ-305", "설계자 경로", 0, 2);

export const AZ900_NEXT_SHORT: ShortExplainerSpec = {
  id: "az900-next",
  tag: "10절 · 다음 단계",
  question: "합격 다음은?",
  scenes: [
    {
      label: "기초",
      title: "AZ-900은 설명 능력을 본다",
      subtitle: "운영 증거는 아니다",
      diagram: { nodes: [C900, C104, C305], highlight: ["c900"] },
      takeaway: "**AZ-900**만으로 운영 역량을 증명하긴 어렵다",
      narration: "AZ-900은 설명 능력을 확인하는 기초 시험이다. 포털을 한 번 눌러 본 경험으로는 부족하다.",
      mentions: ["AZ-900", "설명 능력"],
    },
    {
      label: "구성",
      title: "작은 환경을 코드로 만든다",
      subtitle: "망·신원·저장·경보",
      diagram: { nodes: [C900, BUILD, C104, C305], edges: [E("c900", "build")], highlight: ["build"] },
      takeaway: "**직접 구성**은 **Bicep·CLI**로 남긴다",
      narration: "가상망, 사설 서브넷, 관리 ID, 저장소, 경보를 Bicep·CLI로 직접 구성한다.",
      mentions: ["직접 구성", "Bicep·CLI"],
    },
    {
      label: "기록",
      title: "지우고 되살린 것까지 적는다",
      subtitle: "실습 기록",
      diagram: { nodes: [C900, BUILD, RECORD, C104, C305], edges: [E("c900", "build"), E("build", "record")], highlight: ["record"] },
      takeaway: "**삭제·복구** 기록이 증거가 된다",
      narration: "만든 것에서 끝내지 않고 삭제·복구를 기록한다.",
      mentions: ["삭제·복구"],
    },
    {
      label: "운영",
      title: "관리자라면 AZ-104로 간다",
      subtitle: "다음 글",
      diagram: { nodes: [C900, BUILD, RECORD, C104], edges: [E("c900", "build"), E("build", "record"), E("c900", "c104")], highlight: ["c104"] },
      takeaway: "**관리자 직무**라면 **AZ-104**로 이어 간다",
      narration: "관리자 직무라면 다음 글의 AZ-104로 이어 간다.",
      mentions: ["AZ-104", "관리자 직무"],
    },
    {
      label: "설계",
      title: "설계자도 구성 능력이 바탕이다",
      subtitle: "AZ-305",
      diagram: { nodes: [C900, BUILD, RECORD, C104, C305], edges: [E("c900", "build"), E("build", "record"), E("c900", "c104"), E("c104", "c305")], highlight: ["c305"] },
      takeaway: "**AZ-305**의 바탕은 **AZ-104** 수준의 구성 능력",
      narration: "설계자가 목표여도 AZ-104 수준의 실제 구성 능력이 AZ-305와 전문가 경로의 바탕이다.",
      mentions: ["AZ-104", "AZ-305"],
    },
  ],
};
