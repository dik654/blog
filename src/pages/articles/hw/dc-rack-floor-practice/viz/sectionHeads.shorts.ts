import type { ShortExplainerSpec, ShortNode, ShortPulseKind } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 절 머리 그림. 상자를 왼쪽 위에서 뱀 모양으로 이어 놓고 장면마다 최대 두 개를 더한다. 숫자는 모두 본문 값이다. */
type Box = readonly [label: string, role: string, tone?: ShortNode["tone"]];
const SLOTS = [[0, 0], [1, 0], [1, 1], [0, 1], [0, 2], [1, 2], [1, 3], [0, 3]] as const;

function scene(
  label: string,
  title: string,
  subtitle: string,
  boxes: readonly Box[],
  takeaway: string,
  narration: string,
  mentions: readonly string[],
  kind: ShortPulseKind = "payload",
) {
  const nodes: ShortNode[] = boxes.map(([name, role, tone], i) => ({
    id: `n${i}`,
    label: name,
    role,
    x: C[SLOTS[i][0]],
    y: R[SLOTS[i][1]],
    // 상자가 둘뿐인 장면은 한 줄이라 무대가 비므로 키를 키운다
    h: boxes.length <= 2 ? 90 : undefined,
    tone: tone ?? (i === boxes.length - 1 ? "accent" : "base"),
  }));
  const edges = nodes.slice(1).map((node, i) => ({ from: nodes[i].id, to: node.id }));
  const last = edges[edges.length - 1];
  return {
    label,
    title,
    subtitle,
    diagram: { nodes, edges, pulses: last ? [{ ...last, kind }] : [], highlight: [nodes[nodes.length - 1].id] },
    takeaway,
    narration,
    mentions,
  };
}

const PULL: Box = ["플러그 뽑음", "늦은 밤 한 사람", "warn"];
const DOWN: Box = ["인터넷 끊김", "전국의 고객", "warn"];
const NOTAG: Box = ["표식 없음", "맞는지 모름"];
const HANDS: Box = ["작은 손동작", "꽂고 닦고 부름"];

export const OVERVIEW: ShortExplainerSpec = {
  id: "dcrack-overview",
  tag: "2008년 사고",
  question: "작은 손동작이 왜?",
  scenes: [
    scene("뽑음", "한 사람이 플러그를 뽑기 시작했다", "2008년 9월, 영국", [PULL, DOWN],
      "**플러그 뽑음** 한 번에 **인터넷 끊김**이 뒤따랐다",
      "영국의 한 코로케이션 데이터센터에서 작업자의 플러그 뽑음 뒤에 여러 사업자와 고객의 인터넷 끊김이 일어났다.",
      ["플러그 뽑음", "인터넷 끊김"], "request"),
    scene("표식", "뽑기 전에 확인할 표식이 없었다", "독자 댓글의 지적", [PULL, DOWN, NOTAG],
      "댓글은 **표식 없음**을 문제로 짚었다",
      "기사 댓글은 모든 케이블의 양 끝에 출발지와 도착지를 적어야 한다고 했다(경험담). 표식 없음이 문제라는 지적이다.",
      ["표식 없음"], "request"),
    scene("손", "랙 앞의 일은 대개 이렇게 작다", "이유를 묻는다", [PULL, DOWN, NOTAG, HANDS],
      "**작은 손동작**마다 그렇게 하는 이유가 있다",
      "케이블 한 가닥을 꽂고, 끝을 닦고, 새 서버를 돌려 보고, 멀리서 사람을 부른다. 작은 손동작마다 이유를 묻는다.",
      ["작은 손동작"], "request"),
  ],
};

const IN: Box = ["들여오기", "출입과 무게"];
const PLUG: Box = ["꽂기", "전원 코드"];
const LINK: Box = ["잇기", "광 케이블"];
const BURN: Box = ["태워 보기", "부하 시험"];
const KEEP: Box = ["지키기", "원격과 반출"];
const MANY: Box = ["수백 번 반복", "작은 확률 곱"];

export const BLACK_BOX: ShortExplainerSpec = {
  id: "dcrack-five",
  tag: "다섯 번의 손",
  question: "손은 언제 가나?",
  scenes: [
    scene("올리기", "서버를 들여와 랙에 올리고 전기를 꽂는다", "첫 두 단계", [IN, PLUG],
      "**들여오기**와 **꽂기**가 먼저다",
      "들여오기는 출입 신청과 반입 목록, 들어 올릴 장비를 챙기는 일이고, 꽂기는 여러 가닥의 전원 코드를 다루는 일이다.",
      ["들여오기", "꽂기"], "request"),
    scene("잇기", "빛 케이블로 잇고 며칠 세게 돌린다", "셋째와 넷째", [IN, PLUG, LINK, BURN],
      "**잇기** 뒤의 **태워 보기**가 불량을 거른다",
      "잇기는 빛이 지나는 케이블 끝과 양쪽 포트를 다룬다. 태워 보기는 잔금 전 며칠의 부하 시험이다.",
      ["잇기", "태워 보기"], "request"),
    scene("지키기", "그 뒤로는 원격 신호로 지킨다", "다섯째", [IN, PLUG, LINK, BURN, KEEP],
      "**지키기**에는 대신 손을 빌리는 작업도 든다",
      "지키기는 원격 신호를 읽고, 대신 손을 빌리는 작업을 부르고, 고장 부품을 반출하는 일이다.",
      ["지키기"], "request"),
    scene("곱셈", "같은 일을 수백 번 되풀이한다", "공통점", [IN, PLUG, LINK, BURN, KEEP, MANY],
      "**수백 번 반복**하면 낮은 확률도 몇 번은 터진다",
      "한 가닥으로는 실패 확률이 작지만 수백 번 반복하므로 개수만큼 곱해진다. 표식과 실제 연결이 어긋나는 것도 공통 위험이다.",
      ["수백 번 반복"], "request"),
  ],
};

const SEQ: Box = ["차례로 켜기", "순간 전류"];
const LOCK: Box = ["잠금 코드", "다른 줄에"];
const OFF: Box = ["코드 전부", "눈으로 센다"];
const WIPE: Box = ["닦고 꽂기", "코어 8~10μm"];
const NAME: Box = ["양 끝 이름", "앞뒤 대조"];

export const WHY: ShortExplainerSpec = {
  id: "dcrack-why",
  tag: "규칙의 이유",
  question: "그 규칙은 왜 생겼나?",
  scenes: [
    scene("전류", "켜는 순간의 전류는 따로 센다", "차단기", [SEQ, LOCK],
      "**차례로 켜기**와 **잠금 코드**는 전기의 규칙이다",
      "켜는 순간에는 콘덴서를 채우는 큰 전류가 흐르니 차례로 켜기가 필요하다. 잠금 코드는 빠짐을 막고, 두 전원부의 코드는 서로 다른 줄에 꽂는다.",
      ["차례로 켜기", "잠금 코드"]),
    scene("전원", "버튼을 꺼도 교류는 남아 있다", "6가닥", [SEQ, LOCK, OFF],
      "**코드 전부**를 뽑아야 위험 전압이 사라진다",
      "전원 버튼은 교류 전원을 완전히 끊지 않는다. 부품에 손대기 전에 코드 전부를 뽑았는지 센다.",
      ["코드 전부"]),
    scene("먼지", "눈에 안 보이는 먼지가 링크를 흔든다", "새 케이블도", [SEQ, LOCK, OFF, WIPE],
      "**닦고 꽂기**는 새 케이블에도 적용한다",
      "빛이 지나는 코어는 지름 8~10μm라 먼지 한 점이 빛을 가린다. 그래서 새 케이블도 닦고 꽂기를 한다.",
      ["닦고 꽂기"]),
    scene("표식", "이름표가 틀리면 없는 것보다 위험하다", "둘 이상 대조", [SEQ, LOCK, OFF, WIPE, NAME],
      "**양 끝 이름**과 다른 표식을 둘 이상 맞춘다",
      "케이블에는 양 끝 이름을 붙이고, 손대기 전에 이름표와 일련번호, 위치 표시등 가운데 둘 이상을 대조한다.",
      ["양 끝 이름"], "request"),
  ],
};

const C19: Box = ["C19/C20", "16A 전원 코드"];
const INR: Box = ["돌입전류", "순차 투입"];
const OPT: Box = ["트랜시버", "LC·MPO"];
const FLAP: Box = ["링크 플랩", "끊겼다 붙음"];
const BMC: Box = ["BMC", "관리용 컴퓨터"];
const XID: Box = ["Xid 에러", "GPU 이상 번호"];
const BI: Box = ["번인", "인수 검증"];
const RH: Box = ["리모트 핸즈", "대신 작업"];

export const NAMES: ShortExplainerSpec = {
  id: "dcrack-names",
  tag: "업계 이름",
  question: "뭐라고 부르나?",
  scenes: [
    scene("전기", "코드 끝과 순간 전류에는 이름이 있다", "전원 쪽", [C19, INR],
      "**C19/C20** 코드와 **돌입전류**가 전원 쪽 말이다",
      "사례 서버의 16A 코드는 C19/C20이다. 켜는 순간의 큰 전류는 돌입전류라 부른다.",
      ["C19/C20", "돌입전류"], "request"),
    scene("빛", "광 부품과 흔들리는 링크", "연결 쪽", [C19, INR, OPT, FLAP],
      "**트랜시버** 양쪽이 흔들리면 **링크 플랩**이 된다",
      "전기 신호를 빛으로 바꾸는 모듈이 트랜시버다. 링크가 짧게 끊겼다 붙기를 되풀이하면 링크 플랩이라 한다.",
      ["트랜시버", "링크 플랩"], "request"),
    scene("신호", "원격에서 읽는 것", "관리와 에러 번호", [C19, INR, OPT, FLAP, BMC, XID],
      "**BMC**와 **Xid 에러**로 사람이 갈지 정한다",
      "BMC는 OS가 죽어도 살아 있는 관리용 컴퓨터다. Xid 에러 번호는 소프트웨어로 끝날 일인지 사람이 갈 일인지를 가른다.",
      ["BMC", "Xid 에러"], "request"),
    scene("사람", "태워 거르고, 대신 손을 빌린다", "인수와 운영", [C19, INR, OPT, FLAP, BMC, XID, BI, RH],
      "**번인**은 받기 전, **리모트 핸즈**는 받은 뒤다",
      "넘겨받기 전 며칠 돌려 불량을 거르는 시험이 번인이고, 데이터센터 직원이 대신 작업하는 서비스가 리모트 핸즈다.",
      ["번인", "리모트 핸즈"], "request"),
  ],
};

const SB: Box = ["SuperBench", "결함 노드 10.36%"];
const HPN: Box = ["알리바바 HPN", "월 0.057%"];
const CLEAN: Box = ["제조사 절차", "검사 후 세척"];
const PRICE: Box = ["요금표 정리", "2차 자료"];
const TERMS: Box = ["약관", "별도 약정"];
const DISK: Box = ["디스크 반납", "가입은 고장 전"];

export const SOURCE: ShortExplainerSpec = {
  id: "dcrack-source",
  tag: "근거의 종류",
  question: "원문엔 뭐라 적혔나?",
  scenes: [
    scene("실측", "불량률과 고장률은 운영 회사가 쟀다", "논문 두 편", [SB, HPN],
      "**SuperBench**는 노드, **알리바바 HPN**은 링크 단위다",
      "SuperBench는 구축 중 결함 노드 10.36%를, 알리바바 HPN은 링크 월 고장 0.057%를 공개했다.",
      ["SuperBench", "알리바바 HPN"]),
    scene("절차", "세척 순서와 요금 구조", "문서와 2차 정리", [SB, HPN, CLEAN, PRICE],
      "**제조사 절차**는 순서를, **요금표 정리**는 과금 구조를 준다",
      "제조사 절차는 검사, 건식, 재검사, 습식 직후 건식 순이다. 요금표 정리는 과금 단위가 실제 비용을 바꾼다고 적었다.",
      ["제조사 절차", "요금표 정리"], "request"),
    scene("계약", "요금과 반납은 계약이 정한다", "약관과 서비스", [SB, HPN, CLEAN, PRICE, TERMS, DISK],
      "**약관**과 **디스크 반납**은 사고 전에 확인한다",
      "국내 약관은 부가 서비스 요금을 별도 약정에 둔다. 디스크 반납 면제는 고장 나기 전에 가입해야 한다.",
      ["약관", "디스크 반납"], "request"),
  ],
};

const BEFORE: Box = ["들여오기 전", "랙·리프트·목록"];
const RACKIT: Box = ["실장", "아래부터 한 대"];
const SAFE: Box = ["둘이서", "안전과 대조"];
const TEST: Box = ["인수 시험", "아래층부터"];
const XREAD: Box = ["Xid 읽기", "사람 보낼지"];
const LOG: Box = ["반출 대장", "시리얼번호"];

export const OPERATIONS: ShortExplainerSpec = {
  id: "dcrack-ops",
  tag: "현장 절차",
  question: "어떤 순서로 하나?",
  scenes: [
    scene("반입", "랙 깊이와 리프트부터 정한다", "그다음 실장", [BEFORE, RACKIT],
      "**들여오기 전** 준비가 없으면 **실장**이 멈춘다",
      "들여오기 전에 랙 깊이와 구멍 모양, 리프트 정격, 반입 목록을 맞춘다. 실장은 아래부터 한 번에 한 대씩 한다.",
      ["들여오기 전", "실장"], "request"),
    scene("안전", "무게와 소음 때문에 둘이 한다", "그다음 시험", [BEFORE, RACKIT, SAFE, TEST],
      "**둘이서** 작업하고 **인수 시험**은 아래층부터 쌓는다",
      "130kg 서버와 귀마개, 열복도 때문에 둘이서 일한다. 인수 시험은 GPU 개수 확인부터 실제 모델 학습까지 올라간다.",
      ["둘이서", "인수 시험"], "request"),
    scene("운영", "원격으로 읽고, 나갈 때는 적는다", "Xid와 대장", [BEFORE, RACKIT, SAFE, TEST, XREAD, LOG],
      "**Xid 읽기**로 판단하고 **반출 대장**에 남긴다",
      "운영 중에는 Xid 읽기로 사람을 보낼지 정한다. 고장 디스크는 반출 대장에 시리얼번호를 남기고 내보낸다.",
      ["Xid 읽기", "반출 대장"], "request"),
  ],
};

const PART: Box = ["부품 하나 값", "공개되지 않음", "warn"];
const PROXY: Box = ["링크 단위 값", "분모가 다름"];
const DOA: Box = ["도착 불량률", "계약 안", "warn"];
const KRW: Box = ["국내 요금", "별도 약정", "warn"];
const ANEC: Box = ["경험담", "크기 감각만"];
const SPARE: Box = ["예비품과 계약", "남는 고장 몫"];

export const LIMITS: ShortExplainerSpec = {
  id: "dcrack-limits",
  tag: "숫자의 경계",
  question: "어디까지 믿을까?",
  scenes: [
    scene("부품", "트랜시버 하나의 불량률은 알 수 없다", "빌린 값의 단위", [PART, PROXY],
      "**부품 하나 값** 대신 **링크 단위 값**을 빌린다",
      "부품 하나 값은 공개 자료로 알 수 없다. 링크 단위 값은 419건 중 35건, 6.04%, 월 0.057%처럼 분모가 저마다 다르다.",
      ["부품 하나 값", "링크 단위 값"], "request"),
    scene("비공개", "도착 불량률과 국내 요금도 없다", "계약 안의 숫자", [PART, PROXY, DOA, KRW],
      "**도착 불량률**과 **국내 요금**은 계약 안에 있다",
      "도착 불량률은 반품 계약 안에서 처리된다. 국내 요금은 문의나 견적, 별도 약정이라 구조만 가져온다.",
      ["도착 불량률", "국내 요금"], "request"),
    scene("고르기", "못 막는 고장은 예비품으로 받는다", "처음 질문으로", [PART, PROXY, DOA, KRW, ANEC, SPARE],
      "**경험담**은 감각으로만, 남는 몫은 **예비품과 계약**이 받는다",
      "경험담은 크기 감각을 맞추는 데까지만 쓴다. 절차로 못 막는 고장은 예비품과 계약으로 받아 낸다.",
      ["경험담", "예비품과 계약"], "request"),
  ],
};
