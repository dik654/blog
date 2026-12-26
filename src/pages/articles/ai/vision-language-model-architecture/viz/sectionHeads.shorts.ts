import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 절 머리 그림 2개: 본문 절 5개 가운데 2절 trace(배열 모양 세기)와 3절 projector(차원과 의미 정렬)만
 * h2 바로 아래에 절 전체를 보이는 그림이 없어 새로 만들었다. 1절·4절·5절은 h2 바로 아래에 이미 절 전체를 보이는 장면형 Viz가 있어 그대로 둔다.
 * 같은 길(왼쪽 위 → 오른쪽 위 → 오른쪽 아래 → 왼쪽 아래)에 상자를 하나씩 더하는 틀이다.
 * 값은 모두 본문에 있는 것이다: 224×224×3, patch 14, 256개, 256×1024, 1024×5120, 256×5120(CLIP ViT-L/14와 Vicuna-13B 예).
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


export const TRACE_HEAD_SHORT: ShortExplainerSpec = { id: "vlm-head-trace", ...head("배열 모양", "이미지는 몇 번 모양이 바뀌어 LLM 입력이 될까?", [
  ["이미지", "224×224×3"],
  ["나누기", "14×14씩"],
  ["patch", "256개"],
  ["Z_v", "256×1024"],
  ["visual token", "256×5120"],
  ["LLM 입력", "visual + 질문"],
], [
  [3, "나누기", "224÷14=16이라 patch가 256개다", "2절 · 이미지를 patch로", "**이미지**를 14×14씩 **나누기** 하면 **patch** 256개다", "224×224×3 이미지를 가로세로 14칸씩 나누면 16×16=256개의 patch가 생긴다. 질문은 ‘빨간 컵은 어디에 있나?’이고 아직 픽셀은 LLM에 들어가지 않는다."],
  [4, "encoder", "patch마다 1024개의 수가 붙어 256×1024다", "2절 · vision encoder", "**patch** 256개가 각각 1024차원 **Z_v**가 된다", "vision encoder(CLIP ViT-L/14 예)가 patch 256개를 각각 1024차원 표현으로 바꾸므로 Z_v의 모양은 256×1024다. 위치 256개는 그대로 있다."],
  [5, "projector", "마지막 차원만 1024에서 5120으로 바뀐다", "2절 · projector W", "**Z_v**에 W를 곱하면 **visual token** 256×5120이다", "Projector W가 각 위치의 마지막 차원만 1024에서 LLM hidden 크기인 5120으로 바꾼다. patch 수 256은 그대로여서 visual token의 모양은 256×5120이다."],
  [6, "이어 붙이기", "visual token 뒤에 질문이 붙어 LLM이 읽는다", "2절 · 하나의 sequence", "**visual token** 뒤에 질문을 붙인 **LLM 입력**으로 답을 만든다", "256개 visual token 뒤에 질문의 text token embedding을 이어 붙이면 LLM 입력 하나가 된다. LLM은 이 sequence를 보며 답의 다음 token을 차례로 생성한다."],
]) };

export const PROJECTOR_HEAD_SHORT: ShortExplainerSpec = { id: "vlm-head-projector", ...head("차원과 의미", "차원이 맞으면 의미도 맞은 것일까?", [
  ["Z_v", "256×1024"],
  ["W", "1024×5120"],
  ["visual token", "256×5120"],
  ["의미 정렬", "학습으로 맞춤"],
  ["첫 단계", "W만 학습"],
], [
  [3, "곱하기", "256×1024에 1024×5120을 곱하면 256×5120이다", "3절 · shape 맞추기", "**Z_v**에 같은 **W**를 곱해 **visual token**을 만든다", "모든 patch의 1024개 수에 같은 projection matrix W를 적용한다. (256×1024)(1024×5120)=256×5120이므로 patch 수는 그대로이고 마지막 차원만 바뀐다."],
  [4, "의미", "shape가 맞아도 빨간 컵의 의미가 맞은 것은 아니다", "3절 · 차원과 의미는 다른 일", "맞는 shape가 **의미 정렬**의 증거는 아니다", "행렬 곱으로 shape가 맞았다는 사실은 image의 ‘빨간 컵’ 의미가 text 표현과 맞아졌다는 증거가 아니다. 의미 정렬은 학습으로 따로 익혀야 한다."],
  [5, "학습", "LLaVA의 첫 단계는 W만 학습해 의미를 맞춘다", "3절 · 두 단계 학습", "**첫 단계**는 **W**만 학습해 대응을 익힌다", "LLaVA의 첫 학습 단계는 vision encoder와 LLM을 고정하고 W만 업데이트해 image feature가 갈 language embedding을 맞춘다. 두 번째 instruction tuning 단계는 projector와 LLM을 함께 업데이트한다."],
]) };
