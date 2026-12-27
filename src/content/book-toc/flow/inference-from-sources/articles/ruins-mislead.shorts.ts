import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

// 글 inference-from-sources/ruins-mislead 큰 그림. 장 흐름 3장 '추론의 한계'의 1번 칸(222,25)에서 확대해 들어온다.
// 장면 1 overview, 장면 2 two-cities, 장면 3 what-remains, 장면 4 the-rule, 장면 5 using-the-rule, 장면 6 handoff
// 분홍 원은 기록 한 줄이 던지는 질문, 하늘색 네모는 그 기록에서 읽어 내는 값이다(장 흐름 그림과 같은 약속).

const PATH = ["1권 사료 읽기", "추론의 한계", "폐허를 보고 힘을 짐작하면 엇갈린다"] as const;

const record: ShortNode = { id: "record", label: "기록 한 줄", role: "1권 10절", x: C[0], y: R[0], tone: "accent" };
const sparta = (role: string, tone: ShortNode["tone"] = "base"): ShortNode => ({ id: "sparta", label: "라케다이몬", role, x: C[0], y: R[1], tone });
const athens = (role: string, tone: ShortNode["tone"] = "base"): ShortNode => ({ id: "athens", label: "아테네", role, x: C[1], y: R[1], tone });
const lead: ShortNode = { id: "lead", label: "실제 힘", role: "땅 5분의 2", x: C[0], y: R[2], tone: "store" };
const look: ShortNode = { id: "look", label: "겉모습", role: "눈에 큰 것", x: C[1], y: R[2], tone: "base" };
const left: ShortNode = { id: "left", label: "남는 것", role: "건물 기초", x: C[0], y: R[3], tone: "store" };
const gone: ShortNode = { id: "gone", label: "사라진 것", role: "마을·동맹", x: C[1], y: R[3], tone: "muted" };
const rule: ShortNode = { id: "rule", label: "따로 따지기", role: "겉모습과 힘", x: C[1], y: R[0], tone: "accent" };

const cityEdges = [
  { from: "record", to: "sparta" },
  { from: "record", to: "athens" },
];

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "hi-ruins",
  tag: "3.1 폐허의 크기",
  question: "폐허로 힘을 잴 수 있을까?",
  scenes: [
    {
      label: "두 오해",
      title: "같은 폐허, 반대로 틀리는 눈",
      subtitle: "두 도시의 폐허",
      diagram: {
        nodes: [record, sparta("낮춰 봄"), athens("두 배로 봄", "warn")],
        edges: cityEdges,
        pulses: [{ from: "record", to: "sparta", kind: "request" }],
        zoom: { path: PATH, origin: { x: 222, y: 25 } },
      },
      takeaway: "**아테네**는 높여 보고 라케다이몬은 낮춰 본다",
      narration: "투키디데스의 기록 한 줄은 두 도시가 폐허가 된 뒤를 그린다. 뒷사람은 라케다이몬의 힘을 낮춰 보고 아테네의 힘은 두 배로 본다.",
      mentions: ["기록 한 줄", "라케다이몬", "아테네"],
    },
    {
      label: "두 도시",
      title: "생김새와 힘은 따로 간다",
      subtitle: "저자가 아는 정답",
      diagram: {
        nodes: [record, sparta("마을이 모임"), athens("큰 겉모습"), lead, look],
        edges: [...cityEdges, { from: "sparta", to: "lead" }, { from: "athens", to: "look" }],
        pulses: [{ from: "sparta", to: "lead", kind: "payload" }],
        highlight: ["lead", "look"],
      },
      takeaway: "**겉모습**과 실제 힘 사이에는 고정된 관계가 없다",
      narration: "라케다이몬은 마을이 모인 모습인데도 땅의 5분의 2를 차지하고 전체를 이끈다. 아테네는 겉모습이 커서 눈에 보이는 것으로 미루면 힘이 부풀려진다.",
      mentions: ["라케다이몬", "5분의 2", "아테네", "겉모습"],
    },
    {
      label: "남는 것",
      title: "남는 것은 종류를 가려 남는다",
      subtitle: "자료 쪽의 치우침",
      diagram: {
        nodes: [record, sparta("마을이 모임"), athens("큰 겉모습"), lead, look, left, gone],
        edges: [...cityEdges, { from: "sparta", to: "lead" }, { from: "athens", to: "look" }, { from: "lead", to: "left", dashed: true }],
        pulses: [{ from: "lead", to: "left", kind: "payload" }],
        highlight: ["left", "gone"],
      },
      takeaway: "남는 것은 **건물 기초**이고 마을과 동맹은 빠진다",
      narration: "남는 것은 신전과 공공 건물의 기초다. 흩어진 마을과 사람의 수, 바깥의 동맹처럼 사라진 것은 폐허에서 읽을 수 없다.",
      mentions: ["남는 것", "기초", "마을", "동맹", "사라진 것"],
    },
    {
      label: "규칙",
      title: "보이는 것과 힘을 따로 따진다",
      subtitle: "두 방향을 막는 규칙",
      diagram: {
        nodes: [record, rule, sparta("마을이 모임"), athens("큰 겉모습"), lead, look, left, gone],
        edges: [{ from: "record", to: "rule" }, ...cityEdges, { from: "sparta", to: "lead" }, { from: "athens", to: "look" }],
        pulses: [{ from: "record", to: "rule", kind: "request" }],
        highlight: ["rule"],
      },
      takeaway: "작아 보여도 깎지 말고 커 보여도 **따로 따진다**",
      narration: "저자는 겉모습만 살피고 힘을 따지는 일을 빼서는 안 된다고 적는다. 그래서 겉모습과 힘을 따로 따지는 규칙이 두 도시에 함께 걸린다.",
      mentions: ["겉모습", "힘", "따로 따지"],
    },
    {
      label: "평균",
      title: "두 수에서 한 말의 결론까지",
      subtitle: "전해지는 수에 쓰기",
      diagram: {
        nodes: [
          record,
          rule,
          { id: "range", label: "120명·50명", role: "최대와 최소", x: C[0], y: R[1], tone: "base" },
          { id: "avg", label: "평균", role: "대단치 않다", x: C[1], y: R[1], tone: "store" },
        ],
        edges: [
          { from: "record", to: "rule" },
          { from: "record", to: "range" },
          { from: "range", to: "avg" },
        ],
        pulses: [{ from: "range", to: "avg", kind: "payload" }],
        marks: [{ x: 222, y: 142, text: "85명은 이 글의 셈", tone: "muted", anchor: "middle" }],
        highlight: ["range", "avg"],
      },
      takeaway: "**120명·50명**의 평균으로 ‘대단치 않다’고 적는다",
      narration: "저자는 배의 인원 120명·50명을 최대와 최소로 읽고 평균을 잡으면 건너간 사람의 수가 대단치 않다고 적는다. 85명은 이 글의 셈이다.",
      mentions: ["120명·50명", "최대와 최소", "평균", "대단치 않다", "85명"],
    },
    {
      label: "지운 자리",
      title: "누가 지워서 사라진다면",
      subtitle: "다음 글의 돌기둥",
      diagram: {
        nodes: [
          record,
          { id: "wear", label: "재료와 세월", role: "돌은 남음", x: C[0], y: R[1], tone: "muted" },
          { id: "erase", label: "긁어낸 자리", role: "다섯 단", x: C[1], y: R[1], tone: "warn" },
        ],
        edges: [
          { from: "record", to: "wear" },
          { from: "record", to: "erase" },
        ],
        pulses: [{ from: "record", to: "erase", kind: "request" }],
        highlight: ["erase"],
      },
      takeaway: "**긁어낸 자리**는 우연한 사라짐과 다르다",
      narration: "이 글의 치우침은 재료와 세월이 만들었다. 다음 글은 누군가 다섯 단을 긁어낸 자리에서 무엇을 읽을 수 있는지 묻는다.",
      mentions: ["재료와 세월", "다섯 단"],
    },
  ],
};
