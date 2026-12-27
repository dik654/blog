import type { ShortExplainerSpec, ShortNode, ShortZoom } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** ai/image-augmentation-transforms의 절 머리 흐름 그림. 구체물은 글 머리 그림과 같은 자료 한 행이고, 숫자는 해당 절 본문의 값이다. */
type Box = readonly [label: string, role: string];
const SLOTS = [
  { id: "s1", x: C[1], y: R[1] },
  { id: "s2", x: C[0], y: R[1] },
  { id: "s3", x: C[0], y: R[2] },
  { id: "s4", x: C[1], y: R[2] },
  { id: "s5", x: C[1], y: R[3] },
  { id: "s6", x: C[0], y: R[3] },
] as const;

/** 자료 한 행에서 시작해 상자를 하나씩 잇는다. 마지막 상자가 이번 장면의 새 요소다. */
function scene(label: string, title: string, subtitle: string, row: string, boxes: readonly Box[], takeaway: string, narration: string, mentions: readonly string[], zoom?: ShortZoom) {
  const nodes: ShortNode[] = [{ id: "row", label: "자료 한 행", role: row, x: C[0], y: R[0], tone: "base" }];
  boxes.forEach(([l, role], i) => {
    nodes.push({ id: SLOTS[i].id, label: l, role, x: SLOTS[i].x, y: SLOTS[i].y, tone: i === boxes.length - 1 ? "accent" : "base" });
  });
  const edges = boxes.map((_, i) => ({ from: i === 0 ? "row" : SLOTS[i - 1].id, to: SLOTS[i].id }));
  const last = edges[edges.length - 1];
  return {
    label,
    title,
    subtitle,
    diagram: { nodes, edges, pulses: [{ ...last, kind: "request" as const }], zoom, highlight: [last.to] },
    takeaway,
    narration,
    mentions,
  };
}

export const IMG_PHOTO: ShortExplainerSpec = {
  id: "imgaug-photo",
  tag: "3절 색 범위",
  question: "색은 얼마나 바꾸나?",
  scenes: [
    scene("실제 범위", "camera에서 실제로 생기는 범위를 잰다", "낮과 밤·노출", "사진 한 장", [["실제 변화", "노출·압축"]], "**실제 변화**의 범위부터 잰다", "자료 한 행의 사진은 낮과 밤, exposure, white balance, 압축 noise 같은 실제 변화의 범위만 흔든다.", ["실제 변화"]),
    scene("색이 정답", "색이 정답이면 그 축은 흔들지 않는다", "신호등·병변 색", "사진 한 장", [["실제 변화", "노출·압축"], ["색이 정답", "강하게 금지"]], "**색이 정답**인 축은 조심한다", "자료 한 행이 신호등 상태나 병변 색을 맞히는 사진이라면 색이 정답이어서 그 축은 강하게 바꾸지 않는다.", ["색이 정답"]),
    scene("작은 물체", "지우기도 작은 물체를 덮을 수 있다", "random erasing", "사진 한 장", [["실제 변화", "노출·압축"], ["색이 정답", "강하게 금지"], ["크기별 확인", "작은 물체"]], "**크기별 확인**으로 가려짐을 본다", "자료 한 행에서 random erasing은 작은 물체를 통째로 가릴 수 있으므로 object-size slice를 크기별 확인 대상으로 둔다.", ["크기별 확인"]),
  ],
};

export const IMG_NORM: ShortExplainerSpec = {
  id: "imgaug-norm",
  tag: "4절 정규화",
  question: "첫 layer는 무엇을 받나?",
  scenes: [
    scene("색 먼저", "색 변화는 raw pixel에서 끝난다", "photometry 뒤", "channel 값", [["색 변화 끝", "raw pixel"]], "**색 변화 끝**에서 정규화가 시작된다", "자료 한 행의 channel 값은 무작위 색 변화가 raw pixel 단위에서 끝난 뒤에야 다음 계산으로 간다. 색 변화 끝이 출발점이다.", ["색 변화 끝"]),
    scene("중심", "channel 중심을 빼서 기준을 옮긴다", "x − μ", "channel 값", [["색 변화 끝", "raw pixel"], ["중심 빼기", "x − μ"]], "**중심 빼기**로 원점을 맞춘다", "자료 한 행의 channel 값에서 μ를 빼는 중심 빼기는 weight가 기대하는 원점으로 옮기는 계산이다.", ["중심 빼기"]),
    scene("scale", "남은 차이를 고정 scale로 나눈다", "d ÷ σ", "channel 값", [["색 변화 끝", "raw pixel"], ["중심 빼기", "x − μ"], ["scale 나눔", "÷ σ"]], "**scale 나눔**으로 단위를 맞춘다", "자료 한 행의 차이를 σ로 나누는 scale 나눔까지 마치면 모델이 받는 좌표가 된다. x·μ·σ는 같은 단위를 쓴다.", ["scale 나눔"]),
    scene("세 곳", "학습·검증·서빙이 같은 값을 쓴다", "revision 고정", "channel 값", [["색 변화 끝", "raw pixel"], ["중심 빼기", "x − μ"], ["scale 나눔", "÷ σ"], ["세 곳 동일", "학습~서빙"]], "**세 곳 동일**해야 같은 입력이다", "자료 한 행은 training·validation·serving 세 곳 동일한 normalization revision을 거쳐야 같은 좌표를 받는다.", ["세 곳 동일"]),
  ],
};
