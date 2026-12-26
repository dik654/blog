// 장면 1 overview, 장면 2 black-box, 장면 3 case, 장면 4 picture, 장면 5 need, 장면 6 names, 장면 7 mechanism, 장면 8 source, 장면 9 comparison, 장면 10 limits
import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/reward-design-for-verifiable-rl. 장 층(chapter:alignment)의 "RLHF" 칸에서 갈라진 곁가지다. 주인공은 답 100개(가정)이고 숫자는 모두 글의 값이다.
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
  id: "flow-reward-design",
  tag: "보상 설계",
  question: "점수 1은 정답일까?",
  scenes: chain("답 100개", [
    ["개요", "채점기가 통과시킨 50개가 모두 정답은 아니다", "1절 · RLHF 칸에서 갈라짐", "정답 40·오답 60", [["RLHF", "점수의 출처"], ["통과 50", "정답은 38"]], "**답 100개**의 점수가 어디서 오는지 본다", "13장 정렬 흐름의 RLHF 칸은 점수를 따라 정책을 고친다. 여기서 갈라져 그 점수를 검증기가 만들 때를 본다. 답 100개에는 정답 40개와 오답 60개가 있다."],
    ["입출력", "채점기는 문제·응답·증거를 받아 점수를 낸다", "2절 · 무엇을 확인했는지 남긴다", "점수 0과 1", [["채점기", "규칙과 실행"]], "**채점기**가 본 범위까지만 점수가 말해 준다", "채점기는 응답과 정답 규칙, 확인용 문제를 받아 보상 점수와 채점 실패 여부를 낸다. 답 100개는 모두 이 문을 지난다."],
    ["분모", "통과 50개 중 정답은 38개다", "3절 · 통과율 50%, 정답률 40%", "통과 50·정답 38", [], "**답 100개**의 비율은 분모마다 다르다", "통과율은 50%이고 정답률은 40%다. 답 100개에서 통과한 것만 보면 정답 비율은 76%이고, 정답 가운데 통과한 비율은 95%다."],
    ["고리", "틀린 통과도 확률이 올라 다시 돌아온다", "4절 · 채점과 생성의 고리", "오답 12개 통과", [["확률 증가", "통과한 응답"]], "**확률 증가**가 오답까지 함께 밀 수 있다", "채점기를 통과한 응답은 확률 증가를 받고 새 응답이 된다. 잘못 통과한 12개가 반복해서 재현되면 모델이 그 길을 배울 수 있다."],
    ["필요", "마지막 0점만으로는 틀린 행동을 모른다", "5절 · 여섯 행동 뒤의 실패", "행동 여섯 번", [["중간 점수", "가까운 신호"]], "**중간 점수**는 목표와의 관계를 먼저 정한다", "여섯 행동 끝에 실패하면 마지막 0 하나로는 원인을 모른다. 중간 점수를 줄 수 있지만 방문마다 주면 순환할 수 있다."],
    ["두 축", "언제 주는지와 무엇을 채점하는지는 다르다", "6절 · sparse/dense, outcome/process", "빈도와 대상", [], "**답 100개**의 점수에도 두 축이 있다", "점수를 주는 빈도와 채점 대상은 따로 움직인다. 답 100개에서 형식에 10점, 정답에 1점을 주면 순서가 뒤집힌다(가정)."],
    ["묶음", "네 점수가 같으면 상대 신호가 사라진다", "7절 · 평균을 뺀 값", "네 개를 뽑음", [["그룹 평균", "빼고 남은 차"]], "**그룹 평균**을 빼면 차이만 남는다", "네 응답이 모두 0이거나 모두 1이면 그룹 평균을 뺀 값은 0이다. 둘씩 갈리면 −0.5와 +0.5가 된다."],
    ["코드", "공식 코드도 정답 검사와 형식 검사를 나눈다", "8절 · Open-R1 두 함수", "정답인지 따로", [["형식 검사", "태그 정규식"]], "**형식 검사** 1점이 정답을 뜻하지는 않는다", "accuracy_reward는 정답을 파싱해 비교하고, format_reward의 형식 검사는 태그만 본다. 틀린 답도 형식 1점을 받을 수 있다."],
    ["과정", "과정 검증과 learned judge는 증거가 다르다", "9절 · 여섯 행동의 여섯 값", "행동마다의 값", [], "**답 100개**도 틀린 위치를 남겨야 한다", "과정 검증은 행동마다 값을 남겨 어느 시점이 틀렸는지 보존한다. judge의 비교는 상대 점수를 주지만 오류와 편향이 함께 온다."],
    ["한계", "좋은 점수가 실제 성공인지 계속 확인한다", "10절 · 독립 평가", "독립 검수", [], "**답 100개**의 76%는 고정 상수가 아니다", "답 100개에서 본 precision 76%를 다른 분포에 그대로 쓰지 않는다. 모델이 바뀌면 새 오류가 생기므로 정답을 따로 다시 센다."],
  ], ZOOM),
};
