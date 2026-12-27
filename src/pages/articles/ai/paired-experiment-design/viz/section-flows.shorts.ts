import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 절 머리 그림. 같은 길에 상자를 하나씩 더해 간다. 값은 모두 본문에 있는 것이다. */
const SLOTS = [
  { x: C[0], y: R[0] },
  { x: C[1], y: R[0] },
  { x: C[1], y: R[1] },
  { x: C[0], y: R[1] },
  { x: C[0], y: R[2] },
  { x: C[1], y: R[2] },
] as const;

type Item = readonly [label: string, role: string, tone?: ShortNode["tone"]];
/** [상자 수, 버튼 이름, 제목, 부제, 결론, 설명] */
type Beat = readonly [use: number, label: string, title: string, subtitle: string, takeaway: string, narration: string];

const norm = (v: string) => v.replace(/\*\*/g, "").replace(/[\s·・]/g, "").toLowerCase();

function head(tag: string, question: string, items: readonly Item[], beats: readonly Beat[]): Omit<ShortExplainerSpec, "id"> {
  let before = 0;
  return {
    tag,
    question,
    scenes: beats.map(([use, label, title, subtitle, takeaway, narration]) => {
      const nodes: ShortNode[] = items.slice(0, use).map(([l, role, tone], i) => ({
        id: `n${i}`,
        label: l,
        role,
        x: SLOTS[i].x,
        y: SLOTS[i].y,
        tone: tone ?? (i === use - 1 ? "accent" : "base"),
      }));
      const diagram: ShortDiagram = {
        nodes,
        edges: nodes.slice(1).map((_, i) => ({ from: `n${i}`, to: `n${i + 1}` })),
        pulses: [{ from: `n${use - 2}`, to: `n${use - 1}`, kind: "payload" }],
        highlight: nodes.slice(before).map((n) => n.id),
      };
      before = use;
      const text = norm(takeaway + narration);
      return {
        label,
        title,
        subtitle,
        diagram,
        takeaway,
        narration,
        mentions: nodes.slice(use > 2 ? use - 2 : 0).map((n) => n.label).filter((l) => text.includes(norm(l))),
      };
    }),
  };
}

export const HYPOTHESIS_HEAD: ShortExplainerSpec = { id: "pe-head-hypo", ...head("가설 검사", "가설 하나를 어떻게 검사할까?", [
  ["점수표", "다섯 묶음"],
  ["반복 오류", "좁혀서 관찰"],
  ["원인 가설", "변경 하나"],
  ["같은 fold", "두 방법 실행"],
  ["사전 기준", "품질·비용"],
], [
  [3, "좁히기", "반복되는 오류에서 원인 가설을 적는다", "2절 · 관찰과 가설", "**원인 가설**은 관찰한 오류에서 나온다", "어느 입력에서 틀리는지 반복 오류를 좁힌 뒤 원인 가설과 변경 하나를 정한다."],
  [4, "실행", "같은 평가 자료와 조건으로 두 번 실행한다", "2절 · 같은 조건", "**같은 fold**에서 점수를 뺀다", "기존 방법과 새 방법을 같은 fold, 같은 조건으로 실행해 묶음별 점수를 뺀다."],
  [5, "판정", "평균만 보지 않고 기준을 적용한다", "2절 · 집단과 비용", "**사전 기준**에는 품질과 비용이 함께 있다", "평균 차이뿐 아니라 특정 집단의 오류와 비용까지 사전 기준에 대어 본다."],
]) };

export const ROWS_HEAD: ShortExplainerSpec = { id: "pe-head-rows", ...head("비교표의 행", "어떤 두 점수를 빼야 할까?", [
  ["비교표", "한 행"],
  ["fold ID", "같은 묶음"],
  ["데이터 ID", "포함된 행"],
  ["두 점수", "방향·가중치"],
  ["C 집단", "지연·메모리"],
], [
  [3, "식별", "묶음 ID와 데이터 ID가 먼저다", "4절 · 비교표", "**데이터 ID**로 실제 포함된 행을 확인한다", "비교표의 각 행에는 fold ID와 실제 포함된 데이터 ID가 필요하다."],
  [4, "점수", "기존 점수와 새 점수를 같은 조건으로 둔다", "4절 · 지표", "**두 점수**는 방향과 가중치를 맞춘다", "정렬이 달라 다른 묶음끼리 빼면 비교가 아니다. 두 점수는 지표 방향, 가중치, 학습·실행 조건을 맞춘다."],
  [5, "집단", "가설이 겨눈 집단과 비용도 남긴다", "4절 · 같은 실행", "**C 집단**의 결과를 같은 실행에 기록한다", "드문 범주의 표현을 바꾼 이유가 C 집단이므로 변경 전후의 C 집단 결과와 지연·메모리를 같은 실행에 남긴다."],
]) };

export const ONE_CHANGE_HEAD: ShortExplainerSpec = { id: "pe-head-onechg", ...head("한 축과 기준", "왜 하나만 바꿀까?", [
  ["점수 상승", "원인 질문"],
  ["표현 변경", "한 축"],
  ["모델 크기", "동시에 바꿈", "warn"],
  ["사전 기준", "10% 이하"],
  ["결과 뒤 변경", "결론이 달라짐", "warn"],
], [
  [3, "섞임", "둘을 같이 바꾸면 어느 효과인지 모른다", "5절 · 한 가지씩", "**모델 크기**까지 바꾸면 원인이 섞인다", "표현 변경과 모델 크기를 동시에 바꿔 점수가 오르면 어느 쪽 효과인지 비교 하나로는 나누기 어렵다."],
  [4, "기준", "채택 기준도 실행 전에 정한다", "5절 · 가정", "**사전 기준**은 평균, C 집단, 지연이다", "전체 평균이 양수이고 C 집단이 나빠지지 않으며 지연 증가가 10% 이하라는 사전 기준을 둔다."],
  [5, "뒤집기", "결과를 보고 기준을 늘리면 다른 결론이다", "5절 · 금지", "**결과 뒤 변경**은 처음의 결론을 바꾼다", "결과를 본 뒤 10%를 늘려 통과시키는 결과 뒤 변경은 처음 실험의 결론과 달라진다."],
]) };

export const TERMS_HEAD: ShortExplainerSpec = { id: "pe-head-terms", ...head("이름 붙이기", "방금 한 일을 무엇이라 부를까?", [
  ["점수표", "지금까지"],
  ["failure slice", "오류가 모인 곳"],
  ["hypothesis", "원인 설명"],
  ["paired 차이", "같은 묶음 뺄셈"],
  ["adoption gate", "사전 채택 조건"],
], [
  [3, "관찰", "오류가 모인 곳과 그 설명에 이름을 붙인다", "6절 · 두 이름", "**hypothesis**는 검증할 수 있는 설명이다", "오류가 모이는 입력 집합은 failure slice, 원인에 대한 검증 가능한 설명은 hypothesis다."],
  [4, "차이", "같은 묶음의 뺄셈에도 이름이 있다", "6절 · paired", "**paired 차이**는 두 결과를 뺀 값이다", "같은 평가 묶음에서 두 결과를 뺀 값이 paired 차이다."],
  [5, "조건", "채택 조건까지 묶어 부른다", "6절 · 사전 조건", "**adoption gate**는 평균 하나가 아니다", "품질, 집단별 결과, 시간·메모리의 사전 조건이 adoption gate다."],
]) };

export const LIMITS_HEAD: ShortExplainerSpec = { id: "pe-head-limits", ...head("남는 한계", "짝지으면 다 해결될까?", [
  ["짝 비교", "그 다음"],
  ["같은 fold", "조건 맞춤"],
  ["남는 교란", "겹침·순서·장비", "warn"],
  ["선택 효과", "최고를 고름", "warn"],
  ["따로 판단", "안 쓴 평가"],
], [
  [3, "교란", "같은 fold여도 교란은 남는다", "9절 · 확인할 것", "**남는 교란**은 따로 확인한다", "같은 fold를 쓰면 조건을 맞추기 쉽지만 남는 교란이 있어서 학습 데이터의 겹침, 무작위 학습, 실행 순서와 장비 상태를 본다."],
  [4, "선택", "여러 가설을 시도했다면 선택 효과가 남는다", "9절 · 반복 시도", "**선택 효과**는 최고 결과를 고른 탓이다", "같은 평가를 보며 가설을 계속 시도했다면 최고 결과를 골랐다는 선택 효과가 남는다."],
  [5, "다음", "선택에 쓰지 않은 평가가 필요한지 정한다", "9절 · 최종 보고", "**따로 판단**할 평가가 있다", "여러 축의 상호작용은 조합별 비교를 계획하고, 최종 보고에 선택에 쓰지 않은 평가가 필요한지 따로 판단한다."],
]) };

export const REVIEW_HEAD: ShortExplainerSpec = { id: "pe-head-review", ...head("복습", "세 가지를 구분할 수 있나?", [
  ["다섯 차이", "세 물음"],
  ["짝", "같은 fold 순서"],
  ["평균", "0.0034"],
  ["비용", "지연 18%"],
  ["채택", "상한 10%"],
], [
  [3, "짝·평균", "짝을 맞춰야 평균이 뜻을 갖는다", "10절 · 첫 물음", "**평균**은 같은 짝의 차이에서 낸다", "다섯 차이의 짝이 같은 fold 순서를 가리키는지 확인한 뒤 평균을 낸다."],
  [4, "비용", "좋아진 평균 옆에 지연을 놓는다", "10절 · 둘째 물음", "**비용**은 지연 100→118ms다", "평균이 좋아져도 비용 쪽에서 지연은 100ms에서 118ms로 늘었다."],
  [5, "채택", "상한에 대어 채택 여부를 정한다", "10절 · 판정", "**채택**은 사전 증가 상한 10%에 댄다", "사전 증가 상한 10%를 두고 채택할 수 있는지 스스로 답해 본다."],
]) };
