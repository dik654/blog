// 장면 1 overview, 장면 2 black-box, 장면 3 case, 장면 4 parts, 장면 5 why-two-records, 장면 6 names, 장면 7 moments, 장면 8 bias-correction, 장면 9 trace, 장면 10 source-moments, 장면 11 preconditioning, 장면 12 release-boundary
import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const zoom = { path: ["1권 이론", "최적화", "Adam"], origin: { x: 66, y: 173 } } as const;
type Cell = readonly [string, string, ShortNode["tone"]?];

// 왼쪽은 부호를 남기는 계산, 오른쪽은 제곱하는 계산이다. 두 값이 만나는 곳은 맨 아래다.
function branches(theta: string, gradient: Cell, left: Cell, right: Cell, next?: [Cell, Cell], result?: Cell): ShortDiagram {
  const cell = (id: string, col: number, row: number, [label, role, tone]: Cell): ShortNode =>
    ({ id, label, role, tone, x: C[col], y: R[row] });
  const nodes = [
    cell("theta", 0, 0, ["매개변수 θ", theta, "accent"]),
    cell("input", 1, 0, gradient),
    cell("left", 0, 1, left),
    cell("right", 1, 1, right),
  ];
  const edges = [{ from: "theta", to: "input" }, { from: "input", to: "left" }, { from: "input", to: "right" }];
  if (next) {
    nodes.push(cell("m", 0, 2, next[0]), cell("v", 1, 2, next[1]));
    edges.push({ from: "left", to: "m" }, { from: "right", to: "v" });
    if (result) {
      nodes.push({ ...cell("out", 0, 3, result), x: 80 });
      edges.push({ from: "m", to: "out" }, { from: "v", to: "out" });
    }
  }
  return {
    nodes, edges, zoom,
    pulses: edges.map(({ from, to }, i) => ({ from, to, kind: "request", delay: Math.ceil(i / 2) * 0.35 })),
    highlight: result ? ["out"] : next ? ["m", "v"] : ["left", "right"],
  };
}

const first: Cell = ["기울기", "2"];
const second: Cell = ["기울기", "−2"];
const pair: Cell = ["기울기", "2 → −2"];
const m: Cell = ["방향 m", "−0.02", "store"];
const v: Cell = ["제곱 v", "0.007996", "store"];
const updated: Cell = ["새 θ", "≈ 2.905263", "accent"];

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-adam",
  tag: "Adam",
  question: "기울기가 2에서 −2로 바뀌어도 왜 θ는 3으로 돌아오지 않을까?",
  scenes: [
    {
      label: "반대 신호",
      title: "두 번째는 약 0.005263만큼만 돌아온다",
      subtitle: "1절 · θ가 3에서 출발한다 (가정)",
      diagram: branches("3", pair, ["현재 값만", "2.8 → 3"], ["Adam", "2.9 → 2.905263", "accent"]),
      takeaway: "기울기의 크기는 같아도 **Adam**의 두 이동 거리는 다르다.",
      narration: "매개변수 θ를 3으로 두고 기울기 2와 −2를 차례로 넣는다(가정). 기울기의 현재 값만 쓰면 2.8에서 3으로 돌아오지만 Adam은 약 2.9에서 2.905263까지만 돌아온다.",
      mentions: ["매개변수 θ", "기울기", "현재 값만", "Adam"],
    },
    {
      label: "첫 기록",
      title: "2를 그대로 쓸 때와 제곱할 때",
      subtitle: "2절 · 첫 기울기를 두 번 쓴다",
      diagram: branches("3", first, ["방향 기록", "2 × 0.1"], ["제곱 기록", "4 × 0.001"], [["부호 유지", "0.2 → 2", "store"], ["부호 제거", "0.004 → 4", "store"]]),
      takeaway: "기울기 2로 쓴 두 기록을 보정하면 **2와 4**를 얻는다.",
      narration: "첫 기울기는 2다. 방향 기록에는 0.2가, 제곱 기록에는 0.004가 들어간다. 처음에 0을 채워 둔 몫을 걷어 내면 각각 2와 4가 된다.",
      mentions: ["기울기", "방향 기록", "제곱 기록"],
    },
    {
      label: "둘째 기록",
      title: "−2는 앞선 2를 얼마나 지울까?",
      subtitle: "3절 · 둘 다 제곱하면 4다",
      diagram: branches("≈ 2.9", second, ["방향 기록", "0.18 − 0.2"], ["제곱 기록", "0.003996 + .004"], [["남은 방향", "−0.02", "store"], ["쌓인 제곱", "0.007996", "store"]]),
      takeaway: "방향 기록에는 **−0.02**만 남지만 제곱 기록은 **0.007996**으로 커진다.",
      narration: "기울기 −2가 들어오면 방향 기록에서는 0.18과 −0.2가 거의 상쇄된다. 제곱 기록에는 같은 부호의 두 수가 더해져 0.007996이 남는다.",
      mentions: ["기울기", "방향 기록", "제곱 기록"],
    },
    {
      label: "저장",
      title: "2.9에서 이어 가려면 무엇이 필요할까?",
      subtitle: "4절 · 첫 갱신 직후로 돌아가 보자",
      diagram: branches("≈ 2.9", ["첫 갱신 뒤", "갱신 횟수 1"], ["방향 기록", "0.2", "store"], ["제곱 기록", "0.004", "store"], [["−2를 반영", "−0.02"], ["4를 반영", "0.007996"]]),
      takeaway: "**첫 갱신 뒤**의 θ, 두 기록, 갱신 횟수가 모두 필요하다.",
      narration: "첫 갱신 뒤에 θ만 저장하면 다음 계산에서 쓸 방향 기록 0.2와 제곱 기록 0.004가 사라진다. 두 기록을 이 θ에 연결하고, 보정에 쓸 횟수 1도 남긴다.",
      mentions: ["첫 갱신 뒤", "방향 기록", "제곱 기록"],
    },
    {
      label: "서로 다른 몫",
      title: "0.19와 0.001999로 따로 나누는 까닭",
      subtitle: "5절 · 실제 기울기가 차지한 몫",
      diagram: branches("≈ 2.9", second, ["방향 기록", "−0.02"], ["제곱 기록", "0.007996"], [["÷ 0.19", "≈ −0.105263"], ["÷ 0.001999", "4"]]),
      takeaway: "두 기록을 따로 보정한 뒤 **4의 제곱근 2**로 방향의 크기를 조절한다.",
      narration: "첫 기울기와 둘째 기울기가 차지한 비중은 방향 기록에서 0.19, 제곱 기록에서 0.001999다. 그 비중으로 각각 나눈 뒤 4의 제곱근을 취하면 기울기와 단위가 같아진다.",
      mentions: ["방향 기록", "제곱 기록", "0.19", "0.001999"],
    },
    {
      label: "m과 v",
      title: "두 기록에 m과 v라는 이름을 붙인다",
      subtitle: "6절 · 좌표마다 한 쌍씩",
      diagram: branches("≈ 2.9", ["기울기 g", "−2"], m, v, [["보정한 m̂", "≈ −0.105263"], ["보정한 v̂", "4"]]),
      takeaway: "Adam은 매개변수 θ의 각 좌표에 **방향 m**과 **제곱 v**를 따로 둔다.",
      narration: "매개변수 θ를 바꾸는 데 쓰는 기울기 g가 −2다. 부호까지 기억한 값은 방향 m, 크기를 제곱해 기억한 값은 제곱 v다. 위에 작은 모자를 붙인 m̂와 v̂는 보정을 마친 값이다.",
      mentions: ["매개변수 θ", "기울기 g", "방향 m", "제곱 v"],
    },
    {
      label: "분산과 차이",
      title: "v를 구할 때는 평균을 빼지 않는다",
      subtitle: "7절 · 기울기가 계속 2라면",
      diagram: branches("3", ["기울기", "계속 2"], ["그대로 제곱", "2² = 4"], ["평균을 뺀 뒤", "(2 − 2)² = 0"], [["보정한 v̂", "4", "store"], ["분산", "0", "warn"]]),
      takeaway: "기울기가 계속 2여도 **보정한 v̂**는 4이고 **분산**은 0이다.",
      narration: "기울기가 줄곧 2인 경우를 생각해 보자. 그대로 제곱하면 매번 4가 나오지만 평균을 뺀 뒤 제곱하면 매번 0이다. 보정한 v̂와 분산의 차이가 여기서 드러난다.",
      mentions: ["기울기", "그대로 제곱", "보정한 v̂", "분산"],
    },
    {
      label: "실제 횟수",
      title: "두 번째로 갱신할 때 t가 2가 된다",
      subtitle: "8절 · 자료 묶음은 세지 않는다",
      diagram: branches("≈ 2.9", ["갱신 횟수", "t = 2"], m, v, [["1 − 0.9²", "0.19"], ["1 − 0.999²", "0.001999"]]),
      takeaway: "보정에 쓰는 지수는 **갱신 횟수**다.",
      narration: "두 번 갱신하면 갱신 횟수 t는 2다. 방향 m을 0.19로 나누고 제곱 v를 0.001999로 나눈다. 두 묶음을 모아서 한 번만 갱신했다면 t는 1이다.",
      mentions: ["갱신 횟수", "방향 m", "제곱 v"],
    },
    {
      label: "둘째 이동",
      title: "2.9에서 약 2.905263으로",
      subtitle: "9절 · 음수를 빼면 θ가 커진다",
      diagram: branches("≈ 2.9", second, m, v, [["보정한 m̂", "≈ −0.105263"], ["분모", "2 + 10⁻⁸"]], updated),
      takeaway: "분모는 그대로인데 **보정한 m̂**의 절댓값이 작아졌다.",
      narration: "보정한 m̂가 약 −0.105263이다. 분모는 2에 작은 양수를 더한 값이다. 둘을 나눈 값에 0.1을 곱해도 여전히 음수다. θ에서 이 수를 빼면 약 0.005263 늘어난다.",
      mentions: ["보정한 m̂", "분모", "θ"],
    },
    {
      label: "코드의 두 값",
      title: "PyTorch가 두 기록을 고치는 순서",
      subtitle: "10절 · 447행과 464행",
      diagram: branches("≈ 2.9", second, ["exp_avg", "이전 m = 0.2"], ["exp_avg_sq", "이전 v = 0.004"], [["lerp_", "−0.02", "store"], ["addcmul_", "0.007996", "store"]]),
      takeaway: "**lerp_**로 방향을 바꾸고 **addcmul_**로 제곱을 더한다.",
      narration: "기울기 −2를 넣으면 lerp_가 exp_avg를 0.2에서 −0.02로 바꾼다. exp_avg_sq에 0.999를 곱하고 addcmul_로 4의 0.001배를 더한다. 새 값은 0.007996이다.",
      mentions: ["기울기", "lerp_", "exp_avg", "addcmul_", "exp_avg_sq"],
    },
    {
      label: "코드의 분모",
      title: "코드에서는 0.1을 먼저 0.19로 나눈다",
      subtitle: "11절 · 535행에서 θ가 바뀐다",
      diagram: branches("≈ 2.9", second, ["방향 m", "−0.02"], v, [["m × step_size", "−.02 × (.1/.19)"], ["분모", "2 + 10⁻⁸"]], updated),
      takeaway: "**step_size**와 분모를 이용해 구한 증가량도 약 0.005263이다.",
      narration: "코드는 방향 m을 미리 보정하는 대신 0.1을 0.19로 나눠 step_size를 구한다. 분모에는 제곱근을 구한 뒤 작은 양수를 더한다. 두 연산을 거쳐 새 θ는 약 2.905263이 된다.",
      mentions: ["방향 m", "step_size", "분모", "새 θ"],
    },
    {
      label: "다시 시작",
      title: "저장한 값에서 다시 시작해도 같을까?",
      subtitle: "12절 · 재개한 계산과 수렴을 구분한다",
      diagram: branches("≈ 2.9", second, ["계속 학습", "m, v, t 유지"], ["학습 재개", "m, v, t 복원"], [["다음 θ", "≈ 2.905263"], ["다음 θ", "≈ 2.905263"]], ["나란히 비교", "θ와 두 기록", "store"]),
      takeaway: "**다음 θ**와 두 기록이 일치해도 학습 전체의 수렴까지 보장하지는 않는다.",
      narration: "그대로 계속 학습할 때와 저장한 상태에서 학습을 재개할 때 같은 기울기 −2를 넣어 본다. 다음 θ와 두 기록이 다르면 마지막으로 일치한 상태로 돌아간다. 일치하더라도 수렴 여부는 따로 확인해야 한다.",
      mentions: ["기울기", "계속 학습", "다음 θ"],
    },
  ],
};
