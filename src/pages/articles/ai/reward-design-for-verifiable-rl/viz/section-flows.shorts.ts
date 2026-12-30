import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** ai/reward-design-for-verifiable-rl의 절 머리 흐름 그림. 절 안의 기존 그림이 절 전체를 보이지 않는 절에만 둔다. */
type Box = readonly [label: string, role: string];
type Scene = readonly [label: string, title: string, subtitle: string, protagonistRole: string, added: readonly Box[], takeaway: string, narration: string];
const SLOTS = [
  [C[1], R[0]], [C[1], R[1]], [C[0], R[1]], [C[0], R[2]], [C[1], R[2]], [C[1], R[3]], [C[0], R[3]],
] as const;
const norm = (v: string) => v.replace(/\*\*/g, "").replace(/[\s·・]/g, "").toLowerCase();

/** 주인공에서 시작하는 한 길. 장면마다 그 장면의 상자만 끝에 더한다. */
function chain(protagonist: string, scenes: readonly Scene[], zoom?: ShortDiagram["zoom"], split = false) {
  const boxes: Box[] = [];
  return scenes.map(([label, title, subtitle, role, added, takeaway, narration]) => {
    boxes.push(...added);
    const nodes: ShortNode[] = [{ id: "n0", label: protagonist, role, x: C[0], y: R[0], tone: added.length ? "base" : "accent" }];
    boxes.forEach(([boxLabel, boxRole], i) => {
      const fresh = i >= boxes.length - added.length;
      nodes.push({ id: `n${i + 1}`, label: boxLabel, role: boxRole, x: split ? C[i === 1 ? 0 : 1] : SLOTS[i][0], y: SLOTS[i][1], tone: fresh ? "accent" : "base" });
    });
    // 정답과 오답은 같은 표본을 나눈 두 집합이다. 양쪽에서 통과한 수를 합친다.
    const edges = split
      ? [{ from: "n0", to: "n1" }, { from: "n0", to: "n2" }]
      : boxes.map((_, i) => ({ from: `n${i}`, to: `n${i + 1}` }));
    if (split && nodes.length >= 4) edges.push({ from: "n1", to: "n3" }, { from: "n2", to: "n3" });
    if (split && nodes.length === 5) edges.push({ from: "n3", to: "n4" });
    const active = split && nodes.length === 3 ? ["n1", "n2"] : [nodes[nodes.length - 1].id];
    const text = norm(takeaway + narration);
    return {
      label,
      title,
      subtitle,
      diagram: {
        nodes,
        edges,
        pulses: edges.filter((edge) => active.includes(edge.to)).map((edge) => ({ ...edge, kind: "request" as const })),
        highlight: active,
        ...(zoom ? { zoom } : {}),
      },
      takeaway,
      narration,
      mentions: [protagonist, ...boxes.map(([boxLabel]) => boxLabel)].filter((m) => text.includes(norm(m))),
    };
  });
}

/* overview */
export const RWD_OVERVIEW: ShortExplainerSpec = {
  id: "rwd-overview",
  tag: "1절 개요",
  question: "무엇을 세나?",
  scenes: chain("답 100개", [
    ["표본", "정답 여부를 따로 확인한 답이 있다", "정답 40·오답 60", "정답 40·오답 60", [["정답 40", "38개 통과"], ["오답 60", "12개 통과"]], "**답 100개**의 정답 라벨을 먼저 둔다", "답 100개는 실제 정답 40개와 오답 60개다(가정)."],
    ["통과", "채점기가 50개를 통과시킨다", "38과 12", "통과 50", [["통과 50", "정답38+오답12"]], "**통과 50**에는 오답 12개가 섞인다", "정답 40개 중 38개와 오답 60개 중 12개가 통과했다. 두 집단에서 통과한 수를 더하면 통과 50개다. 정답 2개와 오답 48개가 탈락했다."],
    ["추적", "이 결과가 학습 신호가 되는 길을 본다", "점수에서 정책까지", "점수 1", [["학습 신호", "점수를 강화"]], "**학습 신호**는 점수를 따라 만들어진다", "점수 1인 답은 학습 신호에서 강화되는 쪽이 된다. 오답이 섞여도 그렇다."],
  ], undefined, true),
};

/* black-box */
export const RWD_CONTRACT: ShortExplainerSpec = {
  id: "rwd-contract",
  tag: "2절 입출력",
  question: "무엇이 오가나?",
  scenes: chain("답 100개", [
    ["입력", "문제와 응답, 확인 규칙이 들어온다", "정답 규칙과 실행 결과", "문제와 응답", [["확인 규칙", "추출·테스트"], ["정답 규칙", "채점 기준"]], "**확인 규칙**이 채점의 범위를 정한다", "문제와 응답에 정답 규칙, 확인용 문제, 답 추출 규칙, 실행 결과가 더해지고, 뒤의 것들이 확인 규칙이다."],
    ["출력", "보상 점수와 채점 실패 여부가 나온다", "실패는 0과 다르다", "점수를 받음", [["출력", "점수·실패 여부"]], "**출력**에는 채점 실패도 남긴다", "출력은 보상 점수와 채점 실패 여부 둘이다."],
    ["한계", "형식 통과와 정답 통과는 다르다", "못 본 것도 적는다", "확인 못 한 것", [["남길 것", "본 것과 못 본 것"]], "**남길 것**은 점수만이 아니다", "무엇을 확인했고 무엇을 보지 못했는지가 남길 것이다."],
  ]),
};

/* source */
export const RWD_SOURCE: ShortExplainerSpec = {
  id: "rwd-source",
  tag: "8절 공식 코드",
  question: "코드는 무엇을 보나?",
  scenes: chain("답 100개", [
    ["정답", "accuracy_reward는 파싱해 verify를 부른다", "commit 5b6ff22", "응답 하나", [["정답 검사", "파싱 뒤 비교"], ["verify", "동치 검사"]], "**정답 검사**는 실패하면 None을 낼 수 있다", "정답 검사에서 파싱 실패나 예외는 None이 될 수 있고 오답 0과 다르다."],
    ["형식", "format_reward는 태그 정규식만 본다", "think·answer", "틀린 답 3", [["형식 검사", "태그만 확인"]], "**형식 검사**는 내용을 보지 않는다", "1+1에 3이라 써도 태그를 맞추면 형식 검사는 1점이다(가정)."],
    ["합산", "두 점수를 더해도 오답은 오답이다", "설명용 사례", "합쳐도 오답", [["확인 방법", "독립 검수"]], "통과 수는 **확인 방법**이 따로 필요하다", "false acceptance가 몇 개인지 알려면 확인 방법으로 독립 실행과 평가 데이터를 써야 한다."],
  ]),
};

/* limits */
export const RWD_LIMITS: ShortExplainerSpec = {
  id: "rwd-limits",
  tag: "10절 평가 경계",
  question: "언제까지 믿나?",
  scenes: chain("답 100개", [
    ["기록", "분모와 버전을 함께 적는다", "parser와 test 버전", "평가 표본", [["평가 기록", "분모·버전"], ["분모", "채점 불가도"]], "**평가 기록**이 있어야 비교할 수 있다", "문제 출처, 정답 라벨, 채점 불가의 분모를 평가 기록에 둔다."],
    ["분리", "held-out 성공을 따로 확인한다", "reward와 별개", "reward 상승", [["독립 성공", "held-out"]], "**독립 성공**이 올랐는지 따로 본다", "학습 reward가 올라도 독립 성공은 별도로 확인해야 한다."],
    ["반복", "오류 집합을 주기적으로 다시 읽는다", "분포가 바뀐다", "새 오류 가능", [["다시 검수", "주기적으로"]], "**다시 검수**해야 76%를 믿을 수 있다", "모델이 새 오류를 찾을 수 있으니 같은 verifier라도 다시 검수한다."],
  ]),
};
