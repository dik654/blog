// 장면 1 overview, 장면 2 black-box, 장면 3 small-case, 장면 4 why-two, 장면 5 names, 장면 6 trace, 장면 7 source, 장면 8 operations, 장면 9 limits
import type { ShortExplainerSpec, ShortNode, ShortPulseKind } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: gpu/dc-rack-floor-practice(2권 17장). 장 층(chapter:datacenter-operations)의 "랙 앞 실무" 칸(C0·R2)을 확대한 그림이다.
 * 주인공 "서버 32대"는 C0·R0에 있고 역할 문구만 바뀐다. 손길·제어는 분홍 원(request), 기록·값은 하늘색 네모(payload)다.
 */
const ZOOM = { path: ["2권 추론", "운영", "센터 운영", "랙 앞 실무"], origin: { x: 66, y: 173 } } as const;
type Box = readonly [label: string, role: string, tone?: ShortNode["tone"]];
const SLOTS = [
  { id: "a", x: C[1], y: R[0] },
  { id: "b", x: C[1], y: R[1] },
  { id: "c", x: C[0], y: R[1] },
  { id: "d", x: C[0], y: R[2] },
] as const;

function scene(
  label: string,
  title: string,
  subtitle: string,
  subjectRole: string,
  boxes: readonly Box[],
  takeaway: string,
  narration: string,
  mentions: readonly string[],
  kind: ShortPulseKind = "request",
) {
  const nodes: ShortNode[] = [{ id: "srv", label: "서버 32대", role: subjectRole, x: C[0], y: R[0], tone: "accent" }];
  boxes.forEach(([name, role, tone], i) => nodes.push({ ...SLOTS[i], label: name, role, tone: tone ?? "base" }));
  const edges = boxes.map((_, i) => ({ from: i === 0 ? "srv" : SLOTS[i - 1].id, to: SLOTS[i].id }));
  const last = edges[edges.length - 1];
  return {
    label,
    title,
    subtitle,
    diagram: { nodes, edges, pulses: [{ ...last, kind }], zoom: ZOOM, highlight: [last.to] },
    takeaway,
    narration,
    mentions,
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "art-dc-rack",
  tag: "17장 랙 앞 실무",
  question: "랙 앞에서 왜 그럴까?",
  scenes: [
    scene("사고", "플러그를 뽑자 전국이 끊겼다", "1절 · 2008년의 사고", "손이 닿는 것",
      [["플러그 뽑음", "2008년 영국", "warn"], ["인터넷 끊김", "표식이 없었음", "warn"]],
      "**플러그 뽑음** 전에 확인할 표식이 필요했다",
      "서버 32대를 받기 전에 실제 사고를 본다. 다른 건물에서는 플러그 뽑음 뒤에 여러 사업자의 인터넷 끊김이 일어났다.",
      ["서버 32대", "플러그 뽑음", "인터넷 끊김"]),
    scene("다섯 번", "서버는 다섯 번 손을 거쳐 일한다", "2절 · 랙 앞의 다섯 단계", "박스로 도착",
      [["들여오기", "출입과 무게"], ["꽂고 잇기", "코드와 광"], ["태워 보기", "며칠 부하"], ["지키기", "원격과 반출"]],
      "**꽂고 잇기**부터 **지키기**까지 손이 간다",
      "서버 32대는 들여오기, 꽂고 잇기, 태워 보기, 지키기를 거친다.",
      ["서버 32대", "들여오기", "꽂고 잇기", "태워 보기", "지키기"]),
    scene("704개", "꽂고 닦을 끝이 704개다", "3절 · 32대를 센다", "랙 8개에 4대",
      [["전원 코드", "192가닥"], ["광 포트", "512개"], ["손 갈 끝", "704개", "store"], ["걸릴 서버", "약 3대", "warn"]],
      "**손 갈 끝**은 704개, **걸릴 서버**는 약 3대다",
      "서버 32대(가정)에는 전원 코드 192가닥과 광 포트 512개가 붙어 손 갈 끝이 704개다. 걸릴 서버는 약 3대로 추정한다.",
      ["서버 32대", "전원 코드", "광 포트", "손 갈 끝", "걸릴 서버"], "payload"),
    scene("규칙", "켜고 닦고 이름 붙이는 데 이유가 있다", "4절 · 규칙의 이유", "손을 대는 중",
      [["차례로 켜기", "순간 전류"], ["닦고 꽂기", "먼지 한 점"], ["양 끝 이름", "둘 이상 대조"]],
      "**차례로 켜기**, **닦고 꽂기**, **양 끝 이름**이 실패를 막는다",
      "서버 32대는 차례로 켜기로 차단기를 지키고, 닦고 꽂기로 링크를 지키고, 양 끝 이름으로 엉뚱한 손길을 막는다.",
      ["서버 32대", "차례로 켜기", "닦고 꽂기", "양 끝 이름"]),
    scene("이름", "코드, 시험, 대리 작업에 이름을 붙인다", "5절 · 업계 이름", "부르는 말",
      [["C19/C20", "전원 코드"], ["번인", "인수 검증"], ["리모트 핸즈", "대신 작업"]],
      "**번인**은 받기 전, **리모트 핸즈**는 받은 뒤의 말이다",
      "서버 32대의 코드는 C19/C20, 받기 전 시험은 번인, 대신 손을 쓰는 서비스는 리모트 핸즈다.",
      ["서버 32대", "C19/C20", "번인", "리모트 핸즈"]),
    scene("밤 10시", "링크 하나는 싼 조치부터 바꾼다", "6절 · 링크 플랩(가정)", "링크 256개",
      [["링크 플랩", "밤 10시", "warn"], ["하나씩 교체", "닦기부터"], ["20분 청구", "$187.50/$250", "store"]],
      "**20분 청구**는 시간 단가보다 과금 단위가 정한다",
      "서버 32대의 링크 플랩은 하나씩 교체로 따라간다. 야간 20분 청구는 $187.50 또는 $250이다(가정·2차 정리 요금).",
      ["서버 32대", "링크 플랩", "하나씩 교체", "20분 청구"]),
    scene("원문", "실측은 단위를, 약관은 조건을 준다", "7절 · 논문과 약관", "빌려 쓴 숫자",
      [["논문 실측", "노드와 링크"], ["요금표 정리", "과금 단위"], ["약관", "별도 약정"]],
      "**논문 실측**은 부품 하나의 값이 아니다",
      "서버 32대에 댄 비율은 논문 실측이고, 비용 구조는 요금표 정리와 약관에서 온다.",
      ["서버 32대", "논문 실측", "요금표 정리", "약관"], "payload"),
    scene("절차", "들여오기부터 반출까지 적는다", "8절 · 현장 절차", "순서대로 받음",
      [["아래부터", "한 번에 한 대"], ["인수 시험", "아래층부터"], ["반출 대장", "시리얼번호", "store"]],
      "**인수 시험**과 **반출 대장**이 기록을 남긴다",
      "서버 32대는 아래부터 올리고 인수 시험을 거치며, 고장 부품은 반출 대장에 시리얼번호를 남기고 나간다.",
      ["서버 32대", "아래부터", "인수 시험", "반출 대장"]),
    scene("경계", "빌린 숫자에는 단위가 따라온다", "9절 · 알 수 없는 것", "일하기 시작",
      [["부품 불량률", "공개 안 됨", "warn"], ["국내 요금", "별도 약정", "warn"], ["예비품", "10~20% 권고", "store"]],
      "남는 고장은 **예비품**과 계약이 받는다",
      "서버 32대의 부품 불량률과 국내 요금은 공개 자료로 알 수 없다. Imbue는 예비품 격인 예비 머신 10~20%를 권했다(경험담).",
      ["서버 32대", "부품 불량률", "국내 요금", "예비품"]),
  ],
};
