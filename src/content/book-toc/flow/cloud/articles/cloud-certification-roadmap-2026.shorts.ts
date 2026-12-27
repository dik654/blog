// 장면 1 overview, 장면 2 black-box, 장면 3 case, 장면 4 picture, 장면 5 need, 장면 6 names, 장면 7 mechanism, 장면 8 source, 장면 9 comparison, 장면 10 limits
import type { ShortExplainerSpec, ShortNode, ShortScene } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: cloud/cloud-certification-roadmap-2026(Cloud 1권 1부 1장 1.1). 장 그림의 "학습 순서" 칸(C1·R0)을 확대한다.
 * 계약: .ops-logs/flow_cloud_ch1_contract.md. 주인공 "요청 하나"(req, C0·R0)의 첫 role은 "사설 저장소 403"이다.
 * 숫자는 모두 글에 있는 값이다.
 */
const ZOOM = { path: ["Cloud", "책임과 경로", "학습 순서"], origin: { x: 222, y: 25 } } as const;

type Box = readonly [id: string, label: string, role: string, tone?: ShortNode["tone"]];
const AT = {
  a: [C[1], R[0]],
  b: [C[1], R[1]],
  c: [C[0], R[1]],
  d: [C[0], R[2]],
  e: [C[1], R[2]],
} as const;
type Slot = keyof typeof AT;

function scene(
  label: string,
  title: string,
  subtitle: string,
  reqRole: string,
  boxes: readonly (readonly [Slot, Box])[],
  links: readonly (readonly [string, string])[],
  takeaway: string,
  narration: string,
  mentions: readonly string[],
  textOnly?: readonly string[],
): ShortScene {
  const nodes: ShortNode[] = [{ id: "req", label: "요청 하나", role: reqRole, x: C[0], y: R[0], tone: "accent" }];
  for (const [slot, [id, name, role, tone]] of boxes) nodes.push({ id, label: name, role, x: AT[slot][0], y: AT[slot][1], tone: tone ?? "base" });
  const edges = links.map(([from, to]) => ({ from, to }));
  const last = edges[edges.length - 1];
  return {
    label,
    title,
    subtitle,
    diagram: { nodes, edges, pulses: [{ ...last, kind: "request" }], zoom: ZOOM, highlight: [boxes[boxes.length - 1][1][0]] },
    takeaway,
    narration,
    mentions,
    ...(textOnly ? { textOnly } : {}),
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-cl-roadmap",
  tag: "학습 순서",
  question: "무엇부터 공부할까?",
  scenes: [
    scene(
      "멈춤",
      "403 질문에서 서비스 이름은 떠올라도 순서가 없다",
      "1절 · 멈춘 질문",
      "사설 저장소 403",
      [["a", ["name", "서비스 이름", "기억남"]], ["b", ["order", "확인 순서", "설명 못함", "warn"]]],
      [["req", "name"], ["name", "order"]],
      "빠진 것은 요청을 따라가는 **확인 순서**다",
      "(가정) 사설 저장소를 읽는 요청 하나가 403으로 실패하면 어디부터 볼까? 서비스 이름은 기억나는데 확인 순서를 설명하지 못했다.",
      ["요청 하나", "403", "서비스 이름", "확인 순서"],
    ),
    scene(
      "역할",
      "같은 요청도 설계·개발·운영이 내리는 결정이 다르다",
      "2절 · 맡을 결정",
      "맡을 결정",
      [["a", ["design", "설계", "서비스 조합"]], ["b", ["dev", "개발", "안전한 통신"]], ["c", ["ops", "운영", "장애 복구"]]],
      [["req", "design"], ["design", "dev"], ["dev", "ops"]],
      "맡을 **결정**이 공부의 방향을 정한다",
      "설계는 요구를 서비스 조합으로 바꾸고, 개발은 안전한 통신을 만들고, 운영은 장애 복구를 맡는다. 어느 결정을 맡을지부터 본다.",
      ["설계", "개발", "운영", "결정"],
    ),
    scene(
      "40시간",
      "4주 40시간을 원리·범위·실습·오답에 나눈다",
      "3절 · 시간 배분",
      "판단할 질문",
      [["a", ["base", "공통 원리", "10시간"]], ["b", ["scope", "시험 범위", "14시간"]], ["c", ["lab", "실습 2개", "10시간"]], ["d", ["mock", "모의·오답", "6시간"]]],
      [["req", "base"], ["base", "scope"], ["scope", "lab"], ["lab", "mock"]],
      "**실습**과 오답 교정을 처음부터 일정에 넣는다",
      "(가정) 40시간은 공통 원리 10시간, 시험 범위 14시간, 실습 2개에 10시간, 모의·오답에 6시간이다. 합격을 보장하는 시간은 아니다.",
      ["공통 원리", "시험 범위", "실습 2개", "모의·오답"],
    ),
    scene(
      "첫 시험",
      "직무 신호가 첫 시험을 가른다",
      "4절 · 첫 갈림길",
      "직무 신호",
      [["a", ["new", "기초 시험", "용어가 낯섦"]], ["b", ["admin", "관리·설계", "서버·망 운영"]], ["c", ["code", "개발 경로", "코드 담당"]]],
      [["req", "new"], ["new", "admin"], ["admin", "code"]],
      "지금 경험과 맡을 일이 **첫 시험**을 정한다",
      "용어가 낯설면 기초 시험, 서버·네트워크를 운영했다면 관리·설계, 코드를 맡으면 개발 경로가 첫 시험이다. 못 정했으면 채용 공고에서 기술 빈도를 센다.",
      ["기초 시험", "관리·설계", "개발 경로"],
    ),
    scene(
      "두 증거",
      "합격 공부에 실습 산출물을 붙인다",
      "5절 · 서로 다른 증거",
      "같은 개념",
      [["a", ["exam", "문제 풀이", "선택지 고르기"]], ["b", ["work", "실습 산출물", "만들고 고침"]]],
      [["req", "exam"], ["exam", "work"]],
      "같은 개념을 **두 형태**로 남긴다",
      "시험은 문제 풀이로 선택을 확인하고, 채용 과정은 만들고 고친 흔적도 본다. 그래서 같은 개념을 문제 풀이와 실습 산출물 두 형태로 남긴다.",
      ["문제 풀이", "실습 산출물", "같은 개념"],
    ),
    scene(
      "이름",
      "맡을 결정에 AWS와 Azure의 시험 이름을 붙인다",
      "6절 · 공식 이름",
      "시험 이름 찾기",
      [["a", ["aws", "AWS", "CLF→SAA 등"]], ["b", ["azure", "Azure", "AZ-900→104"]], ["c", ["dva", "DVA-C03", "DVA-C02 종료", "warn"]]],
      [["req", "aws"], ["aws", "azure"], ["azure", "dva"]],
      "시험 코드는 **날짜**와 함께 확인한다",
      "AWS는 CLF-C02 뒤에 SAA-C03, DVA-C03, SOA-C03으로, Azure는 AZ-900과 AZ-104에서 이어진다. 이전 코드 DVA-C02는 2026년 11월 30일이 마지막 응시일이었다.",
      ["AWS", "Azure", "DVA-C03", "DVA-C02"],
      // SAA-C03은 8절 장면의 상자 이름이다. 이 장면의 AWS 상자는 "CLF→SAA 등"으로 줄여 그린다.
      ["SAA-C03"],
    ),
    scene(
      "절차",
      "공고 20개에서 격차를 구해 시험과 실습을 고른다",
      "7절 · 반복할 절차",
      "새 공고에 반복",
      [["a", ["posts", "공고 20개", "요구 세기"]], ["b", ["gap", "남은 격차", "해 본 일 빼기"]], ["c", ["pick", "시험 하나", "실습 두 개"]]],
      [["req", "posts"], ["posts", "gap"], ["gap", "pick"]],
      "**남은 격차**를 가장 많이 덮는 것을 고른다",
      "공고 20개의 요구에서 이미 해 본 일을 빼면 남은 격차가 나온다. 이를 가장 많이 덮는 현행 시험 하나와 실습 두 개를 고른다.",
      ["공고 20개", "남은 격차", "시험 하나"],
    ),
    scene(
      "원문",
      "AWS 공식 가이드는 역할별로 검증할 일을 나눈다",
      "8절 · 공식 범위",
      "범위 대조",
      [["a", ["guide", "공식 가이드", "역할·영역"]], ["b", ["saa", "SAA-C03", "구조 설계"]]],
      [["req", "guide"], ["guide", "saa"]],
      "**공식 가이드**는 출발점이고 접수 전에 다시 본다",
      "공식 가이드는 시험마다 역할과 영역을 밝힌다. SAA-C03은 안전·복원력·성능·비용을 맞춘 구조 설계를 검증한다.",
      ["공식 가이드", "SAA-C03", "구조 설계"],
    ),
    scene(
      "현행",
      "AZ-204는 폐지됐고 현행은 AI-200이다",
      "9절 · 2026년 10월 기준",
      "옛 자료 거르기",
      [["a", ["old", "AZ-204", "폐지됨", "warn"]], ["b", ["ai", "AI-200", "AI 백엔드"]], ["c", ["arch", "AZ-305", "AZ-104 필요"]]],
      [["req", "old"], ["old", "ai"], ["ai", "arch"]],
      "시험 코드와 **자격 조건**을 따로 확인한다",
      "AZ-204는 폐지됐고 AI-200은 AI 백엔드 범위를 따로 준비한다. AZ-305만으로는 Expert가 되지 않고 AZ-104로 얻는 선행 자격이 필요하다.",
      ["AZ-204", "AI-200", "AZ-305"],
    ),
    scene(
      "경계",
      "자격증 옆에 작은 시스템의 증거를 붙인다",
      "10절 · 합격의 뜻",
      "403 다시 설명",
      [["a", ["pass", "합격 점수", "기준을 넘음"]], ["b", ["doc", "실습 기록", "선택·장애·비용"]]],
      [["req", "pass"], ["pass", "doc"]],
      "합격 점수는 **실습 기록**을 대신하지 못한다",
      "합격 점수는 시험 기준을 넘었다는 뜻이다. 요구 조건, 선택, 장애 실험, 비용을 담은 실습 기록이 403 같은 질문을 설명하는 근거가 된다.",
      ["합격 점수", "실습 기록", "403"],
    ),
  ],
};
