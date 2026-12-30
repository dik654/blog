// 장면 1 alternating, 장면 2 gradient-path, 장면 3 game-dynamics, 장면 4 mode-collapse
import type { ShortEdge, ShortExplainerSpec, ShortNode, ShortScene } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/gan-training-dynamics(1권 6부 24장 24.2절). 장 층(chapter:gan)의 "학습 역학" 칸(C1·R1)을 확대한 그림이다.
 * 장면 i ↔ 본문 절(4개, 순서 그대로): 위 주석의 목록과 같다. 24.1 gan이 넘긴 두 loss와 두 optimizer를 이어받는다.
 * 무대 틀: 주인공 "잠재 벡터 z"(속이 빈 분홍 원)는 장 층과 같은 자리(C0·R0)에 있다. 절마다 그 절의 상자가 같은 길(C1·R0, C1·R1, C0·R1, C0·R2)에 놓인다.
 * 첫 장면은 장 층의 해당 장면 상태(배치 64, z 64×128, "학습 역학" 칸이 켜짐)와 같은 구체물에서 시작한다.
 * 숫자는 모두 글에 있는 값이다: batch 64의 z 64×128·G(z) 64×3×64×64·D logit 64×1, bilinear x−ηy·y+ηx(η는 step size),
 * TTUR의 aₙ·bₙ, 같은 크기 mode 8개 중 10,000 sample의 95%가 2개에 몰린 경우.
 * 질문 하나: 두 신경망을 번갈아 고치는 학습은 언제 믿을 수 있나?
 */
const ZOOM = { path: ["1권 이론", "필요할 때 읽는 주제", "GAN"], origin: { x: 222, y: 99 } } as const;

const norm = (v: string) => v.replace(/\*\*/g, "").replace(/[\s·・]/g, "").toLowerCase();
type Spec = readonly [label: string, role: string, tone?: ShortNode["tone"]];
const SLOTS = [
  { id: "s1", x: C[1], y: R[0] },
  { id: "s2", x: C[1], y: R[1] },
  { id: "s3", x: C[0], y: R[1] },
  { id: "s4", x: C[0], y: R[2] },
] as const;

/** 두 갱신의 기울기 경계와 동시 갱신 예를 구분한다. */
function scene(
  label: string,
  title: string,
  subtitle: string,
  reqRole: string,
  steps: readonly Spec[],
  takeaway: string,
  narration: string,
  mentions: readonly string[],
  layout: "chain" | "steps" | "game" = "chain",
): ShortScene {
  const nodes: ShortNode[] = [{ id: "req", label: "잠재 벡터 z", role: reqRole, x: C[0], y: R[0], tone: "accent" }];
  steps.forEach(([l, role, tone], i) => {
    const slot = SLOTS[i];
    nodes.push({ id: slot.id, label: l, role, x: slot.x, y: slot.y, tone: tone ?? (i === steps.length - 1 ? "accent" : "base") });
  });
  let edges: ShortEdge[] = steps.map((_, i) => ({ from: i === 0 ? "req" : SLOTS[i - 1].id, to: SLOTS[i].id }));
  const last = SLOTS[steps.length - 1].id;
  if (layout === "steps") {
    edges = [{ from: "req", to: "s1" }, { from: "req", to: "s2" }, { from: "s2", to: "s3" }];
  } else if (layout === "game") {
    nodes[2].x = C[0];
    nodes[3].x = C[1];
    edges = [
      { from: "req", to: "s1" }, { from: "req", to: "s2" },
      { from: "s1", to: "s3" }, { from: "s2", to: "s3" },
    ];
  }
  return {
    label,
    title,
    subtitle,
    diagram: {
      nodes,
      edges,
      pulses: edges.filter(({ to }) => to === last).map((edge) => ({ ...edge, kind: "request" as const })),
      zoom: ZOOM,
      highlight: [last],
    },
    takeaway,
    narration,
    mentions: mentions.filter((m) => norm(takeaway + narration).includes(norm(m))),
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-gan-dynamics",
  tag: "GAN 학습 역학",
  question: "번갈아 학습은 언제 믿을까?",
  scenes: [
    scene(
      "번갈아",
      "먼저 D만 고치고, 다음에는 D를 통과해 G만 고친다",
      "00절 · 두 optimizer의 순서",
      "배치 64, z 64×128",
      [["D step", "값만 쓰고 D 갱신"], ["G step", "D 통과, G 갱신"]],
      "**G step**은 D weight를 고정한 채 D를 통과한다",
      "배치 64의 잠재 벡터 z는 64×128이고 G(z)는 64×3×64×64, D logit은 64×1로 흐른다. D step에서는 G(z)의 값만 쓰고 D만 update한다. 이어지는 G step에서는 D weight를 고정하되 D를 통과해 G만 update한다.",
      ["D step", "G step"],
    ),
    scene(
      "기울기 경로",
      "detach는 이번 step에서 어느 parameter까지 기울기가 가는지 정한다",
      "01절 · detach와 Jacobian",
      "G(z) 64×3×64×64",
      [["detach", "D 갱신 때 끊음"], ["D 입력 기울기", "G 갱신 때 유지"], ["Jᵀ", "θ로 당겨 옴", "accent"]],
      "**Jᵀ**가 D의 방향을 generator parameter로 옮긴다",
      "D를 고칠 때는 G(z).detach()로 기울기를 끊어 D의 parameter까지만 보낸다. G를 고칠 때는 D 입력 기울기 ∂loss/∂x̃가 유지되고, generator Jacobian의 transpose Jᵀ가 그 방향을 θ로 당겨 온다. D output 전체를 detach하면 이 update가 사라진다.",
      ["detach", "D 입력 기울기", "Jᵀ"],
      "steps",
    ),
    scene(
      "움직이는 상대",
      "각자 올바르게 움직여도 평형 주위를 돌 수 있다",
      "02절 · loss 감소와 game 수렴",
      "움직이는 상대",
      [["x 갱신", "x−ηy"], ["y 갱신", "y+ηx"], ["평형 주위 회전", "TTUR는 local"]],
      "**loss 감소**와 game 수렴은 다른 주장이다",
      "두 변수를 동시에 갱신하는 예시다. 갱신 전의 x와 y로 새 값 x−ηy와 y+ηx를 각각 계산한다. 두 갱신이 서로 엮여 joint state는 평형 주위를 회전한다. 그래서 한 player의 loss가 줄어도 game이 수렴했다고 말할 수 없고, TTUR의 결론도 감소 step-size 같은 조건 아래의 local 범위에 한정된다.",
      ["x 갱신", "y 갱신", "평형 주위 회전", "TTUR"],
      "game",
    ),
    scene(
      "몰림 진단",
      "mode 8개 중 2개에 95%가 몰리면 collapse를 의심한다",
      "03절 · quality, coverage, dynamics",
      "10,000 sample",
      [["8개 mode", "같은 크기"], ["95% 몰림", "2개에 몰림", "warn"], ["진단 세 줄", "품질·범위·움직임"]],
      "**mode collapse**는 선명함이 아니라 덜 덮는 실패다",
      "같은 크기의 8개 mode 중 10,000 sample의 95%가 2개에 몰리면 mode collapse를 의심한다. 진단 세 줄은 quality, coverage, dynamics이다. oscillating loss나 중복 sample 한 쌍만으로는 확정하지 않는다.",
      ["8개 mode", "진단 세 줄"],
    ),
  ],
};
