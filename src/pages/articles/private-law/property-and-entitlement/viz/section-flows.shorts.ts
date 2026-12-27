import { SHORT_COL as C, SHORT_ROW as R, type ShortExplainerSpec, type ShortNode, type ShortScene } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 절 머리 그림 5개: overview·publicity·two-protections·forced-transfer·boundary.
 * bundle 절은 기존 BundleViz가 절 전체를 보이므로 h2 바로 아래로 올려 쓴다.
 * 값(60·10·4,000·5,000·800·4,600·200필지)은 모두 본문의 가정 예다.
 */
const node = (id: string, col: 0 | 1, row: 0 | 1 | 2 | 3, label: string, role: string, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, x: C[col], y: R[row], label, role, tone });

type Link = readonly [from: string, to: string];
/** 앞 장면에서 새로 생겼거나 값이 바뀐 상자를 강조하고, 분홍 원은 move 선 위를 옮겨 간다. */
function steps(beats: readonly (Omit<ShortScene, "diagram"> & { nodes: ShortNode[]; links: readonly Link[]; move?: Link })[]): ShortScene[] {
  let before = new Map<string, string>();
  return beats.map(({ nodes, links, move, ...scene }) => {
    const changed = nodes.filter((n) => before.get(n.id) !== n.role).map((n) => n.id);
    before = new Map(nodes.map((n) => [n.id, n.role ?? ""]));
    return {
      ...scene,
      diagram: {
        nodes: nodes.map((n) => (changed.includes(n.id) && n.tone === "base" ? { ...n, tone: "accent" as const } : n)),
        edges: links.map(([from, to]) => ({ from, to })),
        pulses: move ? [{ from: move[0], to: move[1], kind: "request" as const }] : [],
        highlight: changed,
      },
    };
  });
}

const me = node("me", 0, 0, "나", "넘기기로 약속");
const partner = node("partner", 1, 0, "상대", "약속한 사람");
const thing = node("thing", 0, 1, "내 물건", "넘기기로 한 것");
const taker = node("taker", 1, 1, "가져간 사람", "약속한 적 없음");
const claim = node("claim", 1, 2, "소유 주장", "약속 밖에도");

export const REACH_SHORT: ShortExplainerSpec = {
  id: "pl-prop-reach",
  tag: "미치는 범위",
  question: "약속 밖에도 힘이 미칠까?",
  scenes: steps([
    { label: "약속", title: "약속은 두 사람을 묶는다", subtitle: "(가정) 물건을 넘기기로 함", nodes: [me, partner, thing], links: [["me", "partner"], ["me", "thing"]], move: ["me", "partner"],
      takeaway: "약속을 어기면 **상대**에게 책임을 묻는다.", narration: "나와 상대가 물건을 넘기기로 약속했다. 이 약속에서 나온 힘은 두 사람 사이에 머문다.", mentions: ["상대"] },
    { label: "제삼자", title: "다른 사람이 물건을 가져갔다", subtitle: "약속의 당사자가 아님", nodes: [me, partner, thing, taker], links: [["me", "partner"], ["me", "thing"], ["thing", "taker"]], move: ["thing", "taker"],
      takeaway: "**가져간 사람**에게는 그 약속을 들이댈 수 없다.", narration: "가져간 사람은 약속한 적이 없으니 앞의 약속만으로는 손을 쓸 수 없다.", mentions: ["가져간 사람"] },
    { label: "소유", title: "내 물건이라는 주장은 다르다", subtitle: "이 글이 보는 소유의 힘", nodes: [me, partner, thing, taker, claim], links: [["me", "partner"], ["me", "thing"], ["thing", "taker"], ["claim", "taker"]], move: ["claim", "taker"],
      takeaway: "**소유 주장**은 약속하지 않은 사람에게도 통한다.", narration: "이 글은 소유 주장이 약속한 적 없는 가져간 사람에게도 통한다는 점에서 약속과 가른다.", mentions: ["소유 주장", "가져간 사람"] },
    { label: "남는 물음", title: "그런데도 동의 없이 옮긴다?", subtitle: "이 글의 두 번째 물음", nodes: [me, partner, thing, taker, claim, node("force", 0, 2, "동의 없이", "옮길 때도 있다")], links: [["me", "partner"], ["me", "thing"], ["thing", "taker"], ["claim", "taker"], ["claim", "force"]], move: ["claim", "force"],
      takeaway: "강한 힘이 **동의 없이** 옮겨 가는 까닭을 묻는다.", narration: "누구에게나 미치는 대가를 먼저 보고, 그런 권리가 왜 때로는 동의 없이 옮겨 가는지 따진다.", mentions: ["동의 없이"] },
  ]),
};

const mine = node("mine", 0, 0, "내 권리", "땅 한 필지");
const show = node("show", 1, 0, "드러냄", "점유·장부");
const stranger = node("stranger", 1, 1, "모르는 사람", "동의한 적 없음");
const list = node("list", 0, 1, "정해진 목록", "새 종류 못 만듦");

export const NOTICE_SHORT: ShortExplainerSpec = {
  id: "pl-prop-notice",
  tag: "공시",
  question: "모르는 사람에게 지키라면?",
  scenes: steps([
    { label: "모름", title: "모르는 사람에게 의무를 지운다", subtitle: "동의한 적도 없는 사람", nodes: [mine, stranger], links: [],
      takeaway: "**모르는 사람**은 내 권리를 알 길이 있어야 한다.", narration: "내 권리는 모르는 사람에게도 지키라고 요구한다. 그래서 조건이 붙는다.", mentions: ["모르는 사람", "내 권리"] },
    { label: "드러냄", title: "살펴보면 알 수 있게 한다", subtitle: "물건은 점유, 땅은 장부", nodes: [mine, show, stranger], links: [["mine", "show"], ["stranger", "show"]], move: ["stranger", "show"],
      takeaway: "**점유·장부**가 누구 것인지 밖으로 드러낸다.", narration: "움직이는 물건은 누가 쥐고 있는지로, 땅과 건물은 장부에 적어 두어 드러낸다.", mentions: ["점유·장부"] },
    { label: "종류", title: "권리의 종류도 목록 안에서", subtitle: "확인할 수 있어야 하므로", nodes: [mine, show, stranger, list], links: [["mine", "show"], ["stranger", "show"], ["mine", "list"]], move: ["mine", "list"],
      takeaway: "권리의 종류는 **정해진 목록**으로 제한된다.", narration: "당사자가 새 종류를 마음대로 만들면 제삼자가 확인할 수 없다. 그래서 정해진 목록 안에서만 만든다.", mentions: ["정해진 목록"] },
    { label: "조사", title: "거래하는 쪽은 미리 확인한다", subtitle: "확인하지 않은 위험", nodes: [mine, show, stranger, list, node("check", 1, 2, "조사 부담", "거래 전 확인")], links: [["mine", "show"], ["stranger", "show"], ["mine", "list"], ["stranger", "check"]], move: ["stranger", "check"],
      takeaway: "**조사 부담**은 거래하는 쪽이 진다.", narration: "드러나 있으니 거래 전 확인이 거래하는 쪽의 일이 된다. 다만 장부와 실제가 어긋나는 경우는 별도의 규칙이 다룬다.", mentions: ["조사 부담", "거래 전 확인"] },
  ]),
};

const power = node("power", 0, 0, "지킬 권능", "어떻게 지킬까");
const price = node("price", 1, 0, "값을 매긴다", "기관이 정함");
const sale = node("sale", 0, 1, "사게 한다", "주인이 정함");
const near = node("near", 0, 2, "이웃 한 명", "이득 60·비용 10");
const road = node("road", 1, 2, "200필지", "4,000·5,000");
const error = (value: string) => node("error", 1, 1, "평가 오차", value);
const base: readonly Link[] = [["power", "price"], ["power", "sale"]];

export const GUARD_SHORT: ShortExplainerSpec = {
  id: "pl-prop-guard",
  tag: "두 가지 보호",
  question: "동의를 받을까, 값을 매길까?",
  scenes: steps([
    { label: "두 방식", title: "지키는 방식이 둘이다", subtitle: "값을 정하는 쪽이 다르다", nodes: [power, price, sale], links: base,
      takeaway: "**사게 한다**와 **값을 매긴다** 가운데 고른다.", narration: "사게 한다면 값은 주인이 정하고, 값을 매긴다면 바깥의 기관이 정한다.", mentions: ["사게 한다", "값을 매긴다"] },
    { label: "이웃", title: "이웃 한 명이면 협상이 된다", subtitle: "(가정) 이득 60, 협상 비용 10", nodes: [power, price, sale, near], links: [...base, ["sale", "near"]], move: ["sale", "near"],
      takeaway: "**이웃 한 명**이면 사게 두는 편이 낫다.", narration: "이웃 한 명에게서 사면 협상 비용 10이 이득 60보다 작아 거래가 성사되고, 밖에서 값을 잴 필요도 없다.", mentions: ["이웃 한 명"] },
    { label: "막힘", title: "200필지면 협상이 막힌다", subtitle: "(가정) 이득 4,000, 비용 5,000", nodes: [power, price, sale, near, road], links: [...base, ["sale", "near"]],
      takeaway: "**200필지**에서는 비용이 이득보다 크다.", narration: "200필지를 모으면 이득은 4,000인데 협상 비용이 5,000이다. 한 사람만 버텨도 전체가 무산된다.", mentions: ["200필지", "4,000", "5,000"] },
    { label: "오차 800", title: "오차가 작으면 값을 매긴다", subtitle: "(가정) 평가 오차 800", nodes: [power, price, sale, near, road, error("800")], links: [...base, ["sale", "near"], ["price", "error"], ["error", "road"]], move: ["price", "error"],
      takeaway: "**평가 오차** 800은 이득 4,000보다 작다.", narration: "협상이 막히고 평가 오차 800이 이득 4,000보다 작으면, 값을 매겨 옮기고 물어 주는 길이 막힌 채보다 낫다.", mentions: ["평가 오차", "800", "4,000"] },
    { label: "오차 4,600", title: "오차가 크면 되돌아간다", subtitle: "(가정) 평가 오차 4,600", nodes: [power, price, sale, near, road, error("4,600")], links: [...base, ["sale", "near"], ["price", "error"], ["error", "road"]], move: ["power", "sale"],
      takeaway: "오차가 **4,600**이면 다시 **사게 한다**.", narration: "재기 어려운 자원이라 평가 오차가 4,600이면 이득 4,000을 넘는다. 이때는 사게 한다는 쪽에 남는다.", mentions: ["4,600", "사게 한다", "4,000"] },
  ]),
};

const lots = node("lots", 0, 0, "도로 부지", "200필지");
const holdout = node("holdout", 1, 0, "한 사람", "버티면 멈춤");
const whole = node("whole", 1, 1, "사업 전체", "그 값을 요구");
const dock = node("dock", 0, 1, "남의 부두", "동의받을 새 없음");
const assessed = node("assessed", 0, 2, "값을 매김", "동의는 면제");
const paid = node("paid", 1, 2, "물어 주는 값", "면제하지 않음");

export const TRANSFER_SHORT: ShortExplainerSpec = {
  id: "pl-prop-transfer",
  tag: "동의 없는 이전",
  question: "어떤 때 동의 없이 옮길까?",
  scenes: steps([
    { label: "버팀", title: "한 사람이 길 전체를 멈춘다", subtitle: "도로를 놓을 땅 모으기", nodes: [lots, holdout, whole], links: [["lots", "holdout"], ["holdout", "whole"]], move: ["lots", "holdout"],
      takeaway: "**한 사람**이 버티면 사업 전체가 멈춘다.", narration: "도로 부지가 하나라도 빠지면 길이 놓이지 않는다. 그래서 버티는 한 사람이 사업 전체의 값을 부를 수 있다.", mentions: ["한 사람", "도로 부지"] },
    { label: "급박", title: "동의를 받을 시간이 없다", subtitle: "부서질 배를 묶는 경우", nodes: [lots, holdout, whole, dock], links: [["lots", "holdout"], ["holdout", "whole"]],
      takeaway: "**남의 부두**를 급히 쓸 때도 협상이 막힌다.", narration: "배가 부서질 상황이면 남의 부두에 묶기 전에 동의를 받을 새가 없다. 상대가 한 명이어도 협상이 안 된다.", mentions: ["남의 부두"] },
    { label: "값 매김", title: "바깥에서 값을 매긴다", subtitle: "값을 잴 수 있을 때", nodes: [lots, holdout, whole, dock, assessed], links: [["lots", "holdout"], ["holdout", "whole"], ["dock", "assessed"]], move: ["dock", "assessed"],
      takeaway: "**값을 매김** 방식은 동의 없이 옮기는 길을 연다.", narration: "협상이 구조적으로 막히고 값을 잴 만하면, 바깥에서 값을 매겨 옮긴다. 값을 매김 방식에서 동의는 면제된다.", mentions: ["값을 매김", "동의는 면제"] },
    { label: "보상", title: "동의를 빼도 값은 남긴다", subtitle: "수용처럼 보상하는 제도", nodes: [lots, holdout, whole, dock, assessed, paid], links: [["lots", "holdout"], ["holdout", "whole"], ["dock", "assessed"], ["assessed", "paid"]], move: ["assessed", "paid"],
      takeaway: "**물어 주는 값**까지 없애지는 않는다.", narration: "수용에서 면제한 것은 동의이지 값이 아니므로 물어 주는 값을 정한다. 긴급피난의 배상은 법제마다 다르다.", mentions: ["물어 주는 값"] },
    { label: "빠지는 몫", title: "매긴 값이 손실보다 작을 수 있다", subtitle: "그 사람에게만 있는 가치", nodes: [lots, holdout, whole, dock, assessed, paid, node("loss", 1, 3, "실제 손실", "더 클 수 있음")], links: [["lots", "holdout"], ["holdout", "whole"], ["dock", "assessed"], ["assessed", "paid"], ["paid", "loss"]], move: ["paid", "loss"],
      takeaway: "**실제 손실**이 더 크면 문턱을 높게 잡는다.", narration: "오래 산 집 같은 가치는 시장 가격에 잘 안 들어온다. 그래서 실제 손실과의 차이를 알리기·다툴 기회·별도 심사로도 다룬다.", mentions: ["실제 손실"] },
  ]),
};

const line = node("line", 0, 0, "권리의 경계", "누구 것인지");
const cross = node("cross", 1, 0, "넘는 길", "사거나 값 치름");
const guard = node("guard", 0, 1, "지키는 방식", "사게·값 매김");
const crash = node("crash", 1, 1, "사고", "넘을 뜻 없음");
const unknown = node("unknown", 1, 2, "협상 상대", "미리 못 정함");

export const ACCIDENT_SHORT: ShortExplainerSpec = {
  id: "pl-prop-accident",
  tag: "남는 문제",
  question: "뜻 없이 경계를 넘으면?",
  scenes: steps([
    { label: "경계", title: "경계를 넘으려면 값을 치른다", subtitle: "여기까지 다룬 것", nodes: [line, cross, guard], links: [["line", "cross"], ["line", "guard"]], move: ["line", "cross"],
      takeaway: "**권리의 경계**를 넘는 길은 사기와 보상이다.", narration: "누구 것인지 정해 권리의 경계를 긋고, 넘으려면 사거나 값을 치르게 했다.", mentions: ["권리의 경계"] },
    { label: "사고", title: "가져갈 뜻 없이 손해가 난다", subtitle: "아무도 원하지 않은 일", nodes: [line, cross, guard, crash], links: [["line", "cross"], ["line", "guard"]],
      takeaway: "**사고**의 손해는 누군가 져야 한다.", narration: "넘을 뜻이 없었는데도 남의 것에 손해가 생기는 일이 사고다.", mentions: ["사고"] },
    { label: "상대", title: "미리 값을 정할 상대가 없다", subtitle: "협상 계산이 그대로 안 된다", nodes: [line, cross, guard, crash, unknown], links: [["line", "cross"], ["line", "guard"], ["crash", "unknown"]], move: ["crash", "unknown"],
      takeaway: "**협상 상대**를 미리 특정할 수 없다.", narration: "길에서 마주칠 사람과 값을 미리 정해 둘 수 없으니 협상 상대를 고를 수 없다.", mentions: ["협상 상대"] },
    { label: "다음 글", title: "누가 비용을 질지 묻는다", subtitle: "불법행위의 자리", nodes: [line, cross, guard, crash, unknown, node("tort", 0, 2, "불법행위", "비용을 배분")], links: [["line", "cross"], ["line", "guard"], ["crash", "unknown"], ["unknown", "tort"]], move: ["unknown", "tort"],
      takeaway: "다음 글 **불법행위**가 그 비용을 다룬다.", narration: "불법행위는 사고의 비용을 누구에게 지울지, 그 선택이 조심하는 정도를 어떻게 바꾸는지 본다.", mentions: ["불법행위"] },
  ]),
};
