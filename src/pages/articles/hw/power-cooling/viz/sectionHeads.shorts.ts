import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 절 머리 그림(gpu/hw-power-cooling): #power-heat, #cooling-path, #release-gate. 숫자는 본문에 있는 값만 쓴다.
 */
const N = (id: string, label: string, role: string, col: number, row: number, tone: ShortNode["tone"] = "base"): ShortNode =>
  ({ id, label, role, x: C[col], y: R[row], tone });

// 왼쪽 위에서 시작해 ㄹ자로 내려가는 한 줄기 길. 앞의 count개 상자만 그리고 마지막 상자를 강조한다.
const SNAKE = [[0, 0], [1, 0], [1, 1], [0, 1], [0, 2], [1, 2]] as const;
function chain(boxes: readonly (readonly [string, string, ShortNode["tone"]?])[], count: number, added = 1): ShortDiagram {
  const nodes = boxes.slice(0, count).map(([label, role, tone], i) => N(`n${i}`, label, role, SNAKE[i][0], SNAKE[i][1], tone));
  const edges = nodes.slice(1).map((node, i) => ({ from: nodes[i].id, to: node.id }));
  return {
    nodes,
    edges,
    highlight: nodes.slice(-added).map((node) => node.id),
    pulses: edges.slice(-1).map((edge) => ({ ...edge, kind: "payload" as const })),
  };
}

const POWER_BOXES = [
  ["명판 정격", "공급 설계 상한", "muted"],
  ["부품 TDP", "냉각 설계 입력", "muted"],
  ["실측 입력", "PSU 입력 값", "accent"],
  ["함께 잡힘", "PSU 손실·fan"],
  ["네 시점", "idle~burst", "store"],
  ["방의 열", "2 kW → 약 2 kW", "warn"],
] as const;

export const POWER_HEAT_SHORT: ShortExplainerSpec = {
  id: "pc-wall-power",
  tag: "입력 전력",
  question: "어느 값이 방의 열일까?",
  scenes: [
    {
      label: "세 값",
      title: "명판·TDP는 설계 값이고 실측 입력은 잰 값이다",
      subtitle: "최대 정격, 부품 설계, 실제 입력",
      diagram: chain(POWER_BOXES, 3, 3),
      takeaway: "**실측 입력**을 **명판 정격**이나 **부품 TDP**로 대신하지 않는다",
      narration: "명판 정격은 안전과 공급을 설계할 때 보는 최대값이고, 부품 TDP는 해당 부품을 식히는 설계의 입력이다. 실측 입력은 특정 작업 중 PSU 입력에 실제로 들어간 값이다.",
      mentions: ["명판 정격", "부품 TDP", "실측 입력"],
    },
    {
      label: "포함",
      title: "콘센트에서 재면 PSU 손실과 팬 전력까지 포함된다",
      subtitle: "memory와 drive의 몫까지",
      diagram: chain(POWER_BOXES, 4),
      takeaway: "**실측 입력**에는 주변 부품의 몫도 **함께 잡힘**",
      narration: "실측 입력에는 PSU 손실과 fan, memory, drive의 몫이 함께 잡힘을 잊지 않는다.",
      mentions: ["실측 입력", "함께 잡힘", "PSU"],
    },
    {
      label: "시점",
      title: "유휴 전력과 중앙값, p95, 순간 최대 전력을 모두 기록한다",
      subtitle: "firmware·power cap·ambient 고정",
      diagram: chain(POWER_BOXES, 5),
      takeaway: "**네 시점**을 같은 조건에서 기록한다",
      narration: "firmware, power cap, ambient를 같게 두고 idle, median, p95와 짧은 burst의 네 시점을 모두 기록한다.",
      mentions: ["네 시점", "idle", "burst"],
    },
    {
      label: "열",
      title: "입력이 지속 2 kW면 방의 열도 약 2 kW다",
      subtitle: "장시간 평균에서",
      diagram: chain(POWER_BOXES, 6),
      takeaway: "**방의 열**은 지속 입력 전력으로 잡는다",
      narration: "서버 밖으로 열이 아닌 모습으로 나가는 에너지가 거의 없으면, 지속 입력 2 kW는 방의 열 약 2 kW가 된다. 부품 TDP 합이나 PSU 정격만으로 대신하지 않는다.",
      mentions: ["방의 열", "2 kW", "부품 TDP"],
    },
  ],
};

const COOL_BOXES = [
  ["칩의 열", "junction"],
  ["받는 쪽", "방열판·냉판", "accent"],
  ["옮기는 쪽", "공기·냉각수"],
  ["열교환기", "시설 경계"],
  ["실외 방출", "facility", "store"],
  ["같은 기록", "온도·유량·압력", "warn"],
] as const;

export const COOLING_PATH_SHORT: ShortExplainerSpec = {
  id: "pc-cooling-path",
  tag: "냉각 경로",
  question: "열은 어디서 막힐까?",
  scenes: [
    {
      label: "받아 옮김",
      title: "칩의 열을 받아 공기나 냉각수가 싣고 간다",
      subtitle: "공랭과 direct liquid cooling",
      diagram: chain(COOL_BOXES, 3, 3),
      takeaway: "**칩의 열**은 **받는 쪽**을 거쳐 **옮기는 쪽**으로 간다",
      narration: "칩의 열은 공랭에서는 방열판이, direct liquid cooling에서는 냉판이 받는 쪽이다. 옮기는 쪽에서는 fan이 공기를, pump가 냉각수를 흘린다.",
      mentions: ["칩의 열", "받는 쪽", "옮기는 쪽", "냉판"],
    },
    {
      label: "넘기기",
      title: "어느 방식이든 시설로 넘기는 경계가 있다",
      subtitle: "침지 방식도 마찬가지",
      diagram: chain(COOL_BOXES, 4),
      takeaway: "침지라고 해도 **열교환기**는 남는다",
      narration: "침지 방식에도 열교환기와 시설의 물 또는 공기 쪽 경계가 필요하다.",
      mentions: ["열교환기"],
    },
    {
      label: "버리기",
      title: "시설이 그 열을 밖으로 버려야 끝난다",
      subtitle: "facility 쪽 capacity",
      diagram: chain(COOL_BOXES, 5),
      takeaway: "**실외 방출**까지 이어져야 열이 빠진다",
      narration: "실외 방출까지 길이 이어져야 열이 건물에서 빠진다. 그래서 facility 쪽이 받을 수 있는 용량도 확인한다.",
      mentions: ["실외 방출", "facility"],
    },
    {
      label: "확인",
      title: "같은 측정 기록에서 구간별 값을 확인한다",
      subtitle: "leak·fan·pump 고장까지",
      diagram: chain(COOL_BOXES, 6),
      takeaway: "방법 이름보다 **같은 기록**이 먼저다",
      narration: "칩 온도, inlet 상태, 유량, 압력, leak 감지, fan과 pump 고장을 같은 기록에 담아야 막힌 구간을 찾는다.",
      mentions: ["같은 기록", "유량", "압력"],
    },
  ],
};

const GATE_BOXES = [
  ["조건 고정", "환경·작업·계측"],
  ["예열", "idle→burst"],
  ["같은 시각", "전력·온도·작업", "store"],
  ["하나 뺀다", "feed·fan·pump", "warn"],
  ["확인", "alarm·SLO·복구"],
  ["되돌림", "이전 cap·rack", "accent"],
] as const;

export const RELEASE_GATE_SHORT: ShortExplainerSpec = {
  id: "pc-release-gate",
  tag: "채택 시험",
  question: "랙을 언제 채택할까?",
  scenes: [
    {
      label: "기록",
      title: "조건을 고정하고 예열한 뒤 같은 시각에 적는다",
      subtitle: "idle → sustained → burst",
      diagram: chain(GATE_BOXES, 3, 3),
      takeaway: "**조건 고정**과 **예열** 뒤의 **같은 시각** 값을 견준다",
      narration: "환경 온도, 작업 버전, firmware, fan과 pump 정책, power cap, 계측 위치의 조건 고정이 먼저다. 예열은 idle, sustained, burst 순서로 하고, 입력 전력과 온도, clock, 유효 작업량을 같은 시각에 저장한다.",
      mentions: ["조건 고정", "예열", "같은 시각", "온도"],
    },
    {
      label: "고장",
      title: "급전 경로·PSU·팬·펌프 중 하나를 제외한다",
      subtitle: "남은 경로로 버티는지",
      diagram: chain(GATE_BOXES, 4),
      takeaway: "일부러 **하나 뺀다**",
      narration: "전원 경로나 fan, pump 가운데 하나 뺀다. 남은 경로로 작업이 이어지는지 본다.",
      mentions: ["하나 뺀다", "fan", "pump"],
    },
    {
      label: "확인",
      title: "경보와 복구가 약속대로 움직이는지 본다",
      subtitle: "alarm·power cap·SLO·복구",
      diagram: chain(GATE_BOXES, 5),
      takeaway: "뺀 상태에서 **alarm**과 **SLO**를 **확인**한다",
      narration: "하나를 잃은 상태에서 alarm, power cap, SLO와 복구를 확인한다. leak이나 과열, sensor 불일치에는 안전하게 멈추는 동작을 요구한다.",
      mentions: ["확인", "alarm", "SLO", "복구"],
    },
    {
      label: "판정",
      title: "어느 관문이든 실패하면 되돌린다",
      subtitle: "이전 power cap과 rack 구성",
      diagram: chain(GATE_BOXES, 6),
      takeaway: "실패한 관문이 있으면 **되돌림**이 답이다",
      narration: "어느 관문이든 실패하면 이전 power cap과 rack 구성으로 되돌림을 실행한다.",
      mentions: ["되돌림"],
    },
  ],
};
