// 장면 1 overview, 장면 2 black-box, 장면 3 case, 장면 4 picture, 장면 5 need, 장면 6 names,
// 장면 7 mechanism, 장면 8 source, 장면 9 comparison, 장면 10 limits
import type { ShortDiagram, ShortEdge, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: philosophical-traditions/daoist-names-noncoercive-action-and-change.
 * 장 그림(4장 예와 무위)의 "물길 다듬기" 칸(C1·R1)을 확대한다. 주인공은 "주장 한 줄"(C0·R0)이다.
 * 물의 숫자는 본문의 설명용 가정이다.
 */
const ZOOM = { path: ["2권 주제와 전통", "예와 무위", "물길 다듬기"], origin: { x: 222, y: 99 } } as const;
type Tone = ShortNode["tone"];
type Box = readonly [label: string, role: string, tone?: Tone];
/** 자리 이름: gate(C1R0), a(C0R1), b(C1R1), c(C0R2), d(C1R2) */
const AT = { gate: [C[1], R[0]], a: [C[0], R[1]], b: [C[1], R[1]], c: [C[0], R[2]], d: [C[1], R[2]] } as const;
type Slot = keyof typeof AT;

function draw(claim: string, boxes: Partial<Record<Slot, Box>>, edges: readonly ShortEdge[], extra: Partial<ShortDiagram> = {}): ShortDiagram {
  const nodes: ShortNode[] = [{ id: "claim", x: C[0], y: R[0], label: "주장 한 줄", role: claim, tone: "accent" }];
  for (const id of Object.keys(boxes) as Slot[]) {
    const [label, role, tone] = boxes[id]!;
    nodes.push({ id, label, role, x: AT[id][0], y: AT[id][1], tone: tone ?? "base" });
  }
  return { nodes, edges, ...extra };
}
const HEAD: ShortEdge = { from: "claim", to: "gate" };
const DOWN: ShortEdge = { from: "gate", to: "b" };
const TURN: ShortEdge = { from: "b", to: "a" };

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "ph-daoist-art",
  tag: "물길 다듬기",
  question: "더 세게 밀면 나을까?",
  scenes: [
    {
      label: "수문",
      title: "세게 연다고 더 닿지는 않는다",
      subtitle: "(가정) 물 100단위를 논으로",
      diagram: draw("세게 열면 될까", { gate: ["물 100단위", "아래 논으로"], a: ["한 번에 개방", "60 닿음", "warn"], b: ["조금씩 열기", "85 닿음", "accent"] }, [HEAD, DOWN], { pulses: [{ from: "claim", to: "gate", kind: "request" }], zoom: ZOOM, highlight: ["a", "b"] }),
      takeaway: "**한 번에 개방**은 60, **조금씩 열기**는 85(가정)",
      narration: "저수지의 물 100단위를 논으로 보낸다. 한 번에 개방하면 60이 작물에 닿고, 조금씩 열기로 흐름을 확인하면 85가 닿는다고 가정한다.",
      mentions: ["물 100단위", "한 번에 개방", "조금씩 열기"],
    },
    {
      label: "네 연결",
      title: "이름과 욕망이 개입을 키운다",
      subtitle: "2절 · 검은 상자",
      diagram: draw("무엇이 갈랐나", { gate: ["이름과 욕망", "원하는 상태"], b: ["행위자 개입", "목표를 적용"], a: ["사물의 변화", "흙·물·논 반응", "accent"] }, [HEAD, DOWN, { from: "a", to: "b", dir: "both" }], { pulses: [{ from: "a", to: "b", kind: "payload" }], highlight: ["a"] }),
      takeaway: "**사물의 변화**는 다음 행동을 되돌리는 단서다",
      narration: "이름과 욕망이 원하는 상태를 세밀하게 정하고 행위자 개입이 거세질수록 사물의 변화를 놓칠 수 있다.",
      mentions: ["이름과 욕망", "행위자 개입", "사물의 변화"],
    },
    {
      label: "100의 행방",
      title: "같은 100, 두 선택의 결과",
      subtitle: "(가정) 손실까지 세기",
      diagram: draw("같은 100인데?", { gate: ["물 100단위", "두 선택에 배분"], a: ["한 번에", "60 도달"], b: ["40·30·30", "85 도달", "accent"], c: ["넘침·고임", "25 + 15", "warn"], d: ["나눔 손실", "15"] }, [HEAD, DOWN, { from: "a", to: "c" }, { from: "b", to: "d" }], { highlight: ["c", "d"] }),
      takeaway: "**40·30·30**도 행동이다. 다만 매번 조정한다",
      narration: "한 번에 보내면 넘침·고임으로 25와 15를 잃어 60이 닿는다. 40·30·30으로 나눠 보내며 조정하면 나눔 손실 15, 도달 85다.",
      mentions: ["넘침·고임", "40·30·30", "나눔 손실"],
    },
    {
      label: "동작량",
      title: "동작 횟수로는 가를 수 없다",
      subtitle: "무엇에 맞추는지를 본다",
      diagram: draw("덜 하면 무위?", { gate: ["동작 횟수", "많고 적음만"], a: ["큰 동작", "짧은 시간에"], b: ["작은 동작", "여러 번"], c: ["맞춰 조정", "속도·흙·흡수", "accent"] }, [HEAD, DOWN, TURN, { from: "a", to: "c" }], { pulses: [{ from: "a", to: "c", kind: "request" }], highlight: ["c"] }),
      takeaway: "**작은 동작**이 더 많다. 관건은 **맞춰 조정**",
      narration: "동작 횟수만 세면 작은 동작을 여러 번 하는 쪽이 더 많이 행동한다. 무위는 큰 동작이냐가 아니라 속도·흙·흡수에 맞춰 조정하는지를 묻는다.",
      mentions: ["동작 횟수", "작은 동작", "큰 동작", "맞춰 조정"],
    },
    {
      label: "이름의 힘",
      title: "좋은 이름은 경쟁도 부른다",
      subtitle: "5절 · 이름과 욕망",
      diagram: draw("좋은 이름이면?", { gate: ["성공이란 이름", "지표를 쫓음", "accent"], a: ["아름다움", "추함이 생김"], b: ["높은 지위", "자리 다툼"], c: ["최대 개방", "도달량과 다름", "warn"] }, [HEAD, { from: "gate", to: "b" }, { from: "gate", to: "a", dashed: true }, { from: "a", to: "c", dashed: true }], { highlight: ["gate", "c"] }),
      takeaway: "**최대 개방**이라는 이름은 도달량이 아니다",
      narration: "성공이란 이름을 고정하면 모두가 그 지표를 쫓는다. 아름다움을 세우면 추함이 생기고 높은 지위는 자리 다툼을 부른다. 수문에서는 최대 개방을 도달량과 혼동하지 않는 일이다.",
      mentions: ["성공이란 이름", "아름다움", "높은 지위", "최대 개방"],
    },
    {
      label: "세 개념",
      title: "도·이름의 구분·무위",
      subtitle: "하나씩 맞바꾸지 않는다",
      diagram: draw("셋을 어떻게 읽나", { gate: ["도(道)", "생겨 변하는 길"], a: ["이름의 구분", "차이와 욕망"], b: ["무위(無為)", "억지를 줄임", "accent"], c: ["일대일 번역", "관계가 끊김", "warn"] }, [HEAD, DOWN, TURN, { from: "a", to: "c", dashed: true }], { highlight: ["b", "c"] }),
      takeaway: "세 개념은 **한 묶음**으로 읽는다",
      narration: "도(道)는 만물이 생기고 변하는 길, 이름의 구분은 차이와 욕망을 만드는 작용, 무위(無為)는 억지 조작을 줄이는 태도다. 일대일 번역으로 맞바꾸면 셋의 관계가 끊긴다.",
      mentions: ["도(道)", "이름의 구분", "무위(無為)", "일대일 번역"],
    },
    {
      label: "되먹임",
      title: "본 것이 다음 방류를 바꾼다",
      subtitle: "(가정) 40·30·30",
      diagram: draw("계획을 버릴까?", { gate: ["40 먼저", "침식·흡수 관찰"], b: ["다음 30", "폭을 줄임"], a: ["마지막 30", "덜 간 논으로", "accent"], c: ["즉시 큰 조치", "필요할 때도", "warn"] }, [HEAD, DOWN, TURN, { from: "c", to: "a", dashed: true }], { pulses: [{ from: "gate", to: "b", kind: "payload" }], highlight: ["a", "c"] }),
      takeaway: "계획은 있되 **관찰**이 결정을 바꾼다. 늘 옳진 않다",
      narration: "40 먼저 보내고 관찰한 뒤 다음 30에서 폭을 줄이고 마지막 30은 덜 간 논으로 보낸다. 댐 붕괴처럼 즉시 큰 조치가 필요한 때도 있다.",
      mentions: ["40 먼저", "관찰", "다음 30", "마지막 30", "즉시 큰 조치"],
    },
    {
      label: "원문",
      title: "세 장을 함께 읽는다",
      subtitle: "『도덕경』 1·2·37장",
      diagram: draw("원문의 근거는?", { gate: ["1장", "늘 그대로 아님"], b: ["2장", "서로를 낳음"], a: ["37장", "無為而無不為", "accent"], c: ["판본과 층위", "한 체계는 무리", "warn"] }, [HEAD, DOWN, TURN, { from: "c", to: "a", dashed: true }], { highlight: ["a", "c"] }),
      takeaway: "**37장**은 만물이 스스로 변한다고 잇는다",
      narration: "1장은 말할 수 있는 도가 늘 그대로가 아니라고, 2장은 대립이 서로를 낳는다고, 37장은 無為而無不為라고 적는다. 판본과 층위를 따져야 한다.",
      mentions: ["1장", "2장", "37장", "無為而無不為", "판본과 층위"],
    },
    {
      label: "번역",
      title: "무위의 번역은 여럿이다",
      subtitle: "의도냐, 판단이냐",
      diagram: draw("한 번역이면?", { gate: ["비행동", "옮긴 말"], b: ["비강제 행동", "옮긴 말"], a: ["애쓰지 않음", "옮긴 말"], c: ["목적 안 앞섬", "옮긴 말"], d: ["85 도달", "증명은 아님", "warn"] }, [HEAD, DOWN, TURN, { from: "a", to: "c" }], { highlight: ["gate", "d"] }),
      takeaway: "**85 도달**만으로 무위가 증명되지 않는다",
      narration: "비행동, 비강제 행동, 애쓰지 않음, 목적 안 앞섬 등으로 옮겨 왔다. 85 도달이라는 결과보다 의도·조건·남에게 넘긴 비용을 본다.",
      mentions: ["비행동", "비강제 행동", "애쓰지 않음", "목적 안 앞섬", "85 도달"],
    },
    {
      label: "한계",
      title: "한 문장으로 줄이지 않는다",
      subtitle: "전통도, 적용도 나눈다",
      diagram: draw("내버려 두면 끝?", { gate: ["노자·장자", "시대·실천 다름"], b: ["황로·도교", "서로 다른 전통"], a: ["시장·무개입", "같지 않음", "warn"], c: ["누구에게 유리", "권력·굳은 흐름", "accent"] }, [HEAD, DOWN, TURN, { from: "a", to: "c" }], { highlight: ["a", "c"] }),
      takeaway: "**억지**인지 **막힌 흐름**을 여는지 따진다",
      narration: "노자·장자와 황로·도교는 서로 다르다. 무위는 시장·무개입과 같지 않으니, 누구에게 유리한 흐름인지 보고 개입이 억지인지 막힌 흐름을 여는지 따진다.",
      mentions: ["노자·장자", "황로·도교", "시장·무개입", "누구에게 유리"],
    },
  ],
};
