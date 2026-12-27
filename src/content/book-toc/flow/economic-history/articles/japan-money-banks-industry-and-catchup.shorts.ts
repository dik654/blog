// 장면 1 overview, 장면 2 black-box, 장면 3 case, 장면 4 picture, 장면 5 need, 장면 6 names, 장면 7 mechanism, 장면 8 source, 장면 9 comparison, 장면 10 limits
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: economic-history/japan-money-banks-industry-and-catchup.
 * 장 흐름(3장 아시아의 투자)의 "일본 공장" 칸을 확대한다. 주인공은 기록 한 줄(공장에 든 100)이고 늘 왼쪽 위에 있다.
 * 공장의 100(20·60·20)은 설명용 가정이며 역사 통계가 아니다.
 */
const ZOOM = {
  path: ["3권 경제사", "아시아의 투자", "공장에 든 100 중 어디까지가 회사 빚일까"],
  origin: { x: 222, y: 99 },
} as const;

const SLOTS = {
  right: [1, 0],
  mid: [1, 1],
  left: [0, 1],
  low: [0, 2],
  lowRight: [1, 2],
  end: [0, 3],
} as const;

type Box = readonly [id: string, slot: keyof typeof SLOTS, label: string, role: string];
type Link = readonly [from: string, to: string];

/** 기록 한 줄과 이번 장면의 상자·선을 놓는다. fresh는 이번에 새로 더한 상자다. */
function draw(note: string, boxes: readonly Box[], links: readonly Link[], fresh: readonly string[]) {
  const nodes: ShortNode[] = [{ id: "record", label: "기록 한 줄", role: note, x: C[0], y: R[0], tone: "accent" }];
  for (const [id, slot, label, role] of boxes) {
    const [col, row] = SLOTS[slot];
    nodes.push({ id, label, role, x: C[col], y: R[row], tone: fresh.includes(id) ? "accent" : "base" });
  }
  const edges = links.map(([from, to]) => ({ from, to }));
  const last = edges[edges.length - 1];
  return { nodes, edges, pulses: [{ ...last, kind: "payload" as const }], highlight: [...fresh], zoom: ZOOM };
}

const OWN: Box = ["own", "right", "자기자금 20", "기업 이익"];
const BANK: Box = ["bank", "mid", "대출 60", "은행"];
const INFRA: Box = ["infra", "left", "기반시설 20", "정부"];

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "hi-japan-catchup",
  tag: "일본 공장",
  question: "100은 누가 냈을까?",
  scenes: [
    {
      label: "개요",
      title: "공장 100은 세 곳의 돈으로 채워진다",
      subtitle: "1절 · (가정) 공장 장부",
      diagram: draw("공장에 든 100", [OWN, BANK, INFRA], [["record", "own"], ["record", "infra"], ["own", "bank"]], ["own", "bank", "infra"]),
      takeaway: "**자기자금 20**, **대출 60**, **기반시설 20**",
      narration: "(가정) 공장에 100이 든다. 자기자금 20은 기업이, 대출 60은 은행이, 기반시설 20은 정부가 댄다.",
      mentions: ["자기자금 20", "대출 60", "기반시설 20"],
    },
    {
      label: "자금 경로",
      title: "국가와 시장 사이에 돈길이 있다",
      subtitle: "2절 · 재정과 투자",
      diagram: draw("돈이 지나간 길", [OWN, BANK, INFRA, ["tax", "low", "토지세·국채", "정부 재정"], ["invest", "lowRight", "기업 투자", "기계·노동"]], [["record", "own"], ["own", "bank"], ["tax", "infra"], ["bank", "invest"]], ["tax", "invest"]),
      takeaway: "**토지세·국채**는 재정으로, 신용은 **기업 투자**로 간다",
      narration: "정부는 토지세·국채로 재정을 꾸렸고, 은행이 빌려준 돈은 기계와 노동에 들이는 기업 투자로 이어졌다.",
      mentions: ["토지세·국채", "기업 투자"],
    },
    {
      label: "세 자금",
      title: "갚아야 하는 빚은 60이다",
      subtitle: "3절 · (가정) 설비 80",
      diagram: draw("20+60+20=100", [OWN, BANK, INFRA, ["equip", "low", "설비 80", "20과 60으로"]], [["record", "own"], ["record", "infra"], ["own", "bank"], ["bank", "equip"]], ["equip"]),
      takeaway: "**설비 80** 가운데 **대출 60**은 이자와 함께 갚는다",
      narration: "자기자금 20과 대출 60이 설비 80이 된다. 기반시설 20은 여럿이 함께 쓰고, 기업 장부에 남는 빚은 대출 60이다.",
      mentions: ["설비 80", "대출 60", "기반시설 20"],
    },
    {
      label: "순서",
      title: "결제 단위가 먼저, 고도성장은 뒤",
      subtitle: "4절 · 1871년부터",
      diagram: draw("공장 앞의 기반", [["yen", "right", "1871년 엔", "결제 단위"], ["high", "mid", "1945~1973년", "연평균 7.6%"]], [["record", "yen"], ["yen", "high"]], ["yen", "high"]),
      takeaway: "**1871년 엔**에서 **1945~1973년** 성장까지",
      narration: "1871년 엔이 생기고 1882년 중앙은행이 선다. 1945~1973년의 연평균 성장률 7.6%는 오카자키 데쓰지가 적은 값이다.",
      mentions: ["1871년 엔", "1945~1973년", "7.6%"],
    },
    {
      label: "인과",
      title: "지원만 보고 성장의 원인이라 할 수 없다",
      subtitle: "5절 · 함께 움직인 것들",
      diagram: draw("무엇 덕분일까", [["prio", "right", "우선 배정", "석탄·철강"], ["high", "mid", "1945~1973년", "연평균 7.6%"], ["other", "left", "다른 요인", "경쟁·수요"]], [["record", "prio"], ["prio", "high"], ["other", "high"]], ["prio", "other"]),
      takeaway: "**우선 배정** 말고도 **다른 요인**이 함께 움직였다",
      narration: "석탄과 철강에 우선 배정이 있었지만 민간 경쟁과 세계 수요 같은 다른 요인도 같은 때에 움직였다.",
      mentions: ["우선 배정", "다른 요인"],
    },
    {
      label: "이름",
      title: "세 가지 일에 이름을 나눠 붙인다",
      subtitle: "6절 · 결제·배분·이동",
      diagram: draw("세 가지 도구", [["unify", "right", "통화 통일", "공통 결제"], ["prio", "mid", "우선 생산", "병목 먼저"], ["shift", "left", "구조전환", "산업 이동"]], [["record", "unify"], ["unify", "prio"], ["record", "shift"]], ["unify", "shift"]),
      takeaway: "**통화 통일**, **우선 생산**, **구조전환**",
      narration: "통화 통일은 결제 장부를 하나로 모으고, 우선 생산은 모자란 물자를 먼저 배정한다. 구조전환은 노동과 자본이 산업 사이를 옮기는 일이다.",
      mentions: ["통화 통일", "우선 생산", "구조전환"],
    },
    {
      label: "한 바퀴",
      title: "남은 이익이 다음 설비가 된다",
      subtitle: "7절 · 판매와 상환",
      diagram: draw("공장 100의 생산", [["sales", "right", "생산·판매", "국내·수출"], ["profit", "mid", "남은 이익", "다음 설비"]], [["record", "sales"], ["sales", "profit"]], ["sales", "profit"]),
      takeaway: "**남은 이익**을 넣으면 내부자금이 커진다",
      narration: "생산·판매로 번 돈에서 임금·재료·세금·이자를 낸다. 남은 이익은 다음 설비로 가고, 수요나 환율, 유가가 바뀌면 상환이 흔들린다.",
      mentions: ["생산·판매", "남은 이익"],
    },
    {
      label: "기록",
      title: "박물관 연표는 결제의 기반을 적는다",
      subtitle: "8절 · 1871~1882년",
      diagram: draw("1871년 엔부터", [["nat", "right", "국립은행", "1872·민간"], ["boj", "mid", "일본은행", "1882년 설립"]], [["record", "nat"], ["nat", "boj"]], ["nat", "boj"]),
      takeaway: "**국립은행**은 이름과 달리 민간은행이었다",
      narration: "일본은행 화폐박물관의 설명은 1871년 엔에서 1872년 국립은행 제도, 1877년 전쟁 금융을 거쳐 1882년 일본은행 설립으로 이어진다.",
      mentions: ["1871년 엔", "국립은행", "일본은행"],
    },
    {
      label: "유보",
      title: "석탄은 정책 전부터 늘고 있었다",
      subtitle: "9절 · 1947~1948년 정책",
      diagram: draw("1947년 1월 시작", [["coal", "right", "석탄 증산", "효과 불분명"], ["side", "mid", "부작용", "섬유·물가"]], [["record", "coal"], ["record", "side"]], ["coal", "side"]),
      takeaway: "**석탄 증산**은 불분명, **부작용**은 적혀 있다",
      narration: "오카자키는 석탄 증산이 정책 덕분인지 분명하지 않다고 쓴다. 섬유 감산은 부작용이고 인플레이션도 커졌다고 본다.",
      mentions: ["석탄 증산", "부작용"],
    },
    {
      label: "한계",
      title: "같은 비율을 맞춰도 같은 결과는 아니다",
      subtitle: "10절 · 당시의 조건",
      diagram: draw("같은 100이라도", [["cond", "right", "당시 조건", "에도·냉전"], ["copy", "mid", "같은 결과?", "보장 없음"]], [["record", "cond"], ["cond", "copy"]], ["cond", "copy"]),
      takeaway: "**당시 조건**이 다르면 **같은 결과?**는 장담 못 한다",
      narration: "일본에는 에도기의 상업화와 미국 점령, 냉전, 큰 세계시장이라는 당시 조건이 있었다. 대출 비중과 보조금을 베껴도 같은 결과? 그렇다는 보장은 없다.",
      mentions: ["당시 조건", "같은 결과?"],
    },
  ],
};
