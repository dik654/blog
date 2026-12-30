import type { ShortExplainerSpec, ShortNode, ShortScene } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";
import { withBranches } from "./chapter-branches.ts";

/**
 * 장 흐름(4권 7부 28장). 7부 그림의 28장 칸 확대다: zoom.origin이 그 상자 가운데(222, 25)다.
 * 본문 대응: quantization → ptq-calibration → weight-only-quantization → block-scaled-fp4-formats → quantized-model-deployment → pruning → knowledge-distillation → compression-pipeline.
 * 장면은 도입 1(target null) + 글 8 = 9장면. 글 8편이 격자 여덟 칸을 다 쓰므로 주인공 ‘가중치’는 상자 대신 첫 줄 아래 글씨(mark)와 분홍 원 점으로 둔다.
 * 글마다 계산용 예시가 다르며 그 값은 각 글의 가정과 산수다. 장비에서 잰 값이 아니다.
 */
const ZOOM = { path: ["4권 만들기", "줄이고 짜기", "모델 경량화"], origin: { x: 222, y: 25 } } as const;
const SLOTS = [
  { id: "a1", label: "양자화 기초", role: "눈금과 code", x: C[0], y: R[0] },
  { id: "a2", label: "눈금 보정", role: "scale 고르기", x: C[1], y: R[0] },
  { id: "a3", label: "가중치 양자화", role: "활성값은 유지", x: C[1], y: R[1] },
  { id: "a4", label: "4비트 블록", role: "배율 나눠 씀", x: C[0], y: R[1] },
  { id: "a5", label: "배포 메모리", role: "실제 바이트", x: C[0], y: R[2] },
  { id: "a6", label: "가지치기", role: "연결 지우기", x: C[1], y: R[2] },
  { id: "a7", label: "지식 증류", role: "작은 모델", x: C[1], y: R[3] },
  { id: "a8", label: "함께 비교", role: "같은 조건", x: C[0], y: R[3] },
] as const;

/** active번째 글 칸을 켠다(-1은 도입). note는 지금 가중치가 어떤 모습인지 적는 글씨다. */
function focus(active: number, note: string) {
  const nodes = SLOTS.map((slot, i): ShortNode => ({
    ...slot,
    tone: i === active ? "accent" : i < active ? "base" : "muted",
  }));
  // 가지치기와 증류는 독립적으로도 쓸 수 있다. 마지막에는 단일·결합 후보를 함께 비교한다.
  const edges = active >= 5
    ? []
    : SLOTS.slice(1, active + 1).map((slot, i) => ({ from: SLOTS[i].id, to: slot.id }));
  const last = edges[edges.length - 1];
  return {
    nodes,
    edges,
    pulses: last ? [{ ...last, kind: "request" as const }] : [],
    marks: [{ x: 144, y: 62, text: note, anchor: "middle" as const }],
    zoom: ZOOM,
    highlight: active < 0 ? [] : [SLOTS[active].id],
  };
}

export const COMPRESSION_FLOW_SHORT: ShortExplainerSpec = {
  id: "flow-compression",
  tag: "28장 경량화",
  question: "모델을 어떻게 줄이나?",
  scenes: ([
    {
      label: "가중치",
      title: "숫자 하나를 덜 쓰고 담는 길은 여럿이다",
      subtitle: "여덟 편이 다루는 것",
      diagram: focus(-1, "가중치 0.7"),
      takeaway: "**가중치 0.7**이 여러 방식으로 작아진다",
      narration: "예로 가중치 0.7 하나를 잡는다. 여덟 편은 비트를 줄이고, 연결을 지우고, 작은 모델에 옮겨 가르치는 길을 차례로 본다.",
      mentions: ["가중치 0.7"],
    },
    {
      label: "28.1",
      title: "0.7을 눈금 0.5에 맞추면 0.2가 남는다",
      subtitle: "28.1 · scale 0.5 예시",
      diagram: focus(0, "0.7 → 0.5"),
      takeaway: "**양자화 기초**는 나누고 반올림하고 자른다",
      narration: "양자화 기초의 예에서 scale이 0.5이면 0.7은 code 1이 되고 0.5로 복원된다. 저장량은 줄지만 0.2의 오차가 생긴다.",
      mentions: ["양자화 기초"],
    },
    {
      label: "28.2",
      title: "눈금 간격은 몇 개가 함께 쓰느냐로 갈린다",
      subtitle: "28.2 · 4,096개 예시",
      diagram: focus(1, "128개가 공유"),
      takeaway: "**눈금 보정**은 대표 입력으로 범위를 잰다",
      narration: "눈금 보정에서는 학습을 다시 하지 않고 대표 입력으로 scale을 정한다. 4,096개를 128개씩 묶으면 scale은 32개가 된다.",
      mentions: ["눈금 보정"],
    },
    {
      label: "28.3",
      title: "가중치 오차가 층의 출력을 얼마나 바꾸는지 본다",
      subtitle: "28.3 · GPTQ와 AWQ",
      diagram: focus(2, "출력 차이 작게"),
      takeaway: "**가중치 양자화**는 출력으로 평가한다",
      narration: "가중치 양자화는 가중치만 낮은 비트로 담고 활성값은 높은 정밀도로 둔다. 자주 크게 쓰이는 입력 쪽 오차를 더 조심한다.",
      mentions: ["가중치 양자화"],
    },
    {
      label: "28.4",
      title: "이웃한 값끼리 배율 하나를 나눠 쓴다",
      subtitle: "28.4 · 값당 4비트",
      diagram: focus(3, "4비트 + 배율"),
      takeaway: "**4비트 블록**은 배율까지 비트로 센다",
      narration: "4비트 블록에서는 값마다 4비트를 쓰고 블록이 배율을 함께 갖는다. 배율 몫을 더하면 값당 4.25비트나 4.5비트다.",
      mentions: ["4비트 블록"],
    },
    {
      label: "28.5",
      title: "파일이 줄어도 실행 메모리는 다 더해 봐야 한다",
      subtitle: "28.5 · 27B 산수",
      diagram: focus(4, "54GB → 27GB"),
      takeaway: "**배포 메모리**에는 요청 상태도 들어간다",
      narration: "배포 메모리를 세면 27B 가중치는 16비트로 약 54GB, 8비트로 약 27GB다. 여기에 KV와 작업 공간을 더해야 한다.",
      mentions: ["배포 메모리"],
    },
    {
      label: "28.6",
      title: "줄이는 대신 아예 지우는 길도 있다",
      subtitle: "28.6 · 10개 중 4개",
      diagram: focus(5, "10개 중 4개"),
      takeaway: "**가지치기**의 0은 계산을 저절로 빼지 않는다",
      narration: "가지치기는 남길 자리를 0과 1의 mask로 적는다. 10개 중 4개를 남겨도 dense kernel로 돌리면 계산 모양은 그대로다.",
      mentions: ["가지치기"],
    },
    {
      label: "28.7",
      title: "큰 모델의 판단을 작은 모델이 배운다",
      subtitle: "28.7 · 온도 T",
      diagram: focus(6, "큰 모델의 답"),
      takeaway: "**지식 증류**는 작은 모델 단독으로 평가한다",
      narration: "지식 증류는 teacher의 출력 분포를 student의 목표로 삼는다. 온도를 올리면 작게 묻혀 있던 class 관계가 드러난다.",
      mentions: ["지식 증류"],
    },
    {
      label: "28.8",
      title: "여러 방법은 같은 조건에서 함께 잰다",
      subtitle: "28.8 · 배포 기준 먼저",
      diagram: focus(7, "단일·결합"),
      takeaway: "**함께 비교**해야 겹친 효과가 보인다",
      narration: "함께 비교할 때는 배포 기준을 먼저 정하고 baseline, 단일 방법, 결합 후보를 같은 workload에 올린다. 순서를 바꾸면 결과도 달라질 수 있다.",
      mentions: ["함께 비교"],
    },
  ] satisfies ShortScene[]).map(withBranches("compression")),
};
