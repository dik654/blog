import type { ShortExplainerSpec, ShortNode, ShortZoom } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 본문 대응: 절 머리 그림 여섯. #goal-taxonomy, #data-tradeoff, #forgetting, #mitigation, #merging, #checkpoint-ablation. 점수와 α는 본문의 설명용 값이다. */

type Box = readonly [id: string, label: string, role: string, col: number, row: number, tone?: string];
type Step = readonly [label: string, title: string, subtitle: string, shown: readonly string[], fresh: readonly string[], takeaway: string, narration: string, mentions: readonly string[]];

/** shown의 상자를 그리고 fresh를 강조한다. 선은 links 가운데 양 끝이 모두 보이는 것만 잇는다. */
function scenes(boxes: readonly Box[], links: readonly (readonly string[])[], steps: readonly Step[], zoom?: ShortZoom) {
  return steps.map(([label, title, subtitle, shown, fresh, takeaway, narration, mentions]) => {
    const nodes: ShortNode[] = boxes
      .filter(([id]) => shown.includes(id))
      .map(([id, name, role, col, row, tone]) => ({ id, label: name, role, x: C[col], y: R[row], tone: (tone ?? (fresh.includes(id) ? "accent" : "base")) as ShortNode["tone"] }));
    const edges = links.filter(([from, to]) => shown.includes(from) && shown.includes(to)).map(([from, to]) => ({ from, to }));
    const pulses = edges.filter((edge) => fresh.includes(edge.to)).slice(0, 1).map((edge) => ({ ...edge, kind: "request" as const }));
    return { label, title, subtitle, diagram: { nodes, edges, pulses, zoom, highlight: fresh }, takeaway, narration, mentions };
  });
}

export const FT_GOALS: ShortExplainerSpec = {
  id: "ft-goals",
  tag: "목표 다섯",
  question: "무엇을 바꾸려 하나?",
  scenes: scenes(
    [
      ["base", "base 모델", "θ=(0,0)", 0, 0],
      ["inst", "지시 따르기", "instruction", 1, 1],
      ["dom", "분야 지식", "domain", 1, 2],
      ["task", "정해진 작업", "task", 1, 3],
      ["style", "말투", "style", 0, 2],
      ["beh", "행동 규칙", "behavior", 0, 3],
    ],
    [["base", "inst"]],
    [
      ["지시", "지시를 알아듣고 형식대로 답한다", "여러 task를 섞은 데이터", ["base", "inst"], ["base", "inst"], "**지시 따르기**는 형식 일반화를 노린다", "같은 base 모델에서 지시 따르기를 노리면 여러 task의 지시를 섞은 데이터가 필요하다.", ["base 모델", "지시 따르기"]],
      ["지식·작업", "분야 지식과 정해진 작업은 다르다", "어휘 vs 출력 형태", ["base", "inst", "dom", "task"], ["dom", "task"], "**분야 지식**과 **정해진 작업**은 데이터가 다르다", "분야 지식은 그 분야의 어휘와 사실을 넓게 넣고, 정해진 작업은 고정된 출력 형태 하나만 잘하게 만든다.", ["분야 지식", "정해진 작업"]],
      ["말투·행동", "표현 방식과 행동 규칙도 따로다", "잊는 위험도 제각각", ["base", "inst", "dom", "task", "style", "beh"], ["style", "beh"], "**말투**와 **행동 규칙**은 사실을 늘리지 않는다", "말투는 표현 방식만 바꾸고, 행동 규칙은 거절이나 절차 같은 정책을 넣는다. 목표가 다르면 잊는 위험도 다르게 살핀다.", ["말투", "행동 규칙"]],
    ],
  ),
};

export const FT_DATA: ShortExplainerSpec = {
  id: "ft-data",
  tag: "데이터",
  question: "양과 질, 어느 쪽?",
  scenes: scenes(
    [
      ["clean", "정제 2,000건", "held-out 91%", 0, 0],
      ["raw", "원본 20,000건", "held-out 87%", 1, 1, "warn"],
      ["dist", "배포 입력", "얼마나 닮았나", 0, 2],
      ["over", "문구 암기", "표현 바뀌면 실패", 1, 3, "warn"],
    ],
    [["clean", "dist"], ["dist", "over"]],
    [
      ["양", "데이터를 10배 늘려도 떨어질 수 있다", "중복·오라벨", ["clean", "raw"], ["clean", "raw"], "**원본 20,000건**이 **정제 2,000건**에 진다", "본문의 예에서 정제 2,000건은 91%인데 오라벨과 중복이 섞인 원본 20,000건은 87%다.", ["원본 20,000건", "정제 2,000건"]],
      ["분포", "먼저 볼 것은 입력 분포의 대표성", "양보다 분포", ["clean", "raw", "dist"], ["dist"], "**배포 입력**을 닮은 데이터가 먼저다", "학습 데이터가 실제 배포 입력을 얼마나 대표하는지가 데이터 양보다 먼저 결과를 정한다.", ["배포 입력"]],
      ["암기", "좁으면 문구를 외운다", "epoch을 늘릴수록", ["clean", "raw", "dist", "over"], ["over"], "**문구 암기**는 held-out에서 드러난다", "분포가 좁으면 특정 문구와 순서를 외우는 문구 암기가 생긴다. train loss는 줄어도 held-out 정확도는 꺾인다.", ["문구 암기"]],
    ],
  ),
};

export const FT_FORGET: ShortExplainerSpec = {
  id: "ft-forget",
  tag: "Forgetting",
  question: "무엇이 깎이나?",
  scenes: scenes(
    [
      ["step", "gradient step", "새 목표로 이동", 0, 0],
      ["new", "법률 용어", "정확도 상승", 1, 1],
      ["old", "일반 상식", "68% → 61%", 0, 2, "warn"],
      ["reg", "하락폭 7%p", "측정한 값", 1, 3],
    ],
    [["step", "new"], ["step", "old"], ["old", "reg"]],
    [
      ["이동", "parameter가 새 목표 쪽으로 움직인다", "같은 step 안에서", ["step", "new"], ["step", "new"], "**gradient step**이 새 목표로 옮긴다", "법률 데이터로 학습하는 gradient step마다 parameter가 움직이고 법률 용어 정확도가 오른다.", ["gradient step", "법률 용어"]],
      ["손실", "같은 step이 옛 능력도 건드린다", "법률 예", ["step", "new", "old"], ["old"], "**일반 상식**이 68%에서 61%로 내려간다", "같은 이동이 다른 능력에도 닿아 일반 상식 점수가 68%에서 61%로 떨어진다.", ["일반 상식"]],
      ["이름", "점수 하락폭이 capability regression", "현상과 측정치", ["step", "new", "old", "reg"], ["reg"], "**하락폭 7%p**가 측정치 쪽 이름이다", "현상은 forgetting이고, 점수가 실제로 낮아진 하락폭 7%p가 capability regression이다.", ["하락폭 7%p"]],
    ],
  ),
};

export const FT_MITIGATE: ShortExplainerSpec = {
  id: "ft-mitigate",
  tag: "완화",
  question: "어떻게 덜 잊나?",
  scenes: scenes(
    [
      ["def", "지킬 것 정의", "학습 전", 0, 0],
      ["rep", "data replay", "general 10%", 1, 1],
      ["reg", "drift 페널티", "멀리 못 가게", 0, 2],
      ["eval", "전후 비교", "학습 후", 1, 3],
    ],
    [["def", "rep"], ["rep", "reg"], ["reg", "eval"]],
    [
      ["재현", "옛 분포를 배치에 다시 섞는다", "학습 중", ["def", "rep"], ["def", "rep"], "**data replay**는 옛 분포를 계속 보게 한다", "지킬 것 정의를 마친 뒤, 학습 중에는 data replay로 general 데이터를 섞는다. 본문의 예는 10%다.", ["지킬 것 정의", "data replay"]],
      ["억제", "base에서 멀어지면 벌점을 준다", "loss 항 추가", ["def", "rep", "reg"], ["reg"], "**drift 페널티**는 이동 자체를 제한한다", "drift 페널티는 parameter가 base 값에서 너무 멀리 가지 못하게 한다. 너무 크면 새 task도 못 배운다.", ["drift 페널티"]],
      ["측정", "지켜졌는지는 점수로 확인한다", "held-out benchmark", ["def", "rep", "reg", "eval"], ["eval"], "**전후 비교**가 있어야 효과를 안다", "학습 후에는 무관한 held-out benchmark를 전후 비교해 하락폭을 숫자로 남긴다.", ["전후 비교"]],
    ],
  ),
};

export const FT_MERGE: ShortExplainerSpec = {
  id: "ft-merge",
  tag: "Merging",
  question: "어떻게 합치나?",
  scenes: scenes(
    [
      ["base", "base θ_pre", "(0, 0)", 0, 0],
      ["dom", "domain 이동", "(0.6, −0.2)", 0, 1],
      ["sty", "style 이동", "(−0.1, 0.5)", 1, 1],
      ["sum", "합친 모델", "(0.5, 0.3)", 0, 2],
      ["avg", "좌표 평균", "(0.25, 0.15)", 1, 2],
    ],
    [["base", "dom"], ["dom", "sum"], ["sty", "sum"]],
    [
      ["이동", "같은 base에서 두 갈래로 간다", "task vector", ["base", "dom", "sty"], ["base", "dom", "sty"], "**domain 이동**과 **style 이동**을 따로 뽑는다", "base θ_pre에서 domain 이동과 style 이동이 서로 다른 방향으로 갈라진다.", ["base θ_pre", "domain 이동", "style 이동"]],
      ["평균", "평균은 같은 방향의 절반 길이", "weight interpolation", ["base", "dom", "sty", "avg"], ["avg"], "**좌표 평균**은 (0.25, 0.15)다", "두 checkpoint의 좌표 평균은 합친 이동을 반으로 줄인 점이다.", ["좌표 평균"]],
      ["벡터 합", "λ로 길이를 따로 정한다", "λ=1", ["base", "dom", "sty", "avg", "sum"], ["sum"], "**합친 모델**은 (0.5, 0.3)이 된다", "task vector를 더하고 λ=1을 곱한 합친 모델은 (0.5, 0.3)이다. 능력이 보존됐는지는 따로 잰다.", ["합친 모델"]],
    ],
  ),
};

export const FT_SELECT: ShortExplainerSpec = {
  id: "ft-select",
  tag: "Checkpoint",
  question: "무엇을 남길까?",
  scenes: scenes(
    [
      ["task", "목표 점수", "A 80 · B 86 · C 89", 0, 0],
      ["forg", "하락폭", "base 68과 차이", 1, 1, "warn"],
      ["util", "utility", "점수 − α×하락", 0, 2],
      ["abl", "ablation", "조건 하나씩", 1, 3],
    ],
    [["task", "util"], ["forg", "util"], ["util", "abl"]],
    [
      ["두 지표", "목표 점수만 보면 C를 고른다", "하락폭이 숨는다", ["task", "forg"], ["task", "forg"], "**목표 점수**와 **하락폭**을 함께 본다", "설명용 값에서 목표 점수는 C가 가장 높지만 하락폭도 C가 가장 크다.", ["목표 점수", "하락폭"]],
      ["합치기", "α가 1이면 B가 남는다", "가정한 α", ["task", "forg", "util"], ["util"], "**utility**는 α에 따라 답이 바뀐다", "utility는 목표 점수에서 α 곱하기 하락폭을 뺀다. α=1이면 B, α=5면 A가 뽑힌다.", ["utility"]],
      ["확인", "조건 하나를 바꿔 기여를 본다", "replay·lr·epoch", ["task", "forg", "util", "abl"], ["abl"], "**ablation**은 한 조건의 효과만 알려 준다", "ablation은 replay 비율 같은 조건을 하나씩 바꿔 본다. 여러 조건의 상호작용은 따로 확인한다.", ["ablation"]],
    ],
  ),
};
