// 장면 1 overview, 장면 2 black-box, 장면 3 case, 장면 4 picture, 장면 5 need, 장면 6 names, 장면 7 mechanism, 장면 8 source, 장면 9 comparison, 장면 10 limits
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: economic-history/trade-credit-and-long-distance-networks.
 * 장 흐름(1장 곡물과 교역)의 "대출과 상환" 칸을 확대한다. 주인공은 기록 한 줄(은 6미나의 빚)이고 늘 왼쪽 위에 있다.
 * 상품을 사고 덜 낸 값이라는 경로와 직물·주석의 되팔기·가공은 글의 가정이며 점토판이 말하는 것이 아니다.
 */
const ZOOM = {
  path: ["3권 경제사", "곡물과 교역", "점토판의 은 6미나는 언제 갚을 돈일까"],
  origin: { x: 222, y: 99 },
} as const;

const SLOTS = [
  [1, 0],
  [1, 1],
  [0, 1],
  [0, 2],
  [1, 2],
] as const;

type Box = readonly [id: string, label: string, role: string, tone?: ShortNode["tone"]];

/** 기록 한 줄에서 지그재그로 이어지는 상자 길. boxes의 뒤 두 개가 이번 장면의 새 요소다. */
function draw(note: string, boxes: readonly Box[], fresh: readonly string[]) {
  const nodes: ShortNode[] = [{ id: "record", label: "기록 한 줄", role: note, x: C[0], y: R[0], tone: "accent" }];
  boxes.forEach(([id, label, role, tone], i) => {
    const [col, row] = SLOTS[i];
    nodes.push({ id, label, role, x: C[col], y: R[row], tone: tone ?? (fresh.includes(id) ? "accent" : "base") });
  });
  const edges = boxes.map(([id], i) => ({ from: i === 0 ? "record" : boxes[i - 1][0], to: id }));
  const to = fresh[fresh.length - 1];
  const at = boxes.findIndex(([id]) => id === to);
  return {
    nodes,
    edges,
    pulses: [{ from: at === 0 ? "record" : boxes[at - 1][0], to, kind: "payload" as const }],
    highlight: [...fresh],
    zoom: ZOOM,
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "hi-trade",
  tag: "대출과 상환",
  question: "은 6미나는 언제 갚을까?",
  scenes: [
    {
      label: "개요",
      title: "은 6미나의 빚은 물건 너머의 약속이다",
      subtitle: "1절 · 점토판 한 줄에서",
      diagram: draw("은 6미나의 빚", [["kin", "가족·대리인", "자금과 판매"], ["tablet", "점토판", "빚과 상환일"]], ["kin", "tablet"]),
      takeaway: "교역은 **가족·대리인**과 **점토판**까지 이어진다",
      narration: "아시리아 상인의 교역에는 자금을 대고 물건을 파는 가족·대리인이 있었고, 빚과 상환일을 남기는 점토판이 있었다. 여기 적힌 은 6미나의 빚을 따라간다.",
      mentions: ["가족·대리인", "점토판", "은 6미나의 빚"],
    },
    {
      label: "네 흐름",
      title: "물건과 대금, 정보와 위험은 따로 움직인다",
      subtitle: "2절 · 네 흐름",
      diagram: draw("한 번의 거래", [["goods", "물건·대금", "반대 방향으로"], ["news", "정보·위험", "늦게, 나눠서"]], ["goods", "news"]),
      takeaway: "**물건·대금**과 **정보·위험**의 길이 다르다",
      narration: "물건·대금은 서로 반대 방향으로 오가고, 정보·위험 가운데 소식은 늦게 닿으며 손실은 여러 사람이 나눠 진다.",
      mentions: ["물건·대금", "정보·위험"],
    },
    {
      label: "사례",
      title: "6미나를 2미나와 4미나로 나눠 갚는다",
      subtitle: "3절 · 두 번의 상환",
      diagram: draw("은 6미나, 약 3kg", [["first", "다음 수확", "2미나"], ["later", "뒤 상환", "4미나"]], ["first", "later"]),
      takeaway: "**다음 수확**에 2미나, **뒤 상환**에 4미나",
      narration: "3분의 1은 다음 수확 때 갚고 나머지는 뒤에 갚기로 했으니, 다음 수확에는 2미나, 뒤 상환에는 4미나가 걸린다.",
      mentions: ["다음 수확", "2미나", "뒤 상환", "4미나"],
    },
    {
      label: "실물과 약속",
      title: "물건이 달라져도 의무는 남는다",
      subtitle: "4절 · (가정) 되팔고 가공한 뒤",
      diagram: draw("은 6미나의 빚", [["first", "다음 수확", "2미나"], ["later", "뒤 상환", "4미나"], ["thing", "실물 (가정)", "되팔고 가공"], ["claim", "청구권", "6미나 그대로", "store"]], ["thing", "claim"]),
      takeaway: "**실물**이 바뀌어도 **청구권**은 남는다",
      narration: "(가정) 산 직물을 되팔고 주석을 가공해도, 갚기 전까지 점토판의 청구권은 6미나 그대로다. 청구권은 나중에 은을 받을 권리다.",
      mentions: ["청구권", "6미나 그대로", "되팔"],
    },
    {
      label: "필요",
      title: "돌아올 때까지 여러 달을 버텨야 한다",
      subtitle: "5절 · 거리와 시간",
      diagram: draw("은 6미나의 빚", [["claim", "청구권", "6미나 그대로"], ["credit", "신용", "미래 대금 당김"], ["agent", "중개", "현지를 안다"]], ["credit", "agent"]),
      takeaway: "**신용**과 **중개**가 긴 거리를 잇는다",
      narration: "왕복에 여러 달이 걸리면 신용은 미래 대금 당김으로 지금의 이동을 돕고, 중개는 현지를 아는 사람이 언어와 구매자를 이어 준다.",
      mentions: ["신용", "중개", "미래 대금 당김"],
    },
    {
      label: "이름",
      title: "네 장치가 6미나의 약속을 떠받친다",
      subtitle: "6절 · 이름 붙이기",
      diagram: draw("은 6미나의 빚", [["claim", "청구권", "6미나 그대로"], ["credit", "신용", "나중에 받기"], ["agent", "중개", "사람을 잇기"], ["settle", "결제", "은을 건네 끝"], ["standard", "표준화", "미나 단위"]], ["settle", "standard"]),
      takeaway: "**결제**와 **표준화**는 약속을 끝내고 비교한다",
      narration: "결제는 은을 건네 의무를 끝내고, 표준화는 미나 단위처럼 낯선 사이에도 양을 비교하게 한다. 앞의 신용과 중개에 이 둘이 더해진다.",
      mentions: ["결제", "표준화", "미나 단위", "신용", "중개"],
    },
    {
      label: "경로",
      title: "(가정) 덜 낸 값이 두 번에 나뉘어 돌아온다",
      subtitle: "7절 · 주석·직물에서 은까지",
      diagram: draw("은 6미나의 빚", [["kin", "가족", "직물과 주석"], ["sale", "카네시 판매", "덜 낸 값(가정)"], ["pay", "은 상환", "2 뒤에 4미나", "store"]], ["sale", "pay"]),
      takeaway: "**카네시 판매**에서 생긴 빚이 **은 상환**으로 닫힌다",
      narration: "(가정) 가족이 댄 직물과 주석을 카네시 판매에 내놓았는데 구매자가 은을 다 못 냈다면, 은 상환은 2미나가 먼저고 4미나가 뒤다.",
      mentions: ["카네시 판매", "은 상환", "직물과 주석"],
    },
    {
      label: "사료",
      title: "점토판에는 조항이, 봉투에는 인장이 남았다",
      subtitle: "8절 · 1차 물증",
      diagram: draw("은 6미나의 빚", [["tablet", "점토판", "상환일·연체 이자"], ["envelope", "점토 봉투", "증인들의 인장"]], ["tablet", "envelope"]),
      takeaway: "**점토판**과 **점토 봉투**가 약속을 증언한다",
      narration: "점토판에는 은의 양과 상환일, 연체 이자 조항, 증인 이름이 있고, 점토 봉투에는 증인들의 인장이 찍혀 있다.",
      mentions: ["점토판", "점토 봉투", "증인들의 인장", "연체 이자"],
    },
    {
      label: "비교",
      title: "더 넓은 망에서는 물건이 구간마다 갈아탄다",
      subtitle: "9절 · 실크로드와 비교",
      diagram: draw("은 6미나와 비교", [["relay", "구간 상인", "주인이 바뀜"], ["network", "육상·해상", "여러 망"]], ["relay", "network"]),
      takeaway: "실크로드는 **육상·해상**의 여러 망이다",
      narration: "비교해 보면 훗날 실크로드라 부른 연결은 한 줄 도로가 아니라 육상·해상 길의 묶음이고, 구간 상인 사이에서 물건의 주인이 바뀌었다.",
      mentions: ["육상·해상", "구간 상인"],
    },
    {
      label: "한계",
      title: "점토판 한 장이 말하지 않는 것이 있다",
      subtitle: "10절 · 범위 긋기",
      diagram: draw("은 6미나의 빚", [["one", "한 건의 빚", "특정 상인 관계"], ["gap", "알 수 없음", "평균 이자율", "warn"]], ["one", "gap"]),
      takeaway: "**한 건의 빚**으로 모두의 번영을 말할 수 없다",
      narration: "이 기록은 한 건의 빚이라서 당시의 평균 이자율은 알 수 없음이 분명하고, 교역의 이익과 위험이 고르게 나뉘었다고도 말해 주지 않는다.",
      mentions: ["한 건의 빚", "평균 이자율", "알 수 없음"],
    },
  ],
};
