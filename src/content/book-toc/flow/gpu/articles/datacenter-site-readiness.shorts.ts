// 장면 1 incident, 장면 2 path, 장면 3 number, 장면 4 picture, 장면 5 why, 장면 6 names, 장면 7 mechanism, 장면 8 overview, 장면 9 floor-load, 장면 10 seismic, 장면 11 power-sizing, 장면 12 cooling-type, 장면 13 readiness-gate, 장면 14 field-lab
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: gpu/datacenter-site-readiness(2권 3부 40장). 장 층 "현장 준비" 칸(C1·R0)을 확대한 그림이다.
 * 무대 틀: "서버 랙"이 왼쪽 위에 그대로 있고, 절을 지나며 막히는 곳과 확인 항목이 붙는다.
 * 숫자는 모두 글에 있는 값이다. 도입 수업 절의 (가정) 사례(1,800 kg · 허용 1,600 kg)와 본문 계산 예시(1,400 kg,
 * 0.6 m × 1.2 m = 0.72 m², 약 1,944 kg/m², 점당 350 kg)는 다른 가정이라 장면마다 각주로 가른다. 내진은 수평 0.8 g·수직 1.0 g.
 * 질문 하나: 이 랙을 이 건물에 놓을 수 있나?
 */
const ZOOM = { path: ["2권 추론", "클러스터", "현장 준비"], origin: { x: 222, y: 25 } } as const;
const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });
const rack = (role: string): ShortNode => N("rack", "서버 랙", role, C[0], R[0], "store");
const lift = (label: string, role: string, tone: ShortNode["tone"] = "warn") => N("lift", label, role, C[0], R[1], tone);
const room = (role: string) => N("room", "설치실", role, C[1], R[1]);
const detour = N("detour", "분해·우회", "일정이 달라짐", C[1], R[0]);
const load = N("load", "실부하 검수", "열·누수·경보", C[1], R[2]);
const paper = (label: string, role: string) => N("paper", label, role, C[0], R[2]);
const stop = N("stop", "발주 전 확인", "물리 조건", C[0], R[3]);
const site = N("site", "반입 경로", "포장 상태", C[0], R[1]);
const floor = N("floor", "바닥 하중", "1,944 kg/m²", C[1], R[1]);
const quake = N("quake", "내진 고정", "0.8 g·1.0 g", C[1], R[2]);
const power = N("power", "회로 용량", "경로마다 100%", C[1], R[3]);
const cool = N("cool", "냉각 방식", "배기·액체", C[0], R[3]);
const gate = N("gate", "발주 판정", "건물 제약부터", C[0], R[2]);

const ROUTE = [
  { from: "rack", to: "lift" },
  { from: "lift", to: "room" },
  { from: "room", to: "detour" },
  { from: "room", to: "load" },
  { from: "load", to: "paper" },
  { from: "paper", to: "stop" },
];
const CHECKS = [
  { from: "rack", to: "site" },
  { from: "site", to: "floor" },
  { from: "floor", to: "quake" },
  { from: "quake", to: "power" },
  { from: "power", to: "cool" },
  { from: "cool", to: "gate" },
];

/** 그림에 있는 상자끼리의 선만 남기고, 첫 강조 상자로 들어오는 선에 점을 띄운다. */
function diagram(nodes: ShortNode[], links: { from: string; to: string }[], highlight: string[]) {
  const ids = new Set(nodes.map((node) => node.id));
  const edges = links.filter((edge) => ids.has(edge.from) && ids.has(edge.to));
  const into = edges.find((edge) => edge.to === highlight[0]) ?? edges[0];
  return {
    nodes: nodes.map((node) => (highlight.includes(node.id) && node.tone === "base" ? { ...node, tone: "accent" as const } : node)),
    edges,
    pulses: [{ ...into, kind: "request" as const }],
    zoom: ZOOM,
    highlight,
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-site-ready",
  tag: "40장 현장 준비",
  question: "이 랙을 여기 놓을 수 있나?",
  scenes: [
    {
      label: "사건",
      title: "서버 랙이 승강기와 바닥 앞에서 멈췄다",
      subtitle: "(가정) 발주는 끝났다",
      diagram: diagram([rack("포장 상태"), lift("엘리베이터", "한계 초과")], ROUTE, ["lift"]),
      takeaway: "**엘리베이터**에서 반입이 막혔다",
      narration: "(가정) 서버 랙 발주는 끝났는데 포장 상태의 하중과 크기가 엘리베이터 한계를 넘었고, 바닥과 냉각수 도면의 판도 서로 달랐다.",
      mentions: ["서버 랙", "포장 상태", "엘리베이터"],
    },
    {
      label: "경로",
      title: "하역장에서 설치실까지 물리 경로를 지난다",
      subtitle: "문 · 승강기 · 고정과 연결",
      diagram: diagram([rack("포장 상태"), lift("엘리베이터", "회전 반경", "base"), room("전원·망·냉각")], ROUTE, ["room"]),
      takeaway: "**설치실**에는 전원·망·냉각이 닿아야 한다",
      narration: "서버 랙은 문과 회전 반경, 엘리베이터를 지나 설치실에 고정된다. 전원·망·냉각이 닿고 정비 공간이 남아야 가동한다.",
      mentions: ["서버 랙", "엘리베이터", "설치실", "전원·망·냉각"],
    },
    {
      label: "숫자",
      title: "1,800kg 랙은 1,600kg 승강기에 못 싣는다",
      subtitle: "(가정) 설치 중량",
      diagram: diagram([rack("1,800kg"), lift("엘리베이터", "허용 1,600kg"), room("바닥은 충분"), detour], ROUTE, ["detour"]),
      takeaway: "**분해·우회**를 고르면 조건이 달라진다",
      narration: "(가정) 서버 랙 설치 중량 1,800kg이 엘리베이터 허용 1,600kg을 넘으면 그 경로로는 못 들인다. 분해·우회는 포장·보증과 일정을 바꾼다.",
      mentions: ["서버 랙", "1,800kg", "1,600kg", "분해·우회"],
    },
    {
      label: "세 관문",
      title: "옮기고, 고정해 잇고, 부하를 올려 본다",
      subtitle: "한 작업의 세 관문",
      diagram: diagram([rack("1,800kg"), lift("엘리베이터", "① 옮기기", "base"), room("② 고정·연결"), detour, load], ROUTE, ["load"]),
      takeaway: "**실부하 검수**까지가 한 작업이다",
      narration: "장비를 옮기고 설치실에 고정해 연결한 뒤, 실부하 검수에서 전기·열·누수·경보와 유지보수 공간을 확인한다.",
      mentions: ["설치실", "실부하 검수"],
    },
    {
      label: "따로",
      title: "설치 자리의 하중만 봐서는 부족하다",
      subtitle: "이동 하중 · 문서 판",
      diagram: diagram([rack("1,800kg"), lift("엘리베이터", "이동 하중"), room("바닥 하중"), detour, load, paper("도면 판", "같아야 한다")], ROUTE, ["paper"]),
      takeaway: "**도면 판**이 다르면 같은 랙인지 모른다",
      narration: "최종 위치만 보면 이동 하중을 놓친다. 전기와 냉각의 도면 판이 다르면 같은 랙 구성을 계산했는지 알 수 없다.",
      mentions: ["이동 하중", "도면 판"],
    },
    {
      label: "이름",
      title: "멈추는 지점과 두 도면에 이름을 붙인다",
      subtitle: "Hold point · SLD · P&ID",
      diagram: diagram([rack("1,800kg"), lift("hold point", "멈춰 확인", "store"), room("바닥 하중"), detour, load, paper("SLD·P&ID", "같은 판")], ROUTE, ["lift", "paper"]),
      takeaway: "**hold point**는 담당자와 증거로 연다",
      narration: "반입 전에 멈춰 확인하는 곳이 hold point이고, 전력 경로 도면이 SLD, 배관·계측·제어 도면이 P&ID다.",
      mentions: ["hold point", "SLD", "P&ID"],
    },
    {
      label: "내부",
      title: "네 도면이 같은 판이고 서명이 있어야 연다",
      subtitle: "세 관문의 안쪽",
      diagram: diagram([rack("1,800kg"), lift("hold point", "담당자 서명", "store"), room("바닥 하중"), detour, load, paper("SLD·P&ID", "같은 판"), stop], ROUTE, ["stop"]),
      takeaway: "**발주 전 확인**을 문서로 닫는다",
      narration: "SLD·P&ID와 rack elevation, 반입 동선이 같은 판이고 담당자 서명이 있어야 마지막 gate가 열린다. 발주 전 확인의 안쪽을 차례로 본다.",
      mentions: ["SLD·P&ID", "담당자 서명", "발주 전 확인"],
    },
    {
      label: "반입",
      title: "사양서 밖의 조건은 반입 경로부터 본다",
      subtitle: "바닥 · 전력 · 냉각",
      diagram: diagram([rack("포장 상태"), site], CHECKS, ["site"]),
      takeaway: "**반입 경로**에서 확인을 시작한다",
      narration: "서버 랙 사양서만 봐서는 놓을 수 있는지 모른다. 반입 경로에서 시작해 바닥 하중과 내진, 전력, 냉각으로 넘어간다.",
      mentions: ["반입 경로", "서버 랙"],
      textOnly: ["바닥 하중"],
    },
    {
      label: "바닥",
      title: "1,400 kg 랙이 0.72 m² 바닥을 누른다",
      subtitle: "면하중과 점하중",
      diagram: diagram([rack("1,400 kg"), site, floor], CHECKS, ["floor"]),
      takeaway: "**바닥 하중**은 면과 점, 두 값으로 따진다",
      footnote: "1,400 kg은 계산 방법을 보이는 예시 값",
      narration: "서버 랙 무게를 1,400 kg으로 잡으면 0.6 m × 1.2 m 바닥의 바닥 하중은 약 1,944 kg/m²다. 레벨러 네 개면 한 점이 350 kg을 받는다.",
      mentions: ["바닥 하중", "서버 랙", "1,400 kg", "1,944 kg/m²"],
      textOnly: ["350 kg"],
    },
    {
      label: "내진",
      title: "놓인 랙은 흔들려도 서 있어야 한다",
      subtitle: "무게 중심과 앵커",
      diagram: diagram([rack("무게 중심↑"), site, floor, quake], CHECKS, ["quake"]),
      takeaway: "**내진 고정**은 바닥 구조체에 해야 성립한다",
      narration: "서버 랙을 높이 채우면 무게 중심이 올라간다. 가장 높은 위험 등급의 내진 고정은 수평 0.8 g·수직 1.0 g 수준의 시험을 요구한다.",
      mentions: ["내진 고정", "서버 랙", "무게 중심", "0.8 g", "1.0 g"],
    },
    {
      label: "전력",
      title: "한 급전 경로가 랙 전체를 혼자 들어야 한다",
      subtitle: "명판과 지속 부하",
      diagram: diagram([rack("지속 부하"), site, floor, quake, power], CHECKS, ["power"]),
      takeaway: "**회로 용량**은 지속 부하에 여유율을 곱해 잡는다",
      narration: "서버 랙의 회로 용량은 명판이 아니라 지속 부하의 합에 여유율을 곱해 잡는다. A와 B 급전은 경로마다 100%를 감당해야 한다.",
      mentions: ["회로 용량", "지속 부하", "서버 랙", "100%"],
    },
    {
      label: "냉각",
      title: "먹은 전력은 열이 되어 어딘가로 나가야 한다",
      subtitle: "냉각 방식과 기류",
      diagram: diagram([rack("열 배출"), site, floor, quake, power, cool], CHECKS, ["cool"]),
      takeaway: "**냉각 방식**은 사실상 건물 쪽 결정이다",
      narration: "냉각 방식은 열 배출 경로를 정한다. 후면 배기는 통로 배치와 맞아야 하고, 액체를 쓰면 분배 장치와 배관, 누수 감지가 전산실에 있어야 한다.",
      mentions: ["냉각 방식", "열 배출", "배기", "액체"],
    },
    {
      label: "판정",
      title: "건물이 정한 제약 안에서 서버를 고른다",
      subtitle: "확인 순서를 뒤집는다",
      diagram: diagram([rack("후보 구성"), site, floor, quake, power, cool, gate], CHECKS, ["gate"]),
      takeaway: "**발주 판정**은 바꾸기 어려운 것부터 한다",
      narration: "발주 판정은 바닥·내진, 회로, 냉각을 건물 쪽에서 먼저 적고 그 안에서 후보 구성을 고른다. 실제 판정은 도면과 담당자 확인이 필요하다.",
      mentions: ["발주 판정", "후보 구성", "바닥", "내진", "회로", "냉각"],
    },
    {
      label: "드릴",
      title: "도면 판이 어긋나면 반입을 멈춘다",
      subtitle: "명령과 계측으로 검수",
      diagram: {
        nodes: [rack("후보 구성"), N("ok", "revision C", "서명 yes", C[1], R[0]), N("bad", "SLD는 B", "하중 미승인", C[1], R[1], "warn")],
        edges: [{ from: "rack", to: "ok" }, { from: "ok", to: "bad" }],
        pulses: [{ from: "ok", to: "bad", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["ok", "bad"],
      },
      takeaway: "**SLD는 B**처럼 판이 다르면 열린 항목이 닫히지 않는다",
      footnote: "예시 출력이며 실측이 아니다",
      narration: "서버 랙을 들이기 전에 도면 hash를 남긴다. 정상 예시는 revision C에 서명 yes이고, 실패 예시는 SLD는 B에 이동 경로가 하중 미승인이다.",
      mentions: ["서버 랙", "revision C", "서명 yes", "SLD는 B", "하중 미승인"],
    },
  ],
};
