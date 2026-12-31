// 장면 1~13 ↔ overview, black-box, small-case, picture, why-outer-axis, names, trace, source-smooth, source-calibration, engines, paper-smoothquant, boundary, review
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/smoothquant-activation-smoothing. 28장 곁가지(더 읽기)로 "눈금 보정" 칸에서 갈라진다.
 * 구체물은 채널 3의 값 64(설명용 가정)다. 8칸을 다 쓰면 다음 절은 새 판으로 넘겨 채널 3 상자만 남기고 이어 간다.
 */
const ZOOM = { path: ["모델 경량화", "눈금 보정", "SmoothQuant"], origin: { x: 222, y: 22 } } as const;
type Box = readonly [label: string, role: string];
const FIRST: readonly Box[] = [["w만 8비트", "곱셈은 16"], ["곱셈 상자", "Y = X·W"], ["채널 3", "눈금 독점"], ["나눠 옮김", "s_j로"], ["바깥 축", "kernel 제약"], ["α", "옮길 비율"], ["채널 추적", "s₃ = 16"], ["코드 흡수", "LayerNorm"]];
const SECOND: readonly Box[] = [["채널 3", "값 64"], ["보정 512", "채널 최대"], ["변환 recipe", "kernel 지원"], ["논문 결과", "35.5→66.8"], ["경계 입력", "o_proj"], ["점검 질문", "네 가지"]];
const SLOTS = [[0, 0], [0, 1], [0, 2], [0, 3], [1, 3], [1, 2], [1, 1], [1, 0]] as const;

/** 판(FIRST·SECOND)의 앞 count칸을 잇는다. 마지막 칸이 이번 장면의 새 요소다. */
function scene(board: readonly Box[], count: number) {
  // 첫 장면은 다음 칸을 흐리게 미리 보인다
  const nodes = board.slice(0, Math.max(count, 2)).map(([label, role], i): ShortNode => ({ id: `s${i}`, label, role, x: C[SLOTS[i][0]], y: R[SLOTS[i][1]], tone: i === count - 1 ? "accent" : i < count ? "base" : "muted" }));
  const edges = nodes.slice(1, count).map((node, i) => ({ from: `s${i}`, to: node.id }));
  const last = edges[edges.length - 1];
  return { nodes, edges, pulses: last ? [{ ...last, kind: "payload" as const }] : [], zoom: ZOOM, highlight: [`s${count - 1}`] };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-smoothquant",
  tag: "28장 더 읽기",
  question: "입력값을 줄이면서 가중치와의 곱을 어떻게 유지할까?",
  scenes: [
    {
      label: "문제",
      title: "곱셈까지 정수로 하려면 입력도 8비트다",
      subtitle: "1절 · W8A8",
      diagram: scene(FIRST, 1),
      takeaway: "**w만 8비트**로는 곱셈이 남는다",
      narration: "weight만 8비트로 두면 곱셈은 16비트로 도니, activation까지 8비트인 W8A8이 필요하다.",
      mentions: ["w만 8비트"],
    },
    {
      label: "계약",
      title: "8비트로 바꿔도 Y는 가까워야 한다",
      subtitle: "2절 · 상자 하나",
      diagram: scene(FIRST, 2),
      takeaway: "**곱셈 상자**의 출력 Y가 기준이다",
      narration: "곱셈 상자는 X와 W를 받아 Y를 내고, 양자화해도 결과가 가까워야 한다.",
      mentions: ["곱셈 상자"],
    },
    {
      label: "독점",
      title: "64 하나가 작은 채널의 눈금을 뺏는다",
      subtitle: "3절 · 눈금 4개",
      diagram: scene(FIRST, 3),
      takeaway: "**채널 3**이 간격을 정한다",
      narration: "채널 3의 64가 전체 간격을 정해 채널 1은 눈금 4개만 쓴다.",
      mentions: ["채널 3"],
    },
    {
      label: "옮기기",
      title: "나눈 만큼 곱하면 결과는 그대로다",
      subtitle: "4절 · 16배",
      diagram: scene(FIRST, 4),
      takeaway: "**나눠 옮김**은 항등식이다",
      narration: "activation을 s_j로 나눠 옮김을 하고 weight에 곱하면 Y는 15.75와 −9.125 그대로다.",
      mentions: ["나눠 옮김"],
    },
    {
      label: "축",
      title: "정수 곱셈은 바깥 축 간격만 받는다",
      subtitle: "5절 · token과 출력",
      diagram: scene(FIRST, 5),
      takeaway: "**바깥 축**만 되돌릴 수 있다",
      narration: "입력 채널 간격은 합 안의 항마다 달라서, 바깥 축인 token과 출력 채널만 남긴다.",
      mentions: ["바깥 축"],
    },
    {
      label: "α",
      title: "얼마나 옮길지는 α가 정한다",
      subtitle: "6절 · 0.5",
      diagram: scene(FIRST, 6),
      takeaway: "**α**가 두 쪽의 난이도를 나눈다",
      narration: "α가 0.5이면 3절 사례에서 activation과 weight의 최소 눈금이 45개로 같아진다.",
      mentions: ["α"],
    },
    {
      label: "추적",
      title: "채널 3은 16으로 나뉘어 흡수된다",
      subtitle: "7절 · 보정부터 실행",
      diagram: scene(FIRST, 7),
      takeaway: "**채널 추적**에서 s₃는 16이다",
      narration: "채널 추적을 해 보면 보정한 64와 0.25에서 s₃가 16으로 정해진다.",
      mentions: ["채널 추적"],
    },
    {
      label: "코드",
      title: "LayerNorm을 나누고 Linear를 곱한다",
      subtitle: "8절 · smooth.py",
      diagram: scene(FIRST, 8),
      takeaway: "**코드 흡수**는 norm에서 한다",
      narration: "코드 흡수는 LayerNorm의 weight와 bias를 s로 나누고 뒤 Linear 열에 곱한다.",
      mentions: ["코드 흡수"],
    },
    {
      label: "보정",
      title: "표본 512개로 채널 최댓값을 모은다",
      subtitle: "9절 · calibration",
      diagram: scene(SECOND, 2),
      takeaway: "**보정 512**개가 s의 재료다",
      narration: "보정 512개 표본을 흘려 Linear마다 채널별 최댓값을 모은다.",
      mentions: ["보정 512"],
    },
    {
      label: "서빙",
      title: "엔진은 변환이 끝난 파일을 실행한다",
      subtitle: "10절 · recipe",
      diagram: scene(SECOND, 3),
      takeaway: "**변환 recipe**를 먼저 확인한다",
      narration: "서빙 엔진에는 별도 경로가 없어 변환 recipe와 kernel 지원 범위를 확인한다.",
      mentions: ["변환 recipe"],
    },
    {
      label: "논문",
      title: "무너진 정확도가 FP16 근처로 돌아왔다",
      subtitle: "11절 · 저자 보고",
      diagram: scene(SECOND, 4),
      takeaway: "**논문 결과**는 당시 조건의 값이다",
      narration: "논문 결과에서 OPT-175B 평균은 35.5%에서 66.8%로 올랐다.",
      mentions: ["논문 결과"],
    },
    {
      label: "경계",
      title: "앞 연산에 s를 흡수할 수 없으면 계산이 더 필요하다",
      subtitle: "12절 · o_proj",
      diagram: scene(SECOND, 5),
      takeaway: "**경계 입력**은 따로 봐야 한다",
      narration: "이 예에서 o_proj 바로 앞에는 정규화 층이 없다. 이런 경계 입력은 따로 살핀다. 입력 분포가 바뀌면 기존 보정값도 덜 맞을 수 있다.",
      mentions: ["경계 입력"],
    },
    {
      label: "점검",
      title: "같은 행렬로 다음 경계를 예상한다",
      subtitle: "13절 · 네 질문",
      diagram: scene(SECOND, 6),
      takeaway: "**점검 질문**에 먼저 답해 보자",
      narration: "점검 질문 네 개는 눈금 수, 축 제약, α, 흡수 위치를 다시 묻는다.",
      mentions: ["점검 질문"],
    },
  ],
};
