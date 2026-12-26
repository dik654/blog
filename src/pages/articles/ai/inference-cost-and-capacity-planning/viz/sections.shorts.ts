import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 절 머리의 작은 흐름 그림. 절 하나에 묶음 하나이고, 숫자는 그 절 본문의 값(대부분 설명용 가정)이다. */
type Box = readonly [label: string, role: string];
/** 상자는 왼쪽 위 → 오른쪽 위 → 오른쪽 아래 → 왼쪽 아래 → 다음 줄 순서로 놓고 선이 그 길을 따라간다. */
const SLOTS = [
  [C[0], R[0]],
  [C[1], R[0]],
  [C[1], R[1]],
  [C[0], R[1]],
  [C[0], R[2]],
  [C[1], R[2]],
] as const;
function D(boxes: readonly Box[], lit: readonly number[]): ShortDiagram {
  const nodes: ShortNode[] = boxes.map(([label, role], i) => ({ id: `n${i}`, label, role, x: SLOTS[i][0], y: SLOTS[i][1], tone: lit.includes(i) ? "accent" : "base" }));
  const edges = nodes.slice(1).map((node, i) => ({ from: nodes[i].id, to: node.id }));
  const last = edges.at(-1);
  return { nodes, edges, highlight: lit.map((i) => `n${i}`), pulses: last ? [{ ...last, kind: "request" }] : [] };
}

const PEAK: Box = ["첨두 요청", "초당 20건"];
const DEMAND: Box = ["토큰 수요", "6,000/s"];
const PER: Box = ["요청 한 건", "300토큰"];
const SIX: Box = ["GPU 6장", "여유 없음"];
const NINE: Box = ["GPU 9장", "계획 6,300"];

export const PROBLEM_SHORT: ShortExplainerSpec = {
  id: "cost-problem",
  tag: "장수 계산",
  question: "GPU 몇 장이 필요할까?",
  scenes: [
    {
      label: "수요",
      title: "바쁜 시간의 요청을 토큰 수요로 바꾼다",
      subtitle: "요청 한 건은 300토큰",
      diagram: D([PEAK, PER, DEMAND], [2]),
      takeaway: "**토큰 수요**는 초당 20건 × 300개다",
      narration: "첨두 요청이 초당 20건이고 한 건이 평균 300토큰이면 토큰 수요는 초당 6,000개다. 설명용 가정이다.",
      mentions: ["첨두 요청", "토큰 수요", "초당 20건"],
    },
    {
      label: "6장",
      title: "6장은 수요와 딱 맞지만 여유가 없다",
      subtitle: "장당 초당 1,000토큰",
      diagram: D([PEAK, PER, DEMAND, SIX], [3]),
      takeaway: "**GPU 6장**은 이용률 100%라 계획으로는 모자란다",
      narration: "GPU 6장이면 원시 처리량이 6,000이라 토큰 수요를 겨우 맞춘다. 이용률 100%에서는 지연이 급등하므로 그대로 계획하지 않는다.",
      mentions: ["GPU 6장", "토큰 수요"],
    },
    {
      label: "9장",
      title: "70%까지만 쓰기로 하면 9장이다",
      subtitle: "6,000 ÷ 700을 올림",
      diagram: D([PEAK, PER, DEMAND, SIX, NINE], [4]),
      takeaway: "**GPU 9장**의 계획 용량은 6,300이다",
      narration: "장당 1,000의 70%인 700으로 6,000을 나누면 8.57이라 올려서 GPU 9장을 둔다. 계획 용량 6,300은 첨두보다 5% 많다.",
      mentions: ["GPU 9장"],
    },
  ],
};

const HOUR: Box = ["GPU 1시간", "$2 가정"];
const RATE: Box = ["처리량", "1,000토큰/s"];
const TOKENS: Box = ["낸 토큰", "360만 개"];
const PERM: Box = ["백만 토큰", "$0.56"];
const PERR: Box = ["요청당", "약 $0.000185"];

export const COST_SHORT: ShortExplainerSpec = {
  id: "cost-token",
  tag: "원가",
  question: "토큰 하나에 얼마일까?",
  scenes: [
    {
      label: "한 시간",
      title: "GPU 한 장을 한 시간 빌린 값에서 출발한다",
      subtitle: "놀아도 시간은 센다",
      diagram: D([HOUR, RATE, TOKENS], [2]),
      takeaway: "**낸 토큰**은 1,000/s × 3,600초다",
      narration: "GPU 1시간을 $2로 가정하고 초당 1,000토큰을 내면 한 시간에 낸 토큰은 3,600,000개다.",
      mentions: ["GPU 1시간", "낸 토큰"],
    },
    {
      label: "토큰당",
      title: "값을 토큰 수로 나누면 토큰당 비용이다",
      subtitle: "$2 ÷ 3,600,000",
      diagram: D([HOUR, RATE, TOKENS, PERM], [3]),
      takeaway: "**백만 토큰**에 $0.56이 든다",
      narration: "시간값 $2를 낸 토큰 수로 나눠 백만 토큰당으로 바꾸면 $0.56이다. 처리량이 늘지 않은 채 GPU만 늘면 이 값이 오른다.",
      mentions: ["백만 토큰", "낸 토큰"],
    },
    {
      label: "요청당",
      title: "같은 값을 완료 요청 수로도 나눈다",
      subtitle: "초당 3건 가정",
      diagram: D([HOUR, RATE, TOKENS, PERM, PERR], [4]),
      takeaway: "**요청당** 비용은 1,000건에 약 $0.19다",
      narration: "완료 요청이 초당 3건이면 한 시간에 10,800건이다. 요청당 비용은 약 $0.000185이고 1,000건이면 약 $0.19다.",
      mentions: ["요청당"],
    },
  ],
};

const DOLLAR: Box = ["달러당", "500 대 600"];
const SRV_A: Box = ["서버 A", "$2에 1,000"];
const SRV_B: Box = ["서버 B", "$3에 1,800"];
const WATT: Box = ["와트당", "1.43개/J"];
const TCO: Box = ["소유 원가", "약 $1/시간"];
const UTIL: Box = ["이용률 40%", "$2.5/시간"];

export const EFFICIENCY_SHORT: ShortExplainerSpec = {
  id: "cost-efficiency",
  tag: "서버 비교",
  question: "어느 서버가 더 나을까?",
  scenes: [
    {
      label: "달러",
      title: "비싼 GPU가 달러당 토큰은 더 낼 수 있다",
      subtitle: "$2에 1,000, $3에 1,800",
      diagram: D([SRV_A, SRV_B, DOLLAR], [2]),
      takeaway: "**달러당** 처리량은 600 쪽이 20% 높다",
      narration: "달러당 처리량은 초당 토큰을 시간값으로 나눈 것이다. 1,000을 $2로 나누면 500, 1,800을 $3로 나누면 600이다.",
      mentions: ["달러당"],
    },
    {
      label: "전력",
      title: "전력도 토큰으로 나눠 본다",
      subtitle: "700 W에 1,000토큰/s",
      diagram: D([SRV_A, SRV_B, DOLLAR, WATT], [3]),
      takeaway: "**와트당** 성능은 벽에서 잰 전력으로 센다",
      narration: "와트당 성능은 초당 토큰을 부하 중 실제 전력으로 나눈 값이다. 700 W에 1,000토큰이면 줄당 1.43개다.",
      mentions: ["와트당"],
    },
    {
      label: "소유",
      title: "사서 쓰면 장비값과 전기료가 함께 든다",
      subtitle: "4년 내내 가동 가정",
      diagram: D([SRV_A, SRV_B, DOLLAR, WATT, TCO], [4]),
      takeaway: "**소유 원가**는 GPU 한 시간에 약 $1이다",
      narration: "$250,000 서버를 4년 내내 쓰면 장비비가 약 $0.89, 전력비가 약 $0.11이라 소유 원가는 GPU 한 시간에 약 $1이다.",
      mentions: ["소유 원가"],
    },
    {
      label: "이용률",
      title: "덜 쓰면 일한 시간의 값이 뛴다",
      subtitle: "$1 ÷ 0.4",
      diagram: D([SRV_A, SRV_B, DOLLAR, WATT, TCO, UTIL], [5]),
      takeaway: "**이용률 40%**면 2.5배가 된다",
      narration: "평균 이용률 40%면 일한 시간당 값이 $2.5로 올라, 쓰는 시간에만 내는 $2 임대 가정과 비슷해진다.",
      mentions: ["이용률 40%"],
    },
  ],
};

const BASE: Box = ["기본 약정", "6장 $5,184"];
const PEAKADD: Box = ["낮 추가", "6장 $2,160"];
const SUM: Box = ["한 달 합", "$7,344"];
const GROW: Box = ["늘리는 법", "TP·복제"];
const AUTO: Box = ["자동 확장", "준비 시간"];
const FRAG: Box = ["남는 조각", "맞는 곳 없음"];

export const SCALING_SHORT: ShortExplainerSpec = {
  id: "cost-scaling",
  tag: "확보 방식",
  question: "GPU는 어떻게 갖출까?",
  scenes: [
    {
      label: "나누기",
      title: "늘 쓰는 몫은 약정, 낮의 몫은 빌린다",
      subtitle: "한 달 $7,344 가정",
      diagram: D([BASE, PEAKADD, SUM], [2]),
      takeaway: "**기본 약정**에 **낮 추가**를 더해 $7,344다",
      narration: "기본 약정 6장은 $5,184이고 낮 추가 6장은 $2,160이다. 12장을 내내 빌리면 $17,280인 것과 견준다.",
      mentions: ["기본 약정", "낮 추가"],
    },
    {
      label: "늘리기",
      title: "복사본을 키우거나 여러 개 둔다",
      subtitle: "scale-up과 scale-out",
      diagram: D([BASE, PEAKADD, SUM, GROW], [3]),
      takeaway: "**늘리는 법**마다 비용 구조가 다르다",
      narration: "늘리는 법은 둘이다. 복사본 하나를 TP로 키우면 GPU 사이 통신이 생기고, 복제하면 가중치 사본이 늘어난다.",
      mentions: ["늘리는 법"],
    },
    {
      label: "자동",
      title: "측정값을 보고 복사본 수를 바꾼다",
      subtitle: "준비에도 시간이 든다",
      diagram: D([BASE, PEAKADD, SUM, GROW, AUTO], [4]),
      takeaway: "**자동 확장**은 준비 시간만큼 앞서야 한다",
      narration: "자동 확장은 지표를 보고 복사본 수를 바꾼다. 새 복사본의 준비 시간이 길면 예상 수요보다 먼저 늘려야 한다.",
      mentions: ["자동 확장", "준비 시간"],
    },
    {
      label: "조각",
      title: "빈 GPU가 있어도 못 쓰는 때가 있다",
      subtitle: "GPU fragmentation",
      diagram: D([BASE, PEAKADD, SUM, GROW, AUTO, FRAG], [5]),
      takeaway: "**남는 조각**은 어느 요청에도 맞지 않는다",
      narration: "8장 node 두 대에 2장씩 비어 있으면 합은 4장이지만 TP 4 복사본은 뜨지 못한다. 이런 남는 조각이 이용률을 깎는다.",
      mentions: ["남는 조각"],
    },
  ],
};
