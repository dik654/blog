import type { ShortExplainerSpec, ShortNode } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";

/**
 * 부 층(1권 5부 늘리고 바꾸기) 흐름. 권 층 5부 칸(C1·R2)의 확대다: zoom.origin이 그 상자 가운데(222, 173)이고 경로가 "1권 이론 › 넓히기"이다.
 * 본문 대응: 책 목차 원장 5부의 여섯 장(constrained-output → long-context → mixture-of-experts → efficiency-and-thinking → small-models → model-architectures)과 장 요약.
 * 15장(long-context)은 두 글(linear-attention-and-state-space-models, sparse-windowed-attention-patterns)의 첫 부분을 읽었다.
 * 나머지 다섯 장은 글을 읽지 않고 부 제목과 장 제목·요약에서만 근거를 얻었으므로 칸의 말을 그 범위 안에서 짧게 쓰고 숫자를 쓰지 않았다.
 * 무대 틀: 주인공 ‘요청 하나’는 첫 칸(C0·R0)의 분홍 원 점이다. 장 상자 여섯을 시계 방향 한 길로 처음부터 모두 놓고(14장 C1·R0 → 15장 C1·R1 → 16장 C0·R1 → 17장 C0·R2 → 18장 C1·R2 → 19장 C1·R3), 켜진 칸만 accent로 둔다.
 * 장면은 도입 1 + 장 6 = 7개로 한도 9 안이다.
 */
const ZOOM = { path: ["1권 이론", "넓히기"], origin: { x: 222, y: 173 } } as const;

const SLOTS = [
  { id: "req", label: "요청 하나", x: C[0], y: R[0] },
  { id: "c14", label: "출력 형식", x: C[1], y: R[0] },
  { id: "c15", label: "긴 문맥", x: C[1], y: R[1] },
  { id: "c16", label: "전문가 분할", x: C[0], y: R[1] },
  { id: "c17", label: "생각 비용", x: C[0], y: R[2] },
  { id: "c18", label: "작은 모델", x: C[1], y: R[2] },
  { id: "c19", label: "모델 구조", x: C[1], y: R[3] },
] as const;

const ROLES = ["형식을 강제", "긴 기록 감당", "일부만 계산", "생각 토큰 값", "크기 예산", "부품 조합"];

/** index번째 장 칸을 켠다(0이면 도입). 켜진 칸의 role은 activeRole로 바꿀 수 있다. */
function scene(index: number, reqRole: string, activeRole?: string) {
  const nodes = SLOTS.map((slot, i): ShortNode => {
    if (i === 0) return { ...slot, role: reqRole, tone: index === 0 ? "accent" : "base" };
    return { ...slot, role: i === index && activeRole ? activeRole : ROLES[i - 1], tone: i === index ? "accent" : "muted" };
  });
  const edges = SLOTS.slice(1, index + 1).map((slot, i) => ({ from: SLOTS[i].id, to: slot.id }));
  const last = edges[edges.length - 1];
  return { nodes, edges, pulses: last ? [{ ...last, kind: "request" as const }] : [], zoom: ZOOM, highlight: [SLOTS[index].id] };
}

export const THEORY_EXTEND_FLOW_SHORT: ShortExplainerSpec = {
  id: "flow-theory-extend",
  tag: "5부 확장",
  question: "기본 구조로 안 되면 어떻게 할까?",
  scenes: [
    {
      label: "요청 하나",
      title: "요청 하나가 기본 구조를 고쳐 쓰는 여섯 장을 차례로 지나간다",
      subtitle: "부의 흐름: 출력 형식에서 모델 구조까지",
      diagram: scene(0, "한 건"),
      takeaway: "**요청 하나**가 기본 구조를 고쳐 쓰는 여섯 장을 지난다",
      narration: "5부는 출력 형식, 긴 문맥, 전문가 분할처럼 기본 구조를 고쳐 쓰는 방법을 다룬다. 요청 하나를 놓고 구조를 어디서 어떻게 바꾸는지 여섯 장을 따라간다.",
      mentions: ["요청 하나", "긴 문맥"],
    },
    {
      label: "14장",
      title: "문법으로 허용 토큰을 걸러 JSON 같은 형식을 지키게 한다",
      subtitle: "다음 층에서 확대: 14장의 본문 절 세 개",
      diagram: scene(1, "형식 요청"),
      takeaway: "**출력 형식**은 문법으로 허용 토큰을 걸러 지킨다",
      narration: "14장은 문법으로 다음에 올 수 있는 토큰만 남겨 모델이 JSON 같은 형식을 어기지 못하게 하는 방법이다. 본문은 문법, 토크나이저와 마스크, 서빙 세 글이다.",
      mentions: ["출력 형식"],
    },
    {
      label: "15장",
      title: "기록이 길이에 비례해 늘지 않게 어텐션을 바꾼다",
      subtitle: "다음 층에서 확대: 15장의 본문 절 두 개",
      diagram: scene(2, "긴 문맥", "압축·범위 제한"),
      takeaway: "**긴 문맥**은 기록을 압축하거나 볼 범위를 제한한다",
      narration: "15장은 문맥이 길어져도 어텐션의 기록이 같이 불어나지 않게 하는 방법이다. 첫 글은 기록을 고정 크기 state로 눌러 담는 선형 어텐션과 SSM이고, 둘째 글은 볼 토큰을 창과 희소 패턴으로 미리 줄이는 방법이다.",
      mentions: ["긴 문맥"],
    },
    {
      label: "16장",
      title: "토큰마다 일부 전문가만 계산해 크기와 비용을 분리한다",
      subtitle: "다음 층에서 확대: 16장의 본문 절 하나",
      diagram: scene(3, "전문가 선택"),
      takeaway: "**전문가 분할**은 모델 크기와 계산 비용을 분리한다",
      narration: "16장은 모델을 여러 전문가로 나누고 토큰마다 일부만 계산하게 하는 구조다. 이렇게 하면 모델의 크기와 한 토큰의 계산 비용을 따로 키울 수 있다. 본문은 Mixture-of-Experts 한 글이다.",
      mentions: ["전문가 분할", "일부"],
    },
    {
      label: "17장",
      title: "생각 토큰과 노력 설정이 비용과 지연에 주는 영향을 센다",
      subtitle: "다음 층에서 확대: 17장의 본문 절 세 개",
      diagram: scene(4, "생각 더 씀"),
      takeaway: "**생각 비용**은 풀린 과제 하나당 값으로 센다",
      narration: "17장은 답하기 전에 쓰는 생각 토큰과 노력 설정이 비용과 지연에 미치는 영향을 다룬다. 이득이 나오는 곳을 짚은 뒤, 풀린 과제 하나당 값으로 작은 모델과 큰 모델을 견준다.",
      mentions: ["생각 비용"],
    },
    {
      label: "18장",
      title: "단어표·깊이·폭·맥락 저장량으로 작은 모델의 예산을 계산한다",
      subtitle: "다음 층에서 확대: 18장의 본문 절 하나",
      diagram: scene(5, "작은 모델로"),
      takeaway: "**작은 모델**은 무엇을 줄였는지로 예산을 센다",
      narration: "18장은 수억에서 수십억 파라미터 모델이 단어표, 깊이, 폭, 맥락 저장량에서 무엇을 줄여 만들어지는지 예산으로 계산한다. 본문은 작은 언어 모델 설계 한 글이다.",
      mentions: ["작은 모델", "예산"],
    },
    {
      label: "19장",
      title: "앞 장의 부품이 실제 모델에서 어떻게 조합되는지 읽는다",
      subtitle: "다음 층에서 확대: 19장의 본문 절 두 개",
      diagram: scene(6, "구조 읽기"),
      takeaway: "**모델 구조**는 앞 장의 부품을 한 모델에 조합한다",
      narration: "19장은 앞 장들의 부품이 실제 모델에서 어떻게 함께 쓰이는지 읽는다. 본문은 Kimi K3와 Motif 3의 구조 두 글이다.",
      mentions: ["모델 구조", "부품"],
    },
  ],
};
