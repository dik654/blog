import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 절 머리 그림 1개: 1절 reverse-sde. 2절 probability-flow, 3절 flow-matching, 4절 solver-budget은 h2 바로 아래에 이미 절 전체를 보이는 장면형 Viz가 있어 새로 만들지 않았다.
 * 같은 길(왼쪽 위 → 오른쪽 위 → 오른쪽 아래 → 왼쪽 아래)에 상자를 하나씩 더해 가는 틀이고 장면은 3개다.
 * 값은 모두 본문에 있는 것이다: f=0, g=1, score=−2에서 역방향 drift 계수 f−g²·score = +2, 점수 보정 −g²·score.
 */
const SLOTS = [
  { x: C[0], y: R[0] },
  { x: C[1], y: R[0] },
  { x: C[1], y: R[1] },
  { x: C[0], y: R[1] },
  { x: C[0], y: R[2] },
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

export const REVERSE_SDE_HEAD_SHORT: ShortExplainerSpec = { id: "diffcont-head-sde", ...head("역방향 SDE", "시간을 거꾸로 돌리면 무엇이 더 필요할까?", [
  ["SDE", "drift와 브라운"],
  ["정방향 확산", "밀도가 퍼짐"],
  ["거꾸로 모으기", "밀도 방향 필요"],
  ["점수 보정", "−g²·score"],
  ["역방향 drift", "f=0,g=1은 +2"],
], [
  [3, "SDE식", "SDE는 평균 방향과 매 순간의 무작위 증분을 함께 적는다", "00절 · 변화 법칙", "**SDE**의 정방향 확산을 **거꾸로 모으기**가 이 절의 문제다", "SDE는 상태를 움직이는 평균 방향인 drift와, 매 순간 새로 들어오는 브라운 운동의 무작위 증분을 한 식에 적은 변화 법칙이다. 정방향 확산은 이 식으로 확률 질량을 넓게 퍼뜨리고, 거꾸로 모으기에는 밀도가 높은 쪽이 어디인지 알려 주는 방향이 필요하다."],
  [4, "점수 보정", "퍼진 질량을 모으려면 밀도가 높은 쪽을 가리키는 방향이 필요하다", "00절 · 점수로 고친 drift", "거꾸로 모으려면 **점수 보정** −g²·score가 필요하다", "거꾸로 모으기에 필요한 방향은 점수가 준다. 정방향 drift에서 g²을 곱한 점수를 빼는 점수 보정이 그 역할을 하고, 점수를 0으로 두면 퍼진 질량을 모을 정보가 없다."],
  [5, "작은 예", "f=0, g=1, score=−2이면 계수는 +2이고 평균 이동은 음의 방향이다", "00절 · 작은 예", "**역방향 drift**의 계수 f−g²·score가 +2다", "f=0, g=1, score=−2이면 역방향 drift 계수 f−g²·score는 +2다. 음의 시간 간격을 곱하므로 평균 이동은 점수가 가리키는 −x 방향이다. 무작위 증분을 더한 실제 이동 방향은 달라질 수 있다. 참 점수와 연속 적분을 가정한 이론이라 신경망 점수와 유한한 step에서는 정확한 표본 보장이 사라진다."],
]) };
