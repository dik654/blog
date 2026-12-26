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

const MOVE: Box = ["배터리 이전", "랙 8개"];
const PLAN: Box = ["정해진 순서", "전원 모두 끊기"];
const DID: Box = ["실제 작업", "본체와 1번 랙", "warn"];
const FIRE: Box = ["5번 랙 작업", "불이 남", "warn"];
const WHO: Box = ["사람의 순서", "어떻게 지키나"];

export const OVERVIEW: ShortExplainerSpec = {
  id: "dcinc-overview",
  tag: "2025년 화재",
  question: "순서는 지켜졌나?",
  scenes: [
    scene("작업", "밤에 리튬 배터리 묶음을 옮기고 있었다", "국정자원 대전", [MOVE, PLAN],
      "**정해진 순서**는 전원을 모두 끊고 옮기는 것이었다",
      "배터리 이전 작업의 정해진 순서는 장치 전원과 랙 여덟 개의 제어 전원을 모두 끊고 전선을 감싼 뒤 옮기는 것이었다.",
      ["배터리 이전", "정해진 순서"], "request"),
    scene("누락", "실제로는 본체와 첫째 랙만 끊었다", "경찰 결론", [MOVE, PLAN, DID, FIRE],
      "**실제 작업**은 순서를 건너뛰었고 **5번 랙 작업**에서 불이 났다",
      "실제 작업에서는 장치 본체와 1번 랙만 끊었다. 5번 랙 작업 중에 불이 났다.",
      ["실제 작업", "5번 랙 작업"], "request"),
    scene("질문", "종이에 있는 순서를 사람이 지키게 하려면", "이 글의 질문", [MOVE, PLAN, DID, FIRE, WHO],
      "**사람의 순서**가 지켜지는지 확인하는 법을 묻는다",
      "순서는 종이에 있었고 지키지 않았을 뿐이다. 사람의 순서는 왜 그렇게 정해졌고, 지켜지는지는 어떻게 확인할까?",
      ["사람의 순서"], "request"),
  ],
};

const DAY: Box = ["평소", "상주와 순회"];
const PLANNED: Box = ["계획 작업", "대본대로"];
const SOS: Box = ["비상", "갈림길 따라"];
const BACK: Box = ["복구", "다시 켜고 점검"];
const SEAM: Box = ["바뀌는 자리", "사고가 잘 남", "warn"];

export const BLACK_BOX: ShortExplainerSpec = {
  id: "dcinc-four",
  tag: "네 장면",
  question: "사람은 무엇을 오가나?",
  scenes: [
    scene("평소와 작업", "평소에는 돌아보고, 작업은 대본대로", "첫 두 장면", [DAY, PLANNED],
      "**평소**와 **계획 작업**은 손에 드는 문서가 다르다",
      "평소에는 교대로 상주하며 설비를 돌아보고 경보를 받는다. 계획 작업은 미리 정한 일을 대본대로 한 동작씩 한다.",
      ["평소", "계획 작업"], "request"),
    scene("비상과 복구", "예고 없이 온 일과 되돌리는 일", "셋째와 넷째", [DAY, PLANNED, SOS, BACK],
      "**비상**은 갈림길을, **복구**는 되돌리고 돌아보는 일이다",
      "비상은 불이나 정전처럼 예고 없이 온 일을 정해진 갈림길대로 처리한다. 복구는 끈 것을 다시 켜고 무엇이 왜 틀렸는지 본다.",
      ["비상", "복구"], "request"),
    scene("경계", "사고는 장면이 바뀌는 자리에서 잘 난다", "대전과 판교", [DAY, PLANNED, SOS, BACK, SEAM],
      "**바뀌는 자리**에서 사람은 대본보다 기억에 기댄다",
      "대전 화재는 작업 도중 비상으로 넘어갔고, 판교 화재는 비상에서 복구로 넘어가며 오래 막혔다. 바뀌는 자리를 조심한다.",
      ["바뀌는 자리"], "request"),
  ],
};

const SOP: Box = ["SOP", "표준 운영 절차"];
const MOP: Box = ["MOP", "작업 절차서"];
const BOUT: Box = ["되돌리기 계획", "이상하면 실행"];
const EOP: Box = ["EOP", "비상 운영 절차"];
const LOTO: Box = ["LOTO", "잠금과 표지"];
const DR: Box = ["DR과 백업", "훈련해 둔다"];
export const NAMES: ShortExplainerSpec = {
  id: "dcinc-names",
  tag: "업계 이름",
  question: "문서를 뭐라 부르나?",
  scenes: [
    scene("평소와 작업", "늘 하는 일과 한 건의 작업", "SOP와 MOP", [SOP, MOP],
      "**SOP**는 늘 하는 일, **MOP**는 한 건의 대본이다",
      "정상 운영의 상위 문서가 SOP이고, 핵심 부하에 영향을 줄 작업을 한 단계씩 적은 대본이 MOP다.",
      ["SOP", "MOP"], "request"),
    scene("이상", "예상과 다를 때와 사건이 났을 때", "back-out과 EOP", [SOP, MOP, BOUT, EOP],
      "**되돌리기 계획**은 작업 안에, **EOP**는 사건에 쓴다",
      "결과가 예상과 다르면 되돌리기 계획을 실행한다. 이상 사건이 일어나면 EOP를 발동해 순서대로 실행한다.",
      ["되돌리기 계획", "EOP"], "request"),
    scene("손과 사본", "전기를 잠그고 서비스를 이어 둔다", "LOTO와 DR", [SOP, MOP, BOUT, EOP, LOTO, DR],
      "**LOTO**로 잠그고, **DR과 백업**은 훈련해 둔다",
      "전원이 다시 들어오지 않게 잠그는 것이 LOTO다. DR과 백업은 다르며, 어느 쪽이든 훈련해 보지 않으면 사고 날 처음 한다.",
      ["LOTO", "DR과 백업"], "request"),
  ],
};

const STAT: Box = ["업계 통계", "조사 응답"];
const STATV: Box = ["사람 실수", "절차 미준수 59%", "store"];
const AUDIT: Box = ["감사와 수사", "빈칸을 말함"];
const GOV: Box = ["정부 조사", "판교의 구조"];
const RULE: Box = ["보호지침", "설비와 훈련"];
const MIN: Box = ["최소선", "칸 채우기는 조직"];

export const SOURCE: ShortExplainerSpec = {
  id: "dcinc-source",
  tag: "근거의 종류",
  question: "원문은 뭘 말하나?",
  scenes: [
    scene("통계", "사람 요인이 크다는 것은 조사 응답이다", "Uptime 2026", [STAT, STATV],
      "**업계 통계**의 59%는 **사람 실수** 장애 안의 몫이다",
      "업계 통계에서 사람 실수 장애의 59%가 절차 미준수였다. 운영자 조사 응답이지 우리 센터의 확률은 아니다.",
      ["업계 통계", "사람 실수"]),
    scene("조사", "어느 칸이 비었는지는 감사와 수사가 말한다", "대전과 판교", [STAT, STATV, AUDIT, GOV],
      "**감사와 수사**, **정부 조사**는 빈 곳을 짚는다",
      "감사와 수사는 대전의 원인과 계약 구조를, 정부 조사는 판교의 전력과 도구 구조를 말한다.",
      ["감사와 수사", "정부 조사"]),
    scene("고시", "고시는 설비와 훈련의 최소선이다", "2024년 제2024-19호", [STAT, STATV, AUDIT, GOV, RULE, MIN],
      "**보호지침**은 **최소선**을 정하고 칸은 조직이 채운다",
      "보호지침은 배터리 격실과 분기 모의훈련 같은 최소선을 정한다. 그 위에서 칸을 채우게 만드는 일은 운영 조직의 몫이다.",
      ["보호지침", "최소선"], "request"),
  ],
};

const ROSTER: Box = ["교대표", "밤의 자격자"];
const HAND: Box = ["인수인계", "평소와 다른 것"];
const STEP: Box = ["단계 기록", "예상 결과와 서명"];
const DRL: Box = ["훈련", "분기마다"];
const DOOR: Box = ["출입과 소방", "미리 알린다"];
const ON: Box = ["복전 순서", "망부터 서비스"];

export const OPERATIONS: ShortExplainerSpec = {
  id: "dcinc-ops",
  tag: "매일의 장치",
  question: "칸은 어떻게 채우나?",
  scenes: [
    scene("사람", "누가 있고 무엇이 달라졌는지 적는다", "교대와 인수", [ROSTER, HAND],
      "**교대표**와 **인수인계**가 밤의 사람과 상태를 적는다",
      "교대표는 오늘 밤 장비를 조작할 수 있는 사람을 적는다. 인수인계는 정비 모드처럼 평소와 다른 상태를 넘긴다.",
      ["교대표", "인수인계"], "request"),
    scene("기록", "재서 맞아야 다음 칸으로 간다", "그리고 훈련", [ROSTER, HAND, STEP, DRL],
      "**단계 기록**은 막고, **훈련**은 손에 남긴다",
      "단계 기록에는 예상 결과와 두 사람의 서명을 남긴다. 훈련은 분기마다 실제 손동작까지 해 본다.",
      ["단계 기록", "훈련"], "request"),
    scene("비상", "소방과 복전까지 순서를 정한다", "다시 켤 때도", [ROSTER, HAND, STEP, DRL, DOOR, ON],
      "**출입과 소방**, **복전 순서**도 미리 적는다",
      "출입과 소방 개입은 비상 절차에 함께 넣는다. 복전 순서는 망, 인증과 DNS, 저장소, 서버, 서비스 순이다.",
      ["출입과 소방", "복전 순서"], "request"),
  ],
};

const UNK: Box = ["SBG2 화재", "원인 미확정", "warn"];
const NOLOG: Box = ["운전 기록", "남지 않음", "warn"];
const CUT: Box = ["전원 차단", "늦어짐"];
const HALL: Box = ["방화 기준", "충전 설비까지"];
const EDGE: Box = ["숫자의 경계", "해석과 진술"];
const PRACT: Box = ["밟아 본 순서", "지난 분기에"];

export const LIMITS: ShortExplainerSpec = {
  id: "dcinc-limits",
  tag: "남은 경계",
  question: "무엇을 모르나?",
  scenes: [
    scene("미확정", "보고서가 있어도 원인을 못 정하기도 한다", "2021년 OVH", [UNK, NOLOG],
      "**SBG2 화재**는 원인 미확정이고 **운전 기록**도 없었다",
      "SBG2 화재는 공식 보고서도 발화 원인을 확정하지 않았다. 고장 순간의 UPS 운전 기록도 없었다.",
      ["SBG2 화재", "운전 기록"], "request"),
    scene("차단", "끊을 길과 방화 범위도 미리 정한다", "BEA-RI의 권고", [UNK, NOLOG, CUT, HALL],
      "**전원 차단** 절차와 **방화 기준**이 함께 필요하다",
      "소방은 살아 있는 전기 때문에 전원 차단을 기다렸다. 조사기관은 충전 설비가 있는 방까지 방화 기준을 적용하라고 권고했다.",
      ["전원 차단", "방화 기준"], "request"),
    scene("기준", "문서가 있는지보다 밟아 봤는지 묻는다", "처음 질문으로", [UNK, NOLOG, CUT, HALL, EDGE, PRACT],
      "**숫자의 경계**를 적고 **밟아 본 순서**를 묻는다",
      "숫자의 경계는 18칸이 해석이고 교대 이야기가 진술이라는 데 있다. 지난 분기에 밟아 본 순서가 기준이다.",
      ["숫자의 경계", "밟아 본 순서"], "request"),
  ],
};
