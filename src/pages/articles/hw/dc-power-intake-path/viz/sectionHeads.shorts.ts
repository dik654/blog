import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 전기 인입 경로 글의 절 머리 흐름 그림. overview, black-box, names, source, operations, limits 절의 h2 바로 아래에 둔다. 숫자는 모두 본문의 값이다. */
type Box = readonly [label: string, role: string, tone?: ShortNode["tone"]];
const POS = [[0, 0], [1, 1], [1, 2], [0, 2], [0, 3], [1, 3]] as const;

/** 앞 count개 상자를 대각선으로 내려가 꺾이는 길에 놓는다. 마지막 두 칸 사이의 점이 이번 장면의 이동이다. */
function chain(boxes: readonly Box[], count: number): ShortDiagram {
  const nodes: ShortNode[] = boxes.slice(0, count).map(([label, role, tone], i) => ({ id: `p${i}`, label, role, tone: tone ?? "base", x: C[POS[i][0]], y: R[POS[i][1]] }));
  const edges = nodes.slice(1).map((node, i) => ({ from: nodes[i].id, to: node.id }));
  return { nodes, edges, highlight: [nodes[nodes.length - 1].id], pulses: edges.slice(-1).map((edge) => ({ ...edge, kind: "request" as const })) };
}

const OVERVIEW_BOXES: readonly Box[] = [
  ["건물 전원", "둘로 나눔", "accent"],
  ["배터리 2대", "같은 방", "warn"],
  ["서버", "함께 꺼짐", "warn"],
  ["서비스", "최대 127시간", "warn"],
];
export const OVERVIEW: ShortExplainerSpec = {
  id: "intake-overview", tag: "전기 인입", question: "둘인데 왜 함께 꺼졌나?",
  scenes: [
    {
      label: "같은 방", title: "전원은 둘인데 배터리는 한 방에 있었다", subtitle: "2022년 10월 15일 판교",
      diagram: chain(OVERVIEW_BOXES, 2),
      takeaway: "**배터리 2대**가 같은 방에 있었다",
      narration: "오후 3시 19분 지하 3층 전기실에서 불이 났다. 그 건물 전원은 둘로 나뉘어 있었지만 배터리 2대는 같은 공간에 있었다.",
      mentions: ["건물 전원", "배터리 2대"],
    },
    {
      label: "함께 멈춤", title: "불 하나에 두 대가 함께 멈췄다", subtitle: "정부 조사 결과",
      diagram: chain(OVERVIEW_BOXES, 3),
      takeaway: "둘 중 하나가 아니라 **서버**까지 꺼졌다",
      narration: "배터리 2대가 함께 멈추자 거기서 전기를 받던 서버는 꺼질 수밖에 없었다.",
      mentions: ["배터리 2대", "서버"],
    },
    {
      label: "번진 피해", title: "골라 끄지 못해 피해가 커졌다", subtitle: "카카오 주요 서비스",
      diagram: chain(OVERVIEW_BOXES, 4),
      takeaway: "**서비스** 장애는 최대 127시간 33분이었다",
      narration: "물이 닿을 구역과 그 구역만 끊을 스위치를 빨리 찾지 못했다. 카카오 주요 서비스의 장애는 최대 127시간 33분 동안 이어졌다.",
      mentions: ["서비스", "127시간"],
    },
  ],
};

const BLACK_BOX_BOXES: readonly Box[] = [
  ["변전소", "전력회사"],
  ["바깥 회선", "건물까지"],
  ["전압 낮춤", "건물 안"],
  ["배터리 장치", "틈을 메움", "accent"],
  ["콘센트 줄", "랙 앞 A·B"],
  ["서버 전원", "두 개", "accent"],
];
export const BLACK_BOX: ShortExplainerSpec = {
  id: "intake-path", tag: "전기 인입", question: "전기는 어디를 지나나?",
  scenes: [
    {
      label: "밖에서", title: "전기는 변전소에서 회선을 타고 온다", subtitle: "여섯 칸 중 첫 두 칸",
      diagram: chain(BLACK_BOX_BOXES, 2),
      takeaway: "**변전소**에서 **바깥 회선**이 건물로 온다",
      narration: "전력회사 변전소에서 나온 전선이 건물로 들어온다. 이 길이 여섯 칸 가운데 변전소와 바깥 회선이다.",
      mentions: ["변전소", "바깥 회선"],
    },
    {
      label: "건물 안", title: "전압을 낮추고 배터리 장치를 지난다", subtitle: "끊기는 틈을 메운다",
      diagram: chain(BLACK_BOX_BOXES, 4),
      takeaway: "서버는 100분의 2초만 끊겨도 꺼진다",
      narration: "건물은 전압 낮춤 칸에서 높은 전압을 낮춘다. 전환에는 0.2초 가까이에서 몇 초가 걸리고, 그 틈은 배터리 장치가 메운다.",
      mentions: ["전압 낮춤", "배터리 장치"],
    },
    {
      label: "랙 앞", title: "콘센트 줄 둘과 서버 전원 둘로 끝난다", subtitle: "여섯 칸의 끝",
      diagram: chain(BLACK_BOX_BOXES, 6),
      takeaway: "칸마다 A와 B **두 줄**을 둔다",
      narration: "랙 앞 콘센트 줄에서 서버 전원 두 개가 전기를 받는다. 이 글은 A와 B 두 줄이 어디서 다시 한 원인을 나눠 갖는지 묻는다.",
      mentions: ["콘센트 줄", "서버 전원"],
    },
  ],
};

const NAMES_BOXES: readonly Box[] = [
  ["수전 설비", "22.9·154kV"],
  ["변압기", "전압 낮춤"],
  ["ALTS", "0.167초", "accent"],
  ["UPS", "배터리 장치", "accent"],
  ["비상 발전기", "몇 시간"],
  ["랙 PDU", "A·B 30A", "accent"],
];
export const NAMES: ShortExplainerSpec = {
  id: "intake-names", tag: "전기 인입", question: "칸마다 이름이 뭘까?",
  scenes: [
    {
      label: "받는 곳", title: "전기를 받아 낮추는 칸이 먼저다", subtitle: "수전 설비와 변압기",
      diagram: chain(NAMES_BOXES, 2),
      takeaway: "**수전 설비** 다음에 **변압기**가 선다",
      narration: "수전 설비가 전력회사 전기를 받아들이고, 변압기가 건물에서 쓰는 전압으로 낮춘다.",
      mentions: ["수전 설비", "변압기"],
    },
    {
      label: "넘기고 메우기", title: "ALTS가 넘기고 UPS가 틈을 메운다", subtitle: "국내 논문의 전환 시간",
      diagram: chain(NAMES_BOXES, 4),
      takeaway: "**ALTS**의 전환은 0.167초 이하다",
      narration: "ALTS가 한 회선에서 다른 회선으로 넘기는 0.167초를 UPS가 배터리로 메운다. UPS는 교류를 직류로 바꿔 배터리를 채우고 다시 교류를 만든다.",
      mentions: ["ALTS", "UPS", "0.167초"],
    },
    {
      label: "이어받기", title: "비상 발전기가 몇 시간을 댄다", subtitle: "배터리가 버티는 사이",
      diagram: chain(NAMES_BOXES, 5),
      takeaway: "**비상 발전기**는 몇 분 안에 켜져야 한다",
      narration: "비상 발전기는 배터리가 버티는 몇 분 안에 켜져 몇 시간 이상 전기를 댄다.",
      mentions: ["비상 발전기"],
    },
    {
      label: "랙 앞", title: "마지막 칸은 랙 PDU다", subtitle: "A와 B에 하나씩",
      diagram: chain(NAMES_BOXES, 6),
      takeaway: "**랙 PDU**는 3절의 30A 줄이다",
      narration: "서버 전원 두 개를 A와 B의 랙 PDU에 하나씩 꽂는다. 3절의 30A 콘센트 줄이 바로 랙 PDU다.",
      mentions: ["랙 PDU", "30A"],
    },
  ],
};

const SOURCE_BOXES: readonly Box[] = [
  ["한전 약관", "공급 전압"],
  ["시행세칙", "회선 구성"],
  ["소방 기준", "자동·20분"],
  ["NEC 조항", "125%→0.8"],
  ["운영자", "8초·40%", "accent"],
];
export const SOURCE: ShortExplainerSpec = {
  id: "intake-rules", tag: "전기 인입", question: "누가 정한 숫자일까?",
  scenes: [
    {
      label: "전기회사", title: "전압과 회선은 약관이 정한다", subtitle: "법과 약관의 몫",
      diagram: chain(SOURCE_BOXES, 2),
      takeaway: "**한전 약관**과 **시행세칙**이 받는 쪽을 정한다",
      narration: "한전 약관은 계약전력에 따른 공급 전압을 정하고, 시행세칙은 22.9kV 2회선을 같은 변전소의 다른 주변압기에서 내는 것을 원칙으로 둔다.",
      mentions: ["한전 약관", "시행세칙"],
    },
    {
      label: "소방", title: "자동 전환은 요구해도 초는 없다", subtitle: "NFTC 102",
      diagram: chain(SOURCE_BOXES, 3),
      takeaway: "**소방 기준**에는 몇 초라는 숫자가 없다",
      narration: "소방 기준은 비상전원의 자동 전환과 20분 이상 작동, 방화구획을 요구한다. 몇 초 안에 켜지라는 말은 없다.",
      mentions: ["소방 기준", "20분"],
    },
    {
      label: "80%", title: "0.8은 미국 전기 규정에서 온다", subtitle: "NEC 210.20",
      diagram: chain(SOURCE_BOXES, 4),
      takeaway: "**NEC 조항**의 125%를 뒤집으면 0.8이다",
      narration: "NEC 조항은 연속 부하의 125% 이상으로 보호장치를 잡으라고 한다. 1을 1.25로 나눈 값이 0.8이다.",
      mentions: ["NEC 조항", "125%"],
    },
    {
      label: "스스로", title: "8초와 40%는 운영자가 정한다", subtitle: "시험과 점검으로 지킨다",
      diagram: chain(SOURCE_BOXES, 5),
      takeaway: "**운영자**가 정한 숫자는 시험과 점검으로 지킨다",
      narration: "서버가 견딜 몇 초와 랙 PDU 하나당 40%는 운영자가 스스로 정하는 값이다.",
      mentions: ["운영자", "40%"],
    },
  ],
};

const OPERATIONS_BOXES: readonly Box[] = [
  ["분기 점검", "무부하도 합격", "warn"],
  ["실부하 시험", "정격 30% 이상", "accent"],
  ["제어 PC", "시험 땐 살아", "warn"],
  ["합계 감시", "36A 대 30A", "accent"],
  ["계획 정전", "점검표"],
  ["열화상", "부하 중 촬영"],
];
export const OPERATIONS: ShortExplainerSpec = {
  id: "intake-test", tag: "전기 인입", question: "시험이 실패를 건드리나?",
  scenes: [
    {
      label: "시험 방식", title: "법정 최소만으로는 부족하다", subtitle: "무부하와 실부하",
      diagram: chain(OPERATIONS_BOXES, 2),
      takeaway: "**분기 점검**은 문구상 무부하로도 합격한다",
      narration: "국내 고시의 분기 점검은 무부하 시험도 허용한다. 실부하 시험은, 미국 NFPA 110 요약 자료에 따르면 정격 30% 이상이나 제조사 최소 배기 온도를 지키는 부하로 돌리라고 한다.",
      mentions: ["분기 점검", "실부하 시험"],
    },
    {
      label: "빠진 경로", title: "살아 있던 PC가 실제 정전에 꺼졌다", subtitle: "경험담",
      diagram: chain(OPERATIONS_BOXES, 4),
      takeaway: "그 사례는 **제어 PC**가 꺼져 발전기가 안 켜졌다",
      narration: "서버실 차단기만 내리는 시험에서는 제어 PC가 늘 살아 있었다. 매일의 40% 한도는 합계 감시로 지키며, 36A를 30A와 견준다.",
      mentions: ["제어 PC", "합계 감시"],
    },
    {
      label: "현장", title: "정전과 열은 미리 점검한다", subtitle: "공사 정전과 접속부",
      diagram: chain(OPERATIONS_BOXES, 6),
      takeaway: "**계획 정전**은 공짜로 얻는 실전 시험이다",
      narration: "한전 공사로 전기가 멈추는 계획 정전 전에는 연료와 배터리를 본다. 접속부의 열은 열화상으로 부하가 걸린 상태에서 찍는다.",
      mentions: ["계획 정전", "열화상"],
    },
  ],
};

const LIMITS_BOXES: readonly Box[] = [
  ["화재", "먼저 전기 차단", "warn"],
  ["차단 범위", "구역별 지도", "accent"],
  ["남는 에너지", "배터리·콘덴서", "warn"],
  ["랙 잠금", "시험까지"],
  ["40% 전제", "균등·단상"],
  ["3·8초·10분", "한 운영자 값"],
];
export const LIMITS: ShortExplainerSpec = {
  id: "intake-off", tag: "전기 인입", question: "끄면 어디까지 꺼지나?",
  scenes: [
    {
      label: "끄는 쪽", title: "불이 나면 어디까지 끊을지 답해야 한다", subtitle: "지도가 없으면 전부",
      diagram: chain(LIMITS_BOXES, 2),
      takeaway: "**차단 범위** 지도가 없으면 건물을 다 끈다",
      narration: "화재 때 소방은 물을 쓰기 전에 전기를 끊으라고 한다. 차단 범위를 바로 답하지 못하면 건물 전체를 끈다.",
      mentions: ["화재", "차단 범위"],
    },
    {
      label: "남는 전기", title: "끊었다고 죽은 것이 아니다", subtitle: "랙 단위 잠금",
      diagram: chain(LIMITS_BOXES, 4),
      takeaway: "**남는 에너지**를 빼고 시험까지 해야 끝이다",
      narration: "UPS 배터리와 콘덴서처럼 남는 에너지가 있어서, 랙 잠금, 곧 잠금과 표지는 랙 단위로 걸고 남은 에너지를 뺀 뒤 죽었는지 시험한다.",
      mentions: ["남는 에너지", "랙 잠금"],
    },
    {
      label: "숫자의 경계", title: "40%와 3·8초에는 전제가 있다", subtitle: "일반 법칙이 아니다",
      diagram: chain(LIMITS_BOXES, 6),
      takeaway: "**40% 전제**는 균등 분담과 단상 합계다",
      narration: "40% 전제는 서버 전원이 반씩 나눠 드는 것과 단상 랙 합계다. 3초, 8초, 10분은 한 운영자가 공개한 자기 센터 기준이다.",
      mentions: ["40% 전제", "10분"],
    },
  ],
};
