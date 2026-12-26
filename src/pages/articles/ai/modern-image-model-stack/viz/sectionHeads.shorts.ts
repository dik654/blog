import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 절 머리 그림 1개: 3절 training-stack. 1절(system-map), 2절(component-contract), 4절(world-model-boundary)은
 * h2 바로 아래에 절 전체를 보이는 장면형 Viz가 있어 새로 만들지 않았다.
 * 같은 길(왼쪽 위 → 오른쪽 위 → 오른쪽 아래 → 왼쪽 아래)에 상자를 하나씩 더해 가는 틀이고 장면은 3개다.
 * 본문 대응: #training-stack. 숫자는 해상도 단계 256→512→1024뿐이며 모두 본문의 값이다.
 */
const SLOTS = [
  { x: C[0], y: R[0] },
  { x: C[1], y: R[0] },
  { x: C[1], y: R[1] },
  { x: C[0], y: R[1] },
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

export const TRAINING_STACK_HEAD_SHORT: ShortExplainerSpec = { id: "img-head-train", ...head("학습 단계", "같은 복원기 구조인데 출력 분포는 무엇이 정할까?", [
  ["학습 데이터", "caption 포함"],
  ["사전학습", "넓은 분포"],
  ["해상도 단계", "256→512→1024"],
  ["후속 학습", "SFT·선호·RL"],
], [
  [3, "데이터와 해상도", "학습 데이터와 해상도 단계가 같은 구조에 다른 연결을 새긴다", "3절 · 같은 block, 다른 데이터", "**학습 데이터**와 해상도가 다르면 같은 구조도 다른 연결을 배운다", "같은 DiT block을 써도 학습 데이터와 caption이 다르면 prompt와 시각 특징의 연결이 달라진다. 넓은 사전학습 분포는 world knowledge와 long-tail style을 만들고, 고해상도 단계는 256에서 512, 1024로 올라가며 detail을 더 학습한다."],
  [4, "후속 학습", "선별 SFT와 선호 최적화와 RL이 기본 미감을 바꾼다", "3절 · 구조는 그릇이다", "**후속 학습**이 자주 나오는 artifact와 기본 미감을 바꾼다", "해상도 단계 뒤의 선별 SFT와 선호 최적화와 RL은 자주 나오는 artifact와 기본 미감을 바꾼다. architecture는 이런 신호를 담는 그릇일 뿐이고, 그것만으로 출력 분포가 정해지지는 않는다."],
  [4, "필수는 아니다", "이 구성은 Krea 2가 고른 것이고 필수 부품 목록이 아니다", "3절 · 한 연구팀의 선택", "**후속 학습**까지의 구성은 한 연구팀의 선택이지 일반 법칙이 아니다", "이 순서는 Krea 2 보고서가 고른 구성이고 현대 이미지 모델의 필수 부품 목록은 아니다. 결과와 선택 이유는 Krea의 자기보고이며 다른 data budget에 그대로 옮겨지는 법칙으로 읽지 않는다."],
]) };
