import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 전기요금 글의 절 머리 흐름 그림. overview, black-box, names, source, operations, limits 절의 h2 바로 아래에 둔다. 숫자는 모두 본문의 값이고 가정은 narration에 밝힌다. */
type Box = readonly [label: string, role: string, tone?: ShortNode["tone"]];
const POS = [[0, 0], [1, 1], [1, 2], [0, 2], [0, 3], [1, 3]] as const;

/** 앞 count개 상자를 대각선으로 내려가 꺾이는 길에 놓는다. 마지막 두 칸 사이의 점이 이번 장면의 이동이다. */
function chain(boxes: readonly Box[], count: number): ShortDiagram {
  const nodes: ShortNode[] = boxes.slice(0, count).map(([label, role, tone], i) => ({ id: `p${i}`, label, role, tone: tone ?? "base", x: C[POS[i][0]], y: R[POS[i][1]] }));
  const edges = nodes.slice(1).map((node, i) => ({ from: nodes[i].id, to: node.id }));
  return { nodes, edges, highlight: [nodes[nodes.length - 1].id], pulses: edges.slice(-1).map((edge) => ({ ...edge, kind: "request" as const })) };
}

const OVERVIEW_BOXES: readonly Box[] = [
  ["서버 10대", "GPU 방", "accent"],
  ["번인 4시간", "8월 평일", "warn"],
  ["전기값", "2만 원"],
  ["청구서", "월 33만 원", "warn"],
  ["전력망", "1,500MW 빠짐", "warn"],
];
export const OVERVIEW: ShortExplainerSpec = {
  id: "bill-overview", tag: "전기 요금", question: "네 시간이 왜 1년 갈까?",
  scenes: [
    {
      label: "시험", title: "서버 10대 방이 네 시간 시험한다", subtitle: "8월 목요일 오후(가정)",
      diagram: chain(OVERVIEW_BOXES, 2),
      takeaway: "**번인 4시간**이 평소보다 큰 최대치를 만든다",
      narration: "8월 둘째 주 목요일 오후 3시, 서버 10대 방이 번인 4시간을 돌렸다고 하자(가정).",
      mentions: ["서버 10대", "번인 4시간"],
    },
    {
      label: "두 값", title: "더 쓴 전기와 청구서 증가는 다르다", subtitle: "2만 원과 33만 원",
      diagram: chain(OVERVIEW_BOXES, 4),
      takeaway: "**전기값**은 2만 원, **청구서**는 매달 33만 원이다",
      narration: "그 네 시간의 전기값은 2만 원어치다. 그런데 청구서는 다음 해 7월분까지 매달 33만 원씩 늘어난다.",
      mentions: ["전기값", "청구서"],
    },
    {
      label: "청구서 밖", title: "GPU 부하는 청구서 밖에서도 문제다", subtitle: "2024년 7월 미국 동부",
      diagram: chain(OVERVIEW_BOXES, 5),
      takeaway: "**전력망**에서 1,500MW가 한꺼번에 사라졌다",
      narration: "82초 동안 송전선 고장이 여섯 번 반복되자 데이터센터들이 자체 전원으로 넘어가 전력망에서 약 1,500MW가 빠졌다.",
      mentions: ["전력망", "1,500MW"],
    },
  ],
};

const BLACK_BOX_BOXES: readonly Box[] = [
  ["서버 10대", "GPU 방", "accent"],
  ["계량기", "건물 입구"],
  ["두 숫자", "양·15분 최대", "store"],
  ["안쪽 계측", "PDU·BMC·GPU"],
  ["출렁임", "1초 안팎", "warn"],
];
export const BLACK_BOX: ShortExplainerSpec = {
  id: "bill-meter", tag: "전기 요금", question: "계량기는 무엇을 적나?",
  scenes: [
    {
      label: "입구", title: "청구의 기준은 건물 입구의 계량기다", subtitle: "거래용 계량기",
      diagram: chain(BLACK_BOX_BOXES, 2),
      takeaway: "**계량기**가 청구서의 기준이다",
      narration: "서버 10대 방의 청구서는 건물 입구에 있는 전력회사의 거래용 계량기를 기준으로 한다.",
      mentions: ["서버 10대", "계량기"],
    },
    {
      label: "두 숫자", title: "한 달에 적는 값은 둘이다", subtitle: "양과 15분 평균 최대",
      diagram: chain(BLACK_BOX_BOXES, 3),
      takeaway: "요금은 **두 숫자**에 단가를 곱해 나온다",
      narration: "계량기는 한 달 동안 쓴 양과, 15분씩 평균 낸 전력 가운데 가장 큰 값, 곧 두 숫자를 적는다.",
      mentions: ["두 숫자", "계량기"],
    },
    {
      label: "다른 질문", title: "안쪽 계측은 다른 것을 본다", subtitle: "돈과 설비",
      diagram: chain(BLACK_BOX_BOXES, 5),
      takeaway: "**출렁임**은 15분 평균에 거의 남지 않는다",
      narration: "건물 안에는 안쪽 계측 자리가 더 많다. 1초 안팎의 출렁임은 15분 평균에는 거의 안 보이지만 발전기와 배터리 장치는 그대로 받는다.",
      mentions: ["안쪽 계측", "출렁임"],
    },
  ],
};

const NAMES_BOXES: readonly Box[] = [
  ["전력량요금", "kWh×단가", "accent"],
  ["최대수요", "15분 평균"],
  ["기본요금", "12개월 래칫", "accent"],
  ["계약전력", "넘으면 부가금"],
  ["역률 요금", "90%·95%"],
  ["PUE", "L1·L2·L3"],
];
export const NAMES: ShortExplainerSpec = {
  id: "bill-names", tag: "전기 요금", question: "항목의 이름은 뭘까?",
  scenes: [
    {
      label: "두 갈래", title: "쓴 양은 전력량요금, 순간은 최대수요", subtitle: "3절의 두 값",
      diagram: chain(NAMES_BOXES, 2),
      takeaway: "**전력량요금**과 **최대수요**가 출발이다",
      narration: "전력량요금은 쓴 kWh에 계절·시간대 단가를 곱한 몫이다. 최대수요는 15분 평균 전력의 가장 큰 값이다.",
      mentions: ["전력량요금", "최대수요"],
    },
    {
      label: "기본요금", title: "최대수요가 기본요금을 정한다", subtitle: "계약을 넘으면 부가금",
      diagram: chain(NAMES_BOXES, 4),
      takeaway: "**기본요금**은 래칫 대상 달의 최대로 정한다",
      narration: "기본요금은 래칫이 고른 요금적용전력에 kW 단가를 곱한다. 계약전력을 넘으면 초과사용부가금이 붙는다.",
      mentions: ["기본요금", "계약전력"],
    },
    {
      label: "역률", title: "역률이 모자라면 기본요금을 더 받는다", subtitle: "낮과 밤의 기준",
      diagram: chain(NAMES_BOXES, 5),
      takeaway: "**역률 요금**은 낮 90%, 밤 95%가 기준이다",
      narration: "낮에는 지상 역률 90%를 기준으로 기본요금을 더하거나 깎고, 밤에는 진상 역률 95%에 못 미치면 더 받는다.",
      mentions: ["역률 요금", "90%", "95%"],
    },
    {
      label: "재는 자리", title: "효율 지표는 잰 자리를 밝힌다", subtitle: "PUE의 세 단계",
      diagram: chain(NAMES_BOXES, 6),
      takeaway: "**PUE**는 어디서 쟀는지와 함께 읽는다",
      narration: "PUE는 시설 전체 에너지를 IT 에너지로 나눈 값이다. IT 에너지를 UPS 출력, PDU 출력, 장비 입력 중 어디서 쟀는지로 L1·L2·L3를 나눈다.",
      mentions: ["PUE", "L1·L2·L3"],
    },
  ],
};

const SOURCE_BOXES: readonly Box[] = [
  ["약관 68조", "12개월 창"],
  ["요금표", "시간대 단서"],
  ["약관 67조의3", "150~400%"],
  ["약관 41조", "역률 90·95%"],
  ["WP49", "PUE 단계"],
  ["운영자", "언제·어디서", "accent"],
];
export const SOURCE: ShortExplainerSpec = {
  id: "bill-rules", tag: "전기 요금", question: "어디까지가 규칙일까?",
  scenes: [
    {
      label: "래칫", title: "창과 시간대는 원문이 정한다", subtitle: "약관과 요금표",
      diagram: chain(SOURCE_BOXES, 2),
      takeaway: "**요금표**는 중간·최대부하 시간대만 본다",
      narration: "약관 68조는 직전 12개월 가운데 여름·겨울 달과 당월의 최대를 고른다. 요금표 단서는 중간부하와 최대부하 시간대의 최대만 대상으로 둔다.",
      mentions: ["약관 68조", "요금표"],
    },
    {
      label: "벌칙", title: "초과와 역률에도 배율이 있다", subtitle: "약관 원문",
      diagram: chain(SOURCE_BOXES, 4),
      takeaway: "**약관 67조의3**의 부가금은 150~400%다",
      narration: "약관 67조의3은 계약전력을 넘긴 비율에 따라 150%에서 400%를 붙이고, 약관 41조부터 43조는 역률 90%와 95%를 기준으로 한다.",
      mentions: ["약관 67조의3", "약관 41조"],
    },
    {
      label: "나머지", title: "지표와 시점은 운영자의 몫이다", subtitle: "WP49와 운영 결정",
      diagram: chain(SOURCE_BOXES, 6),
      takeaway: "번인 시각과 상한은 **운영자**가 정한다",
      narration: "WP49는 PUE를 잰 자리에 따라 단계로 나눈다. 번인을 언제 할지와 GPU 전력을 얼마로 둘지는 운영자가 정한다.",
      mentions: ["WP49", "운영자"],
    },
  ],
};

const OPERATIONS_BOXES: readonly Box[] = [
  ["출렁임", "0.2~3Hz", "warn"],
  ["발전기", "전압 ±10%", "warn"],
  ["평활", "±0.5%", "accent"],
  ["전력 상한", "700→560W"],
  ["손익분기", "600원"],
  ["최대 감시", "130kW 경보"],
];
export const OPERATIONS: ShortExplainerSpec = {
  id: "bill-cap", tag: "전기 요금", question: "출렁임은 어떻게 받나?",
  scenes: [
    {
      label: "흔들림", title: "GPU가 같은 박자로 오르내린다", subtitle: "벤더 시험",
      diagram: chain(OPERATIONS_BOXES, 2),
      takeaway: "**발전기**는 전압 약 ±10%로 흔들렸다",
      narration: "수천 GPU의 출렁임은 0.2~3Hz에 몰린다. 2.4MW 발전기를 쓴 벤더 시험의 UPS 기본 설정에서 전압이 약 ±10% 흔들렸다.",
      mentions: ["출렁임", "발전기"],
    },
    {
      label: "깎기", title: "배터리로 꼭대기를 깎는다", subtitle: "평활 20%",
      diagram: chain(OPERATIONS_BOXES, 3),
      takeaway: "**평활**로 전압이 ±0.5%가 됐다",
      narration: "같은 벤더 시험에서 UPS가 피크를 최대 20%까지 배터리로 깎는 평활을 켜자 전압은 ±0.5%, 주파수는 −4% 수준이 됐다.",
      mentions: ["평활", "±0.5%"],
    },
    {
      label: "상한", title: "상한은 요금보다 용량 때문에 건다", subtitle: "80장, 가정",
      diagram: chain(OPERATIONS_BOXES, 5),
      takeaway: "처리량 5% 손실의 **손익분기**는 GPU-시간당 600원이다",
      narration: "전력 상한을 700W에서 560W로 내리면(가정) GPU-시간당 약 30원을 아낀다. 처리량이 5% 줄면 손익분기는 GPU-시간 가치 600원이다.",
      mentions: ["전력 상한", "손익분기"],
    },
    {
      label: "감시", title: "지금의 요금적용전력에도 경보를 건다", subtitle: "래칫을 막는 설정",
      diagram: chain(OPERATIONS_BOXES, 6),
      takeaway: "**최대 감시**는 130kW부터 울려야 한다",
      narration: "계약 150kW만 보면 늦다. 최대 감시의 첫 경보선을 지금의 요금적용전력 130kW(가정)에도 건다.",
      mentions: ["최대 감시", "130kW"],
    },
  ],
};

const LIMITS_BOXES: readonly Box[] = [
  ["직접 수전", "약 1,555만 원", "accent"],
  ["코로케이션", "운영사에 냄"],
  ["GPU 센서", "25ms 창", "warn"],
  ["가정값", "8kW·PUE 1.4"],
  ["벤더 시험", "부하 뱅크"],
];
export const LIMITS: ShortExplainerSpec = {
  id: "bill-limits", tag: "전기 요금", question: "무엇이 가정일까?",
  scenes: [
    {
      label: "다른 구조", title: "랙을 빌리면 청구 방식이 다르다", subtitle: "한전이 아니라 운영사",
      diagram: chain(LIMITS_BOXES, 2),
      takeaway: "**코로케이션**은 청구 구조가 다르다",
      narration: "지금까지의 직접 수전 계산과 달리, 코로케이션 고객은 전기요금을 운영사에 낸다.",
      mentions: ["직접 수전", "코로케이션"],
    },
    {
      label: "보고값", title: "서버와 GPU의 값은 그대로 믿지 않는다", subtitle: "센서의 창",
      diagram: chain(LIMITS_BOXES, 4),
      takeaway: "**GPU 센서**는 100ms마다 25ms만 본다",
      narration: "Yang 외(2024)에 따르면 GPU 센서는 A100과 H100에서 100ms마다 25ms만 평균 낸다. 이 계산의 8kW, PUE 1.4 같은 가정값과 구분해 읽는다.",
      mentions: ["GPU 센서", "가정값"],
    },
    {
      label: "시험의 범위", title: "발전기 숫자는 벤더 시험이다", subtitle: "한 시험대의 값",
      diagram: chain(LIMITS_BOXES, 5),
      takeaway: "**벤더 시험**의 값은 그 조건의 값이다",
      narration: "발전기 흔들림 수치는 실제 GPU가 아니라 부하 뱅크로 실측 파형을 재현한 벤더 시험에서 나왔다.",
      mentions: ["벤더 시험", "부하 뱅크"],
    },
  ],
};
