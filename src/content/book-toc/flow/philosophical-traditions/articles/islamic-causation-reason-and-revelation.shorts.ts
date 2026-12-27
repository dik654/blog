// 장면 1 overview, 2 black-box, 3 case, 4 picture, 5 need, 6 names, 7 mechanism, 8 source, 9 comparison, 10 limits
import type { ShortExplainerSpec, ShortNode, ShortTone } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: philosophical-traditions/islamic-causation-reason-and-revelation(2권 6장 6.1).
 * 장 그림(ph-personhood)의 "인과의 필연성" 칸(222,25)을 확대한다. 받는 것은 "솜이 탄 10번", 넘기는 것은 "예측과 필연의 차이"다.
 * 주인공 "주장 한 줄"(왼쪽 위)의 둘째 줄은 절마다 지금 따질 주장이며 결론이 아니다.
 * 불과 솜의 10번 관찰은 글의 가정 사례이고, 원전과 백과의 내용은 본문이 옮긴 만큼만 적는다.
 */
const ZOOM = { path: ["2권 주제와 전통", "결과와 판단", "인과의 필연성"], origin: { x: 222, y: 25 } } as const;

const SLOT = {
  b: [C[1], R[0]],
  c: [C[1], R[1]],
  d: [C[0], R[1]],
  e: [C[0], R[2]],
} as const;
type Box = readonly [slot: keyof typeof SLOT, id: string, label: string, role: string, tone?: ShortTone];

function diagram(claim: string, boxes: readonly Box[], links: readonly (readonly [string, string])[]) {
  const nodes: ShortNode[] = [
    { id: "claim", x: C[0], y: R[0], label: "주장 한 줄", role: claim, tone: "accent" },
    ...boxes.map(([slot, id, label, role, tone]) => ({ id, label, role, x: SLOT[slot][0], y: SLOT[slot][1], tone })),
  ];
  const edges = links.map(([from, to]) => ({ from, to }));
  const last = edges[edges.length - 1];
  return {
    nodes,
    edges,
    pulses: [{ ...last, kind: "request" as const }],
    highlight: [last.to],
    zoom: ZOOM,
  };
}

const COTTON = (role: string): Box => ["b", "cotton", "불씨와 솜", role, "store"];
const CHAIN2 = [["claim", "cotton"], ["cotton", "x"]] as const;
const CHAIN3 = [...CHAIN2, ["x", "y"]] as const;
const CHAIN4 = [...CHAIN3, ["y", "z"]] as const;

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "ph-isl-cotton",
  tag: "불과 솜",
  question: "열 번이면 반드시일까?",
  scenes: [
    {
      label: "열 번",
      title: "열 번 탄 솜을 두고 무엇을 말할까",
      subtitle: "1절 · (가정) 10번 관찰",
      diagram: diagram("반드시 탄다", [COTTON("10번 탔다"), ["c", "x", "자연의 힘", "불이 태운다?"]], CHAIN2),
      takeaway: "10번 관찰한 **불씨와 솜**에서 ‘반드시’까지 나올까?",
      narration: "불씨와 솜이 만나 10번 모두 탔다. 다음에도 타리라 예상할 수 있지만, 자연의 힘 때문에 달리 될 수 없다고 말하면 주장 한 줄이 더 세진다.",
      mentions: ["불씨와 솜", "자연의 힘", "주장 한 줄"],
    },
    {
      label: "네 층",
      title: "같은 연소 위에 얹는 말은 넷이다",
      subtitle: "2절 · 관찰·인과·필연·신",
      diagram: diagram("규칙이면 필연", [COTTON("되풀이 관찰"), ["c", "x", "자연 인과", "열과 성질"], ["d", "y", "필연성", "달리 못 됨"], ["e", "z", "신의 행위", "함께 가능?"]], CHAIN4),
      takeaway: "**자연 인과**와 **필연성**은 같은 말이 아니다",
      narration: "되풀이 관찰 위에 열과 성질이 만든다는 자연 인과, 달리 못 된다는 필연성, 신의 행위와 어떻게 함께 가능한지의 물음이 얹힌다.",
      mentions: ["자연 인과", "필연성", "신의 행위", "되풀이 관찰"],
    },
    {
      label: "11번째",
      title: "11번째를 두고 세 문장을 나눈다",
      subtitle: "3절 · 성공 10, 실패 0",
      diagram: diagram("11번째도 필연", [COTTON("성공10 실패0"), ["c", "x", "예측", "탈 가능성"], ["d", "y", "불가능", "안 탈 수 없다"]], CHAIN3),
      takeaway: "**예측**이 강해도 **불가능**은 다른 주장이다",
      narration: "성공 10, 실패 0은 11번째 예측에 힘을 주지만 타지 않는 일이 불가능하냐는 것은 관찰 횟수만으로 정해지지 않는다.",
      mentions: ["예측", "불가능"],
    },
    {
      label: "본 것",
      title: "알가잘리는 규칙까지 부정했을까",
      subtitle: "4절 · 함께 일어남과 필연",
      diagram: diagram("규칙도 부정", [COTTON("본 것: 결합"), ["c", "x", "평소 질서", "예측 가능"], ["d", "y", "필연 연결", "못 보았다"]], CHAIN3),
      takeaway: "그의 주장에서 **필연 연결**은 관찰에 없다",
      narration: "알가잘리는 본 것은 결합이라 하고, 평소 질서로 예측이 가능하다고 보면서 필연 연결까지 보지는 못했다고 주장한다.",
      mentions: ["평소 질서", "필연 연결"],
    },
    {
      label: "두 전통",
      title: "팔사파와 칼람은 이성 대 믿음일까",
      subtitle: "5절 · 논증하는 두 전통",
      diagram: diagram("이성 대 믿음", [COTTON("원인을 묻는다"), ["c", "x", "팔사파", "원인 탐구"], ["d", "y", "칼람", "계시를 논증"]], CHAIN3),
      takeaway: "**팔사파**도 **칼람**도 논증을 썼다",
      narration: "팔사파는 자연 원인을 탐구했고 칼람은 계시된 명제를 논증했으니 이성과 믿음으로 가를 수 없다.",
      mentions: ["팔사파", "칼람"],
    },
    {
      label: "세 이름",
      title: "전통 둘과 논쟁 하나의 이름",
      subtitle: "6절 · 이름이 가리키는 것",
      diagram: diagram("고정된 두 편", [COTTON("같은 사례"), ["c", "x", "팔사파", "철학 전통"], ["d", "y", "칼람", "사변 신학"], ["e", "z", "연결 논쟁", "달리 못 되나"]], CHAIN4),
      takeaway: "**연결 논쟁**은 두 전통 사이를 오간 물음이다",
      narration: "팔사파는 철학 전통, 칼람은 사변 신학 전통이며 연결 논쟁은 결합이 달리 될 수 없는지 묻는다. 경계는 시대에 따라 바뀌었다.",
      mentions: ["연결 논쟁", "팔사파", "칼람"],
    },
    {
      label: "두 모형",
      title: "인과의 힘을 어디에 두는가",
      subtitle: "7절 · 자연 모형과 우인론",
      diagram: diagram("조사는 불가", [COTTON("젖으면 왜?"), ["c", "x", "자연 모형", "사물의 힘"], ["d", "y", "우인론", "신이 함께 창조"]], CHAIN3),
      takeaway: "**자연 모형**과 **우인론**은 둘 다 조건을 조사할 수 있다",
      narration: "자연 모형은 사물에 인과 능력을 두고 우인론은 접촉과 연소를 신이 함께 창조한다고 본다. 젖은 솜의 조건은 양쪽 모두 따져 볼 수 있다.",
      mentions: ["자연 모형", "우인론"],
    },
    {
      label: "『모순』",
      title: "열일곱 번째 논의가 닫은 문",
      subtitle: "8절 · 원전과 SEP §7",
      diagram: diagram("우인론뿐", [COTTON("원전의 예"), ["c", "x", "두 길", "직접·2차"], ["d", "y", "거부한 것", "자체 필연"]], CHAIN3),
      takeaway: "**두 길**은 열고 **거부한 것**은 자체 필연이다",
      narration: "백과의 정리로는 알가잘리가 직접 창조와 2차 원인의 두 길을 열어 두었고, 거부한 것은 연결이 자기 안에서 필연이라는 주장이다.",
      mentions: ["두 길", "거부한 것"],
    },
    {
      label: "반대편",
      title: "자연 인과를 옹호한 두 사람",
      subtitle: "9절 · 시나와 루시드",
      diagram: diagram("옹호=신 배제", [COTTON("자연의 작용"), ["c", "x", "이븐 시나", "가까운 원인"], ["d", "y", "이븐 루시드", "고유 작용"]], CHAIN3),
      takeaway: "**이븐 시나**와 **이븐 루시드**도 신을 빼지 않았다",
      narration: "이븐 시나는 가까운 원인과 궁극 원인을 함께 두었고, 이븐 루시드는 사물의 고유 작용을 지우면 지식이 무너진다고 비판했다.",
      mentions: ["이븐 시나", "이븐 루시드"],
    },
    {
      label: "한계",
      title: "한 권의 책으로 역사를 말할 수 없다",
      subtitle: "10절 · 9~12세기 범위",
      diagram: diagram("과학이 끝났다", [COTTON("논쟁의 입구"), ["c", "x", "후대 연구", "계속됨"], ["d", "y", "변화의 조건", "별도 자료"]], CHAIN3),
      takeaway: "**후대 연구**의 변화는 **변화의 조건**으로 따진다",
      narration: "알가잘리 뒤에도 후대 연구는 이어졌다. 어느 시기의 변화는 후원·학교·전쟁 같은 변화의 조건을 별도 자료로 살펴야 한다.",
      mentions: ["후대 연구", "변화의 조건"],
    },
  ],
};
