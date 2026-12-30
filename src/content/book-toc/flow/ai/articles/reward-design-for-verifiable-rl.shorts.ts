// 장면 1 overview, 장면 2 black-box, 장면 3 case, 장면 4 picture, 장면 5 need, 장면 6 names, 장면 7 mechanism, 장면 8 source, 장면 9 comparison, 장면 10 limits
import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/reward-design-for-verifiable-rl. 장 층(chapter:alignment)의 "RLHF" 칸에서 갈라진 곁가지다. 주인공은 답 100개(가정)이고 숫자는 모두 글의 값이다.
 */
const ZOOM = { path: ["1권 이론", "학습시키기", "정렬"], origin: { x: 222, y: 99 } } as const;
type Box = readonly [label: string, role: string];
type Scene = readonly [label: string, title: string, subtitle: string, input: Box, boxes: readonly Box[], takeaway: string, narration: string, separate?: boolean];
const SLOTS = [
  [C[1], R[0]], [C[1], R[1]], [C[0], R[1]], [C[0], R[2]], [C[1], R[2]], [C[1], R[3]], [C[0], R[3]],
] as const;
const norm = (v: string) => v.replace(/\*\*/g, "").replace(/[\s·・]/g, "").toLowerCase();

/** 답 100개와 행동 여섯 번은 다른 예다. 두 예의 숫자를 한 줄에 누적하지 않는다. */
function chain(scenes: readonly Scene[], zoom?: ShortDiagram["zoom"]) {
  return scenes.map(([label, title, subtitle, [protagonist, role], boxes, takeaway, narration, separate]) => {
    const nodes: ShortNode[] = [{ id: "n0", label: protagonist, role, x: C[0], y: R[0], tone: "base" }];
    boxes.forEach(([boxLabel, boxRole], i) => {
      nodes.push({ id: `n${i + 1}`, label: boxLabel, role: boxRole, x: SLOTS[i][0], y: SLOTS[i][1], tone: i === boxes.length - 1 ? "accent" : "base" });
    });
    const edges = boxes.map((_, i) => ({ from: separate ? "n0" : `n${i}`, to: `n${i + 1}` }));
    const active = separate ? edges : edges.slice(-1);
    const text = norm(takeaway + narration);
    return {
      label,
      title,
      subtitle,
      diagram: {
        nodes,
        edges,
        pulses: active.map((edge) => ({ ...edge, kind: "request" as const })),
        highlight: active.map((edge) => edge.to),
        ...(zoom ? { zoom } : {}),
      },
      takeaway,
      narration,
      mentions: [protagonist, ...boxes.map(([boxLabel]) => boxLabel)].filter((m) => text.includes(norm(m))),
    };
  });
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-reward-design",
  tag: "보상 설계",
  question: "점수 1은 정답일까?",
  scenes: chain([
    ["개요", "채점기가 통과시킨 50개가 모두 정답은 아니다", "1절 · RLHF 칸에서 갈라짐", ["답 100개", "정답 40·오답 60"], [["채점기", "규칙과 실행"], ["통과 50", "정답은 38"]], "**답 100개** 중 채점기를 통과한 50개를 따로 살펴본다", "앞 글에서는 사람의 비교를 보상으로 바꿨다. 이번에는 채점기가 규칙을 적용해 보상을 준다. 정답 40개와 오답 60개를 모은 답 100개에서 정답 38개와 오답 12개가 통과했다(가정)."],
    ["입출력", "채점기는 문제·응답·증거를 받아 점수를 낸다", "2절 · 무엇을 확인했는지 남긴다", ["답 100개", "문제별 응답"], [["채점기", "규칙과 실행"], ["판정 기록", "점수·채점 실패"]], "**채점기**가 본 범위까지만 점수가 말해 준다", "채점기는 응답과 정답 규칙, 확인용 문제를 받아 보상 점수와 채점 실패 여부를 낸다. 답 100개는 모두 이 문을 지난다."],
    ["분모", "통과 50개 중 정답은 38개다", "3절 · 통과율 50%, 정답률 40%", ["답 100개", "정답 40·오답 60"], [["통과 50", "정답 38·오답 12"], ["정답 비율", "38/50=76%"]], "**통과 50**개 중 정답은 76%이고, 정답 40개 중 통과한 비율은 95%다", "답 100개를 기준으로는 통과율 50%, 정답률 40%다. 통과한 답 중 정답을 찾으면 38/50=76%다. 정답 중 통과한 답을 찾으면 38/40=95%다."],
    ["고리", "잘못 통과한 답에도 높은 보상을 줄 수 있다", "4절 · 채점과 생성의 고리", ["답 100개", "정답 40·오답 60"], [["채점기", "통과 판정"], ["통과 50", "오답 12개 포함"], ["확률 증가", "통과한 응답"]], "통과한 답의 **확률 증가**는 오답 12개에도 영향을 줄 수 있다", "채점기가 통과시킨 답에 점수를 주고 그 점수를 높이도록 학습하면 비슷한 답을 다시 낼 확률이 커질 수 있다. 통과 50개 중 오답 12개가 섞여 있으면 모델은 잘못된 풀이까지 배울 수 있다."],
    ["필요", "마지막 0점만으로는 틀린 행동을 모른다", "5절 · 여섯 행동 뒤의 실패", ["행동 여섯 번", "새 예시"], [["마지막 점수", "실패로 0점"], ["중간 점수", "어디서 틀렸나"]], "**중간 점수**는 목표와의 관계를 먼저 정한다", "이번에는 행동 여섯 번 끝에 작업에 실패했다고 하자. 마지막 점수 0만으로는 어느 행동이 틀렸는지 알 수 없다. 중간 점수를 주려면 무엇을 확인하는지 정해야 한다. 같은 칸을 방문할 때마다 점수를 주면 제자리만 맴돌 수도 있다."],
    ["두 축", "언제 무엇을 채점할지 정해도 점수를 합치는 방법에 따라 순위가 바뀐다", "6절 · sparse/dense, outcome/process", ["답 100개", "다른 채점 기준"], [["두 기준", "형식 10·정답 1"], ["형식만 맞음", "오답인데 10점"]], "**두 기준**의 배점을 어떻게 정하느냐에 따라 오답이 더 높은 점수를 받을 수도 있다", "행동을 과정 중에 몇 번 검사할지와 무엇을 검사할지는 별개다. 처음의 답 100개로 돌아가 두 기준의 배점도 비교해 보자. 형식에 10점, 정답에 1점을 주면 형식만 맞춘 오답이 10점, 형식을 어긴 정답이 1점을 받는다(가정)."],
    ["묶음", "네 점수가 같으면 상대 신호가 사라진다", "7절 · 평균을 뺀 값", ["답 100개", "네 개를 뽑음"], [["네 점수", "0, 0, 1, 1"], ["그룹 평균", "0.5"], ["평균과 차이", "−0.5 또는 0.5"]], "**그룹 평균**을 빼면 차이만 남는다", "답 100개에서 네 개를 뽑자. 0, 0, 1, 1에서 그룹 평균 0.5를 빼면 두 답에는 −0.5, 다른 두 답에는 +0.5가 남는다. 반면 네 점수가 모두 0이거나 모두 1이면 평균을 뺀 값은 전부 0이다."],
    ["코드", "공식 코드도 정답 검사와 형식 검사를 나눈다", "8절 · Open-R1 두 함수", ["응답 한 개", "두 검사"], [["정답 검사", "풀이의 답 비교"], ["형식 검사", "태그 확인"]], "**형식 검사** 1점이 정답을 뜻하지는 않는다", "accuracy_reward는 정답을 파싱해 비교하고, format_reward의 형식 검사는 태그만 본다. 틀린 답도 형식 1점을 받을 수 있다.", true],
    ["과정", "셋째와 여섯째 행동이 검사에 통과하지 못했다", "9절 · 여섯 행동의 여섯 값", ["행동 여섯 번", "5절 예시"], [["검사 결과", "1, 1, 0, 1, 1, 0"], ["실패한 행동", "셋째와 여섯째"]], "행동별 **검사 결과**를 남기면 어느 단계에서 통과하지 못했는지 알 수 있다", "5절의 행동 여섯 번을 다시 보자. 검사 결과가 1, 1, 0, 1, 1, 0이면 셋째와 여섯째 행동이 실패했다. 마지막 값 0만으로는 셋째 행동의 실패를 알 수 없다. 학습한 모델로 두 응답을 비교할 때는 평가 모델의 오류와 편향도 살펴야 한다."],
    ["한계", "좋은 점수가 실제 성공인지 계속 확인한다", "10절 · 독립 평가", ["답 100개", "처음 예시"], [["통과 50", "정답 38·오답 12"], ["독립 검수", "다른 표본 확인"]], "**답 100개**에서 통과한 답 중 76%가 정답이었다", "이 예에서는 통과한 50개 가운데 38개가 정답이었다. 답 100개를 다른 모델로 다시 만들면 오류의 종류와 비율이 바뀔 수 있다. 통과한 답 가운데 몇 개가 정답인지 따로 확인해야 한다."],
  ], ZOOM),
};
