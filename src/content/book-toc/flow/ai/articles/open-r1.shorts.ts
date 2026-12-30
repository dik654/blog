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

/** 같은 문제를 여러 학습 방법에 대입한다. 한 방법의 결과를 다른 방법의 입력으로 넘기지 않는다. */
function chain(protagonist: string, scenes: readonly Scene[], zoom?: ShortDiagram["zoom"]) {
  return scenes.map(([label, title, subtitle, role, boxes, takeaway, narration]) => {
    const nodes: ShortNode[] = [{ id: "n0", label: protagonist, role, x: C[0], y: R[0], tone: "base" }];
    boxes.forEach(([boxLabel, boxRole], i) => {
      nodes.push({ id: `n${i + 1}`, label: boxLabel, role: boxRole, x: SLOTS[i][0], y: SLOTS[i][1], tone: i === boxes.length - 1 ? "accent" : "base" });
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
  question: "같은 수학 문제로 어떤 학습 과정을 재현할까?",
  scenes: chain("문제 P17", [
    ["개요", "같은 문제를 푸는 법을 가르치는 세 가지 방법을 비교한다", "1절 · 학습에 쓸 풀이를 어디서 얻을까?", "수학 문제 하나", [["학습 자료", "풀이 또는 점수"], ["세 경로", "모방·강화·혼합"]], "**문제 P17**에서 출발하는 **세 경로**는 학습 자료와 출발 모델이 다르다", "공개된 모델의 가중치를 받았다고 학습 과정까지 재현한 것은 아니다. 문제 P17로 세 경로를 비교해 보자. 교사가 쓴 풀이를 배울 수도 있고, 모델이 직접 쓴 풀이를 채점할 수도 있다. 두 방식을 여러 단계에 걸쳐 섞기도 한다."],
    ["SFT", "교사가 미리 쓴 풀이를 따라 배운다", "2절 · 교사 풀이로 미세조정", "교사에게 제시", [["교사 풀이", "풀이와 답"], ["SFT", "풀이와 답을 모방"]], "**SFT**에서는 교사 풀이의 토큰을 따라 배운다", "문제 P17에 대한 교사 풀이를 미리 확보한다. 풀이와 답에 해당하는 토큰에 손실을 계산해 지도 미세조정(SFT)을 한다. 마지막 답이 맞아도 중간 설명에 오류가 있을 수 있다."],
    ["GRPO", "현재 모델이 직접 쓴 풀이 네 개를 비교한다", "3절 · 같은 문제에 대한 점수의 평균을 구한다", "현재 정책에 제시", [["풀이 네 개", "1, 0, 1, 0"], ["평균 점수", "0.5"], ["GRPO", "상대 평가로 갱신"]], "**GRPO**는 같은 문제를 푼 결과끼리 견준다", "이번에는 현재 정책이 문제 P17을 네 번 푼다. 점수가 1, 0, 1, 0이라면 평균 점수는 0.5다(가정). GRPO는 이 그룹에서 상대적으로 좋은 첫째와 셋째 풀이를 더 자주 내도록 정책을 갱신한다."],
    ["검증기", "자동 채점은 풀이의 일부만 확인한다", "4절 · 무엇을 어떻게 채점했을까?", "답을 제출", [["답 추출", "표기 확인"], ["검증기", "정답과 비교"]], "**검증기**는 읽어 낸 답을 정답과 비교한다", "문제 P17에서 수학적으로 맞는 답도 표기를 읽지 못하면 점수를 받지 못할 수 있다. 검증기가 무엇을 확인했는지 알 수 있게 답 추출 방법과 채점 규칙의 버전을 남긴다."],
    ["계보", "나중에 다시 채점할 수 있도록 풀이 원본을 남긴다", "5절 · 생성 기록과 탈락 사유", "후보 두 개", [["풀이 원본", "생성 결과 보관"], ["데이터 계보", "판정과 사유"]], "**데이터 계보**를 남기면 같은 풀이를 다시 채점할 수 있다", "문제 P17의 원본 풀이와 추출한 답, 채점 결과, 탈락한 이유를 따로 기록한다. 이런 데이터 계보가 있으면 채점 도구가 달라져도 풀이부터 다시 만들 필요가 없다."],
    ["평가", "몇 번 풀 기회를 줬는지에 따라 점수가 달라진다", "6절 · 평가 조건과 불확실성", "K번 다시 풀기", [["평가 조건", "K·온도·채점기"], ["평가 결과", "점수·불확실성"]], "**평가 조건**이 같아야 결과를 비교할 수 있다", "문제 P17을 한 번 풀 때와 K번 풀 기회가 있을 때는 점수의 의미가 다르다. 평가 조건에 시도 횟수 K, 답을 뽑을 때의 온도, 채점기를 기록하고 평가 결과에 불확실성도 함께 표시한다."],
  ], ZOOM),
};
