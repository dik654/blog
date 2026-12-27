// 장면 1 overview, 2 black-box, 3 case, 4 picture, 5 need, 6 names, 7 mechanism, 8 source, 9 comparison, 10 limits
import type { ShortExplainerSpec, ShortNode, ShortTone } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: philosophical-traditions/confucian-ritual-role-and-humane-rule(2권 4장 4.1).
 * 장 그림(ph-ritual)의 "곡물 나누기" 칸(222,25)을 확대한다. 앞에서 받는 것은 "곡물 100자루", 넘기는 것은 "몫을 정한 절차"다.
 * 주인공 "주장 한 줄"(왼쪽 위)의 둘째 줄은 절마다 지금 따질 주장이며 결론이 아니다.
 * 곡물 배분과 두 회의는 글의 가정 사례이고, 8·9번 장면의 원전 내용은 본문이 옮긴 만큼만 적는다.
 */
const ZOOM = { path: ["2권 주제와 전통", "예와 무위", "곡물 나누기"], origin: { x: 222, y: 25 } } as const;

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

const LEDGER: Box = ["b", "ledger", "곡물 장부", "50·20·20·10", "store"];

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "ph-ritual-grain",
  tag: "예와 곡물",
  question: "예는 겉치레일까?",
  scenes: [
    {
      label: "곡물",
      title: "남은 곡물 앞에서 누구에게 먼저 물을까",
      subtitle: "1절 · (가정) 홍수 뒤 마을",
      diagram: diagram("예는 겉치레", [["b", "ledger", "남은 곡물", "100자루", "store"], ["c", "ask", "먼저 묻기", "누구에게?"]], [["claim", "ledger"], ["ledger", "ask"]]),
      takeaway: "**남은 곡물**을 나눌 때는 **먼저 묻기**의 순서도 문제다",
      narration: "홍수 뒤 남은 곡물 100자루를 나눠야 한다고 해 보자. 주장 한 줄은 예가 겉치레라는 것인데, 먼저 묻기의 상대와 순서가 공동체의 다음 행동을 바꾼다면 그렇게만 보기 어렵다.",
      mentions: ["남은 곡물", "먼저 묻기", "주장 한 줄"],
    },
    {
      label: "네 흐름",
      title: "욕망과 역할이 반복을 거쳐 덕이 된다는 설명",
      subtitle: "2절 · 욕망·역할·반복·덕",
      diagram: diagram("한 번 지키면 덕", [["b", "ledger", "남은 곡물", "100자루", "store"], ["c", "desire", "욕망·역할", "서로 부딪힘"], ["d", "repeat", "예의 반복", "덕이 자람"]], [["claim", "ledger"], ["ledger", "desire"], ["desire", "repeat"]]),
      takeaway: "덕은 점수가 아니라 **예의 반복**으로 자리 잡은 상태다",
      narration: "욕망·역할이 부딪히는 자리에서 사람은 더 받고 싶어 하면서도 부모·관리·이웃의 몫을 진다. 유가의 설명에서 예의 반복은 누가 먼저 말하고 양보하고 책임질지를 몸에 익혀 다음 판단을 바꾼다.",
      mentions: ["욕망·역할", "예의 반복"],
    },
    {
      label: "네 몫",
      title: "100자루를 네 몫으로 나눠 본다",
      subtitle: "3절 · (가정) 50·20·20·10",
      diagram: diagram("합 100이면 공정", [LEDGER, ["c", "total", "합계", "100자루"]], [["claim", "ledger"], ["ledger", "total"]]),
      takeaway: "**합계**가 맞아도 공정한지는 아직 알 수 없다",
      narration: "곡물 장부에는 당장 먹을 몫 50, 추가 돌봄 20, 다음 철 씨앗 20, 운영 몫 10을 적는다. 합계는 100자루지만 누가 먼저 떼었고 누구의 말을 들었는지는 빠져 있다.",
      mentions: ["곡물 장부", "합계"],
    },
    {
      label: "두 회의",
      title: "같은 장부에 이른 두 회의",
      subtitle: "4절 · (가정) 위협과 설명",
      diagram: diagram("결과 같으면 같다", [LEDGER, ["c", "threat", "첫 회의", "벌로 위협"], ["d", "talk", "둘째 회의", "설명·합의"]], [["claim", "ledger"], ["ledger", "threat"], ["ledger", "talk"]]),
      takeaway: "**첫 회의**와 **둘째 회의**는 협력할 이유가 다르다",
      narration: "첫 회의는 늦게 온 가구를 벌주겠다고 위협해 몫을 정하고, 둘째 회의는 이유와 역할을 설명한 뒤 합의한다. 곡물 장부의 숫자는 같다.",
      mentions: ["첫 회의", "둘째 회의", "곡물 장부"],
    },
    {
      label: "벌의 한계",
      title: "벌을 피하는 것과 스스로 고치는 것",
      subtitle: "5절 · 법·형벌과 예의 훈련",
      diagram: diagram("벌이면 충분", [LEDGER, ["c", "law", "법과 형벌", "최소선 긋기"], ["d", "li", "예의 훈련", "욕망을 늦춤"]], [["claim", "ledger"], ["ledger", "law"], ["law", "li"]]),
      takeaway: "**법과 형벌**이 멈춰 세워도 양보까지 가르치지는 않는다",
      narration: "법과 형벌은 최소선을 정하고 빠르게 멈추게 할 수 있다. 예의 훈련은 욕망을 늦추고 다른 사람의 자리를 먼저 보게 하려는 것인데, 형식이 권력자 편의로 굳으면 부당함을 가릴 수 있다.",
      mentions: ["법과 형벌", "예의 훈련"],
    },
    {
      label: "세 이름",
      title: "인·예·덕치는 서로 바꿔 쓸 수 없다",
      subtitle: "6절 · 방향·형식·정치",
      diagram: diagram("마음이면 충분", [LEDGER, ["c", "ren", "인(仁)", "도덕적 방향"], ["d", "li", "예(禮)", "반복의 형식"], ["e", "rule", "덕치", "지도자 모범"]], [["claim", "ledger"], ["ledger", "ren"], ["ren", "li"], ["li", "rule"]]),
      takeaway: "**인(仁)**만 있고 절차가 없으면 가까운 사람만 챙길 수 있다",
      narration: "인(仁)은 사람을 사람답게 대하려는 방향이고, 예(禮)는 그것을 옮기는 반복의 형식이다. 덕치는 지도자의 성품과 모범이 질서를 이끈다는 정치 원리다.",
      mentions: ["인(仁)", "예(禮)", "덕치"],
    },
    {
      label: "반복",
      title: "반복이 기대를 바꾸는 길과 어긋나는 길",
      subtitle: "7절 · (가정) 운영 담당자",
      diagram: diagram("반복하면 덕", [LEDGER, ["c", "listen", "먼저 듣기", "담당자 반복"], ["d", "expect", "책임 기대", "숨길 이유 감소"], ["e", "hollow", "빈 형식", "뒤 배분·침묵", "warn"]], [["claim", "ledger"], ["ledger", "listen"], ["listen", "expect"], ["expect", "hollow"]]),
      takeaway: "**먼저 듣기**를 반복해도 **빈 형식**이 될 수 있다",
      narration: "운영 담당자의 먼저 듣기가 반복되면 책임 기대가 생길 수 있다. 그러나 뒤에서 친족에게 더 주거나 낮은 지위에만 침묵을 요구하면 빈 형식이다.",
      mentions: ["먼저 듣기", "책임 기대", "빈 형식"],
    },
    {
      label: "『논어』",
      title: "위정편은 형벌과 덕·예를 대비한다",
      subtitle: "8절 · 『논어』 2.1·2.3",
      diagram: diagram("형벌은 버려라", [LEDGER, ["c", "law", "정령·형벌", "피하기만"], ["d", "li", "덕과 예", "부끄러움 앎"], ["e", "scope", "읽는 범위", "폐지 지침 아님", "warn"]], [["claim", "ledger"], ["ledger", "law"], ["law", "li"], ["li", "scope"]]),
      takeaway: "**덕과 예**의 대비를 형벌 폐지 지침으로 읽지는 않는다",
      narration: "위정편은 정령·형벌로 이끌면 벌은 피해도 부끄러움이 없을 수 있고, 덕과 예로 이끌면 스스로 바로잡는다고 대비한다. 이 글은 읽는 범위를 규범적 비교에 둔다.",
      mentions: ["정령·형벌", "덕과 예", "읽는 범위"],
    },
    {
      label: "『순자』",
      title: "『순자』는 예가 왜 생기는지를 묻는다",
      subtitle: "9절 · 『순자』 예론",
      diagram: diagram("예는 장식", [LEDGER, ["c", "lack", "욕망·부족", "한도 없이 구함"], ["d", "line", "기준·경계", "누가 얼마"], ["e", "apart", "『논어』와", "합치지 않음", "warn"]], [["claim", "ledger"], ["ledger", "lack"], ["lack", "line"], ["line", "apart"]]),
      takeaway: "**기준·경계**는 **욕망·부족**의 충돌을 다루는 장치다",
      narration: "『순자』 예론에서는 욕망·부족에 한도 없이 구하면 다투기에 옛 왕이 기준·경계를 세웠다고 설명한다. 이 설명을 『논어』와 하나의 공식으로 합치지는 않는다.",
      mentions: ["욕망·부족", "기준·경계", "『논어』와"],
    },
    {
      label: "한계",
      title: "옛 역할을 그대로 복제할 수 있을까",
      subtitle: "10절 · 위계와 여러 유학",
      diagram: diagram("옛 역할 그대로", [LEDGER, ["c", "past", "고대의 위계", "복종의 근거", "warn"], ["d", "again", "다시 묻기", "말·비용은?"], ["e", "many", "여러 유학", "하나가 아님"]], [["claim", "ledger"], ["ledger", "past"], ["past", "again"], ["again", "many"]]),
      takeaway: "오늘의 절차에는 **다시 묻기**가 먼저 필요하다",
      narration: "유가 문헌에는 고대의 위계가 담겨 있고 뒤의 국가가 예를 복종의 근거로 쓰기도 했다. 그래서 다시 묻기는 누가 말하고 누가 비용을 지는지를 향한다. 여러 유학을 하나로 보지도 않는다.",
      mentions: ["고대의 위계", "다시 묻기", "여러 유학"],
    },
  ],
};
