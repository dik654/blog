/**
 * 절 머리 그림: cloud/azure-architect-devops-paths.
 * 1절(overview)은 TwoRegionsOneDeployViz, 6절(names)은 ExpertPrereqMapViz가 맡고, 3절은 이 파일의 AP_CASE 뒤에 CanaryStepViz가 10% 배포를 자세히 그린다.
 * 주인공 "변경 하나"(req)는 장 흐름 그림·글 머리 큰 그림과 같은 자리(C0·R0)에 둔다. 숫자는 모두 본문 값이다.
 */
import type { ShortExplainerSpec, ShortNode, ShortScene } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const SLOTS = {
  a: [C[1], R[0]],
  b: [C[0], R[1]],
  c: [C[1], R[1]],
  d: [C[0], R[2]],
  e: [C[1], R[2]],
} as const;
type Slot = keyof typeof SLOTS;
type Box = readonly [slot: Slot, id: string, label: string, role: string, tone?: ShortNode["tone"]];
type Link = readonly [from: string, to: string];

function scene(
  label: string,
  title: string,
  subtitle: string,
  reqRole: string,
  boxes: readonly Box[],
  links: readonly Link[],
  takeaway: string,
  narration: string,
  mentions: readonly string[],
): ShortScene {
  const nodes: ShortNode[] = [{ id: "req", label: "변경 하나", role: reqRole, x: C[0], y: R[0], tone: "accent" }];
  for (const [slot, id, name, role, tone] of boxes) nodes.push({ id, label: name, role, x: SLOTS[slot][0], y: SLOTS[slot][1], tone: tone ?? "base" });
  const edges = links.map(([from, to]) => ({ from, to }));
  const last = edges[edges.length - 1];
  return {
    label,
    title,
    subtitle,
    diagram: { nodes, edges, pulses: [{ ...last, kind: "request" }], highlight: [last.to] },
    takeaway,
    narration,
    mentions,
  };
}

// 2절 black-box
const DESIGN: Box = ["b", "design", "설계", "무엇을 만들지"];
const FLOW: Box = ["c", "flow", "DevOps", "어떻게 흐를지"];
const BUILD: Box = ["d", "build", "구조 선택", "신원·저장·인프라"];
const PIPE: Box = ["e", "pipe", "전달 연결", "소스·빌드·관측"];
const SPREAD: Box = ["a", "spread", "실패 확산", "잘못된 구조", "warn"];

export const AP_ROLES: ShortExplainerSpec = {
  id: "cl-ap-roles",
  tag: "두 역할",
  question: "누가 무엇을 정하나?",
  scenes: [
    scene("두 결정", "같은 변경을 두 사람이 다르게 본다", "설계와 DevOps", "사업 요구", [DESIGN, FLOW], [["req", "design"], ["req", "flow"]], "**설계**는 만들 것을, **DevOps**는 흐름을 정한다", "변경 하나를 두고 설계는 무엇을 만들지 정하고, DevOps는 그 변경이 어떻게 흐를지 정한다.", ["변경 하나", "설계", "DevOps"]),
    scene("하는 일", "설계는 구조를 고르고 DevOps는 전달을 잇는다", "각자의 재료", "사업 요구", [DESIGN, FLOW, BUILD, PIPE], [["req", "design"], ["req", "flow"], ["design", "build"], ["flow", "pipe"]], "**구조 선택**과 **전달 연결**이 각자의 일이다", "설계의 구조 선택은 신원·저장·인프라를 고르는 일이고, DevOps의 전달 연결은 소스·빌드·관측을 잇는 일이다.", ["구조 선택", "전달 연결"]),
    scene("확산", "빠른 전달은 나쁜 구조도 빠르게 퍼뜨린다", "한쪽만 좋으면 생기는 일", "배포", [DESIGN, FLOW, BUILD, PIPE, SPREAD], [["req", "design"], ["req", "flow"], ["design", "build"], ["flow", "pipe"], ["req", "spread"]], "한쪽만 좋아서는 **실패 확산**을 못 막는다", "설계가 좋아도 변경 경로가 불안하면 장애가 나고, 파이프라인이 빨라도 잘못된 구조를 자동화하면 실패 확산이 빨라진다.", ["실패 확산"]),
  ],
};

// 3절 case
const ORDER: Box = ["a", "order", "주문 서비스", "하루 20회"];
const RTO: Box = ["b", "rto", "30분 복구", "지역 장애 뒤"];
const SHARE: Box = ["c", "share", "10% 먼저", "5분 관찰"];
const DATA: Box = ["d", "data", "설계 판단", "복제·전환"];
const SHIP: Box = ["e", "ship", "전달 판단", "중단·추적"];

export const AP_CASE: ShortExplainerSpec = {
  id: "cl-ap-case",
  tag: "주문 서비스",
  question: "두 목표는 누가 맡나?",
  scenes: [
    scene("두 목표", "30분 복구와 하루 20회 배포를 함께 둔다", "(가정) 주문 서비스", "새 버전", [ORDER, RTO], [["req", "order"], ["order", "rto"]], "**주문 서비스**에는 **30분 복구**가 걸려 있다", "(가정) 주문 서비스는 하루 20회 배포하면서 지역 장애 뒤 30분 복구를 지켜야 한다.", ["주문 서비스", "30분 복구"]),
    scene("첫 노출", "새 버전은 10%에서 5분을 먼저 본다", "넓히기 전에", "새 버전", [ORDER, RTO, SHARE], [["req", "order"], ["order", "rto"], ["order", "share"]], "**10% 먼저** 보내고 5분 뒤에 넓힌다", "새 버전은 10% 먼저 받는다. 5분 관찰에서 오류율을 본 뒤 전체로 넓힌다.", ["10% 먼저", "5분 관찰"]),
    scene("설계 몫", "30분 복구를 맞추는 일은 설계 판단이다", "데이터와 네트워크", "새 버전", [ORDER, RTO, SHARE, DATA], [["req", "order"], ["order", "rto"], ["order", "share"], ["rto", "data"]], "복제와 전환은 **설계 판단**이다", "30분 복구를 맞출 데이터 복제와 네트워크 전환은 설계 판단이다.", ["설계 판단", "30분 복구"]),
    scene("전달 몫", "10% 배포와 자동 중단은 전달 판단이다", "같은 지표에서 만난다", "새 버전", [ORDER, RTO, SHARE, DATA, SHIP], [["req", "order"], ["order", "rto"], ["order", "share"], ["rto", "data"], ["share", "ship"]], "자동 중단과 추적은 **전달 판단**이다", "10% 먼저 내보내고 자동 중단하는 일과 산출물 추적은 전달 판단이다. 두 판단은 같은 지표와 운영 절차에서 만난다.", ["전달 판단", "10% 먼저"]),
  ],
};

// 4절 picture
const NOW: Box = ["a", "now", "지금 경험", "입구를 정함"];
const A305: Box = ["b", "a305", "AZ-305", "설계 경로"];
const A400: Box = ["c", "a400", "AZ-400", "전달 경로"];
const ADM: Box = ["d", "adm", "관리 경험", "관리자 자격"];
const DEV: Box = ["e", "dev", "관리·개발", "GitHub·DevOps"];

export const AP_ENTRY: ShortExplainerSpec = {
  id: "cl-ap-entry",
  tag: "선행 경험",
  question: "어디서 시작하나?",
  scenes: [
    scene("입구", "지금 가진 경험이 시험의 입구를 정한다", "두 시험", "상위 시험", [NOW, A305, A400], [["now", "a305"], ["now", "a400"]], "**지금 경험**에 따라 AZ-305와 AZ-400이 갈린다", "변경 하나를 맡기 전에 지금 경험을 본다. 설계라면 AZ-305, 전달이라면 AZ-400이다.", ["지금 경험", "AZ-305", "AZ-400"]),
    scene("305 전제", "AZ-305는 관리 경험을 전제로 한다", "관리자 자격도 필요", "상위 시험", [NOW, A305, A400, ADM], [["now", "a305"], ["now", "a400"], ["adm", "a305"]], "Expert에는 **관리자 자격**도 필요하다", "AZ-305는 네트워크·신원·보안과 Azure 관리 경험을 전제로 한다. Expert 자격에는 Azure Administrator Associate, 곧 관리자 자격도 필요하다.", ["AZ-305", "관리 경험", "관리자 자격"]),
    scene("400 전제", "AZ-400은 한쪽이 강하고 다른 쪽도 알아야 한다", "YAML만으로는 부족", "상위 시험", [NOW, A305, A400, ADM, DEV], [["now", "a305"], ["now", "a400"], ["adm", "a305"], ["dev", "a400"]], "AZ-400은 **관리·개발** 양쪽을 본다", "AZ-400은 관리·개발 중 한쪽의 강한 경험과 다른 쪽의 이해, GitHub와 Azure DevOps 사용 경험을 요구한다.", ["AZ-400", "관리·개발"]),
  ],
};

// 5절 need
const COPY: Box = ["b", "copy", "지역 복제", "복구가 빨라짐"];
const GATE: Box = ["c", "gate", "승인 늘림", "위험이 줄어듦"];
const COST: Box = ["d", "cost", "관리 증가", "비용·주권", "warn"];
const LEAD: Box = ["e", "lead", "리드 타임", "길어짐", "warn"];
const AUTO: Box = ["a", "auto", "앞선 통제", "시험·작은 배포"];

export const AP_TRADE: ShortExplainerSpec = {
  id: "cl-ap-trade",
  tag: "교환 관계",
  question: "얻는 만큼 뭘 내주나?",
  scenes: [
    scene("복제", "복제를 늘리면 빨라지고 관리할 것도 는다", "설계 쪽 교환", "선택", [COPY, COST], [["req", "copy"], ["copy", "cost"]], "**지역 복제**의 대가는 **관리 증가**다", "지역 복제를 늘리면 복구는 빨라질 수 있지만 비용·데이터 주권·일관성의 관리 증가가 따라온다.", ["지역 복제", "관리 증가"]),
    scene("승인", "승인을 늘리면 안전해지고 느려진다", "전달 쪽 교환", "선택", [COPY, COST, GATE, LEAD], [["req", "copy"], ["copy", "cost"], ["req", "gate"], ["gate", "lead"]], "**승인 늘림**은 **리드 타임**을 늘린다", "파이프라인의 승인 늘림은 위험을 줄일 수 있지만 리드 타임이 길어진다. 중앙 정책을 강하게 거는 일도 배포 속도와 예외 비용에 영향을 준다.", ["승인 늘림", "리드 타임"]),
    scene("당기기", "자동 시험과 작은 배포로 통제를 앞당긴다", "위험도에 맞춘 승인", "선택", [COPY, COST, GATE, LEAD, AUTO], [["req", "copy"], ["copy", "cost"], ["req", "gate"], ["gate", "lead"], ["req", "auto"]], "**앞선 통제**를 두고 승인은 위험에 맞춘다", "자동 시험·작은 배포·관측을 앞선 통제로 두고, 승인 범위는 위험도에 따라 다르게 둔다.", ["앞선 통제", "작은 배포"]),
  ],
};

// 7절 mechanism
const POST: Box = ["a", "post", "목표 공고", "동사를 센다"];
const P305: Box = ["b", "p305", "AZ-305 점수", "design"];
const P400: Box = ["c", "p400", "AZ-400 점수", "pipeline"];
const LACK: Box = ["d", "lack", "남은 격차", "선행 조건"];
const DEMO: Box = ["e", "demo", "대표 실습", "복구·배포·관측"];

export const AP_PICK: ShortExplainerSpec = {
  id: "cl-ap-pick",
  tag: "경로 선택",
  question: "공고에서 어떻게 고르나?",
  scenes: [
    scene("동사", "공고의 책임 동사를 두 무리로 센다", "설계와 전달", "맡을 책임", [POST, P305, P400], [["post", "p305"], ["post", "p400"]], "**목표 공고**의 동사가 점수를 가른다", "목표 공고에 recommend·design이 거듭 나오면 AZ-305 점수를, pipeline·release가 자주 보이면 AZ-400 점수를 올린다.", ["목표 공고", "AZ-305 점수", "AZ-400 점수"]),
    scene("격차", "선행 경험과 자격을 빼고 모자란 것을 본다", "설계면 AZ-104부터", "맡을 책임", [POST, P305, P400, LACK], [["post", "p305"], ["post", "p400"], ["p305", "lack"]], "**남은 격차**를 먼저 메운다", "선행 조건을 빼면 남은 격차가 보인다. 설계 경로라면 AZ-104 실습과 자격을 먼저 마친다.", ["남은 격차", "선행 조건"]),
    scene("실습", "작은 앱 하나를 실제로 배포해 본다", "폐지 시험은 제외", "맡을 책임", [POST, P305, P400, LACK, DEMO], [["post", "p305"], ["post", "p400"], ["p305", "lack"], ["lack", "demo"]], "**대표 실습**에 복구·배포·관측을 함께 넣는다", "DevOps 경로라면 작은 애플리케이션을 파이프라인으로 배포한다. 대표 실습에는 복구·단계 배포·관측을 함께 넣고, 폐지된 AZ-204는 후보에서 뺀다.", ["대표 실습"]),
  ],
};

// 8절 source
const EXAM: Box = ["a", "exam", "AZ-305", "영역 네 개"];
const ID: Box = ["c", "idg", "신원·관측", "25~30%"];
const DATA305: Box = ["b", "data", "데이터 저장", "20~25%"];
const BC: Box = ["d", "bc", "연속성", "15~20%"];
const INFRA: Box = ["e", "infra", "인프라", "30~35%"];

export const AP_SHARE305: ShortExplainerSpec = {
  id: "cl-ap-share-arch",
  tag: "공식 비중",
  question: "305는 어디가 크나?",
  scenes: [
    scene("앞 둘", "신원·관측과 데이터 저장의 비중", "2026년 4월 기준", "설계 사례", [EXAM, ID, DATA305], [["exam", "idg"], ["idg", "data"]], "**신원·관측** 25~30%, **데이터 저장** 20~25%", "AZ-305는 신원·거버넌스를 묶은 신원·관측 영역이 25~30%, 데이터 저장이 20~25%다.", ["AZ-305", "신원·관측", "데이터 저장"]),
    scene("연속성", "비즈니스 연속성은 15~20%다", "복구 목표를 숫자로", "설계 사례", [EXAM, ID, DATA305, BC], [["exam", "idg"], ["idg", "data"], ["data", "bc"]], "**연속성** 설계에는 복구 목표를 숫자로 넣는다", "비즈니스 연속성 영역은 15~20%다. 연속성 설계 기록에는 복구 목표를 숫자로 적는다.", ["연속성", "15~20%"]),
    scene("인프라", "가장 큰 영역은 인프라 30~35%다", "컴퓨팅에서 네트워크까지", "설계 사례", [EXAM, ID, DATA305, BC, INFRA], [["exam", "idg"], ["idg", "data"], ["data", "bc"], ["bc", "infra"]], "**인프라**가 30~35%로 가장 크다", "인프라 영역은 30~35%로, 컴퓨팅·애플리케이션·마이그레이션·네트워크 설계가 들어간다.", ["인프라", "30~35%"]),
  ],
};

// 9절 comparison
const EXAM4: Box = ["a", "exam", "AZ-400", "영역 다섯"];
const PIPE4: Box = ["c", "pipe", "파이프라인", "50~55%"];
const PREP: Box = ["b", "prep", "흐름·소스", "각 10~15%"];
const SEC: Box = ["d", "sec", "보안·규정", "10~15%"];
const OBS: Box = ["e", "obs", "관측 전략", "5~10%"];

export const AP_SHARE400: ShortExplainerSpec = {
  id: "cl-ap-share-devops",
  tag: "공식 비중",
  question: "400은 어디가 크나?",
  scenes: [
    scene("절반", "빌드·릴리스 파이프라인이 절반을 넘는다", "2026년 7월 기준", "전달 사례", [EXAM4, PIPE4], [["exam", "pipe"]], "**파이프라인**이 50~55%다", "AZ-400에서 빌드·릴리스 파이프라인은 50~55%를 차지한다.", ["AZ-400", "파이프라인", "50~55%"]),
    scene("조건", "프로세스와 소스 관리가 흐름의 조건을 정한다", "10~15%씩", "전달 사례", [EXAM4, PIPE4, PREP], [["exam", "pipe"], ["pipe", "prep"]], "**흐름·소스**도 각각 10~15%다", "흐름·소스 쪽을 보면 프로세스와 소통이 10~15%, 소스 관리가 10~15%다.", ["흐름·소스", "10~15%"]),
    scene("나머지", "보안·규정과 관측 전략까지 다섯 영역이다", "실패와 되돌리기", "전달 사례", [EXAM4, PIPE4, PREP, SEC, OBS], [["exam", "pipe"], ["pipe", "prep"], ["prep", "sec"], ["sec", "obs"]], "**보안·규정**과 **관측 전략**도 빠뜨리지 않는다", "보안·규정은 10~15%, 관측 전략은 5~10%다. 실습에서는 성공보다 실패·중단·되돌리기를 보여 준다.", ["보안·규정", "관측 전략"]),
  ],
};

// 10절 limits
const OLD: Box = ["a", "old", "AZ-204", "2026-07 폐지", "muted"];
const TECH: Box = ["b", "tech", "기술 범위", "실습에 도움"];
const STALE: Box = ["c", "stale", "예약·경로", "폐지 전 정보", "warn"];
const AI: Box = ["d", "ai", "AI-200", "AI 백엔드라면"];
const AGAIN: Box = ["e", "again", "접수 직전", "다시 확인"];

export const AP_LIMITS: ShortExplainerSpec = {
  id: "cl-ap-limits",
  tag: "옛 자료",
  question: "AZ-204 자료는 쓸까?",
  scenes: [
    scene("나누기", "기술 내용과 시험 정보를 따로 본다", "2026-07-31 폐지", "옛 강의", [OLD, TECH, STALE], [["old", "tech"], ["old", "stale"]], "**기술 범위**는 쓰고 **예약·경로**는 버린다", "AZ-204 자료의 기술 범위는 실습에 도움이 되지만, 예약·경로 정보는 폐지 전 것이라 최신 로드맵으로 쓰지 않는다.", ["AZ-204", "기술 범위", "예약·경로"]),
    scene("AI", "AI 백엔드가 목표라면 AI-200 범위를 따른다", "별도 글", "옛 강의", [OLD, TECH, STALE, AI], [["old", "tech"], ["old", "stale"], ["tech", "ai"]], "AI 백엔드는 **AI-200** 현행 범위로 간다", "목표가 AI 백엔드라면 AI-200 글의 현행 범위를 따른다.", ["AI-200"]),
    scene("재확인", "접수 직전에 공식 문서를 다시 본다", "날짜를 남긴다", "옛 강의", [OLD, TECH, STALE, AI, AGAIN], [["old", "tech"], ["old", "stale"], ["tech", "ai"], ["stale", "again"]], "**접수 직전**에 다시 확인하고 날짜를 적는다", "접수 직전에 공식 study guide와 자격 prerequisites를 다시 확인하고 날짜를 학습 노트에 남긴다.", ["접수 직전"]),
  ],
};
