import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 절 머리 그림 3개: 본문 절 4개 가운데 1절 overview는 h2 바로 아래 DegradationViz가 이미 학습 실패에서 shape 계약까지 이어서 보이므로 그대로 둔다.
 * 2절 skip-connection·3절 architecture·4절 impact는 h2 바로 아래에 절 전체를 보이는 그림이 없어(기존 Viz는 문단 뒤 세부 한 조각) 새로 만들었다.
 * 값은 본문에 있는 것만 쓴다: I+J_F, 같은 stride의 1×1 shortcut, BasicBlock 18C², Bottleneck 2CB+9B², ResNet-18·34/50·101·152,
 * v1 더한 뒤 ReLU·v2 덧셈 뒤 연산 없음, v1.5 stride, zero-init, Transformer residual stream, 같은 비용의 plain baseline.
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

export const SKIP_HEAD_SHORT: ShortExplainerSpec = { id: "res-head-skip", ...head("입력 보존", "입력을 그대로 더하면 순전파와 역전파에는 무엇이 생길까?", [
  ["입력 x", "block 입력"],
  ["shortcut", "parameter 없음"],
  ["합류", "F(x)와 더함"],
  ["I + J_F", "미분의 두 항"],
  ["shape 맞춤", "다르면 1×1"],
], [
  [3, "순전파", "shape가 같으면 입력 x를 parameter 없이 그대로 더한다", "2절 · 기존 표현을 보존하는 길", "**shortcut**이 입력을 **합류**까지 그대로 나른다", "shape가 같은 block에서는 입력 x가 shortcut을 따라 parameter 없이 합류 지점까지 간다. 거기서 residual branch의 출력 F(x)와 더해지므로 기존 representation이 보존된다."],
  [4, "역전파", "y=x+F(x)를 x로 미분하면 I와 J_F가 더해진다", "2절 · gradient의 두 경로", "**합류**에서 미분하면 **I + J_F** 두 항이 나온다", "J_F가 작아도 shortcut의 I 항은 남는다. 그렇다고 gradient가 절대 사라지지 않는 것은 아니어서, 두 항이 상쇄될 수 있고 여러 block의 곱은 initialization·normalization·activation의 영향을 받는다."],
  [5, "shape 계약", "더하려면 두 경로의 spatial·channel shape가 같아야 한다", "2절 · stage가 바뀔 때의 projection", "다르면 **shape 맞춤**으로 shortcut에도 1×1을 둔다", "stage가 바뀌면 residual branch가 stride로 resolution을 줄이므로 shortcut에도 같은 stride의 1×1 convolution을 둔다. 이 shortcut에는 parameter가 생겨 순수 identity path가 아니고 compute와 gradient path도 달라진다."],
]) };

export const ARCHITECTURE_HEAD_SHORT: ShortExplainerSpec = { id: "res-head-arch", ...head("block 구조", "같은 잔차 원리를 어떤 계산 모양으로 구현할까?", [
  ["stage", "block을 쌓음"],
  ["BasicBlock", "3×3 두 개"],
  ["Bottleneck", "1×1·3×3·1×1"],
  ["비용", "18C² 대 2CB+9B²"],
  ["구현 차이", "ReLU·stride 위치"],
], [
  [3, "두 block", "ResNet-18·34는 3×3 두 개, 50·101·152는 1×1·3×3·1×1이다", "3절 · stage마다 쌓는 block", "**stage**마다 **BasicBlock**이나 **Bottleneck**을 쌓아도 x+F(x)는 같다", "stem 뒤에 residual block을 stage별로 쌓고, stage가 바뀔 때 resolution을 줄이며 channel을 늘린다. ResNet-18·34는 BasicBlock이고, ResNet-50·101·152의 Bottleneck은 1×1로 줄였다가 3×3을 하고 1×1로 되돌린다."],
  [4, "비용", "BasicBlock은 18C², Bottleneck은 2CB+9B²이다", "3절 · 내부 width B에 달린 parameter", "**비용**은 B가 C보다 충분히 작을 때만 줄어든다", "C→C인 3×3 두 개는 9C²를 두 번 더해 18C²이고, Bottleneck은 2CB+9B²이다. B=1.5C이면 23.25C²로 BasicBlock보다 비싸므로 1×1이 있다고 항상 싸다고 보지 않고 실제 shape로 계산한다."],
  [5, "구현", "ReLU 위치와 stride 위치는 이름이 아니라 source로 확인한다", "3절 · v1·v2·v1.5·zero-init", "**구현 차이**는 architecture 이름이 아니라 source에서 확인한다", "v1은 더한 뒤 ReLU를 적용하고 v2는 덧셈 뒤에 연산이 없어 두 구현은 checkpoint-compatible하지 않다. Torchvision Bottleneck은 stride를 3×3에 두고, 마지막 normalization scale을 0으로 초기화하면 block이 identity 근처에서 시작한다."],
]) };

export const IMPACT_HEAD_SHORT: ShortExplainerSpec = { id: "res-head-impact", ...head("쓰임과 한계", "잔차 연결은 왜 널리 쓰일까, 그 이유는 하나일까?", [
  ["backbone", "분류·탐지·분할"],
  ["공유 원리", "Transformer"],
  ["여러 관점", "최적화·경로·지형"],
  ["선택 기준", "비용·전처리"],
  ["baseline", "같은 예산 비교"],
], [
  [3, "쓰임", "classification에서 출발한 ResNet은 backbone으로 퍼졌고 이유는 하나가 아니다", "4절 · 널리 쓰이는 자리와 이유", "**backbone**과 **공유 원리**가 있어도 **여러 관점**의 증거는 따로 본다", "ResNet은 ImageNet classification에서 detection·segmentation backbone으로 확장됐고, Transformer와는 residual learning이라는 원리를 공유한다. 최적화·path 전개·loss landscape는 증거 수준이 달라 하나로 단정하지 않는다."],
  [4, "고르기", "backbone은 stage feature와 배포 비용을 함께 보고 고른다", "4절 · top-1만 비교하지 않기", "**선택 기준**에는 head가 필요한 resolution과 latency가 든다", "downstream head가 필요한 resolution, feature pyramid의 stage output, batch size에서의 normalization, latency와 activation memory를 확인한다. pretrained checkpoint는 전처리와 model variant를 함께 가져온다."],
  [5, "비교", "skip connection만으로 generalization이나 robustness가 보장되지는 않는다", "4절 · 새 block을 평가하는 법", "새 block은 **baseline**과 같은 예산에서 비교한다", "width, downsampling 위치, normalization, augmentation과 optimizer가 함께 결과를 만든다. 새 block을 평가할 때는 parameter·FLOPs·activation memory와 training budget을 맞춘 plain 또는 기존 residual baseline을 함께 둔다."],
]) };
