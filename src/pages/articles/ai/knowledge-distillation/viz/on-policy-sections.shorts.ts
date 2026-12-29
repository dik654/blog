import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** ai/on-policy-distillation의 절 머리 흐름 그림. A→X는 본문 그림의 설명용 예다. */
type Box = readonly [label: string, role: string, x: number, y: number];

/** 앞 장면의 상자를 그대로 두고 상자를 하나씩 잇는다. 마지막 상자가 새 요소다. */
function flow(boxes: readonly Box[], count: number) {
  const nodes: ShortNode[] = boxes.slice(0, count).map(([label, role, x, y], i) => ({ id: `b${i}`, label, role, x, y, tone: i === count - 1 ? "accent" : "base" }));
  const edges = nodes.slice(1).map((node, i) => ({ from: `b${i}`, to: node.id }));
  const last = edges[edges.length - 1];
  return { nodes, edges, pulses: last ? [{ ...last, kind: "payload" as const }] : [], highlight: [`b${count - 1}`] };
}

const FEED: readonly Box[] = [
  ["prefix s", "A→X 생성", C[0], R[0]],
  ["teacher 분포", "고정 target", C[0], R[1]],
  ["student 분포", "이쪽만 갱신", C[1], R[1]],
  ["두 분포 비교", "KL(q‖p)", C[1], R[2]],
];

export const OP_FEEDBACK: ShortExplainerSpec = {
  id: "op-feedback",
  tag: "2절 채점",
  question: "무엇을 맞대 보나?",
  scenes: [
    {
      label: "target",
      title: "teacher는 값을 바꾸지 않고 답한다",
      subtitle: "stop-gradient",
      diagram: flow(FEED, 2),
      takeaway: "**teacher 분포**가 target이 된다",
      narration: "student가 직접 만든 prefix s를 teacher와 student에 똑같이 넣는다. teacher 분포는 vocabulary 전체의 확률이고 gradient를 받지 않는 target이다.",
      mentions: ["prefix s", "teacher 분포"],
    },
    {
      label: "갱신",
      title: "움직이는 쪽은 student 하나다",
      subtitle: "같은 위치의 확률",
      diagram: flow(FEED, 3),
      takeaway: "**student 분포**만 update한다",
      narration: "student 분포도 같은 위치에서 만들며, 학습으로 바뀌는 것은 이쪽뿐이다.",
      mentions: ["student 분포"],
    },
    {
      label: "비교",
      title: "토큰 하나가 아니라 전체를 비교한다",
      subtitle: "위치마다 평균",
      diagram: flow(FEED, 4),
      takeaway: "**두 분포 비교**가 위치마다 feedback이 된다",
      narration: "teacher의 확률을 비중으로 둔 forward KL로 두 분포 비교를 하고, 그 값을 방문한 prefix 위에서 평균한다.",
      mentions: ["두 분포 비교"],
    },
  ],
};

const OPREL: readonly Box[] = [
  ["설정 기록", "λ·sampler", C[0], R[0]],
  ["token 차이", "divergence", C[0], R[1]],
  ["rollout 품질", "domain 비율", C[1], R[1]],
  ["비용과 평가", "독립 test", C[1], R[2]],
];

export const OP_RELEASE: ShortExplainerSpec = {
  id: "op-release",
  tag: "5절 승인",
  question: "무엇을 함께 보나?",
  scenes: [
    {
      label: "차이",
      title: "학습 신호가 줄었는지 본다",
      subtitle: "token 단위 값",
      diagram: flow(OPREL, 2),
      takeaway: "**token 차이**만으로는 모자란다",
      narration: "λ schedule과 sampler, teacher revision을 설정 기록으로 남긴다. token 차이는 teacher와 얼마나 가까워졌는지만 알려 준다.",
      mentions: ["설정 기록", "token 차이"],
    },
    {
      label: "품질",
      title: "생성 결과를 domain별로 본다",
      subtitle: "평균에 숨기지 않기",
      diagram: flow(OPREL, 3),
      takeaway: "**rollout 품질**은 domain 비율과 함께 읽는다",
      narration: "rollout 품질을 domain mixture와 함께 적어 어느 분야가 내려갔는지 본다.",
      mentions: ["rollout 품질"],
    },
    {
      label: "판정",
      title: "비용과 독립 평가를 더해 결정한다",
      subtitle: "teacher 호출 값도",
      diagram: flow(OPREL, 4),
      takeaway: "**비용과 평가**까지 남겨야 승인한다",
      narration: "teacher를 부른 비용과 independent evaluation을 더해 비용과 평가를 함께 본다.",
      mentions: ["비용과 평가"],
    },
  ],
};
