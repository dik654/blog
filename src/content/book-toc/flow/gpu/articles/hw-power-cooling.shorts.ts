// 장면 1 incident, 장면 2 path, 장면 3 number, 장면 4 picture, 장면 5 why, 장면 6 names, 장면 7 mechanism, 장면 8 overview, 장면 9 power-heat, 장면 10 rack-power, 장면 11 cooling-path, 장면 12 release-gate, 장면 13 field-lab
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: gpu/hw-power-cooling(2권 3부 40장 둘째 글). 장 층(chapter:before-delivery)의 "전력·냉각" 칸(C1·R1)을 확대한 그림이다.
 * 장면 i ↔ 본문 절(13개, 순서 그대로): 위 주석의 목록과 같다. 장 계약은 .ops-logs 의 40장 계약.
 * 무대 틀: 요청 하나(속이 빈 분홍 원)는 장 층과 같은 자리(C0·R0)에 있고, 첫 장면은 장 층의 전력·냉각 칸에서 확대해 들어온다.
 * 숫자는 모두 글에 있는 값이다(10.5kW·12kW 사건은 가정): 입력 2 kW ≈ 열 2 kW, 남은 허용 12 kW − p95 10.5 kW = 1.5 kW, ΔT 10 K면 공기 약 0.199 kg/s, PUE 1.3.
 */
const ZOOM = { path: ["2권 추론", "들이기 전", "전력·냉각"], origin: { x: 222, y: 99 } } as const;
const N = (id: string, label: string, role: string, col: number, row: number, tone: ShortNode["tone"] = "base"): ShortNode =>
  ({ id, label, role, x: C[col], y: R[row], tone });

// 자리: 왼쪽은 전원 쪽(요청→랙→남은 feed→남는 전력), 오른쪽은 열 쪽(입력→열→방출→이번 절의 확인).
const REQ = N("req", "요청 하나", "받을 서버", 0, 0, "accent");
const RACK = (tone: ShortNode["tone"] = "base") => N("rack", "랙 p95 부하", "10.5 kW", 0, 1, tone);
const FEED = (tone: ShortNode["tone"] = "base") => N("feed", "남은 feed", "허용 12 kW", 0, 2, tone);
const SPARE = (tone: ShortNode["tone"] = "base") => N("spare", "남는 전력", "12−10.5=1.5kW", 0, 3, tone);
const INPUT = (role = "시설→랙→서버", tone: ShortNode["tone"] = "base") => N("input", "입력 전력", role, 1, 0, tone);
const HEAT = (role = "거의 같은 크기", tone: ShortNode["tone"] = "base") => N("heat", "방의 열", role, 1, 1, tone);
const OUT = (tone: ShortNode["tone"] = "base") => N("out", "실외 방출", "열을 버림", 1, 2, tone);
const LAST = (label: string, role: string, tone: ShortNode["tone"] = "accent") => N("last", label, role, 1, 3, tone);

const E = (from: string, to: string) => ({ from, to });
const LINKS = [E("req", "rack"), E("rack", "feed"), E("feed", "spare"), E("req", "input"), E("input", "heat"), E("heat", "out"), E("out", "last")];

/** 그림에 있는 상자 사이의 선만 긋고, 첫 강조 상자로 들어오는 선에 점을 띄운다. */
function diagram(nodes: ShortNode[], highlight: string[]) {
  const ids = new Set(nodes.map((node) => node.id));
  const edges = LINKS.filter((edge) => ids.has(edge.from) && ids.has(edge.to));
  const into = edges.find((edge) => edge.to === highlight[0]) ?? edges[0];
  return { nodes, edges, pulses: [{ ...into, kind: "payload" as const }], highlight };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-hw-power",
  tag: "전력·냉각",
  question: "켠 뒤에도 버틸까?",
  scenes: [
    {
      label: "사건",
      title: "feed 하나를 끊자 랙이 통째로 꺼졌다",
      subtitle: "1절 · (가정)의 실패 장면",
      diagram: { ...diagram([REQ, RACK("accent"), FEED("warn")], ["rack", "feed"]), zoom: ZOOM },
      takeaway: "**남은 feed** 하나에 부하가 몰리면 꺼질 수 있다",
      narration: "(가정) 요청 하나를 받는 랙 p95 부하는 10.5 kW였다. feed 하나를 끊자 허용 12 kW인 남은 feed에 순간 부하가 몰려 보호 장치가 동작했다.",
      mentions: ["요청 하나", "랙 p95 부하", "남은 feed"],
    },
    {
      label: "두 흐름",
      title: "전기는 서버로 들어가 같은 속도의 열이 된다",
      subtitle: "2절 · 이름 붙이기 전의 경로",
      diagram: diagram([REQ, RACK(), FEED(), INPUT("시설→랙→서버", "accent"), HEAT("거의 같은 크기", "accent")], ["input", "heat"]),
      takeaway: "**입력 전력**과 **방의 열**을 함께 계산한다",
      narration: "입력 전력은 시설 경로를 지나 랙과 서버에 들어온다. 계산과 fan에 쓴 에너지는 거의 전부 방의 열이 된다.",
      mentions: ["입력 전력", "방의 열"],
    },
    {
      label: "여유",
      title: "12 kW에서 10.5 kW를 빼면 1.5 kW다",
      subtitle: "3절 · 작은 수치",
      diagram: diagram([REQ, RACK(), FEED(), INPUT(), HEAT(), SPARE("accent")], ["spare"]),
      takeaway: "**남는 전력**이 양수여도 순간 차단은 남는다",
      narration: "남는 전력은 1.5 kW다. 전환 순간에 inrush와 phase 불균형이 있으면 양수여도 차단될 수 있다.",
      mentions: ["남는 전력", "1.5"],
    },
    {
      label: "세 관문",
      title: "한 작업은 전력·계산·열의 세 관문을 지난다",
      subtitle: "4절 · 경로를 다시 그린다",
      diagram: diagram([REQ, RACK(), FEED(), INPUT(), HEAT(), SPARE(), OUT("accent")], ["out"]),
      takeaway: "**방의 열**은 **실외 방출**까지 가야 끝난다",
      narration: "시설이 랙에 전력을 보내고, 서버가 입력 전력을 계산과 fan에 쓰고, 생긴 방의 열을 실외 방출로 버린다.",
      mentions: ["입력 전력", "방의 열", "실외 방출"],
    },
    {
      label: "따로",
      title: "앞 관문을 통과해도 뒤 관문은 따로다",
      subtitle: "5절 · 왜 따로 볼까",
      diagram: diagram([REQ, RACK(), FEED("warn"), INPUT(), HEAT(), SPARE(), OUT(), LAST("같은 상류", "독립이 아님", "warn")], ["last", "feed"]),
      takeaway: "**같은 상류**에 묶인 두 경로는 하나다",
      narration: "A/B cable이 있어도 같은 상류에 묶이면 독립 경로가 아니다. 냉각도 fan이나 pump 하나가 빠진 상태를 따로 본다.",
      mentions: ["같은 상류"],
    },
    {
      label: "이름",
      title: "역할마다 표준 이름을 붙인다",
      subtitle: "6절 · PDU·UPS·CDU",
      diagram: diagram([
        REQ, { ...RACK("store"), label: "PDU·busway", role: "나누고 잰다" }, { ...FEED("store"), label: "UPS·A/B feed", role: "끊김을 버팀" },
        INPUT(), HEAT(), SPARE(), { ...OUT("store"), label: "CRAH·CDU", role: "열을 옮김" },
      ], ["rack", "feed", "out"]),
      takeaway: "**PDU·busway**·**UPS·A/B feed**·**CRAH·CDU**",
      narration: "전력을 나누고 재는 PDU·busway, 중단 사이를 버티는 UPS·A/B feed, 열을 옮기는 CRAH·CDU가 각 역할의 이름이다.",
      mentions: ["PDU·busway", "UPS·A/B feed", "CRAH·CDU"],
    },
    {
      label: "내부",
      title: "같은 판단을 붙들고 내부를 연다",
      subtitle: "7절 · 부품과 계측",
      diagram: diagram([REQ, RACK(), FEED(), INPUT(), HEAT(), SPARE(), OUT(), LAST("같은 시각", "전력·온도·작업")], ["last"]),
      takeaway: "값은 **같은 시각**에 잰 것끼리 견준다",
      narration: "세 관문의 내부를 열 때도 전력, 온도, throttle, 유효 작업량을 같은 시각에 잰다.",
      mentions: ["같은 시각", "온도"],
    },
    {
      label: "한 경로",
      title: "전력과 냉각은 한 경로의 앞뒷면이다",
      subtitle: "8절 · 입력에서 방출까지",
      diagram: diagram([REQ, RACK(), FEED(), INPUT("서버 2 kW", "accent"), HEAT("약 2 kW", "accent"), SPARE(), OUT()], ["input", "heat"]),
      takeaway: "**입력 전력**과 **방의 열**은 같은 예산이다",
      narration: "서버가 지속 2 kW를 끌어 쓰면 입력 전력은 거의 그대로 방의 열 약 2 kW가 되어 실외 방출까지 가야 한다.",
      mentions: ["입력 전력", "방의 열", "실외 방출"],
    },
    {
      label: "세 값",
      title: "명판과 TDP는 실측 입력을 대신하지 못한다",
      subtitle: "9절 · 어느 값을 재는가",
      diagram: diagram([REQ, RACK(), FEED(), INPUT("PSU에서 실측", "accent"), HEAT("약 2 kW"), SPARE(), OUT(), LAST("명판·TDP", "설계에 쓰는 값", "muted")], ["input", "last"]),
      takeaway: "**입력 전력**은 작업을 돌리며 잰다",
      narration: "명판·TDP는 설계에 쓰는 값이다. 입력 전력은 작업 중에 PSU 입력에서 재야 하며 PSU 손실과 fan의 몫도 잡힌다.",
      mentions: ["명판·TDP", "입력 전력"],
    },
    {
      label: "경로 상실",
      title: "한 feed를 잃은 뒤의 남는 양을 계산한다",
      subtitle: "10절 · 랙 전원 이중화",
      diagram: diagram([REQ, RACK("accent"), FEED("accent"), INPUT("서버 2 kW"), HEAT("약 2 kW"), SPARE("accent"), OUT()], ["spare", "feed", "rack"]),
      takeaway: "**남는 전력**은 남은 경로의 최소 허용에서 뺀다",
      narration: "남은 feed·PDU·UPS·냉각 경로 가운데 가장 작은 허용치에서 랙 p95 부하를 뺀 값이 남는 전력이다. 12 kW와 10.5 kW면 1.5 kW다.",
      mentions: ["남은 feed", "랙 p95 부하", "남는 전력"],
    },
    {
      label: "열 옮기기",
      title: "2 kW를 10 K 상승으로 옮기려면 공기가 흘러야 한다",
      subtitle: "11절 · 칩에서 시설까지",
      diagram: diagram([REQ, RACK(), FEED(), INPUT("서버 2 kW"), HEAT("약 2 kW"), SPARE(), OUT(), LAST("공기 유량", "약 0.199 kg/s")], ["last"]),
      takeaway: "**방의 열**을 실어 낼 **공기 유량**이 필요하다",
      narration: "방의 열 2 kW를 공기가 10 K 데워지며 싣고 간다면 공기 유량은 약 0.199 kg/s다. 칩에서 방열판까지의 열 저항은 따로 확인한다.",
      mentions: ["방의 열", "공기 유량", "0.199 kg/s"],
    },
    {
      label: "채택",
      title: "전원·온도·작업 기록이 모두 통과해야 채택한다",
      subtitle: "12절 · 고장을 넣은 시험",
      diagram: diagram([REQ, RACK(), FEED(), INPUT("서버 2 kW"), HEAT("약 2 kW"), SPARE(), N("pue", "PUE 1.3", "시설/IT 에너지", 1, 2, "muted"), LAST("채택 시험", "실패면 되돌림", "store")], ["last", "pue"]),
      takeaway: "**채택 시험**은 고장을 넣은 채 작업까지 본다",
      narration: "feed나 fan 하나를 뺀 채 입력 전력, 온도, 유효 작업량을 한 시간축에 적는 것이 채택 시험이다. PUE 1.3은 시설 에너지 비율일 뿐 서버 효율이 아니다.",
      mentions: ["채택 시험", "PUE 1.3", "입력 전력"],
    },
    {
      label: "드릴",
      title: "한 feed에 몰린 부하는 총량에 가려진다",
      subtitle: "13절 · 정상과 실패",
      diagram: {
        nodes: [REQ, N("ok", "랙 61.2kW", "평균 AC", 1, 0), N("bad", "feed A 92%", "B는 41%", 1, 1, "warn")],
        edges: [{ from: "req", to: "ok" }, { from: "ok", to: "bad" }],
        pulses: [{ from: "ok", to: "bad", kind: "payload" }],
        highlight: ["ok", "bad"],
      },
      takeaway: "**feed A 92%**는 평균만 봐서는 안 보인다",
      footnote: "예시 출력이며 실측이 아니다",
      narration: "요청 하나를 받는 랙을 BMC와 PDU로 읽는다. 정상 예시는 랙 61.2kW이고, 실패 예시는 feed A 92%, B는 41%에 유량 저하다.",
      mentions: ["요청 하나", "랙 61.2kW", "feed A 92%", "B는 41%"],
    },
  ],
};
