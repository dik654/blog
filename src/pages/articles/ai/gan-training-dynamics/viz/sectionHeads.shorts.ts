import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 절 머리 그림 4개(ai/gan-training-dynamics의 본문 절 alternating, gradient-path, game-dynamics, mode-collapse).
 * 각 장면에서 새로 쓰는 상자를 더하고, 같은 입력으로 따로 계산하는 항목에서는 화살표가 갈라진다.
 * 값은 모두 본문에 있는 것이다: batch 64의 z 64×128·G(z) 64×3×64×64·D logit 64×1, bilinear x−ηy·y+ηx,
 * TTUR의 aₙ·bₙ, 같은 크기 mode 8개 중 10,000 sample의 95%가 2개에 몰린 경우.
 */
const SLOTS = [
  { x: C[0], y: R[0] },
  { x: C[1], y: R[0] },
  { x: C[1], y: R[1] },
  { x: C[0], y: R[1] },
  { x: C[0], y: R[2] },
  { x: C[1], y: R[2] },
] as const;

type Item = readonly [label: string, role: string, tone?: ShortNode["tone"]];
/** [상자 수, 버튼 이름, 제목, 부제, 결론, 설명] */
type Beat = readonly [use: number, label: string, title: string, subtitle: string, takeaway: string, narration: string];

const norm = (v: string) => v.replace(/\*\*/g, "").replace(/[\s·・]/g, "").toLowerCase();

function head(tag: string, question: string, items: readonly Item[], beats: readonly Beat[], layout: "chain" | "gradient" | "game" = "chain"): Omit<ShortExplainerSpec, "id"> {
  let before = 0;
  return {
    tag,
    question,
    scenes: beats.map(([use, label, title, subtitle, takeaway, narration]) => {
      const nodes: ShortNode[] = items.slice(0, use).map(([l, role, tone], i) => ({
        id: `n${i}`,
        label: l,
        role,
        x: SLOTS[i].x,
        y: SLOTS[i].y,
        tone: tone ?? (i === use - 1 ? "accent" : "base"),
      }));
      let links = nodes.slice(1).map((_, i) => [i, i + 1]);
      if (layout === "gradient") {
        // D 갱신에서는 끊고, G 갱신에서는 D 입력 기울기를 Jᵀ로 보낸다.
        nodes[2].x = C[0];
        if (nodes[3]) nodes[3].y = R[2];
        if (nodes[4]) nodes[4].x = C[1];
        if (nodes[5]) nodes[5].y = R[1];
        links = [[0, 1], [0, 2], [2, 3], [3, 4], [2, 5]];
      } else if (layout === "game") {
        links = [[0, 2], [1, 2], [2, 3], [3, 4], [4, 5]];
      }
      const edges = links.filter(([, to]) => to < use).map(([from, to]) => ({ from: nodes[from].id, to: nodes[to].id }));
      const diagram: ShortDiagram = {
        nodes,
        edges,
        pulses: edges.filter(({ to }) => to === nodes[use - 1].id).map((edge) => ({ ...edge, kind: "payload" })),
        highlight: nodes.slice(before).map((n) => n.id),
      };
      before = use;
      const text = norm(takeaway + narration);
      return {
        label,
        title,
        subtitle,
        diagram,
        takeaway,
        narration,
        mentions: nodes.slice(use > 2 ? use - 2 : 0).map((n) => n.label).filter((l) => text.includes(norm(l))),
      };
    }),
  };
}

export const ALTERNATING_HEAD_SHORT: ShortExplainerSpec = { id: "gan-dyn-head-alt", ...head("번갈아 갱신", "두 optimizer는 한 batch 안에서 어떤 순서로 무엇을 고칠까?", [
  ["z 64×128", "batch 64"],
  ["G(z)", "64×3×64×64"],
  ["D logit", "64×1"],
  ["D step", "값만 쓰고 D 갱신"],
  ["G step", "D 통과, G 갱신"],
  ["두 loss", "하나로 안 더함", "warn"],
], [
  [3, "흐름", "batch 64는 z에서 D logit까지 이렇게 흐른다", "00절 · 작은 예", "**z 64×128**이 **G(z)**를 지나 **D logit**이 된다", "batch가 64이면 z는 64×128이고, G를 거친 G(z)는 64×3×64×64이며, D가 내놓는 D logit은 64×1이다. 두 optimizer가 번갈아 고치는 대상이 이 길 위에 있다."],
  [4, "D step", "먼저 G(z)의 값만 쓰고 D만 고친다", "00절 · 첫 갱신", "**D step**에서는 G 쪽 계산 그래프를 끊는다", "D step에서는 G(z)의 값만 가져다 쓰고 G 쪽 계산 그래프는 끊은 채 D만 update한다. 이때 바뀌는 parameter는 D의 것뿐이다."],
  [5, "G step", "다음에는 D를 통과해 G만 고친다", "00절 · 둘째 갱신", "**G step**에서는 D weight를 고정해도 기울기는 D를 통과한다", "G step에서는 D weight를 고정하지만 D의 input gradient는 그대로 흐르게 두어, D를 통과한 신호로 G만 update한다. D step과 G step은 parameter를 바꾸는 쪽이 다르다."],
  [6, "두 loss", "두 loss를 하나로 더하지 않는다", "00절 · 경계", "**두 loss**를 더해 하나의 scalar objective로 취급하지 않는다", "두 player는 서로 다른 loss와 parameter snapshot에서 번갈아 update한다. 두 loss를 더해 고정된 scalar objective 하나를 내리는 과정으로 보면 이 protocol을 잘못 읽는다."],
]) };

export const GRADIENT_PATH_HEAD_SHORT: ShortExplainerSpec = { id: "gan-dyn-head-grad", ...head("기울기 경로", "D가 만든 방향은 어디까지 가서 G를 고칠까?", [
  ["기울기 경계", "단계별로 선택"],
  ["D step", "G(z).detach()"],
  ["G step", "D를 통과"],
  ["D 입력 기울기", "∂loss/∂x̃ 유지"],
  ["Jᵀ", "θ로 당겨 옴"],
  ["잘못된 detach", "update 사라짐", "warn"],
], [
  [3, "경계", "detach는 이번 step의 parameter 경계를 정한다", "01절 · 두 step의 경계", "**D step**은 끊고 **G step**은 D를 통과한다", "detach는 값은 그대로 쓰되 그 지점에서 뒤로 가는 기울기를 끊는 연산이다. D step에서는 G(z).detach()로 기울기가 D의 parameter까지만 가고, G step에서는 D를 통과해 G까지 간다."],
  [4, "입력", "G step에서는 D를 통과한 기울기를 쓴다", "01절 · 고정과 통과", "**D 입력 기울기**는 D weight를 고정해도 유지된다", "G step에서는 D weight를 고정하지만 D의 input gradient ∂loss/∂x̃는 그대로 유지된다. 고정은 D가 바뀌지 않는다는 뜻일 뿐 기울기가 지나가지 못한다는 뜻이 아니다."],
  [5, "Jᵀ", "Jacobian의 transpose가 방향을 θ로 당겨 온다", "01절 · parameter까지", "**Jᵀ**가 data-space 방향을 generator parameter로 옮긴다", "D가 만든 data-space 방향 ∂loss/∂x̃를 generator Jacobian의 transpose Jᵀ가 generator parameter θ로 당겨 온다. 그래서 G step의 update는 D가 정한 방향에서 나온다."],
  [6, "틀린 경계", "D output 전체를 detach하면 G update가 사라진다", "01절 · 잘못 끊은 경우", "**잘못된 detach**는 G가 받을 기울기까지 끊는다", "G step에서 D output 전체를 detach하면 G가 받을 ∂loss/∂x̃까지 끊겨 θ의 update가 사라진다. freeze parameter와 detach activation은 같은 연산이 아니다."],
], "gradient") };

export const GAME_DYNAMICS_HEAD_SHORT: ShortExplainerSpec = { id: "gan-dyn-head-game", ...head("움직이는 상대", "각자 올바르게 움직이면 game은 수렴할까?", [
  ["x 갱신", "x−ηy"],
  ["y 갱신", "y+ηx"],
  ["평형 주위 회전", "원점으로 안 감"],
  ["loss 감소", "game 수렴과 다름", "warn"],
  ["TTUR 조건", "감소 step-size"],
  ["local 범위", "global 보장 아님", "warn"],
], [
  [3, "회전", "각자 옳게 움직여도 평형 주위를 돈다", "02절 · bilinear game", "**x 갱신**과 **y 갱신**이 엮여 **평형 주위 회전**이 생긴다", "min_x max_y xy에서 두 갱신에 같은 시점의 x와 y를 쓴다. x는 xy를 줄이려고 x−ηy로, y는 같은 xy를 키우려고 y+ηx로 움직인다. 각 갱신은 자기 목적에는 맞지만 두 방향이 직교하듯 엮여서 가장 단순한 game도 원점으로 곧장 내려가지 않는다."],
  [4, "loss", "loss 감소와 game 수렴은 다른 주장이다", "02절 · 두 주장", "**loss 감소**가 곧 game 수렴은 아니다", "상대가 움직이면 내 loss가 보는 표면도 바뀐다. 한 player의 loss가 줄어든다는 것과 game이 수렴한다는 것은 서로 다른 주장이다."],
  [5, "TTUR", "step size를 다르게 두는 분석이 있다", "02절 · TTUR", "**TTUR 조건**은 감소 step-size가 있어야 성립한다", "한 player가 빠르게 반응하고 다른 player가 느리게 따라간다고 보는 분석이 TTUR이다. G의 step sequence aₙ이 D의 bₙ보다 점점 작아지는 local analysis를 생각한다."],
  [6, "범위", "결론은 local stationary Nash에 한정된다", "02절 · TTUR의 범위", "**local 범위** 안에서만 보장이 있다", "TTUR의 결론은 감소 step-size·noise·boundedness·limiting ODE stability 같은 조건 아래의 local stationary Nash에 한정된다. 고정 Adam learning rate의 finite run이 이 전제를 자동으로 만족하지는 않는다."],
], "game") };

export const MODE_COLLAPSE_HEAD_SHORT: ShortExplainerSpec = { id: "gan-dyn-head-mode", ...head("몰림 진단", "sample이 선명한데도 target을 덜 덮는지 어떻게 가릴까?", [
  ["8개 mode", "같은 크기"],
  ["10,000 sample", "95%가 2개에", "warn"],
  ["mode collapse", "target을 덜 덮음"],
  ["quality", "target 안인가"],
  ["coverage", "mode가 나오나"],
  ["dynamics", "step마다 이동"],
], [
  [3, "몰림", "10,000 sample의 95%가 2개 mode에 몰린다", "03절 · 작은 예", "**10,000 sample**의 95%가 2개에 몰리면 **mode collapse**를 의심한다", "같은 크기 8개 mode 중 10,000 sample의 95%가 2개에 몰리면 mode collapse를 의심한다. 서로 다른 latent가 비슷한 output 영역으로 모여 sample fidelity와 target 분포를 덮는 정도가 갈라진 상태이다."],
  [4, "quality", "첫째 줄은 sample이 target 영역 안에 있는가이다", "03절 · 진단 하나", "**quality**가 좋아도 덜 덮는 실패는 남는다", "진단의 첫째 줄은 각 sample이 target 영역 안에 있는지이다. 선명한 몇 장은 mode collapse를 반박하지 못한다."],
  [5, "coverage", "둘째 줄은 target의 여러 mode가 나타나는가이다", "03절 · 진단 둘", "**coverage**는 target의 mode가 얼마나 나오는지 본다", "둘째 줄은 target의 여러 mode가 sample에 나타나는지이다. 8개 mode 중 2개만 나온다면 quality가 좋아도 이 줄에서 실패한다."],
  [6, "dynamics", "셋째 줄은 mode 분포가 step마다 움직이는가이다", "03절 · 진단 셋과 경계", "**dynamics**는 mode 분포가 이동하거나 반복되는지 본다", "셋째 줄은 mode 분포가 step마다 이동하거나 반복되는지이다. 중복 sample 한 쌍이나 oscillating loss만으로는 확정하지 않고 mode count·recall·latent sensitivity를 함께 본다."],
]) };
