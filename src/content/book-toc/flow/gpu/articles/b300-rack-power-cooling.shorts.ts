// 장면 1 overview, 장면 2 black-box, 장면 3 case, 장면 4 picture, 장면 5 need, 장면 6 names, 장면 7 mechanism, 장면 8 source, 장면 9 comparison, 장면 10 limits
import type { ShortExplainerSpec, ShortNode, ShortPulse } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: gpu/b300-rack-power-cooling. 장 층(2권 3부 12장 시설·검수)의 "전력·냉각" 칸(C1·R0)을 확대한 그림이다.
 * 무대 틀: 주인공 GPU 서버 16대(분홍 원)는 장 그림과 같은 자리(C0·R0)에 있고, 배치에 따라 달라지는 랙별 전력을 따라간다.
 * 숫자는 모두 글에 있는 값이다. 질문 하나: 고른 서버 16대를 랙에서 켜고 식힐 수 있는가?
 */
const ZOOM = { path: ["클러스터", "시설·검수", "전력·냉각"], origin: { x: 222, y: 25 } } as const;

type Role = readonly [role: string, tone?: ShortNode["tone"]];
const SLOTS = [
  { id: "req", label: "GPU 서버", x: C[0], y: R[0] },
  { id: "pwr", label: "전력·냉각", x: C[1], y: R[0] },
  { id: "feed", label: "시설 전원", x: C[0], y: R[1] },
  { id: "rack", label: "랙", x: C[1], y: R[1] },
  { id: "sum", label: "16대 합", x: C[0], y: R[2] },
  { id: "heat", label: "열 방출", x: C[1], y: R[2] },
  { id: "dc", label: "랙 4개", x: C[0], y: R[3] },
  { id: "ac", label: "랙 8개", x: C[1], y: R[3] },
] as const;
type SlotId = (typeof SLOTS)[number]["id"];

const EDGES: readonly [SlotId, SlotId][] = [
  ["req", "pwr"],
  ["pwr", "rack"],
  ["feed", "rack"],
  ["rack", "heat"],
  ["feed", "sum"],
  ["sum", "dc"],
  ["heat", "ac"],
];

/** 장면마다 앞 그림을 그대로 두고 바뀐 상자의 역할만 덮어쓴다. */
function diagram(roles: Partial<Record<SlotId, Role>>, highlight: readonly SlotId[], pulse: readonly [SlotId, SlotId]) {
  const nodes: ShortNode[] = SLOTS.flatMap((slot) => {
    const role = roles[slot.id];
    return role ? [{ ...slot, role: role[0], tone: role[1] ?? (highlight.includes(slot.id) ? "accent" : "base") }] : [];
  });
  const edges = EDGES.filter(([from, to]) => roles[from] && roles[to]).map(([from, to]) => ({ from, to }));
  const pulses: ShortPulse[] = [{ from: pulse[0], to: pulse[1], kind: "payload" }];
  return { nodes, edges, pulses, zoom: ZOOM, highlight: [...highlight] };
}

const R1 = { req: ["16대 배치"], pwr: ["한 장부"], rack: ["4대, 빠듯함", "warn"] } as const;
const R2 = { ...R1, rack: ["4대를 올림"], feed: ["UPS·feed"], heat: ["공기·물로"] } as const;
const R3 = { ...R2, sum: ["232/304kW"] } as const;
const R4 = { ...R3, dc: ["피크 76kW", "warn"], ac: ["39.4kW"] } as const;
const R5 = { ...R4, heat: ["RDHx·DLC"] } as const;
const R6 = { ...R5, feed: ["UPS·PDU"], heat: ["RDHx·CDU"] } as const;
const R7 = { ...R6, pwr: ["N−1 한 행"], heat: ["물 5.0kg/s"] } as const;
const R8 = { ...R7, rack: ["4대 또는 2대"], dc: ["4대씩 배치"], ac: ["2대씩 배치"] } as const;
const R9 = { ...R8, rack: ["권장 18–27°C"], heat: ["26°C는 별도"] } as const;
const R10 = { ...R9, pwr: ["랙별 장부"], heat: ["승인도 아님", "warn"] } as const;

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-b300-power",
  tag: "B300 전력·냉각",
  question: "16대를 켜고 식힐 수 있나?",
  scenes: [
    {
      label: "사건",
      title: "랙에 자리는 있는데 네 번째 서버를 못 켠다",
      subtitle: "1절 · 빈 U는 보장이 아니다",
      diagram: diagram(R1, ["pwr", "rack"], ["req", "pwr"]),
      takeaway: "**GPU 서버** 16대를 켜려면 랙마다 **전력·냉각** 여유가 있어야 한다",
      narration: "GPU 서버 네 대가 랙에 들어가도 전력 사용량이 가장 클 때는 급전이 빠듯해진다. 랙별로 전력·냉각 조건을 한 장부에 적어 함께 확인한다.",
      mentions: ["GPU 서버", "전력·냉각", "한 장부"],
    },
    {
      label: "경로",
      title: "들어온 전력은 열이 되어 밖으로 나가야 한다",
      subtitle: "2절 · 콘센트에서 실외까지",
      diagram: diagram(R2, ["feed", "heat"], ["feed", "rack"]),
      takeaway: "**시설 전원**에서 **열 방출**까지 한 구간만 작아도 묶인다",
      narration: "시설 전원은 UPS와 feed를 거쳐 랙에 닿고, 쓰인 전력은 열이 되어 공기나 물을 타고 열 방출 설비로 간다. 어느 구간 하나가 작으면 전체가 그 값에 묶인다.",
      mentions: ["시설 전원", "랙", "열 방출"],
    },
    {
      label: "16대",
      title: "서버만 더해도 평균 232kW, 피크 304kW다",
      subtitle: "3절 · 공개 planning 값",
      diagram: diagram(R3, ["sum"], ["feed", "sum"]),
      takeaway: "**16대 합**은 서버만 센 값이고 냉각 장치는 빠져 있다",
      narration: "DC 구성에서 대당 14.5kW와 19kW를 곱하면 16대 합은 232/304kW다. 스위치·스토리지·냉각 장치 전력은 아직 들어 있지 않다.",
      mentions: ["16대 합", "232/304kW"],
    },
    {
      label: "밀도",
      title: "4대씩이면 랙 4개, 2대씩이면 랙 8개",
      subtitle: "4절 · 현장 제약이 고른다",
      diagram: diagram(R4, ["dc", "ac"], ["sum", "dc"]),
      takeaway: "**랙 4개**는 **피크 76kW**, **랙 8개**는 39.4kW다",
      narration: "같은 16대를 4대씩 넣은 랙 4개는 랙마다 피크 76kW를 받고, 2대씩 넣은 랙 8개는 39.4kW를 받는다. 랙당 30~40kW만 받는 전산실이라면 4대 랙은 놓지 못한다.",
      mentions: ["랙 4개", "랙 8개", "피크 76kW"],
    },
    {
      label: "냉각",
      title: "물이 서버 안으로 들어가는지가 갈림이다",
      subtitle: "5절 · RDHx와 DLC",
      diagram: diagram(R5, ["heat"], ["rack", "heat"]),
      takeaway: "**열 방출**의 첫 접점이 **RDHx·DLC**를 가른다",
      narration: "RDHx는 서버가 내보낸 더운 공기를 랙 뒤 문에서 물로 식히고, DLC는 cold plate가 서버 안에서 열을 받는다. 둘은 열 방출의 시작점이 달라 누수 경계와 점검 절차도 다르다.",
      mentions: ["RDHx·DLC", "열 방출"],
    },
    {
      label: "장치",
      title: "전기와 물 경로의 네 장치에 선을 긋는다",
      subtitle: "6절 · PDU·UPS·RDHx·CDU",
      diagram: diagram(R6, ["feed", "heat"], ["feed", "rack"]),
      takeaway: "**UPS·PDU**는 전기를, **RDHx·CDU**는 열을 맡는다",
      narration: "UPS·PDU는 시설 전원 쪽에서 부하를 이어 주고 나눠 주며, RDHx·CDU는 열 방출 쪽에서 열을 물로 넘기고 유량을 관리한다. CDU도 chiller까지 대신하지는 않는다.",
      mentions: ["UPS·PDU", "RDHx·CDU", "시설 전원", "열 방출"],
    },
    {
      label: "원장",
      title: "랙 한 행에 전력과 물 유량을 같이 적는다",
      subtitle: "7절 · 90%를 물로, ΔT 10°C",
      diagram: diagram(R7, ["pwr", "heat"], ["rack", "heat"]),
      takeaway: "**N−1 한 행**과 **물 5.0kg/s**를 같이 검산한다",
      narration: "(가정) 평균 열의 90%를 물이 받고 온도차가 10°C면 물 5.0kg/s가 필요하고 피크에서는 약 6.5kg/s다. 급전 하나를 잃은 N−1 한 행도 같은 원장에 둔다.",
      mentions: ["물 5.0kg/s", "N−1 한 행"],
    },
    {
      label: "적용",
      title: "NVIDIA의 두 배치안을 16대에 대 본다",
      subtitle: "8절 · 랙 4개와 8개",
      diagram: diagram(R8, ["dc", "ac", "rack"], ["sum", "dc"]),
      takeaway: "**4대씩 배치**와 **2대씩 배치**는 planning 값이다",
      narration: "guide의 4대씩 배치는 랙 4개, 2대씩 배치는 랙 8개가 된다. 발주 전에는 vendor 자료와 현장 측정값으로 바꿔 넣는다.",
      mentions: ["4대씩 배치", "2대씩 배치", "랙 4개", "랙 8개"],
    },
    {
      label: "온도",
      title: "싱가포르의 26°C 운영은 따로 확인한다",
      subtitle: "9절 · 권장 18–27°C",
      diagram: diagram(R9, ["rack", "heat"], ["rack", "heat"]),
      takeaway: "**26°C는 별도** 기준이고 장비 한계를 바꾸지 않는다",
      narration: "SS 697의 26°C 이상 운영은 설치 지역의 기준이라 26°C는 별도 축에서 본다. B300의 공급 공기는 최대 30°C이고 권장 18–27°C를 벗어나면 허용 구간에 든다.",
      mentions: ["26°C는 별도", "권장 18–27°C"],
    },
    {
      label: "한계",
      title: "남는 것은 랙별 장부이지 승인 도면이 아니다",
      subtitle: "10절 · 설계 승인과의 경계",
      diagram: diagram(R10, ["pwr", "heat"], ["req", "pwr"]),
      takeaway: "**랙별 장부**는 검수로 넘기고 **승인도 아님**을 적어 둔다",
      narration: "유량 계산은 pipe 직경과 pump curve를 담지 않으니 승인도 아님을 분명히 한다. 랙별 장부는 vendor와 MEP 설계, N−1 시험 결과를 이어 다음 검수로 넘어간다.",
      mentions: ["랙별 장부", "승인도 아님"],
    },
  ],
};
