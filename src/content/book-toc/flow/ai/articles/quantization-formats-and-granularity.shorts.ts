// 장면 1 overview, 2 integer-formats, 3 floating-point-formats, 4 extreme-low-bit, 5 zero-point-symmetry, 6 granularity
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/quantization-formats-and-granularity. 28장 곁가지(더 읽기)로 "양자화 기초" 칸에서 갈라진다.
 * 구체물은 같은 quantizer를 지나는 가중치다. 256·16·1.58bit·4096×4096의 개수는 본문 값이다.
 */
const ZOOM = { path: ["모델 경량화", "양자화 기초", "형식·단위"], origin: { x: 66, y: 22 } } as const;
type Box = readonly [label: string, role: string, x: number, y: number];
const BOXES: readonly Box[] = [
  ["정수 code", "256과 16", C[0], R[1]],
  ["부동소수", "지수와 가수", C[0], R[2]],
  ["극저 bit", "2개·3개 값", C[0], R[3]],
  ["zero-point", "대칭·비대칭", C[1], R[3]],
  ["공유 범위", "scale 개수", C[1], R[2]],
];

/** 가중치 상자에서 시작해 절마다 상자 하나를 잇는다. 마지막 상자가 이번 장면의 새 요소다. */
function scene(count: number) {
  const nodes: ShortNode[] = [{ id: "w", label: "가중치", role: "같은 quantizer", x: C[0], y: R[0], tone: count ? "base" : "accent" }];
  BOXES.slice(0, count).forEach(([label, role, x, y], i) => nodes.push({ id: `s${i + 1}`, label, role, x, y, tone: i === count - 1 ? "accent" : "base" }));
  // 첫 장면은 두 번째 축(공유 범위)을 흐리게 미리 보인다
  if (!count) nodes.push({ id: "s5", label: BOXES[4][0], role: BOXES[4][1], x: BOXES[4][2], y: BOXES[4][3], tone: "muted" });
  const edges = BOXES.slice(0, count).map((_, i) => ({ from: i === 0 ? "w" : `s${i}`, to: `s${i + 1}` }));
  const last = edges[edges.length - 1];
  return { nodes, edges, pulses: last ? [{ ...last, kind: "payload" as const }] : [], zoom: ZOOM, highlight: [count ? `s${count}` : "w"] };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-q-formats",
  tag: "28장 더 읽기",
  question: "같은 규약, 무엇이 다른가?",
  scenes: [
    {
      label: "두 축",
      title: "규약은 같고 형식과 공유 범위가 다르다",
      subtitle: "1절 · 두 개의 축",
      diagram: scene(0),
      takeaway: "**가중치**를 담는 방식은 두 축으로 갈린다",
      narration: "가중치를 code로 바꾸는 규약은 하나이고, 숫자 형식과 scale 공유 범위라는 두 축에서 artifact가 달라진다.",
      mentions: ["가중치"],
    },
    {
      label: "정수",
      title: "bit를 반으로 줄이면 code는 16분의 1이다",
      subtitle: "2절 · INT8과 INT4",
      diagram: scene(1),
      takeaway: "**정수 code**는 256개에서 16개가 된다",
      narration: "정수 code는 8bit에서 256개, 4bit에서 16개라서 같은 범위라면 간격이 그만큼 벌어진다.",
      mentions: ["정수 code"],
    },
    {
      label: "부동",
      title: "지수와 가수가 폭과 정밀도를 나눈다",
      subtitle: "3절 · FP8과 NVFP4",
      diagram: scene(2),
      takeaway: "**부동소수**는 0 근처를 촘촘하게 둔다",
      narration: "부동소수 형식은 sign·exponent·mantissa로 값을 적어, 지수 구간마다 step이 달라진다.",
      mentions: ["부동소수"],
    },
    {
      label: "극저",
      title: "값을 둘이나 셋만 남긴다",
      subtitle: "4절 · binary와 ternary",
      diagram: scene(3),
      takeaway: "**극저 bit**는 INT4보다 값이 훨씬 적다",
      narration: "극저 bit에서는 binary가 두 값, ternary가 약 1.58bit로 세 값만 남긴다.",
      mentions: ["극저 bit"],
    },
    {
      label: "영점",
      title: "실수 0을 어느 코드에 놓을지 정한다",
      subtitle: "5절 · 대칭과 비대칭",
      diagram: scene(4),
      takeaway: "**zero-point**는 실수 0에 대응하는 코드다",
      narration: "코드가 −127부터 127까지인 예에서 zero-point가 0이면 표현할 수 있는 실수 범위는 원점에 대칭이다. 부호 없는 코드 0부터 255까지로는 zero-point가 0이어도 0부터 6까지처럼 한쪽 범위만 나타낼 수 있다.",
      mentions: ["zero-point"],
    },
    {
      label: "범위",
      title: "같은 배율을 쓰는 값이 적을수록 저장할 배율이 늘어난다",
      subtitle: "6절 · tensor에서 block",
      diagram: scene(5),
      takeaway: "**공유 범위**가 좁을수록 저장할 배율이 많아진다",
      narration: "배율의 공유 범위를 텐서 전체에서 값 16개씩 묶은 블록 하나로 좁히면 이상치의 영향은 줄고 저장할 배율은 늘어난다.",
      mentions: ["공유 범위"],
    },
  ],
};
