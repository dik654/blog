// 장면 1 overview, 장면 2 sequence-loss, 장면 3 provenance, 장면 4 coverage-release
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 글 머리 큰 그림: ai/sequence-distillation(4권 7부 28장 곁가지). 구체물은 teacher 응답 "서울입니다" 한 줄이며 분할과 id는 설명용 가정이다. */
const ZOOM = { path: ["줄이고 짜기", "모델 경량화", "지식 증류", "문자열 증류"], origin: { x: 66, y: 250 } } as const;
type Box = readonly [label: string, role: string, x: number, y: number];
const BOXES: readonly Box[] = [
  ["teacher 문장", "서울입니다", C[0], R[1]],
  ["다시 자르기", "student token", C[0], R[2]],
  ["생성 이력", "prompt→filter", C[0], R[3]],
  ["release", "독립 검증", C[1], R[3]],
];

/** "지식 증류" 칸(C0·R0)에서 갈라져 절마다 상자 하나를 잇는다. 마지막 상자가 이번 장면의 새 요소다. */
function scene(count: number) {
  const nodes: ShortNode[] = [{ id: "kd", label: "지식 증류", role: "갈라지는 칸", x: C[0], y: R[0], tone: "muted" }];
  BOXES.slice(0, count).forEach(([label, role, x, y], i) => nodes.push({ id: `s${i + 1}`, label, role, x, y, tone: i === count - 1 ? "accent" : "base" }));
  const edges = BOXES.slice(0, count).map((_, i) => ({ from: i === 0 ? "kd" : `s${i}`, to: `s${i + 1}` }));
  const last = edges[edges.length - 1];
  return { nodes, edges, pulses: last ? [{ ...last, kind: "payload" as const }] : [], zoom: ZOOM, highlight: [`s${count}`] };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-seqkd",
  tag: "28.7 더 읽기",
  question: "글자만 받으면?",
  scenes: [
    {
      label: "문장",
      title: "logit을 못 받으면 문장을 받아 학습한다",
      subtitle: "1절 · 글자가 학습 데이터",
      diagram: scene(1),
      takeaway: "**teacher 문장**이 student의 target이 된다",
      narration: "지식 증류에서 갈라진 길이다. logit을 볼 수 없거나 tokenizer가 다르면 teacher 문장만 받아 온다.",
      mentions: ["지식 증류", "teacher 문장"],
    },
    {
      label: "분할",
      title: "student의 사전으로 다시 잘라 응답만 배운다",
      subtitle: "2절 · 응답 칸만 mask 1",
      diagram: scene(2),
      takeaway: "**다시 자르기** 뒤 응답 위치만 더한다",
      narration: "같은 글자도 tokenizer마다 다르게 잘린다. 다시 자르기를 하고 응답 칸의 loss만 모은다.",
      mentions: ["다시 자르기"],
    },
    {
      label: "이력",
      title: "어디서 어떻게 남은 문장인지 적어 둔다",
      subtitle: "3절 · 통과율과 비율 차이",
      diagram: scene(3),
      takeaway: "**생성 이력**이 없으면 되짚을 수 없다",
      narration: "prompt 출처, teacher, sampling, filter 결과를 생성 이력으로 남기고 slice 비율이 목표와 얼마나 다른지 본다.",
      mentions: ["생성 이력"],
    },
    {
      label: "검증",
      title: "내보내기 전에 따로 검증한다",
      subtitle: "4절 · 겹침과 품질",
      diagram: scene(4),
      takeaway: "**release** 전에 student만의 품질을 잰다",
      narration: "합성 데이터는 겹침과 slice 비율, student만의 품질을 확인한 뒤 release한다.",
      mentions: ["release"],
    },
  ],
};
