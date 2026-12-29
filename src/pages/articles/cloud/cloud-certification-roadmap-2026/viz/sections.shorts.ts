/**
 * 절 머리 그림: cloud/cloud-certification-roadmap-2026. 6절(names)은 ExamPathViz가 맡는다.
 * 주인공 "요청 하나"(req)는 장 흐름 그림·글 머리 큰 그림과 같은 자리(C0·R0)에 둔다. 숫자는 모두 본문 값이다.
 */
import type { ShortExplainerSpec, ShortNode, ShortScene } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const SLOTS = [
  [C[0], R[0]],
  [C[1], R[0]],
  [C[1], R[1]],
  [C[0], R[1]],
  [C[0], R[2]],
  [C[1], R[2]],
] as const;

type Box = readonly [id: string, label: string, role: string, tone?: ShortNode["tone"]];

/** 상자를 차례대로 자리에 놓고 앞 상자에서 다음 상자로 잇는다. 마지막 상자가 이번 장면의 새 요소다. */
function scene(label: string, title: string, subtitle: string, boxes: readonly Box[], takeaway: string, narration: string, mentions: readonly string[]): ShortScene {
  const nodes = boxes.map(([id, name, role, tone], i): ShortNode => ({ id, label: name, role, x: SLOTS[i][0], y: SLOTS[i][1], tone: tone ?? (i === boxes.length - 1 ? "accent" : "base") }));
  const edges = boxes.slice(1).map((box, i) => ({ from: boxes[i][0], to: box[0] }));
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

// 1절 overview
const REQ: Box = ["req", "요청 하나", "403 거절", "warn"];
const NAMES: Box = ["name", "서비스 이름", "기억남"];
const ORDER: Box = ["order", "확인 순서", "설명 못함", "warn"];
const DECIDE: Box = ["decide", "직무의 결정", "매일 하나"];
const PROOF: Box = ["proof", "함께 고르기", "명령·기록"];
export const RM_OVERVIEW: ShortExplainerSpec = {
  id: "cl-rm-over",
  tag: "멈춘 질문",
  question: "왜 403에서 멈췄나?",
  scenes: [
    scene("질문", "이름은 떠오르는데 403 질문 앞에서 멈춘다", "(가정) 자격증 두 개를 딴 사람", [REQ, NAMES, ORDER], "**서비스 이름**만으로는 **확인 순서**가 안 나온다", "사설 저장소를 읽는 요청 하나가 403으로 실패한다면 어디부터 볼까? 서비스 이름은 기억나도 현재 주체, 정책 범위, 망 경로, 감사 로그의 확인 순서는 설명하지 못했다.", ["요청 하나", "403", "서비스 이름", "확인 순서"]),
    scene("결정", "직무가 내리는 결정을 학습 단위로 삼는다", "공부량보다 학습 단위", [REQ, NAMES, ORDER, DECIDE], "**직무의 결정** 하나가 학습 단위가 된다", "시험을 배지로 모으면 지식이 서비스 목록으로 흩어진다. 목표 직무의 결정 하나를 붙잡는다.", ["직무의 결정"]),
    scene("기록", "그 결정에 시험 범위와 실제 기록을 붙인다", "시험과 실무를 함께", [REQ, NAMES, ORDER, DECIDE, PROOF], "시험 범위와 기록을 **함께 고르기**", "결정을 설명하는 시험 범위와 실제 명령·장애 기록을 함께 고르기, 그렇게 학습 순서를 만든다.", ["함께 고르기"]),
  ],
};

// 2절 black-box
const SYS: Box = ["sys", "같은 시스템", "요구 조건"];
const DESIGN: Box = ["design", "설계", "서비스 조합"];
const DEV: Box = ["dev", "개발", "안전한 통신"];
const OPS: Box = ["ops", "운영", "장애 복구"];
const COMMON: Box = ["common", "공통 설명", "권한·비용"];
export const RM_ROLES: ShortExplainerSpec = {
  id: "cl-rm-roles",
  tag: "맡을 결정",
  question: "어느 결정을 맡나?",
  scenes: [
    scene("설계·개발", "같은 시스템에서 설계와 개발의 결정이 다르다", "두 역할", [SYS, DESIGN, DEV], "**설계**는 조합을, **개발**은 통신을 정한다", "같은 시스템을 두고 설계 쪽은 요구 조건을 서비스 조합으로 바꾸고, 개발 쪽은 코드가 관리형 서비스와 안전한 통신을 하게 만든다.", ["같은 시스템", "설계", "개발", "서비스 조합", "안전한 통신"]),
    scene("운영", "운영은 배포 뒤의 장애를 복구한다", "셋째 역할", [SYS, DESIGN, DEV, OPS], "**운영**은 지표와 로그를 보고 복구한다", "운영 쪽은 배포 뒤 지표와 로그를 보고 장애 복구를 맡는다.", ["운영", "장애 복구"]),
    scene("공통", "어느 역할이든 권한·비용·복구 목표를 설명한다", "공통으로 남는 일", [SYS, DESIGN, DEV, OPS, COMMON], "선택 이유를 말하는 것이 **공통 설명**이다", "어느 역할이든 권한을 최소화하고 비용과 복구 목표를 설명해야 한다. 이 공통 설명이 시험과 실무를 함께 준비시킨다.", ["공통 설명", "비용"]),
  ],
};

// 3절 case
const HOURS: Box = ["total", "4주 40시간", "(가정) 주 10"];
const BASE: Box = ["base", "공통 원리", "10시간"];
const SCOPE: Box = ["scope", "시험 범위", "14시간"];
const LAB: Box = ["lab", "실습 2개", "10시간"];
const MOCK: Box = ["mock", "모의·오답", "6시간"];
export const RM_HOURS: ShortExplainerSpec = {
  id: "cl-rm-hours",
  tag: "시간 배분",
  question: "40시간을 어떻게 쓰나?",
  scenes: [
    scene("원리·범위", "40시간에서 원리 10시간, 범위 14시간을 둔다", "(가정) 주 5시간씩 두 번", [HOURS, BASE, SCOPE], "**공통 원리** 다음에 **시험 범위**를 둔다", "(가정) 평일 5시간과 주말 5시간씩 네 주면 4주 40시간이다. 공통 원리에 10시간, 고른 공급자의 시험 범위에 14시간을 둔다.", ["4주 40시간", "공통 원리", "시험 범위", "10시간", "14시간"]),
    scene("실습", "작은 시스템 두 개에 10시간을 쓴다", "읽기에서 끝내지 않기", [HOURS, BASE, SCOPE, LAB], "**실습 2개**를 처음부터 일정에 넣는다", "작은 시스템을 만드는 실습 2개에 10시간을 쓴다.", ["실습 2개", "10시간"]),
    scene("오답", "마지막 6시간은 틀린 판단 규칙을 고친다", "합격 보장은 아니다", [HOURS, BASE, SCOPE, LAB, MOCK], "**모의·오답** 6시간도 처음부터 둔다", "모의·오답에 6시간을 남긴다. 40시간이 합격을 보장하지는 않으며 경험과 난도에 따라 더 필요하다.", ["모의·오답", "6시간"]),
  ],
};

// 4절 picture
const SIGNAL: Box = ["signal", "직무 신호", "경험과 업무"];
const NEW: Box = ["new", "기초 시험", "용어가 낯섦"];
const ADMIN: Box = ["admin", "관리·설계", "서버·망 운영"];
const CODE: Box = ["code", "개발 경로", "코드 담당"];
const POSTS: Box = ["posts", "공고 20개", "미정일 때"];
export const RM_SIGNAL: ShortExplainerSpec = {
  id: "cl-rm-signal",
  tag: "첫 갈림길",
  question: "첫 시험은 무엇인가?",
  scenes: [
    scene("두 입구", "지금 경험에 따라 입구가 다르다", "기초 시험 또는 관리·설계", [SIGNAL, NEW, ADMIN], "**직무 신호**가 첫 시험을 가른다", "직무 신호를 먼저 본다. 클라우드 경험이 거의 없다면 기초 시험이, 서버·네트워크를 운영해 봤다면 관리·설계 시험이 입구다.", ["직무 신호", "기초 시험", "관리·설계"]),
    scene("코드", "코드를 맡으면 개발 경로가 맞다", "SDK·배포·메시징·관측", [SIGNAL, NEW, ADMIN, CODE], "코드 담당은 **개발 경로**로 간다", "애플리케이션 코드를 맡으면 SDK, 배포, 메시징, 관측이 들어간 개발 경로가 맞다.", ["개발 경로"]),
    scene("미정", "공급자를 못 정했으면 공고 20개를 센다", "빈도로 고르기", [SIGNAL, NEW, ADMIN, CODE, POSTS], "**공고 20개**에서 가장 겹치는 축을 첫 목표로", "회사가 쓰는 공급자가 있으면 그 생태계부터 고른다. 아직 못 정했다면 공고 20개에서 AWS, Azure, Kubernetes, Terraform, CI/CD의 횟수를 센다.", ["공고 20개"]),
  ],
};

// 5절 need
const TOPIC: Box = ["topic", "같은 개념", "한 판단"];
const EXAM: Box = ["exam", "문제 풀이", "선택지 고르기"];
const WORK: Box = ["work", "실습 산출물", "만들고 고침"];
const SMALL: Box = ["small", "작은 기록", "구조도·장애"];
const HIRE: Box = ["hire", "채용 과정", "흔적도 본다"];
export const RM_NEED: ShortExplainerSpec = {
  id: "cl-rm-need",
  tag: "두 증거",
  question: "왜 실습을 붙이나?",
  scenes: [
    scene("두 형태", "같은 개념을 풀이와 산출물로 남긴다", "시험과 실습", [TOPIC, EXAM, WORK], "**문제 풀이**와 **실습 산출물** 두 증거", "같은 개념을 정해진 상황의 문제 풀이와 실습 산출물, 두 형태로 남긴다.", ["같은 개념", "문제 풀이", "실습 산출물"]),
    scene("채용", "채용 과정은 만들고 고친 흔적도 본다", "합격과 다른 신호", [TOPIC, EXAM, WORK, HIRE], "**채용 과정**은 실제 흔적까지 본다", "시험은 알맞은 선택지를 고르는지 확인하지만 채용 과정은 실제로 만들고 고친 흔적도 본다.", ["채용 과정"]),
    scene("크기", "산출물은 작아도 판단 과정이 보이면 된다", "큰 서비스는 필요 없다", [TOPIC, EXAM, WORK, HIRE, SMALL], "**작은 기록**으로도 판단을 보인다", "구조도 한 장, 코드로 만든 자원, 비용 상한, 장애와 복구 기록, 버린 대안의 이유가 있는 작은 기록이면 된다.", ["작은 기록", "구조도", "장애"]),
  ],
};

// 7절 mechanism
const P20: Box = ["posts", "공고 20개", "요구 세기"];
const ROLE: Box = ["role", "목표 역할", "설계·개발·운영"];
const GAP: Box = ["gap", "남은 격차", "해 본 일 빼기"];
const PICK: Box = ["pick", "시험 하나", "실습 두 개"];
const NOTE: Box = ["note", "오답 규칙", "매주 고침"];
export const RM_STEPS: ShortExplainerSpec = {
  id: "cl-rm-steps",
  tag: "고르는 절차",
  question: "공고에서 어떻게 고르나?",
  scenes: [
    scene("격차", "요구를 세고 해 본 일을 뺀다", "입력에서 격차까지", [P20, ROLE, GAP], "**남은 격차**가 공부할 범위다", "공고 20개에서 요구 기술을 세고 목표 역할을 표시한 뒤, 해 본 일을 빼면 남은 격차가 보인다.", ["공고 20개", "목표 역할", "남은 격차"]),
    scene("선택", "격차를 가장 많이 덮는 시험과 실습을 고른다", "산출 결정", [P20, ROLE, GAP, PICK], "현행 **시험 하나**와 실습 두 개", "격차를 가장 많이 덮는 현행 시험 하나와 실습 두 개를 고른다.", ["시험 하나", "실습 두 개"]),
    scene("오답", "틀린 문제는 판단 규칙으로 적는다", "매주 되돌리기", [P20, ROLE, GAP, PICK, NOTE], "**오답 규칙**은 서비스 이름보다 판단이다", "틀린 문제를 서비스명이 아니라 판단 규칙으로 적은 오답 규칙은 다른 문제에도 다시 쓸 수 있다.", ["오답 규칙"]),
  ],
};

// 8절 source
const GUIDE: Box = ["guide", "공식 가이드", "시험마다 따로"];
const AREA: Box = ["area", "역할·영역", "따로 밝힘"];
const SAA: Box = ["saa", "SAA-C03", "구조 설계"];
const CHECK: Box = ["check", "접수 전 확인", "코드·비중"];
const BASIC: Box = ["basic", "기초 시험", "서비스 목록"];
export const RM_GUIDE: ShortExplainerSpec = {
  id: "cl-rm-guide",
  tag: "공식 범위",
  question: "가이드는 무엇을 보나?",
  scenes: [
    scene("영역", "가이드는 시험마다 역할과 영역을 밝힌다", "AWS 시험 가이드", [GUIDE, AREA, SAA], "**공식 가이드**가 역할과 영역을 나눈다", "AWS의 공식 가이드는 시험마다 목표 역할·영역을 따로 밝힌다. SAA-C03은 안전하고 복원력 있으며 성능과 비용을 맞춘 구조 설계를 검증한다.", ["공식 가이드", "역할·영역", "SAA-C03", "구조 설계"]),
    scene("깊이", "기초와 설계를 같은 깊이로 외우지 않는다", "시간 낭비를 피하기", [GUIDE, AREA, SAA, BASIC], "**기초 시험**과 설계 시험은 깊이가 다르다", "기초 시험의 서비스 목록과 설계 시험의 선택 문제를 같은 깊이로 외우면 시간이 낭비된다.", ["기초 시험", "서비스 목록"]),
    scene("확인", "가이드는 출발점이고 바뀔 수 있다", "접수 전에 다시 보기", [GUIDE, AREA, SAA, BASIC, CHECK], "**접수 전 확인**을 빼지 않는다", "가이드의 범위는 문제의 완전한 목록이 아니다. 접수 전 확인으로 시험 코드, 영역 비중, 변경 날짜를 본다.", ["접수 전 확인", "비중"]),
  ],
};

// 9절 comparison
const OLD: Box = ["old", "AZ-204", "폐지됨", "warn"];
const AI: Box = ["ai", "AI-200", "AI 백엔드"];
const ARCH: Box = ["arch", "AZ-305", "설계 시험"];
const ADM: Box = ["adm", "선행 자격", "AZ-104 관리"];
const SEP: Box = ["sep", "따로 준비", "컨테이너 등"];
export const RM_AZURE: ShortExplainerSpec = {
  id: "cl-rm-azure",
  tag: "Azure 함정",
  question: "옛 자료는 어디서 틀리나?",
  scenes: [
    scene("폐지", "AZ-204는 2026년 10월 기준 이미 폐지됐다", "옛 시험과 현행 시험", [OLD, AI, SEP], "**AI-200**은 이름만 바꾼 시험이 아니다", "AZ-204는 폐지됐다. 현행 개발자 경로의 AI-200은 컨테이너·벡터 데이터·메시징·보안·관측을 따로 준비해야 하는 AI 백엔드 범위다.", ["AZ-204", "AI-200", "AI 백엔드", "따로 준비"]),
    scene("설계", "AZ-305만 합격해서는 Expert가 아니다", "설계 쪽 조건", [OLD, AI, SEP, ARCH], "**AZ-305** 하나로는 Expert가 되지 않는다", "AZ-305에 합격한 것만으로 Solutions Architect Expert가 되지 않는다.", ["AZ-305"]),
    scene("선행", "Azure Administrator Associate가 선행 자격이다", "공식 자격 페이지", [OLD, AI, SEP, ARCH, ADM], "시험 코드와 **선행 자격**을 따로 확인한다", "공식 자격 페이지는 Azure Administrator Associate를 선행 자격으로 요구한다. AZ-104로 얻는 자격이다.", ["선행 자격", "AZ-104"]),
  ],
};

// 10절 limits
const PASS: Box = ["pass", "합격 점수", "기준을 넘음"];
const EXP: Box = ["exp", "운영 경험", "증명 아님", "warn"];
const DOC: Box = ["doc", "지원 서류", "실험과 비용"];
const FOUR: Box = ["four", "네 장부", "원리·범위 등"];
const TERMS: Box = ["terms", "공식 용어", "작은 차이"];
export const RM_LIMITS: ShortExplainerSpec = {
  id: "cl-rm-limits",
  tag: "경계",
  question: "합격은 무엇을 뜻하나?",
  scenes: [
    scene("뜻", "합격 점수는 시험 기준을 넘었다는 뜻이다", "경험과 다르다", [PASS, EXP, DOC], "합격은 **운영 경험**의 증명이 아니다", "합격 점수는 장애 복구나 대규모 운영 경험을 증명하지 않는다. 지원 서류에는 자격증 옆에 요구 조건, 선택, 장애 실험과 비용 결과를 적는다.", ["합격 점수", "운영 경험", "지원 서류", "비용"]),
    scene("거꾸로", "경험이 있어도 공식 용어 공부는 남는다", "선택지의 작은 차이", [PASS, EXP, DOC, TERMS], "**공식 용어**를 알아야 차이를 가른다", "경험이 있어도 공급자의 책임 경계, 서비스 제한, 공식 용어를 알아야 선택지의 작은 차이를 구분한다.", ["공식 용어", "작은 차이"]),
    scene("장부", "네 갈래를 함께 돌린다", "원리·범위·실습·오답", [PASS, EXP, DOC, TERMS, FOUR], "원리·범위·실습·오답의 **네 장부**", "원리, 공식 범위, 실습, 오답의 네 장부를 함께 돌린다.", ["네 장부", "범위"]),
  ],
};
