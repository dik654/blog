import { SHORT_COL as C, SHORT_ROW as R, type ShortExplainerSpec, type ShortNode, type ShortScene } from "../../../../../components/viz/short-explainer-types.ts";

// 장면 1 overview, 장면 2 publicity, 장면 3 bundle, 장면 4 two-protections, 장면 5 forced-transfer, 장면 6 boundary
// 장 그림(law-map-rights)의 2.2 칸 (222,99)에서 확대해 들어온다. 주인공은 '사건 한 건'이고 분홍 원이 다음 칸으로 옮겨 간다.
const zoom = { path: ["1권 규범과 권리", "사람 사이의 법", "재산의 보호"], origin: { x: 222, y: 99 } } as const;

const land = (role: string, tone: ShortNode["tone"] = "base"): ShortNode => ({ id: "case", x: C[0], y: R[0], label: "사건 한 건", role, tone });
const other: ShortNode = { id: "third", x: C[1], y: R[0], label: "제삼자", role: "약속한 적 없음" };
const ledger: ShortNode = { id: "ledger", x: C[1], y: R[1], label: "등기 장부", role: "이름을 적음" };
const bundle: ShortNode = { id: "bundle", x: C[0], y: R[1], label: "권능 묶음", role: "쓰기만 빌려줌" };
const sale = (role: string): ShortNode => ({ id: "sale", x: C[0], y: R[2], label: "사게 한다", role });
const price = (role: string): ShortNode => ({ id: "price", x: C[1], y: R[2], label: "값을 매긴다", role });

const accent = (node: ShortNode): ShortNode => ({ ...node, tone: "accent" });
const request = (from: string, to: string) => [{ from, to, kind: "request" as const }];

const scenes: ShortScene[] = [
  {
    label: "범위",
    title: "약속한 적 없는 사람에게도 말한다",
    subtitle: "(가정) 도로 부지 200필지 중 내 땅",
    diagram: {
      nodes: [land("내 땅 한 필지"), accent(other), { ...ledger, role: "알 수 있나?", tone: "muted" }],
      edges: [{ from: "case", to: "third" }],
      pulses: request("case", "third"),
      highlight: ["third"],
      zoom,
    },
    takeaway: "내 땅이라는 주장은 **제삼자**에게도 미칠까?",
    narration: "약속에서 나온 힘은 약속한 두 사람만 묶는다. 그런데 이 글에 따르면 내 땅이라는 주장은 약속한 적 없는 제삼자에게도 통한다.",
    mentions: ["제삼자", "내 땅"],
  },
  {
    label: "공시",
    title: "지키라면 알 수 있어야 한다",
    subtitle: "1절 · 밖으로 드러내기",
    diagram: {
      nodes: [land("내 땅 한 필지"), other, accent(ledger)],
      edges: [{ from: "case", to: "third" }, { from: "third", to: "ledger", label: "확인" }],
      pulses: request("third", "ledger"),
      highlight: ["ledger"],
      zoom,
    },
    takeaway: "땅은 **등기 장부**에 적어 밖에서 알 수 있게 한다.",
    narration: "제삼자에게 지키라고 하려면 살펴보면 알 수 있어야 한다. 땅은 등기 장부로 드러내고, 만들 수 있는 권리의 종류도 정해진 목록으로 제한한다.",
    mentions: ["등기 장부", "제삼자"],
  },
  {
    label: "묶음",
    title: "권능 하나만 떼어 줄 수 있다",
    subtitle: "2절 · 소유의 안쪽 (가정)",
    diagram: {
      nodes: [land("내 땅 한 필지"), other, ledger, accent(bundle)],
      edges: [{ from: "case", to: "third" }, { from: "third", to: "ledger" }, { from: "ledger", to: "bundle" }],
      pulses: request("ledger", "bundle"),
      highlight: ["bundle"],
      zoom,
    },
    takeaway: "소유는 떼어 줄 수 있는 **권능 묶음**이다.",
    narration: "소유는 쓰고, 나오는 것을 가져가고, 남을 배제하고, 넘기는 권능 묶음이다. 세를 주면 기간을 정해 쓰는 권능만 넘기고 나머지는 남는다.",
    mentions: ["권능 묶음"],
  },
  {
    label: "보호",
    title: "지키는 방식은 둘이다",
    subtitle: "3절 · 값을 누가 정하나",
    diagram: {
      nodes: [land("내 땅 한 필지"), other, ledger, bundle, accent(sale("값은 주인이")), accent(price("값은 기관이"))],
      edges: [{ from: "case", to: "third" }, { from: "third", to: "ledger" }, { from: "ledger", to: "bundle" }, { from: "bundle", to: "sale" }],
      pulses: request("bundle", "sale"),
      highlight: ["sale", "price"],
      zoom,
    },
    takeaway: "**사게 한다**와 **값을 매긴다**는 값을 정하는 손이 다르다.",
    narration: "사게 한다는 방식에서는 값은 주인이 정하고 싫으면 팔지 않는다. 값을 매긴다는 방식에서는 값은 기관이 정하고, 옮긴 뒤 그 값을 물어 주게 한다.",
    mentions: ["사게 한다", "값을 매긴다"],
  },
  {
    label: "막힘",
    title: "200필지를 모으면 협상이 막힌다",
    subtitle: "4절 · 도로 부지 (가정)",
    diagram: {
      nodes: [land("도로 200필지", "accent"), other, ledger, bundle, sale("협상 비용 5,000"), accent(price("평가 오차 800"))],
      edges: [{ from: "case", to: "third" }, { from: "third", to: "ledger" }, { from: "ledger", to: "bundle" }, { from: "bundle", to: "sale" }, { from: "sale", to: "price" }],
      pulses: request("sale", "price"),
      marks: [{ x: 222, y: 210, text: "이득 4,000" }],
      highlight: ["case", "price"],
      zoom,
    },
    takeaway: "협상 비용 **5,000**이 막으면 값을 매기는 길을 본다.",
    narration: "이득 4,000보다 협상 비용 5,000이 크면 사기로는 옮겨 가지 못한다. 평가 오차 800이면 값을 매겨 옮기는 편이 낫고, 4,600이면 그렇지 않다.",
    mentions: ["5,000", "4,000", "800"],
  },
  {
    label: "사고",
    title: "뜻 없이 넘어가는 일이 남는다",
    subtitle: "5절 · 다음 질문",
    diagram: {
      nodes: [
        land("도로 200필지"), other, ledger, bundle, sale("협상 비용 5,000"), price("평가 오차 800"),
        { id: "accident", x: C[0], y: R[3], label: "사고", role: "상대를 모름", tone: "accent" },
        { id: "tort", x: C[1], y: R[3], label: "불법행위", role: "다음 글", tone: "accent" },
      ],
      edges: [
        { from: "case", to: "third" }, { from: "third", to: "ledger" }, { from: "ledger", to: "bundle" }, { from: "bundle", to: "sale" }, { from: "sale", to: "price" },
        { from: "sale", to: "accident", dashed: true }, { from: "accident", to: "tort" },
      ],
      pulses: request("accident", "tort"),
      highlight: ["accident", "tort"],
      zoom,
    },
    takeaway: "**사고**는 미리 값을 정할 상대를 특정할 수 없다.",
    narration: "누구 것인지 정해도 넘을 뜻 없이 사고가 난다. 그 손해를 누가 지는지는 다음 글 불법행위가 맡는다.",
    mentions: ["사고", "불법행위"],
  },
];

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "pl-prop-head",
  tag: "소유와 보호",
  question: "누구에게나 미치는 힘의 값은?",
  scenes,
};
