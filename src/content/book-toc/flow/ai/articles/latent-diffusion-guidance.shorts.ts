// 장면 1 compression, 장면 2 pipeline, 장면 3 guidance, 장면 4 evaluation
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/latent-diffusion-guidance(1권 6부 25장 25.3절). 장 층(chapter:diffusion)의 "잠재공간 생성" 칸(C0·R1)을 확대한 그림이다.
 * 장면 i ↔ 본문 절(4개, 순서 그대로): 위 주석의 목록과 같다. 공통 끝 절은 없다. 25.2 diffusion-continuous-time이 넘긴 복원 경로와 호출 비용을 이어받는다.
 * 무대 틀: 주인공 "잡음 낀 그림"(속이 빈 분홍 원)은 장 층과 같은 자리(C0·R0)에 있고, 이 글에서는 64×64 격자로 줄어든 그림이다. 절마다 그 절의 상자가 같은 길(C1·R0, C1·R1, C0·R1, C0·R2)에 놓인다.
 * 첫 장면은 장 층의 해당 장면 상태("잠재공간 생성" 칸이 켜지고 "위치 4,096개")와 같은 구체물에서 시작한다.
 * 숫자는 모두 글에 있는 값이다: 512×512를 8배 줄여 64×64, 위치 수 262,144 → 4,096(64배, 실제 속도 향상은 아님), 3×512×512 → 4×64×64,
 * εu=2·εc=1.5에서 w=1이면 1.5·w=3이면 0.5, 평가는 FID와 prompt 충실도·p95 지연을 따로 본다.
 * 질문 하나: 비싼 반복 복원을 어디에서 하면 줄일 수 있고 조건은 어떻게 넣나?
 */
const ZOOM = { path: ["1권 이론", "필요할 때 읽는 주제", "디퓨전과 이미지 생성 모델"], origin: { x: 66, y: 99 } } as const;

const norm = (v: string) => v.replace(/\*\*/g, "").replace(/[\s·・]/g, "").toLowerCase();
type Spec = readonly [label: string, role: string, tone?: ShortNode["tone"]];
const SLOTS = [
  { id: "s1", x: C[1], y: R[0] },
  { id: "s2", x: C[1], y: R[1] },
  { id: "s3", x: C[0], y: R[1] },
  { id: "s4", x: C[0], y: R[2] },
] as const;

/** 잠재값과 글 조건은 각각 복원기로 간다. 조건 방향을 구하는 두 예측은 같은 입력에서 갈라진다. */
function scene(
  label: string,
  title: string,
  subtitle: string,
  reqRole: string,
  steps: readonly Spec[],
  takeaway: string,
  narration: string,
  mentions: readonly string[],
  layout: "chain" | "pipeline" | "guidance" = "chain",
) {
  const nodes: ShortNode[] = [{ id: "req", label: "잡음 낀 그림", role: reqRole, x: C[0], y: R[0], tone: "accent" }];
  steps.forEach(([l, role, tone], i) => {
    const slot = SLOTS[i];
    nodes.push({ id: slot.id, label: l, role, x: slot.x, y: slot.y, tone: tone ?? (i === steps.length - 1 ? "accent" : "base") });
  });
  let edges: { from: string; to: string }[] = steps.map((_, i) => ({ from: i === 0 ? "req" : SLOTS[i - 1].id, to: SLOTS[i].id }));
  const last = SLOTS[steps.length - 1].id;
  if (layout === "pipeline") {
    nodes.push({ id: "sampler", label: "표본추출기", role: "잠재값 갱신", x: C[1], y: R[2] });
    edges = [
      { from: "s1", to: "req" }, { from: "req", to: "s3" }, { from: "s2", to: "s3" },
      { from: "s3", to: "sampler" }, { from: "sampler", to: "s4" },
    ];
  } else if (layout === "guidance") {
    nodes[1] = { ...nodes[1], x: C[0], y: R[1] };
    nodes[2].y = R[0];
    nodes[3].x = C[1];
    edges = [
      { from: "req", to: "s1" }, { from: "req", to: "s2" },
      { from: "s1", to: "s3" }, { from: "s2", to: "s3" },
      { from: "s1", to: "s4" }, { from: "s3", to: "s4" },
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
  id: "flow-latentdiff",
  tag: "잠재공간 생성",
  question: "반복 복원 비용을 어떻게 줄일까?",
  scenes: [
    scene(
      "그림 줄이기",
      "512×512 그림을 8배 줄이면 위치가 262,144개에서 4,096개가 된다",
      "00절 · 복원을 어디에서 할까",
      "512×512 그림",
      [["8배 줄임", "가로·세로 각각", "muted"], ["잠재 격자", "64×64"], ["위치 수", "4,096개"], ["버린 세부", "되찾지 못함", "warn"]],
      "복원은 **줄인 격자**에서 하고, 버린 세부는 돌아오지 않는다",
      "512×512 그림의 가로와 세로를 8배씩 줄이면 64×64 격자이고, 위치 수는 262,144개에서 4,096개로 64배 준다. 실제 속도가 정확히 64배 빨라지는 것은 아니며, 줄이며 버린 세부는 디퓨전이 원본에서 되찾을 수 없다.",
      ["8배 줄임", "잠재 격자", "위치 수", "버린 세부"],
    ),
    scene(
      "네 부품 계약",
      "복원기는 방향을 예측하고 디코더는 마지막 잠재값을 받는다",
      "01절 · 부품마다 넘기는 값",
      "잡음 섞인 잠재값",
      [["인코더", "→4×64×64", "muted"], ["조건 인코더", "글을 조건으로"], ["복원기", "잠재 모양 예측"], ["디코더", "픽셀로 되살림"]],
      "부품마다 **넘기는 값의 모양과 배율**이 다르다",
      "인코더는 3×512×512 그림을 4×64×64로 압축하고, 조건 인코더는 글을 조건으로 바꾼다. 복원기의 예측으로 표본추출기가 잠재값을 여러 번 갱신한다. 디코더는 마지막 잠재값을 픽셀로 바꾼다. Stable Diffusion이라는 이름만으로는 모양과 배율 s를 알 수 없다.",
      ["인코더", "조건 인코더", "복원기", "디코더"],
      "pipeline",
    ),
    scene(
      "조건 방향 키우기",
      "조건 있는 예측과 없는 예측의 차이를 w배 더한다",
      "02절 · 조건을 넣는 법",
      "잡음 낀 잠재값",
      [["무조건 예측", "εu=2", "muted"], ["조건 예측", "εc=1.5"], ["차이 방향", "εc−εu"], ["안내 w=3", "결과 0.5", "warn"]],
      "w=1이면 **조건 예측**과 같고 w=3이면 그 너머로 간다",
      "같은 잡음 낀 잠재값에서 조건을 비운 예측 εu=2와 조건을 준 예측 εc=1.5의 차이는 −0.5다. 이 차이에 w를 곱해 εu에 더하면 w=1에서 1.5, w=3에서 0.5가 된다. w가 크면 글에 더 충실해질 수 있지만 다양성이 줄고 두 갈래 계산이 든다.",
      ["무조건 예측", "조건 예측", "차이 방향", "안내 w=3"],
      "guidance",
    ),
    scene(
      "따로 판정",
      "품질이 좋아도 조건 충실도나 지연이 어긋나면 출시하지 않는다",
      "03절 · 한 점수로 섞지 않는 평가",
      "생성한 그림",
      [["재구성", "압축의 상한", "muted"], ["품질·포괄", "FID 등"], ["조건·지연", "충실도, p95"], ["출시 판정", "모두 통과해야", "warn"]],
      "다섯 기준을 **모두 통과**해야 출시한다",
      "재구성, 품질, 분포 포괄, 조건 충실도, 지연을 따로 재서 모두 통과할 때만 출시한다. FID가 좋아져도 prompt 충실도가 낮거나 p95 지연이 예산을 넘으면 출시하지 않는다. 한 축의 큰 개선으로 다른 축의 실패를 상쇄하면 제품 계약이 깨진다.",
      ["재구성", "품질·포괄", "조건·지연", "출시 판정"],
    ),
  ],
};
