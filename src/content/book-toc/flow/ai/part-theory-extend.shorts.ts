import type { ShortExplainerSpec, ShortNode } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";

/**
 * 부 층(1권 5부 늘리고 바꾸기) 흐름. 권 층 5부 칸(C1·R2)의 확대다: zoom.origin이 그 상자 가운데(222, 173)이고 경로가 "1권 이론 › 늘리고 바꾸기"이다.
 * 본문 대응: 책 목차 원장 5부의 여섯 장(constrained-output → long-context → mixture-of-experts → efficiency-and-thinking → small-models → model-architectures)과 장 요약.
 * 15장(long-context)은 두 글(linear-attention-and-state-space-models, sparse-windowed-attention-patterns)의 첫 부분을 읽었다.
 * 나머지 다섯 장은 글을 읽지 않고 부 제목과 장 제목·요약에서만 근거를 얻었으므로 칸의 말을 그 범위 안에서 짧게 쓰고 숫자를 쓰지 않았다.
 * 무대 틀: 주인공 ‘요청 하나’는 첫 칸(C0·R0)의 분홍 원 점이다. 장 상자 여섯을 시계 방향 한 길로 처음부터 모두 놓고(14장 C1·R0 → 15장 C1·R1 → 16장 C0·R1 → 17장 C0·R2 → 18장 C1·R2 → 19장 C1·R3), 켜진 칸만 accent로 둔다.
 * 장면은 도입 1 + 장 6 = 7개로 한도 9 안이다.
 */
const ZOOM = { path: ["1권 이론", "늘리고 바꾸기"], origin: { x: 222, y: 173 } } as const;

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
  // 여섯 장은 한 요청의 연속 처리 단계가 아니다. 아래쪽 칸까지 직선을 그리면 다른 칸을 지난다.
  const edges = index > 0 && index <= 3 ? [{ from: "req", to: SLOTS[index].id }] : [];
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
      title: "출력 형식과 문맥 길이, 비용에 따라 필요한 방법이 달라진다",
      subtitle: "출력 조건부터 실제 모델의 부품 조합까지",
      diagram: scene(0, "한 건"),
      takeaway: "**요청 하나**를 처리할 때 무엇이 문제인지 먼저 가린다",
      narration: "요청 하나가 정해진 형식을 지켜야 할 때와 긴 문맥을 읽어야 할 때는 필요한 방법이 다르다. 토큰마다 계산할 전문가를 고르는 일, 생각에 쓸 비용을 따지는 일, 모델의 크기와 구조를 정하는 일도 각각의 예로 살펴본다.",
      mentions: ["요청 하나", "긴 문맥"],
    },
    {
      label: "14장",
      title: "문법으로 허용 토큰을 걸러 JSON 같은 형식을 지키게 한다",
      subtitle: "14장 · 문법과 토큰 마스크, 요청별 검사",
      diagram: scene(1, "JSON 배열"),
      takeaway: "**출력 형식**은 문법으로 허용 토큰을 걸러 지킨다",
      narration: "JSON 배열을 쓰는 중이라면 문법에 맞는 다음 토큰만 후보로 남긴다. 출력 형식을 지키려면 서버도 요청마다 문법을 어디까지 읽었는지 따로 기억해야 한다.",
      mentions: ["출력 형식"],
    },
    {
      label: "15장",
      title: "기록을 압축하거나 읽을 위치를 줄인다",
      subtitle: "15장 · 고정 크기의 상태와 일부 위치만 보는 어텐션",
      diagram: scene(2, "길어진 기록", "압축·범위 제한"),
      takeaway: "**긴 문맥**은 기록을 압축하거나 볼 범위를 제한한다",
      narration: "긴 문맥을 다루는 첫 방법은 선형 어텐션이나 SSM으로 이전 기록을 고정 크기의 상태에 담는 것이다. 다른 방법은 기록을 그대로 두되 최근 토큰이나 미리 정한 위치만 골라 읽는 것이다.",
      mentions: ["긴 문맥"],
    },
    {
      label: "16장",
      title: "토큰마다 일부 전문가만 계산해 크기와 비용을 분리한다",
      subtitle: "16장 · Mixture-of-Experts가 고르는 전문가",
      diagram: scene(3, "FFN 앞의 토큰"),
      takeaway: "**전문가 분할**은 모델 크기와 계산 비용을 분리한다",
      narration: "전문가 분할은 모델 안에 여러 전문가를 두고 토큰마다 일부만 골라 계산한다. 전체 모델을 키워도 토큰 하나를 처리하는 계산량이 같은 비율로 늘지는 않는다.",
      mentions: ["전문가 분할", "일부"],
    },
    {
      label: "17장",
      title: "생각 토큰과 노력 설정이 비용과 지연에 주는 영향을 센다",
      subtitle: "17장 · 모델 효율과 생각 토큰, 풀어낸 과제당 비용",
      diagram: scene(4, "과제 한 건"),
      takeaway: "**생각 비용**은 풀린 과제 하나당 값으로 센다",
      narration: "17장은 답하기 전에 쓰는 생각 토큰과 노력 설정이 비용과 지연에 미치는 영향을 다룬다. 이득이 나오는 곳을 짚은 뒤, 풀린 과제 하나당 값으로 작은 모델과 큰 모델을 견준다.",
      mentions: ["생각 비용"],
    },
    {
      label: "18장",
      title: "단어표·깊이·폭·맥락 저장량으로 작은 모델의 예산을 계산한다",
      subtitle: "18장 · 작은 언어 모델의 설계 예산",
      diagram: scene(5, "크기 한도"),
      takeaway: "**작은 모델**은 무엇을 줄였는지로 예산을 센다",
      narration: "수억에서 수십억 개의 매개변수를 가진 작은 모델을 설계한다. 예산에 맞추려면 단어표, 깊이와 폭, 문맥을 저장할 공간을 각각 얼마나 줄일지 계산한다.",
      mentions: ["작은 모델", "예산"],
    },
    {
      label: "19장",
      title: "앞 장의 부품이 실제 모델에서 어떻게 조합되는지 읽는다",
      subtitle: "19장 · Kimi K3와 Motif 3의 구조",
      diagram: scene(6, "모델별 토큰 처리"),
      takeaway: "**모델 구조**는 앞 장의 부품을 한 모델에 조합한다",
      narration: "두 모델 구조를 따로 살펴본다. Kimi K3와 Motif 3에서 토큰 하나를 처리할 때 과거 토큰, 이전 층, 전문가 사이에 어떤 정보가 오가는지 따라가며 각 부품의 역할을 확인한다.",
      mentions: ["모델 구조", "부품"],
    },
  ],
};
