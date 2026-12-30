// 장면 1~10 ↔ overview, bytes, grid, cliff, native, hardware, small-models, limits, sources, prediction-questions
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/sub-4bit-quantization. 28장 사례로 "4비트 블록" 칸에서 갈라진다.
 * 구체물은 270억 개 밀집 모델(설명용 가정)이다. 8칸을 다 쓰면 다음 절은 새 판으로 넘긴다.
 */
const ZOOM = { path: ["모델 경량화", "4비트 블록", "4비트 아래"], origin: { x: 222, y: 138 } } as const;
type Box = readonly [label: string, role: string];
const FIRST: readonly Box[] = [["270억 개", "8GB 카드"], ["배율 포함", "7.17GB"], ["거친 격자", "삼진 228.5배"], ["재학습", "40% 이동"], ["삼진 학습", "내적의 덧뺄셈"], ["읽는 시간", "약 36ms"], ["작은 모델", "4비트도 손실"], ["믿을 범위", "조건 확인"]];
const SLOTS = [[0, 0], [0, 1], [0, 2], [0, 3], [1, 3], [1, 2], [1, 1], [1, 0]] as const;

/** 판의 앞 count칸을 잇는다. 마지막 칸이 이번 장면의 새 요소다. */
function scene(board: readonly Box[], count: number) {
  // 첫 장면은 다음 칸을 흐리게 미리 보인다
  const nodes = board.slice(0, Math.max(count, 2)).map(([label, role], i): ShortNode => ({ id: `s${i}`, label, role, x: C[SLOTS[i][0]], y: R[SLOTS[i][1]], tone: i === count - 1 ? "accent" : i < count ? "base" : "muted" }));
  const edges = nodes.slice(1, count).map((node, i) => ({ from: `s${i}`, to: node.id }));
  const last = edges[edges.length - 1];
  return { nodes, edges, pulses: last ? [{ ...last, kind: "payload" as const }] : [], zoom: ZOOM, highlight: [`s${count - 1}`] };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-sub4bit",
  tag: "28장 사례",
  question: "8GB에 270억 개는?",
  scenes: [
    {
      label: "카드",
      title: "8GB 카드에는 4.5비트로도 안 들어간다",
      subtitle: "1절 · 270억 개",
      diagram: scene(FIRST, 1),
      takeaway: "가중치 **270억 개**를 8GB에 담으려면 값 하나를 2비트 안팎으로 줄여야 한다",
      narration: "가중치 270억 개를 값 하나당 4.5비트로 저장하면 약 15.2GB가 든다. 다음 칸의 7.17GB는 2비트로 줄인 뒤 배율까지 포함한 크기다.",
      mentions: ["270억 개"],
    },
    {
      label: "바이트",
      title: "배율을 얹으면 2비트는 2.125비트다",
      subtitle: "2절 · 7.17GB",
      diagram: scene(FIRST, 2),
      takeaway: "**배율 포함** 7.17GB가 들어간다",
      narration: "값 128개가 16비트 배율 하나를 나눠 쓰면 값마다 16÷128=0.125비트가 더 든다. 2비트에 이를 더하면 2.125비트다. 배율 포함 크기는 약 7.17GB이므로 8GB 중 약 0.8GB가 남는다.",
      mentions: ["배율 포함"],
    },
    {
      label: "격자",
      title: "같은 네 값을 더 거친 눈금으로 옮기면 오차가 얼마나 커질까?",
      subtitle: "3절 · 네 값",
      diagram: scene(FIRST, 3),
      takeaway: "**거친 격자**는 반올림만으로 부족하다",
      narration: "같은 네 값을 4비트로 옮겼을 때 오차 제곱합은 0.00015다. 더 거친 격자에 옮기면 2비트에서는 0.0074로 약 49배, 삼진에서는 0.034275로 228.5배가 된다.",
      mentions: ["거친 격자"],
    },
    {
      label: "절벽",
      title: "2비트 이하는 가중치가 크게 움직인다",
      subtitle: "4절 · ParetoQ",
      diagram: scene(FIRST, 4),
      takeaway: "**재학습**의 성질이 달라진다",
      narration: "저자 보고로 2비트 이하의 재학습은 가중치의 약 40퍼센트를 옮긴다.",
      mentions: ["재학습"],
    },
    {
      label: "삼진",
      title: "가중치가 −1, 0, 1이면 내적을 어떻게 계산할까?",
      subtitle: "5절 · 모델 카드",
      diagram: scene(FIRST, 5),
      takeaway: "**삼진 학습**을 거친 모델의 내적은 입력을 더하거나 빼거나 건너뛴다",
      narration: "삼진 학습으로 얻은 가중치가 1이면 입력을 더하고 −1이면 빼고 0이면 건너뛴다. 실제로 빨라지는지는 이 계산을 지원하는 하드웨어와 커널에 달려 있다.",
      mentions: ["삼진 학습"],
    },
    {
      label: "속도",
      title: "바이트가 줄어야 상한이 오른다",
      subtitle: "6절 · 200GB/s",
      diagram: scene(FIRST, 6),
      takeaway: "**읽는 시간** 하한이 줄어든다",
      narration: "대역폭 200GB/s 가정에서 읽는 시간 하한은 약 36ms다.",
      mentions: ["읽는 시간"],
    },
    {
      label: "크기",
      title: "작은 모델은 4비트에서도 이미 잃는다",
      subtitle: "7절 · 회복률",
      diagram: scene(FIRST, 7),
      takeaway: "**작은 모델**일수록 여유가 없다",
      narration: "작은 모델은 4비트에서 몇 점을 잃어 그 아래로 내려갈 여유가 적다.",
      mentions: ["작은 모델"],
    },
    {
      label: "경계",
      title: "곱셈 없음과 16비트 동등은 조건부다",
      subtitle: "8절 · 걸러 듣기",
      diagram: scene(FIRST, 8),
      takeaway: "**믿을 범위**를 좁혀 읽는다",
      narration: "전용 커널과 측정한 과제라는 조건 안에서만 믿을 범위가 정해진다.",
      mentions: ["믿을 범위"],
    },
  ],
};
