// 장면 1 learning-modes, 장면 2 stability-plasticity, 장면 3 strategies, 장면 4 adaptation, 장면 5 cadence-freshness
import type { ShortExplainerSpec, ShortNode, ShortZoom } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 글 머리 큰 그림: ai/continual-learning-foundations. 12장 곁가지(더 읽기). 구체물은 task A를 90%까지 익힌 배포 모델이고 값은 본문의 설명용 예다. */
const ZOOM: ShortZoom = { path: ["4권 만들기", "LoRA 맞춤", "계속 배우기"], origin: { x: 222, y: 99 } };

type Box = readonly [id: string, label: string, role: string, col: number, row: number, tone?: string];
type Step = readonly [label: string, title: string, subtitle: string, shown: readonly string[], fresh: readonly string[], takeaway: string, narration: string, mentions: readonly string[]];

/** shown의 상자를 그리고 fresh를 강조한다. 선은 links 가운데 양 끝이 모두 보이는 것만 잇는다. */
function scenes(boxes: readonly Box[], links: readonly (readonly string[])[], steps: readonly Step[], zoom?: ShortZoom) {
  return steps.map(([label, title, subtitle, shown, fresh, takeaway, narration, mentions]) => {
    const nodes: ShortNode[] = boxes
      .filter(([id]) => shown.includes(id))
      .map(([id, name, role, col, row, tone]) => ({ id, label: name, role, x: C[col], y: R[row], tone: (tone ?? (fresh.includes(id) ? "accent" : "base")) as ShortNode["tone"] }));
    const edges = links.filter(([from, to]) => shown.includes(from) && shown.includes(to)).map(([from, to]) => ({ from, to }));
    const pulses = edges.filter((edge) => fresh.includes(edge.to)).slice(0, 1).map((edge) => ({ ...edge, kind: "request" as const }));
    return { label, title, subtitle, diagram: { nodes, edges, pulses, zoom, highlight: fresh }, takeaway, narration, mentions };
  });
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-cl-art",
  tag: "12장 더 읽기",
  question: "새 과제를 배우면서 이전 과제의 정확도를 어떻게 지킬까?",
  scenes: scenes(
    [
      ["m", "배포한 모델", "task A 90%", 0, 0],
      ["mode", "반영 방식", "언제 학습하나", 1, 1],
      ["dil", "지킴과 배움", "서로 당김", 0, 1],
      ["str", "세 전략", "섞기·묶기·나눔", 0, 2],
      ["tta", "입력 적응", "label 없이", 1, 2],
      ["cad", "갱신 주기", "최대 6일치", 1, 3],
    ],
    [["m", "mode"], ["mode", "dil"], ["dil", "str"], ["str", "tta"], ["tta", "cad"]],
    [
      ["방식", "언제 데이터를 반영할지 정한다", "1절 · 학습 방식", ["m", "mode"], ["m", "mode"], "**반영 방식**에 따라 위험이 달라진다", "배포한 모델이 과제 A에서 정확도 90%를 기록했다(가정). 과제 B의 자료가 들어오면 먼저 학습 시점과 반영 방식을 정한다.", ["배포한 모델", "반영 방식"]],
      ["긴장", "새 과제를 익히는 동안 이전 과제의 정확도가 떨어질 수 있다", "2절 · 이전 과제와 새 과제", ["m", "mode", "dil"], ["dil"], "두 과제의 정확도를 함께 재야 **지킴과 배움**의 균형이 보인다", "과제 A의 표본을 다시 보여 주지 않고 B를 학습하자 A의 정확도가 90%에서 55%로 떨어졌다(가정). 새 과제의 점수만 보면 이 변화를 놓친다.", ["지킴과 배움"]],
      ["전략", "섞거나 묶거나 자리를 나눈다", "3절 · 세 갈래", ["m", "mode", "dil", "str"], ["str"], "**세 전략**은 비용을 다른 곳에 낸다", "세 전략은 옛 표본을 섞거나 중요한 값을 묶거나 column을 따로 둔다.", ["세 전략"]],
      ["적응", "재학습 사이에는 일부 값만 손본다", "4절 · test-time", ["m", "mode", "dil", "str", "tta"], ["tta"], "**입력 적응**은 작은 변화에만 통한다", "입력 적응은 label 없이 배치 통계 같은 소수 값을 고친다.", ["입력 적응"]],
      ["주기", "얼마나 자주 배울지 운영에서 정한다", "5절 · cadence", ["m", "mode", "dil", "str", "tta", "cad"], ["cad"], "**갱신 주기**가 길수록 답이 낡는다", "주 단위로만 재학습하면 갱신 주기 탓에 최대 6일치 변화가 빠진 채 서빙된다.", ["갱신 주기"]],
    ],
    ZOOM,
  ),
};
