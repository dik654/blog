import type { ShortEdge, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 절 머리 그림: 절마다 그 절의 흐름을 본문보다 먼저 보인다. 수치는 모두 글의 설명용 사례다. */
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: Tone = "base"): ShortNode => ({ id, label, role, x: C[col], y: R[row], tone });
const E = (from: string, to: string, dashed = false): ShortEdge => ({ from, to, dashed });

/* 1절 why-parties */
const cand = N("cand", "후보 12명", "48칸", 0, 0);
const party = N("party", "세 정당", "12칸", 1, 0, "accent");
const bloc = N("bloc", "장기 연합", "표결을 묶음", 1, 1, "store");
const lic = N("lic", "운송 면허", "묶음 밖", 0, 1, "warn");

export const PARTIES_WHY: ShortExplainerSpec = {
  id: "pl-par-why",
  tag: "1절 정당",
  question: "줄이면 무엇이 빠질까?",
  scenes: [
    {
      label: "칸 줄이기",
      title: "공약을 묶으면 확인할 칸이 준다",
      subtitle: "쟁점 네 개 (가정)",
      diagram: { nodes: [cand, party], edges: [E("cand", "party")], marks: [{ x: 144, y: 126, text: "쟁점 네 개를 곱한 칸" }], highlight: ["party"] },
      takeaway: "**후보 12명**의 48칸이 **세 정당**의 12칸이 된다",
      narration: "후보 12명을 따로 보면 48칸이지만 세 정당의 공약 묶음으로 보면 12칸이다.",
      mentions: ["후보 12명", "세 정당", "48칸", "12칸"],
    },
    {
      label: "협상 줄이기",
      title: "입법부에서도 연합을 미리 묶는다",
      subtitle: "반복 협상의 부담",
      diagram: { nodes: [cand, party, bloc], edges: [E("cand", "party"), E("party", "bloc")], highlight: ["bloc"] },
      takeaway: "**장기 연합**은 사안마다 새로 설득하는 부담을 던다",
      narration: "여러 표결에 함께 움직이는 장기 연합을 미리 만들면 의원을 처음부터 설득하는 일이 줄어든다.",
      mentions: ["장기 연합"],
    },
    {
      label: "빠진 쟁점",
      title: "묶음에 못 든 쟁점은 표시할 칸이 없다",
      subtitle: "면허가 빠졌다고 둔다",
      diagram: { nodes: [cand, party, bloc, lic], edges: [E("cand", "party"), E("party", "bloc"), E("cand", "lic", true)], highlight: ["lic"] },
      takeaway: "**운송 면허**는 **묶음 밖**에 남는다",
      narration: "어느 정당도 운송 면허를 분명히 다루지 않으면 묶음 밖에 남아, 그 선호만 따로 나타낼 수 없다.",
      mentions: ["운송 면허", "묶음 밖"],
    },
  ],
};

/* 3절 who-organizes */
const value = N("value", "면허 가치", "1,000억 원", 0, 0);
const firm = N("firm", "기업 한 곳", "100억 원", 1, 0, "accent");
const all = N("all", "시민 부담", "1,000억 원", 0, 1);
const person = N("person", "시민 한 명", "2,000원", 1, 1, "warn");
const org = N("org", "기존 조직", "기업에 있음", 0, 2, "store");
const first = N("first", "먼저 조직", "기업 쪽 유력", 1, 2, "accent");

export const PARTIES_ORGANIZE: ShortExplainerSpec = {
  id: "pl-par-org",
  tag: "3절 조직",
  question: "누가 먼저 모일까?",
  scenes: [
    {
      label: "기업 몫",
      title: "신청 기업 10곳에는 몫이 크다",
      subtitle: "같은 확률로 기대할 때 (가정)",
      diagram: { nodes: [value, firm], edges: [E("value", "firm")], marks: [{ x: 144, y: 126, text: "신청 기업 10곳" }], highlight: ["firm"] },
      takeaway: "**기업 한 곳**의 기대 몫은 **100억 원**이다",
      narration: "면허 가치 1,000억 원을 열 곳이 같은 확률로 기대하면 기업 한 곳의 몫은 100억 원이다.",
      mentions: ["면허 가치", "기업 한 곳", "100억 원"],
    },
    {
      label: "시민 몫",
      title: "총액은 같아도 한 사람 몫은 작다",
      subtitle: "시민 5,000만 명 (가정)",
      diagram: { nodes: [value, firm, all, person], edges: [E("value", "firm"), E("all", "person")], highlight: ["person"] },
      takeaway: "**시민 한 명**의 부담은 **2,000원**이다",
      narration: "시민 부담도 합계는 1,000억 원이지만 5,000만 명이 나누면 시민 한 명당 2,000원이다.",
      mentions: ["시민 부담", "시민 한 명", "2,000원"],
    },
    {
      label: "출발점",
      title: "이미 모인 쪽은 새로 모일 비용이 없다",
      subtitle: "옳고 그름의 판정이 아니다",
      diagram: { nodes: [value, firm, all, person, org, first], edges: [E("value", "firm"), E("all", "person"), E("org", "first")], highlight: ["org", "first"] },
      takeaway: "**기존 조직**까지 있어 **먼저 조직**될 쪽은 기업이다",
      narration: "기업에는 기존 조직이 있어 먼저 조직될 가능성이 크다. 흩어진 다수가 언제나 진다는 뜻은 아니다.",
      mentions: ["기존 조직", "먼저 조직"],
    },
  ],
};

/* 5절 capture */
const agency = N("agency", "규제기관", "정보가 필요", 0, 0, "accent");
const firms = N("firms", "신청 기업", "자료 보유", 1, 0, "store");
const citizen = N("citizen", "시민 한 명", "보고서 어려움", 0, 1, "warn");
const counter = N("counter", "반대 자료", "통로 확인", 0, 2);
const decision = N("decision", "최종 결정", "변화 확인", 1, 2);

export const PARTIES_CAPTURE: ShortExplainerSpec = {
  id: "pl-par-cap",
  tag: "5절 정보",
  question: "누구의 말을 듣나?",
  scenes: [
    {
      label: "자료",
      title: "자료는 이미 갖춘 쪽에서 들어온다",
      subtitle: "비용·안전 기록·수요 예측",
      diagram: { nodes: [agency, firms], edges: [E("firms", "agency")], marks: [{ x: 144, y: 126, text: "운행·안전·수요 자료" }], highlight: ["firms"] },
      takeaway: "**규제기관**이 찾는 자료는 **신청 기업**에 있다",
      narration: "규제기관이 운행 비용과 안전 기록, 수요 예측을 물으면 자료를 가진 쪽은 신청 기업이다.",
      mentions: ["규제기관", "신청 기업"],
    },
    {
      label: "맞설 쪽",
      title: "반론을 만들 사람은 드물다",
      subtitle: "부담은 2,000원 (가정)",
      diagram: { nodes: [agency, firms, citizen], edges: [E("firms", "agency"), E("citizen", "agency", true)], highlight: ["citizen"] },
      takeaway: "**시민 한 명**이 업계 자료에 맞서기는 어렵다",
      narration: "시민 한 명은 혼자 보고서를 만들 이유도 능력도 부족해, 기관의 시야가 업계를 닮아 갈 수 있다.",
      mentions: ["시민 한 명", "보고서"],
    },
    {
      label: "판정",
      title: "의존만으로 포획이 입증되지는 않는다",
      subtitle: "통로와 결정을 함께 본다",
      diagram: { nodes: [agency, firms, citizen, counter, decision], edges: [E("firms", "agency"), E("citizen", "agency", true), E("counter", "decision")], highlight: ["counter", "decision"] },
      takeaway: "**반대 자료**의 통로와 **최종 결정**까지 확인한다",
      narration: "누가 자료를 냈는지에 더해 반대 자료가 들어왔는지, 최종 결정이 어떻게 바뀌었는지를 함께 본다.",
      mentions: ["반대 자료", "최종 결정"],
    },
  ],
};

/* 6절 boundary */
const noParty = N("noparty", "정당 폐지", "다시 48칸", 0, 0, "warn");
const noGroup = N("nogroup", "단체 금지", "시민은 흩어짐", 1, 0, "warn");
const missing = N("missing", "빠진 면허", "다시 들어올까", 0, 1, "accent");
const newcomer = N("newcomer", "새 정당·후보", "쟁점 올리기", 1, 1);
const hearing = N("hearing", "공개 의견", "소비자 대표", 0, 2);
const source = N("source", "자료 출처", "반론 확인", 1, 2);

export const PARTIES_REENTRY: ShortExplainerSpec = {
  id: "pl-par-back",
  tag: "6절 통로",
  question: "없애면 해결될까?",
  scenes: [
    {
      label: "없애면",
      title: "없앤다고 저절로 대표되지는 않는다",
      subtitle: "두 가지를 가정해 본다",
      diagram: { nodes: [noParty, noGroup], marks: [{ x: 144, y: 126, text: "빠진 쟁점은 남는다" }], highlight: ["noparty", "nogroup"] },
      takeaway: "**정당 폐지**도 **단체 금지**도 답을 보장하지 않는다",
      narration: "정당 폐지를 하면 후보를 다시 48칸으로 조사해야 하고, 단체 금지를 해도 시민은 흩어져 있다.",
      mentions: ["정당 폐지", "단체 금지", "48칸"],
    },
    {
      label: "올릴 곳",
      title: "빠진 쟁점을 올릴 사람이 있는가",
      subtitle: "질문을 바꾼다",
      diagram: { nodes: [noParty, noGroup, missing, newcomer], edges: [E("missing", "newcomer")], highlight: ["missing", "newcomer"] },
      takeaway: "**빠진 면허**를 **새 정당·후보**가 올릴 수 있나",
      narration: "빠진 면허 쟁점을 새 정당·후보가 다시 선택지에 올릴 수 있는지부터 살핀다.",
      mentions: ["빠진 면허", "새 정당·후보"],
    },
    {
      label: "확인할 것",
      title: "의견과 반론이 들어올 곳도 살핀다",
      subtitle: "규제 절차 안의 통로",
      diagram: { nodes: [noParty, noGroup, missing, newcomer, hearing, source], edges: [E("missing", "newcomer"), E("missing", "hearing")], highlight: ["hearing", "source"] },
      takeaway: "**공개 의견**과 **자료 출처**를 확인한다",
      narration: "공개 의견 수렴과 소비자 대표가 있는지, 규제 자료 출처와 반론을 확인할 수 있는지를 본다.",
      mentions: ["공개 의견", "자료 출처"],
    },
  ],
};
