import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * ai/math-numerical-precision-stability의 절 머리 그림 6개. 나머지 절은 기존 그림을 h2 바로 아래에 둔다.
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

export const BOX: ShortExplainerSpec = { id: "np-head-box", ...head("저장의 반복", "한 단계가 하는 일은?", [
  ["현재 값", "입력"],
  ["더하기", "정확한 합"],
  ["자리 고르기", "반올림"],
  ["새 값", "다음 입력"],
], [
  [3, "흐름", "더한 뒤 저장할 자리를 고른다", "2절 · 네 단계", "**자리 고르기** 규칙이 저장값을 정한다", "현재 값에 더하기를 하고 자리 고르기를 거쳐 저장값이 된다. 그렇게 고른 값이 다음 입력이다."],
  [4, "규칙", "가장 가까운 자리, 가운데면 짝수", "2절 · 규칙", "**자리 고르기**는 정해진 규칙이다", "가장 가까운 자리를 고르고 가운데면 짝수 번호를 고른다. 새 값은 입력과 규칙이 같으면 같다."],
  [4, "표시", "화면의 자릿수는 저장값과 다르다", "2절 · 표시", "**새 값**과 화면 표시는 별개다", "자리 고르기에서 잃은 차이는 새 값에 남지 않는다. 화면 소수를 길게 써도 못 되살린다."],
]) };

export const PICTURE: ShortExplainerSpec = { id: "np-head-path", ...head("두 순서", "작은 항 둘을 어떻게 더할까?", [
  ["1", "출발"],
  ["δ", "반 칸"],
  ["δ+δ", "먼저 묶기"],
  ["2δ", "한 칸"],
], [
  [3, "한 번씩", "1에 δ를 더하면 다시 1이다", "4절 · 첫 방식", "**1**에 **δ**는 반 칸이라 1로 돌아온다", "1에 δ를 더한 값은 두 자리 가운데라 1이 된다."],
  [4, "묶기", "작은 항을 먼저 더하면 남는다", "4절 · 둘째 방식", "**δ+δ**를 먼저 만들면 남는다", "δ+δ를 먼저 더하면 2δ라 1+2δ가 자리에 있어 남는다."],
  [4, "차이", "같은 입력, 괄호가 답을 바꾼다", "4절 · 비교", "**δ+δ**와 **2δ**의 차이는 저장 시점이다", "한 번씩 더하면 끝이 1, 먼저 δ+δ를 더하면 2δ가 남아 1+2δ다."],
]) };

export const NAMES: ShortExplainerSpec = { id: "np-head-names", ...head("형식 이름", "FP16의 자리는?", [
  ["FP16", "binary16"],
  ["정규수", "1+소수부"],
  ["f=10", "저장 비트"],
  ["p=11", "정밀도"],
], [
  [3, "이름", "FP16·FP32·BF16은 배치가 다르다", "6절 · 형식", "**FP16**과 BF16은 16bit여도 다르다", "FP16은 binary16, 정규수는 (1+소수부)×2ᴱ다."],
  [4, "숨은 1", "저장 비트 f와 정밀도 p를 구별한다", "6절 · f와 p", "**f=10**이어도 **p=11**이다", "FP16은 f=10이지만 숨은 1까지 세면 p=11이다. 정규수의 선행 1은 저장하지 않는다."],
  [4, "간격", "간격은 구간마다 다르다", "6절 · 자리", "**p=11**과 간격은 같은 값이 아니다", "p=11은 정밀도이고 f=10이 정하는 간격은 구간마다 다르다."],
]) };

export const TRACE: ShortExplainerSpec = { id: "np-head-trace", ...head("두 괄호", "어느 저장에서 갈릴까?", [
  ["q16", "저장·읽기"],
  ["(1+δ)+δ", "두 번 저장"],
  ["1+(δ+δ)", "먼저 더함"],
  ["결과", "1 대 1+2δ"],
], [
  [3, "첫 배치", "1+δ를 두 번 저장한다", "8절 · 첫 괄호", "**q16**을 거치면 **(1+δ)+δ**는 1이다", "q16은 저장 동작이고 (1+δ)+δ는 δ를 두 번 버린다."],
  [4, "둘째 배치", "2δ를 먼저 보존한다", "8절 · 둘째 괄호", "**1+(δ+δ)**는 2δ를 남긴다", "1+(δ+δ)는 작은 항을 먼저 더해 1+2δ가 된다. (1+δ)+δ와 다르다."],
  [4, "결과", "마지막 값이 1과 1+2δ로 갈린다", "8절 · 비교", "**결과**가 달라지는 곳은 저장 시점이다", "1+(δ+δ)와 첫 배치의 결과는 1 대 1+2δ다."],
]) };

export const LIMITS: ShortExplainerSpec = { id: "np-head-limits", ...head("확인 순서", "무엇을 기록할까?", [
  ["입력·shape", "먼저"],
  ["형식·반올림", "위치"],
  ["합산 순서", "병렬"],
  ["기준값", "절대·상대"],
], [
  [3, "기록", "입력, 형식, 반올림 위치를 적는다", "17절 · 재현", "**입력·shape**와 **형식·반올림**을 적는다", "입력·shape를 먼저 적고 저장, 연산, 합산, 출력의 형식·반올림 위치를 적는다."],
  [4, "순서", "병렬 합산 순서도 확인한다", "17절 · 장치", "**합산 순서**가 결과를 바꿀 수 있다", "장치마다 다르면 합산 순서와 합쳐진 연산을 본다. 형식·반올림이 같아도 다를 수 있다."],
  [4, "기준", "오차는 기준값이 있어야 한다", "17절 · 비교", "**기준값** 없이 오차를 말하지 않는다", "더 높은 정밀도의 기준값과 비교한다. 합산 순서를 적고 0 근처는 절대 오차도 본다."],
]) };

export const REVIEW: ShortExplainerSpec = { id: "np-head-review", ...head("예측", "결과를 맞힐 수 있나?", [
  ["4δ", "4번 vs 한 번"],
  ["−1002…", "분모 0?"],
  ["(3,1)+(3,)", "원소 수?"],
  ["확인", "8·12·15절"],
], [
  [3, "문제", "더하는 순서, 최댓값 빼기, 축 맞추기", "18절 · 세 문제", "**4δ**, **−1002…**, **(3,1)+(3,)**", "4δ 더하기, −1002… 입력, (3,1)+(3,)의 결과를 예측한다."],
  [4, "답", "8, 12·13, 15절에서 확인한다", "18절 · 확인", "**확인**은 8, 12·13, 15절에서 한다", "(3,1)+(3,)까지 적고 확인하러 8절, 12·13절, 15절로 간다."],
  [4, "방법", "계산 경로를 먼저 그린다", "18절 · 마무리", "**확인**할 때 저장 위치를 짚는다", "(3,1)+(3,) 문제까지 확인하며 값이 거친 저장 자리를 따라간다."],
]) };
