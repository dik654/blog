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

export const FIXTURE_HEAD: ShortExplainerSpec = { id: "pt-head-fixture", ...head("완성 시각", "집계값은 언제 생길까?", [
  ["집계값", "recent_risk"],
  ["의존 기록", "활력과 검사"],
  ["도착 시각", "09:42·10:20"],
  ["최댓값", "10:20"],
  ["마감 비교", "10:00 초과", "warn"],
], [
  [3, "모으기", "사건이 마감 전인 의존 기록을 모은다", "3절 · lineage", "**의존 기록**마다 도착 시각이 따로 있다", "집계값이 읽은 의존 기록은 활력과 검사다. 도착 시각은 활력이 09:42, 검사가 10:20이다."],
  [4, "최댓값", "가장 늦은 도착이 완성 시각이다", "3절 · 도착 시각", "도착 시각의 **최댓값**은 10:20이다", "참조한 기록이 모두 도착해야 같은 값을 계산할 수 있으므로 완성 시각은 도착 시각의 최댓값 10:20이다."],
  [5, "비교", "10:00 입력에는 그 집계값을 쓸 수 없다", "3절 · 허용 판정", "**마감 비교**에서 10:20은 탈락한다", "마감 비교는 완성 시각이 10:00 이하인지를 본다. 10:20은 넘으므로 두 기록을 모두 요구하는 값은 허용되지 않는다."],
]) };
