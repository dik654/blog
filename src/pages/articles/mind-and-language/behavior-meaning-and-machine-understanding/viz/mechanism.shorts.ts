/** 본문 대응: #mechanism 절 머리 흐름. 점수와 문항 수는 설명용 가정이다. */
import type { ShortExplainerSpec, ShortNode, ShortTone } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const N = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: ShortTone = "base"): ShortNode => ({ id, label, role, x: C[col], y: R[row], tone });

export const MU_MECHANISM_SHORT: ShortExplainerSpec = {
  id: "ph-mu-mech",
  tag: "같은 90점",
  question: "셋은 같은 능력일까?",
  scenes: [
    {
      label: "사람",
      title: "뜻을 묻고 고친다",
      subtitle: "설명·가리키기·수정",
      diagram: {
        nodes: [N("claim", "주장 한 줄", "점수가 같다", 0, 0, "accent"), N("human", "사람", "설명·수정", 1, 0, "accent"), N("same", "똑같은 90점", "세 시스템", 0, 1, "muted")],
        edges: [{ from: "claim", to: "human", dashed: true, dir: "none" }],
        pulses: [{ from: "claim", to: "human", kind: "request" }],
        highlight: ["human"],
      },
      takeaway: "**사람**은 설명하고 가리키며 고친다.",
      narration: "사람은 뜻을 물으면 설명하고 실제 물건을 가리키며, 오해를 지적받으면 규칙을 고칠 수 있다.",
      mentions: ["사람"],
    },
    {
      label: "규칙실",
      title: "표가 닿지 않으면 멈춘다",
      subtitle: "새 조합 20개 중",
      diagram: {
        nodes: [N("claim", "주장 한 줄", "표 밖에서는?", 0, 0, "accent"), N("human", "사람", "설명·수정", 1, 0, "base"), N("room", "고정 규칙실", "8개에서 멈춤", 0, 1, "warn")],
        edges: [{ from: "claim", to: "room", dashed: true, dir: "none" }],
        pulses: [{ from: "claim", to: "room", kind: "request" }],
        highlight: ["room"],
      },
      takeaway: "**고정 규칙실**은 새 조합 8개에서 멈춘다.",
      narration: "고정 규칙실은 새 조합 20개 중 표가 닿지 않는 8개에서 멈추고, 오류 이유를 자기 경험으로 설명하지 못한다.",
      mentions: ["고정 규칙실"],
    },
    {
      label: "학습",
      title: "맞힌 이유가 다를 수 있다",
      subtitle: "비슷한 패턴의 가능성",
      diagram: {
        nodes: [N("claim", "주장 한 줄", "12개는 이해일까", 0, 0, "accent"), N("human", "사람", "설명·수정", 1, 0, "base"), N("room", "고정 규칙실", "8개에서 멈춤", 0, 1, "base"), N("learn", "학습 시스템", "12개 맞힘", 1, 1, "accent")],
        edges: [{ from: "claim", to: "learn", dashed: true, dir: "none" }],
        pulses: [{ from: "claim", to: "learn", kind: "request" }],
        highlight: ["learn"],
      },
      takeaway: "**학습 시스템**의 정답은 비슷한 패턴 덕일 수 있다.",
      narration: "학습 시스템은 새 조합 20개 중 12개를 맞히지만 학습 자료의 비슷한 패턴 때문일 수 있다.",
      mentions: ["학습 시스템"],
    },
    {
      label: "추가 시험",
      title: "질문을 바꾸면 모양이 갈린다",
      subtitle: "기능과 의식은 따로",
      diagram: {
        nodes: [N("claim", "주장 한 줄", "다 통과하면?", 0, 0, "accent"), N("human", "사람", "설명·수정", 1, 0, "base"), N("room", "고정 규칙실", "8개에서 멈춤", 0, 1, "base"), N("learn", "학습 시스템", "12개 맞힘", 1, 1, "base"), N("more", "추가 시험", "기억·반사실", 0, 2, "accent")],
        edges: [{ from: "learn", to: "more", dashed: true, dir: "none" }],
        pulses: [{ from: "learn", to: "more", kind: "request" }],
        highlight: ["more"],
      },
      takeaway: "**추가 시험**을 다 넘어도 의식은 따로 묻는다.",
      narration: "가리키기, 행동, 장기 기억, 반사실, 자기 수정 같은 추가 시험으로 능력을 견줄 수 있다. 다 통과해도 주관적 경험이 증명됐다는 결론은 바로 나오지 않는다.",
      mentions: ["추가 시험"],
    },
  ],
};
