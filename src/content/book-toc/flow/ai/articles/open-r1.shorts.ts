// 장면 1 overview, 장면 2 sft-process, 장면 3 grpo-process, 장면 4 reward-system, 장면 5 data-pipeline, 장면 6 evaluation
import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/open-r1. 장 층(chapter:alignment)의 "RLHF" 칸에서 갈라진 곁가지다. 주인공은 글의 데이터 계보 예(Problem P17)이고 숫자는 모두 글의 값이다.
 */
const ZOOM = { path: ["1권 이론", "학습시키기", "정렬"], origin: { x: 222, y: 99 } } as const;
type Box = readonly [label: string, role: string];
type Scene = readonly [label: string, title: string, subtitle: string, protagonistRole: string, added: readonly Box[], takeaway: string, narration: string];
const SLOTS = [
  [C[1], R[0]], [C[1], R[1]], [C[0], R[1]], [C[0], R[2]], [C[1], R[2]], [C[1], R[3]], [C[0], R[3]],
] as const;
const norm = (v: string) => v.replace(/\*\*/g, "").replace(/[\s·・]/g, "").toLowerCase();

/** 주인공에서 시작하는 한 길. 장면마다 그 장면의 상자만 끝에 더한다. */
function chain(protagonist: string, scenes: readonly Scene[], zoom?: ShortDiagram["zoom"]) {
  const boxes: Box[] = [];
  return scenes.map(([label, title, subtitle, role, added, takeaway, narration]) => {
    boxes.push(...added);
    const nodes: ShortNode[] = [{ id: "n0", label: protagonist, role, x: C[0], y: R[0], tone: added.length ? "base" : "accent" }];
    boxes.forEach(([boxLabel, boxRole], i) => {
      const fresh = i >= boxes.length - added.length;
      nodes.push({ id: `n${i + 1}`, label: boxLabel, role: boxRole, x: SLOTS[i][0], y: SLOTS[i][1], tone: fresh ? "accent" : "base" });
    });
    const edges = boxes.map((_, i) => ({ from: `n${i}`, to: `n${i + 1}` }));
    const last = edges[edges.length - 1];
    const text = norm(takeaway + narration);
    return {
      label,
      title,
      subtitle,
      diagram: {
        nodes,
        edges,
        pulses: last ? [{ ...last, kind: "request" as const }] : [],
        highlight: [nodes[nodes.length - 1].id],
        ...(zoom ? { zoom } : {}),
      },
      takeaway,
      narration,
      mentions: [protagonist, ...boxes.map(([boxLabel]) => boxLabel)].filter((m) => text.includes(norm(m))),
    };
  });
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-open-r1",
  tag: "Open-R1",
  question: "무엇을 재현할까?",
  scenes: chain("문제 P17", [
    ["개요", "공개된 weight 대신 학습 과정을 다시 짠다", "1절 · RLHF 칸에서 갈라짐", "수학 문제 하나", [["RLHF", "점수로 갱신"], ["세 경로", "SFT·RL·혼합"]], "**문제 P17**은 **세 경로**에서 다르게 학습된다", "13장 정렬 흐름의 RLHF 칸에서 갈라진 글이다. 점수를 자동 채점이 주는 학습을 Open-R1로 다시 짠다. 문제 P17은 distillation, pure RL, multi-stage의 세 경로를 지난다."],
    ["SFT", "teacher 풀이의 token을 따라 배운다", "2절 · 고정한 trace", "teacher가 풀이", [["SFT", "풀이 token 감독"]], "**SFT**는 **문제 P17**의 풀이를 따라 쓴다", "teacher의 풀이에서 풀이와 답 token에 mask를 켜고 SFT 한다. 맞는 답이라고 중간 설명이 모두 옳다는 보증은 아니다."],
    ["GRPO", "같은 문제의 풀이끼리 견줘 갱신한다", "3절 · group 상대 신호", "풀이를 4번 뽑음", [["GRPO", "평균보다 나은가"]], "**GRPO**는 **문제 P17**의 풀이끼리 견준다", "현재 정책이 문제 P17에 풀이를 여러 번 뽑고, GRPO는 group 평균보다 나은 풀이를 강화한다."],
    ["검증기", "자동 채점은 결과의 일부만 본다", "4절 · parser와 test의 version", "채점 대상", [["검증기", "parser·test"]], "**검증기**가 보는 것만 reward가 된다", "검증기는 문제 P17의 답을 parser와 test로 채점한다. 읽지 못한 정답은 0점이 될 수 있다."],
    ["계보", "원본과 탈락 사유까지 남긴다", "5절 · 다시 채점할 수 있게", "후보 두 개", [["데이터 계보", "원본·사유"]], "**데이터 계보**가 있어야 다시 채점한다", "문제 P17의 원본 생성, parser 결과, 탈락 사유를 데이터 계보에 함께 남긴다."],
    ["평가", "sampling 조건과 불확실성을 함께 적는다", "6절 · score의 계약", "K번 다시 풀기", [["평가 계약", "K·불확실성"]], "**평가 계약**이 score의 의미를 정한다", "같은 문제 P17도 몇 번 풀게 했는지에 따라 점수가 달라진다. 평가 계약은 K, temperature, 채점기를 함께 고정한다."],
  ], ZOOM),
};
