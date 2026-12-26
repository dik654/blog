import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * ai/word2vec-negative-sampling의 절 머리 그림 7개. 나머지 절은 기존 그림을 h2 바로 아래에 둔다.
 * 같은 길(왼쪽 위 → 오른쪽 위 → 오른쪽 아래 → 왼쪽 아래 → …)에 상자를 하나씩 더해 간다. 값은 모두 본문에 있는 것이다.
 */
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
type Beat = readonly [use: number, label: string, title: string, subtitle: string, takeaway: string, narration: string, textOnly?: readonly string[]];

const norm = (v: string) => v.replace(/\*\*/g, "").replace(/[\s·・]/g, "").toLowerCase();

function head(tag: string, question: string, items: readonly Item[], beats: readonly Beat[]): Omit<ShortExplainerSpec, "id"> {
  let before = 0;
  return {
    tag,
    question,
    scenes: beats.map(([use, label, title, subtitle, takeaway, narration, textOnly]) => {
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
        highlight: (nodes.length > before ? nodes.slice(before) : nodes.slice(-1)).map((n) => n.id),
      };
      before = use;
      const text = norm(takeaway + narration);
      return { label, title, subtitle, diagram, takeaway, narration, mentions: nodes.slice(use > 2 ? use - 2 : 0).map((n) => n.label).filter((l) => text.includes(norm(l))), ...(textOnly ? { textOnly: [...textOnly] } : {}) };
    }),
  };
}

export const PICTURE: ShortExplainerSpec = { id: "ns-head-picture", ...head("관찰과 비교", "무엇을 덧붙이나?", [
  ["관찰 cat", "표시 1"],
  ["red·dog", "표시 0"],
  ["점수 1", "셋 다 같음"],
  ["두 표", "돌려주기"],
], [
  [3, "붙이기", "관찰 하나에 비교 둘을 붙인다", "4절 · 세 비교", "**관찰 cat**에 **red·dog** 비교가 붙는다", "saw에서 cat으로 가는 관찰 cat 한 건에 red·dog 비교 두 건이 같은 출발점에 붙는다."],
  [4, "방향", "점수가 같아도 요구는 반대다", "4절 · 점수 1", "**점수 1**이 같아도 요구는 갈린다", "세 점수 1이 같아도 관찰에는 올리라, red·dog에는 내리라고 요구한다."],
  [4, "돌려주기", "두 표 모두에 고칠 양을 돌려준다", "4절 · 다음", "**두 표** 모두 바꿔야 원래 학습이다", "비교에서 나온 양은 출발 줄과 도착 줄, 두 표에 돌려줘야 한다. 점수 1만 보고 끝내지 않는다."],
]) };

export const NAMES: ShortExplainerSpec = { id: "ns-head-names", ...head("이름", "어떤 역할의 이름일까?", [
  ["positive", "관찰 쌍"],
  ["negative", "뽑은 비교"],
  ["SGNS", "이진 손실"],
  ["subsampling", "출현 버리기"],
], [
  [3, "짝", "관찰 쌍과 뽑은 비교 쌍", "6절 · 두 종류", "**positive**와 **negative**는 출처가 다르다", "positive는 문장에서 본 관찰 쌍, negative는 따로 뽑은 비교다. SGNS가 이 둘의 손실을 쓴다."],
  [4, "학습", "SGNS는 이진 손실로 두 표를 배운다", "6절 · SGNS", "**SGNS**는 쌍마다 이진 질문을 한다", "SGNS는 관찰과 뽑은 비교의 이진 손실로 두 표를 학습한다. negative라고 언어에서 불가능하다는 뜻은 아니다."],
  [4, "제거", "추첨 비교와 출현 제거는 다르다", "6절 · subsampling", "**subsampling**은 이웃을 만들기 전 일이다", "subsampling은 이웃을 만들기 전에 출현 일부를 버린다. SGNS에 비교를 더하는 추첨과 다르다."],
]) };

export const DUPL: ShortExplainerSpec = { id: "ns-head-dupl", ...head("중복", "같은 단어가 또 나오면?", [
  ["관찰 cat", "표시 1"],
  ["뽑은 cat", "표시 0"],
  ["합친 미분", "2σ−1"],
  ["점수 1", "낮아짐"],
], [
  [3, "충돌", "같은 점수에 반대 라벨이 걸린다", "11절 · 뽑은 cat", "**관찰 cat**과 **뽑은 cat**이 겹친다", "관찰 cat과 뽑은 cat을 둘 다 넣으면 같은 점수에 라벨 1과 0이 한 번씩 걸린다."],
  [4, "내려감", "합친 미분이 양수라 점수가 내려간다", "11절 · s=1", "**합친 미분**은 2σ−1이다", "s=1에서 합친 미분은 약 0.462로 양수라, 내려가는 갱신은 점수를 낮춘다."],
  [4, "정책", "처리 정책마다 분포가 다르다", "11절 · 버리기·재추첨", "**점수 1**의 방향은 처리 정책에 달렸다", "cat을 그대로 두기, 다시 뽑기, 건너뛰기는 서로 다른 분포를 만든다. 점수 1을 반드시 올린다고 할 수 없다."],
]) };

export const PAPER: ShortExplainerSpec = { id: "ns-head-paper", ...head("논문 식", "원문 식과 어떻게 잇나?", [
  ["식 (4)", "기대값 k개"],
  ["이번 7절", "red·dog"],
  ["식 (5)", "단어 제거"],
  ["표 1", "뉴스 자료"],
], [
  [3, "목적식", "기대값 k개를 더한 목적이다", "13절 · 식 (4)", "**식 (4)**의 평균과 **이번 7절**의 추첨은 잇닿는다", "식 (4)는 추첨 분포의 기대값 k개를 더한다. 이번 7절의 red·dog는 그 평균의 한 결과다."],
  [4, "규칙", "제거 규칙과 3/4승은 논문의 선택", "13절 · 식 (5)", "**식 (5)**는 단어 제거 단계의 식이다", "2.3절의 식 (5)와 3/4승은 논문이 고른 방법이지 법칙이 아니다. 이번 7절과 구별한다."],
  [4, "범위", "표 1은 당시 자료의 결과다", "13절 · 보고 범위", "**표 1**은 당시 자료에서 잰 값이다", "표 1은 약 10억 단어 뉴스 자료의 결과다. 최적값 보장으로 넓히지 않는다. 식 (5)도 마찬가지다."],
]) };

export const NOISECODE: ShortExplainerSpec = { id: "ns-head-table", ...head("추첨표", "코드는 표를 어떻게 만드나?", [
  ["빈도", "1,1,1,16,1"],
  ["0.75승", "무게 12"],
  ["1억 칸", "번호 반복"],
  ["400MB", "준비 비용"],
], [
  [3, "채우기", "누적확률 길이만큼 번호를 되풀이한다", "14절 · InitUnigramTable", "**0.75승** 무게로 **1억 칸**을 채운다", "빈도 1,1,1,16,1에 0.75승을 적용해 1억 칸의 정수 표를 만든다. 무게 합은 12다."],
  [4, "비용", "4바이트 int면 표만 400MB", "14절 · 준비", "**1억 칸**은 400,000,000바이트다", "int 4바이트 환경에서 0.75승 무게의 1억 칸 표가 400MB를 쓴다. 조회 한 번의 비용과 구별한다."],
  [4, "오차", "칸 수는 이상적 분수와 조금 다르다", "14절 · 경계", "**400MB** 표의 칸 수는 분수와 조금 다르다", "정수 칸의 경계 비교 때문에 이상적인 1/12, 2/3과 조금 다르다. 0.75승의 비중이며 400MB를 쓴다."],
]) };

export const LIMITS: ShortExplainerSpec = { id: "ns-head-limits", ...head("재현", "같은 실행의 조건은?", [
  ["자료·표", "초기값"],
  ["추첨", "k·q·중복"],
  ["제거", "기준·식"],
  ["난수·스레드", "소비 순서"],
], [
  [3, "기록", "방향, 범위, 추첨을 함께 적는다", "18절 · 재현", "**자료·표**와 **추첨** 설정을 같이 고정한다", "자료·표의 초기값과 추첨의 k·q·중복 정책을 함께 고정해야 같은 실행이다."],
  [4, "순서", "제거와 난수 소비 순서도 기록한다", "18절 · 순서", "**제거** 기준과 **난수·스레드**를 적는다", "제거 기준과 실제 식, 난수·스레드의 소비 순서까지 적어야 한다. 추첨 설정만으로는 부족하다."],
  [4, "평가", "좋은 표현인지는 따로 잰다", "18절 · 평가", "**난수·스레드**가 같아도 품질은 별개다", "이 실행은 뜻과 수치 차이를 확인할 뿐, 품질과 속도는 난수·스레드가 같은 조건에서 따로 잰다."],
]) };

export const REVIEW: ShortExplainerSpec = { id: "ns-head-review", ...head("예측", "결과를 맞힐 수 있나?", [
  ["cat 겹침", "오를까?"],
  ["k=6", "채택 몇 건?"],
  ["red cat", "이웃은?"],
  ["확인", "11·12·16·17절"],
], [
  [3, "문제", "겹침, 채택 수, 남은 이웃을 묻는다", "19절 · 세 문제", "**cat 겹침**, **k=6**, **red cat**을 예측한다", "cat 겹침이면 점수는? k=6에서 채택은 몇 건? red cat만 남으면 이웃은?"],
  [4, "답", "근거 절을 따라 확인한다", "19절 · 확인", "**확인**은 11, 12·17, 16절에서 한다", "먼저 red cat까지 답을 적고 확인하러 11절, 16절, 12절과 17절로 간다."],
  [4, "정리", "비교 횟수를 줄이면 질문도 바뀐다", "19절 · 마무리", "**확인** 뒤에 질문의 변화를 떠올린다", "red cat 예측까지 확인하면, 비교를 줄이는 장치가 학습할 내용도 정한다는 점이 남는다."],
]) };
