import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 절 머리 그림 4개: generation-sources, verifier-filtering, flywheel-loop, paper-scope 절. 나머지 절은 기존 Viz가 절 전체를 보여 절 머리에 둔다. 숫자는 글에 있는 값이다. */
const SLOTS = [
  { x: C[0], y: R[0] },
  { x: C[1], y: R[1] },
  { x: C[0], y: R[2] },
  { x: C[1], y: R[3] },
  { x: C[0], y: R[3] },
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
      return { label, title, subtitle, diagram, takeaway, narration, mentions: nodes.map((n) => n.label).filter((l) => text.includes(norm(l))) };
    }),
  };
}

export const SOURCES_HEAD_SHORT: ShortExplainerSpec = { id: "syn-head-sources", ...head("생성 소스", "누가 만들고 어떻게 늘릴까?", [
  ["seed task", "사람 175개"],
  ["teacher", "더 강한 모델"],
  ["self", "같은 계열"],
  ["Self-Instruct", "네 일 반복"],
  ["Evol-Instruct", "난이도 진화"],
], [
  [2, "출발", "seed task에서 생성이 시작된다", "2절 · seed와 teacher", "**seed task**와 **teacher**가 출발점", "seed task에서 출발한다. teacher는 학습 대상보다 강한 별도 모델이다."],
  [3, "자기", "자기 모델이 늘리는 길도 있다", "2절 · self", "**self**는 같은 계열이 만든다", "self는 학습 대상 자신이나 같은 계열이 데이터를 만드는 경우다."],
  [5, "두 절차", "늘리는 방법도 두 가지다", "2절 · 확장 절차", "**Self-Instruct**와 **Evol-Instruct**", "Self-Instruct는 네 가지 일을 되풀이하며 비슷한 지시를 걸러 늘리고, Evol-Instruct는 지시를 더 어렵게 또는 더 드문 쪽으로 진화시킨다."],
]) };

export const VERIFIER_HEAD_SHORT: ShortExplainerSpec = { id: "syn-head-verifier", ...head("후보 거르기", "어떤 후보를 남길까?", [
  ["후보 N개", "같은 문제"],
  ["채점", "verifier·judge"],
  ["중복 제거", "같은 풀이"],
  ["기준선", "상위만"],
  ["학습 데이터", "여러 개 보존"],
], [
  [2, "채점", "후보를 만들고 하나씩 채점한다", "3절 · best-of-N", "**후보 N개**를 **채점**한다", "같은 문제의 후보 N개를 만들고, 정답 규칙이 있으면 verifier가, 없으면 judge 모델이 채점한다."],
  [3, "중복", "같은 풀이는 하나만 남긴다", "3절 · dedup", "**중복 제거**로 같은 풀이를 뺀다", "채점한 후보에서 중복 제거로 같은 풀이를 하나만 남긴다."],
  [5, "보존", "점수 상위만 남긴다", "3절 · quality thresholding", "**기준선**을 넘은 것이 **학습 데이터**", "기준선으로 점수 상위만 골라 학습 데이터로 보존한다. 답 하나를 고르는 일과 다르다."],
]) };

export const FLYWHEEL_HEAD_SHORT: ShortExplainerSpec = { id: "syn-head-flywheel", ...head("데이터 순환", "실패는 어디로 돌아갈까?", [
  ["seed pool", "다음 출발"],
  ["생성·필터", "후보 확정"],
  ["학습", "SFT·RL"],
  ["trajectory", "실패·성공"],
  ["정지 기준", "증폭 방지"],
], [
  [3, "한 바퀴", "seed에서 학습까지 곧게 간다", "6절 · 순환의 앞부분", "**seed pool**에서 **생성·필터**, **학습**", "seed pool의 문제로 후보를 만들고 거르는 생성·필터를 거쳐 남은 데이터로 학습한다."],
  [4, "되돌림", "학습한 모델의 결과가 다시 seed다", "6절 · feedback data", "**trajectory**가 다음 seed로 돌아간다", "학습한 모델이 낸 실패·성공 trajectory를 모아 다음 라운드의 seed pool로 되돌린다. 여기서 고리가 닫힌다."],
  [5, "정지", "혼자 도는 고리에는 멈춤이 필요하다", "6절 · 빗나가는 경우", "**정지 기준** 없이는 편향이 커진다", "teacher 없이 혼자 도는 고리는 원래 편향을 키울 수 있어 독립적인 정지 기준이 필요하다."],
]) };

export const PAPER_SCOPE_HEAD_SHORT: ShortExplainerSpec = { id: "syn-head-papers", ...head("근거의 범위", "수치는 누가 보고했나?", [
  ["생성 논문", "두 편"],
  ["필터·순환", "네 편"],
  ["자기보고", "저자 수치"],
  ["새 측정", "없음"],
], [
  [2, "갈래", "근거는 두 묶음으로 나뉜다", "7절 · 근거 문서", "**생성 논문**과 **필터·순환** 근거", "생성 논문 두 편은 Self-Instruct와 Evol-Instruct이고, 필터·순환 근거 네 편은 RFT, Codex, NVIDIA 용어집, Arena Learning이다."],
  [3, "보고", "수치의 출처는 저자다", "7절 · 수치 읽기", "**자기보고** 수치로 읽는다", "수치는 저자 자기보고이거나 공식 정의를 옮긴 것이다."],
  [4, "범위", "새로 잰 값은 없다", "7절 · 읽는 법", "**새 측정**을 한 값은 없다", "이 글에서 새 측정을 한 값은 없다."],
]) };
