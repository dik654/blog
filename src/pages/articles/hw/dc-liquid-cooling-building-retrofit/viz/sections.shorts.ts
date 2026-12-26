import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 절 머리 그림: small-case, methods, residual, retrofit, boundary, limits.
 * 숫자는 모두 본문에 있는 값이다(100kW·10K·2m/s·랙 50대는 가정, 115·17kW는 공급자 한 곳의 사양).
 */
const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });
const flow = (from: string, to: string, label?: string): Pick<ShortDiagram, "edges" | "pulses"> => ({
  edges: [{ from, to, label }],
  pulses: [{ from, to, kind: "payload" }],
});
const note = (text: string, y = 100): Pick<ShortDiagram, "marks"> => ({ marks: [{ x: 144, y, text, anchor: "middle", tone: "muted" }] });

const heat = N("q", "랙의 열", "100kW", C[0], R[0]);

export const SAME_HEAT_SHORT: ShortExplainerSpec = {
  id: "dc-same-heat",
  tag: "액체 냉각",
  question: "유량은 어떻게 구할까?",
  scenes: [
    {
      label: "식",
      title: "열을 ρ·cp·ΔT로 나눠 유량을 얻는다",
      subtitle: "V = Q ÷ (ρ × cp × ΔT)",
      diagram: { nodes: [heat, N("v", "필요 유량", "부피 흐름", C[1], R[0], "accent")], ...flow("q", "v"), ...note("온도차 10K(가정)"), highlight: ["v"] },
      takeaway: "**필요 유량**은 열을 ρ·cp·ΔT로 나눈 값이다",
      narration: "랙의 열을 밀도, 비열, 온도차의 곱으로 나누면 필요 유량이 된다.",
      mentions: ["랙의 열", "필요 유량"],
    },
    {
      label: "공기",
      title: "공기는 시간당 29,700m³다",
      subtitle: "부피당 열용량 1.211kJ/m³·K",
      diagram: { nodes: [heat, N("air", "공기", "29,700m³/h", C[1], R[0], "accent")], ...flow("q", "air"), ...note("랙 앞면에 초속 약 7m"), highlight: ["air"] },
      takeaway: "**공기**로는 **29,700m³/h**가 필요하다",
      narration: "공기의 부피당 열용량으로 나누면 29,700m³/h가 나온다.",
      mentions: ["공기", "29,700m³/h"],
    },
    {
      label: "물",
      title: "물은 분당 144L다",
      subtitle: "부피당 열용량 4,162kJ/m³·K",
      diagram: { nodes: [heat, N("air", "공기", "29,700m³/h", C[1], R[0], "muted"), N("water", "물", "144L/분", C[0], R[1], "accent")], ...flow("q", "water"), highlight: ["water"] },
      takeaway: "**물**은 **144L/분**이면 같은 열을 싣는다",
      narration: "물의 부피당 열용량으로 나누면 144L/분이면 된다.",
      mentions: ["물", "144L/분"],
    },
  ],
};

export const CAPTURE_POINT_SHORT: ShortExplainerSpec = {
  id: "dc-capture-point",
  tag: "액체 냉각",
  question: "열을 어디서 잡을까?",
  scenes: [
    {
      label: "뒷문",
      title: "후면 도어는 랙 뒤에서 잡는다",
      subtitle: "서버는 공랭 그대로",
      diagram: { nodes: [N("air", "서버 배기", "데워진 공기", C[0], R[0]), N("door", "후면 도어", "냉수 코일", C[1], R[0], "accent")], ...flow("air", "door"), ...note("랙 열 간격이 늘 수 있음"), highlight: ["door"] },
      takeaway: "**후면 도어**는 서버를 바꾸지 않고 배기를 식힌다",
      narration: "후면 도어의 냉수 코일이 서버 배기를 식힌다. 문이 붙는 만큼 열 간격을 더 잡아야 할 수 있다.",
      mentions: ["후면 도어", "서버 배기", "열 간격"],
    },
    {
      label: "칩",
      title: "칩 직접은 물이 서버 안까지 들어온다",
      subtitle: "콜드플레이트와 CDU",
      diagram: { nodes: [N("chip", "칩 직접", "콜드플레이트", C[0], R[1], "accent"), N("cdu", "CDU", "물길 둘", C[1], R[1])], ...flow("chip", "cdu"), ...note("남는 공기 몫은 공조", 200), highlight: ["chip"] },
      takeaway: "**칩 직접**은 **물길 둘**과 남는 공기용 공조가 필요하다",
      narration: "칩 직접 수냉은 CDU를 사이에 둔 물길 둘을 요구하고, 남는 공기 몫은 공조가 받는다.",
      mentions: ["칩 직접", "CDU", "물길 둘", "공조"],
    },
    {
      label: "침지",
      title: "침지는 서버를 통째로 담근다",
      subtitle: "통을 놓을 바닥이 필요",
      diagram: { nodes: [N("tank", "침지 통", "서버를 담금", C[0], R[2], "accent"), N("slab", "바닥", "하중 미확인", C[1], R[2], "warn")], ...flow("tank", "slab"), ...note("통과 유체 설비", 110), highlight: ["tank"] },
      takeaway: "**침지 통**의 **바닥** 하중은 확인하지 못했다",
      narration: "침지 통은 서버를 담그는 통과 유체 설비를 놓을 바닥을 요구한다. 그 하중은 미확인이다.",
      mentions: ["침지 통", "바닥", "미확인"],
    },
  ],
};

export const RESIDUAL_AIR_SHORT: ShortExplainerSpec = {
  id: "dc-residual-air",
  tag: "액체 냉각",
  question: "수랭이면 공기는 0일까?",
  scenes: [
    {
      label: "한 대",
      title: "한 랙에서 액체 115kW, 공기 17kW",
      subtitle: "공급자 한 곳의 사양",
      diagram: { nodes: [N("rack", "수랭 랙", "132kW", C[0], R[0]), N("water", "액체", "115kW", C[1], R[0]), N("air", "공기", "17kW", C[0], R[1], "accent")], edges: [{ from: "rack", to: "water" }, { from: "rack", to: "air" }], pulses: [{ from: "rack", to: "air", kind: "payload" }], highlight: ["air"] },
      takeaway: "**수랭 랙**의 열 가운데 **17kW**는 공기로 간다",
      narration: "수랭 랙 하나에서 액체가 115kW, 공기가 17kW를 가져간다.",
      mentions: ["수랭 랙", "액체", "115kW", "17kW"],
    },
    {
      label: "비율",
      title: "공기 몫은 약 13%다",
      subtitle: "17 ÷ 132",
      diagram: { nodes: [N("air", "공기", "17kW", C[0], R[1]), N("share", "공기 몫", "약 13%", C[1], R[1], "accent")], ...flow("air", "share"), ...note("SSD·NIC 등은 공랭", 40), highlight: ["share"] },
      takeaway: "**공기 몫**은 약 **13%**, 칩만 물로 식히기 때문이다",
      narration: "공기 몫은 약 13%다. SSD와 NIC 같은 부품은 공랭이기 때문이다.",
      mentions: ["공기 몫", "약 13%", "SSD", "NIC"],
    },
    {
      label: "홀",
      title: "랙 50대 홀이면 850kW가 공기로 남는다",
      subtitle: "17 × 50(가정)",
      diagram: { nodes: [N("air", "공기", "17kW", C[0], R[1], "muted"), N("hall", "랙 50대 홀", "850kW", C[1], R[2], "accent"), N("crah", "공조 설비", "여전히 필요", C[0], R[2], "accent")], edges: [{ from: "air", to: "hall" }, { from: "hall", to: "crah" }], pulses: [{ from: "hall", to: "crah", kind: "payload" }], highlight: ["hall", "crah"] },
      takeaway: "**랙 50대 홀**도 **공조 설비**를 없애지 못한다",
      narration: "랙 50대 홀이면 850kW가 공기로 남아 공조 설비가 필요하다.",
      mentions: ["랙 50대 홀", "850kW", "공조 설비"],
    },
  ],
};

const rackIn = N("rack", "수랭 랙", "기존 건물에", C[0], R[0]);

export const RETROFIT_SHORT: ShortExplainerSpec = {
  id: "dc-retrofit-four",
  tag: "액체 냉각",
  question: "개조는 어디서 막힐까?",
  scenes: [
    {
      label: "배관",
      title: "배관이 지날 길이 먼저 걸린다",
      subtitle: "통로 위, 트레이와 다툼",
      diagram: { nodes: [rackIn, N("pipe", "배관 경로", "통로 위", C[1], R[0], "accent")], ...flow("rack", "pipe"), ...note("트레이와 천장 공간 다툼"), highlight: ["pipe"] },
      takeaway: "**배관 경로**가 전산실 깊숙이 들어온다",
      narration: "수랭 랙을 들이면 배관 경로를 통로 위로 내야 하고 트레이와 천장 공간을 다툰다.",
      mentions: ["수랭 랙", "배관 경로", "트레이"],
    },
    {
      label: "바닥",
      title: "바닥은 랙의 무게를 받아야 한다",
      subtitle: "1,500kg(가정), 5kPa면 약 3m²",
      diagram: { nodes: [rackIn, N("pipe", "배관 경로", "통로 위", C[1], R[0], "muted"), N("floor", "바닥 하중", "랙당 약 3m²", C[0], R[1], "accent")], ...flow("rack", "floor"), highlight: ["floor"] },
      takeaway: "**바닥 하중** 때문에 빈 공간이 늘 수 있다",
      narration: "바닥 하중 허용치가 5kPa면 1,500kg(가정) 랙이 랙당 약 3m²를 차지해 겉보기보다 빈 공간이 많아질 수 있다.",
      mentions: ["바닥 하중", "랙당 약 3m²"],
    },
    {
      label: "천장",
      title: "랙 위에는 0.36m만 남는다",
      subtitle: "2,236mm 랙, 천장 2.6m",
      diagram: { nodes: [rackIn, N("floor", "바닥 하중", "랙당 약 3m²", C[0], R[1], "muted"), N("ceil", "층고", "위 0.36m", C[1], R[1], "accent")], ...flow("rack", "ceil"), highlight: ["ceil"] },
      takeaway: "**층고**가 낮으면 버스웨이와 배관이 들어갈 자리가 없다",
      narration: "최소 천장에서는 랙 위 0.36m뿐이라 층고를 올려야 한다.",
      mentions: ["층고", "0.36m"],
    },
    {
      label: "약정",
      title: "계약서가 랙 가까이 물을 막을 수 있다",
      subtitle: "코로케이션 서비스 수준 약정",
      diagram: { nodes: [rackIn, N("ceil", "층고", "위 0.36m", C[1], R[1], "muted"), N("sla", "약정", "물 배제 조항", C[0], R[2], "warn"), N("alt", "유전체", "대안 냉각", C[1], R[2])], edges: [{ from: "sla", to: "alt", dashed: true }], pulses: [{ from: "sla", to: "alt", kind: "request" }], highlight: ["sla"] },
      takeaway: "**약정**이 물을 막으면 **유전체** 냉각을 고려할 수 있다",
      narration: "약정에 물 배제 조항이 있을 수 있고, 그러면 유전체를 쓰는 냉각을 고려할 수 있다고 백서는 적는다.",
      mentions: ["약정", "유전체"],
    },
  ],
};

const cdu = N("cdu", "CDU 접속점", "두 물길의 경계", C[0], R[1], "accent");

export const BOUNDARY_SHORT: ShortExplainerSpec = {
  id: "dc-pipe-owner",
  tag: "액체 냉각",
  question: "배관 끝은 누구 몫일까?",
  scenes: [
    {
      label: "센터",
      title: "1차 쪽 온도와 유량은 센터가 약속한다",
      subtitle: "시설수 조건",
      diagram: { nodes: [N("dc", "센터", "온도·유량·압력", C[0], R[0]), cdu], ...flow("dc", "cdu"), highlight: ["dc"] },
      takeaway: "**센터**가 공급 온도와 유량, 압력을 댄다",
      narration: "센터는 CDU 접속점에 공급 온도와 변동 폭, 유량, 압력을 약속한다.",
      mentions: ["센터", "CDU 접속점", "유량", "압력"],
    },
    {
      label: "입주",
      title: "2차 수질은 랙을 들이는 쪽 몫이다",
      subtitle: "콜드플레이트 유로 보호",
      diagram: { nodes: [N("dc", "센터", "온도·유량·압력", C[0], R[0], "muted"), cdu, N("tenant", "랙 주인", "2차 수질·필터", C[0], R[2])], ...flow("tenant", "cdu"), highlight: ["tenant"] },
      takeaway: "**랙 주인**이 **2차 수질**과 필터를 지킨다",
      narration: "랙 주인은 2차 수질과 필터를 맡아 콜드플레이트 유로를 지킨다.",
      mentions: ["랙 주인", "2차 수질", "필터"],
    },
    {
      label: "합의",
      title: "누수와 정지 통보는 순서를 합의한다",
      subtitle: "펌프가 서면 남는 시간이 초 단위",
      diagram: { nodes: [cdu, N("tenant", "랙 주인", "2차 수질·필터", C[0], R[2], "muted"), N("both", "양쪽 합의", "누수·정지", C[1], R[1], "accent")], ...flow("cdu", "both"), highlight: ["both"] },
      takeaway: "**누수·정지** 때의 순서는 **양쪽 합의**로 적는다",
      narration: "누수·정지 때의 통보와 조치는 양쪽 합의로 순서를 정해 계약에 적는다.",
      mentions: ["누수·정지", "양쪽 합의"],
    },
  ],
};

export const TRUST_SHORT: ShortExplainerSpec = {
  id: "dc-cooling-trust",
  tag: "액체 냉각",
  question: "어디까지 믿을까?",
  scenes: [
    {
      label: "계산",
      title: "계산 값 둘은 식에서 다시 나온다",
      subtitle: "온도차 10K(가정)",
      diagram: { nodes: [N("calc", "계산 값", "29,700m³/h", C[0], R[0], "accent"), N("calc2", "계산 값 2", "144L/분", C[1], R[0], "accent")], edges: [{ from: "calc", to: "calc2", dir: "none" }], ...note("물성표와 이상기체식"), highlight: ["calc", "calc2"] },
      takeaway: "**계산 값**은 식을 다시 풀면 같게 나온다",
      narration: "계산 값 29,700m³/h와 144L/분은 물성표와 이상기체식에서 직접 구했다.",
      mentions: ["계산 값", "29,700m³/h", "144L/분"],
    },
    {
      label: "공급자",
      title: "공급자 숫자는 각자의 조건에서 나왔다",
      subtitle: "서로 맞춰 보지 않은 값",
      diagram: { nodes: [N("calc", "계산 값", "29,700m³/h", C[0], R[0], "muted"), N("v", "공급자 값", "115·17kW", C[0], R[1], "warn")], ...note("자기 제품에 대한 말", 160), highlight: ["v"] },
      takeaway: "**공급자 값**은 자기 제품에 대해 한 말이다",
      narration: "공급자 값은 저마다의 조건에서 자기 제품에 대해 한 말이다.",
      mentions: ["공급자 값", "자기 제품"],
    },
    {
      label: "미확인",
      title: "비용과 용량 몇 가지는 모른다",
      subtitle: "개조 비용·기간, 침지 통 하중 등",
      diagram: { nodes: [N("v", "공급자 값", "115·17kW", C[0], R[1], "muted"), N("u", "미확인", "비용·용량·층고", C[1], R[1], "warn")], edges: [{ from: "v", to: "u", dir: "none", dashed: true }], ...note("공개 자료에서 못 찾음", 160), highlight: ["u"] },
      takeaway: "**미확인** 항목은 설치 전에 따로 받아야 한다",
      narration: "개조 비용과 기간, 후면 도어 용량, 신축의 층고는 미확인이다.",
      mentions: ["미확인", "층고"],
    },
  ],
};
