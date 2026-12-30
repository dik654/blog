import type { ShortExplainerSpec, ShortNode } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";

/**
 * 장 흐름(4권 1부 7장). 1부 그림의 7장 칸 확대다: zoom.origin이 그 상자 가운데(66, 247)다.
 * 본문 대응: learning-curve-tracking → model-artifact-registry → reproducible-ml-execution. 장면은 도입 1(target null) + 글 3.
 * 주인공 ‘자료 한 행’은 분홍 원 점. 글마다 계산용 예시가 다르며 그 값은 각 글의 가정이다.
 */
const ZOOM = { path: ["4권 만들기", "자료에서 모델", "등록·재현"], origin: { x: 66, y: 247 } } as const;
const SLOTS = [
  { id: "row", label: "자료 한 행", role: "평가에 쓴 행", x: C[0], y: R[0] },
  { id: "a1", label: "곡선 비교", role: "같은 양에서", x: C[1], y: R[0] },
  { id: "a2", label: "모델 등록", role: "버전을 고정", x: C[1], y: R[1] },
  { id: "a3", label: "다시 실행", role: "빈 환경 검증", x: C[0], y: R[1] },
] as const;

/** active번째 칸을 켠다(0은 출발점). 지나온 칸은 base, 남은 칸은 muted이고 선은 켜진 칸까지만 잇는다. roles는 이 장면에서 바뀌는 칸의 말이다. */
function focus(active: number, roles: Partial<Record<number, string>> = {}) {
  const nodes = SLOTS.map((slot, i): ShortNode => ({
    ...slot,
    role: roles[i] ?? slot.role,
    tone: i === active ? "accent" : i < active ? "base" : "muted",
  }));
  const edges = SLOTS.slice(1, active + 1).map((slot, i) => ({ from: SLOTS[i].id, to: slot.id }));
  const last = edges[edges.length - 1];
  return { nodes, edges, pulses: last ? [{ ...last, kind: "request" as const }] : [], zoom: ZOOM, highlight: [SLOTS[active].id] };
}

export const REGISTRY_REPRODUCTION_FLOW_SHORT: ShortExplainerSpec = {
  id: "flow-registry",
  tag: "7장 등록·재현",
  question: "다시 돌려도 같은가?",
  scenes: [
    {
      label: "한 행",
      title: "고른 모델의 근거를 나중에도 확인해야 한다",
      subtitle: "세 편이 남기는 것",
      diagram: focus(0),
      takeaway: "**자료 한 행**의 점수를 낸 모델을 다시 찾는다",
      narration: "검증 자료 한 행의 점수는 어느 모델이 냈는지 알아야 쓸모가 있다. 세 편은 곡선 비교, 모델 등록, 다시 실행을 차례로 본다.",
      mentions: ["자료 한 행"],
    },
    {
      label: "7.1",
      title: "같은 100번째 점이 같은 학습량은 아니다",
      subtitle: "7.1 · 100만 토큰 맞추기",
      diagram: focus(1, { 0: "좌표를 붙임", 1: "1000회 대 250회" }),
      takeaway: "**곡선 비교**는 가로축부터 맞춘다",
      narration: "A는 한 번에 1,000토큰, B는 4,000토큰을 처리한다. 곡선 비교를 100만 토큰에서 하려면 갱신 1000회와 250회 지점을 봐야 한다.",
      mentions: ["곡선 비교"],
    },
    {
      label: "7.2",
      title: "움직이는 별명 대신 승인한 버전을 적는다",
      subtitle: "7.2 · v21 승인 예시",
      diagram: focus(2, { 0: "추론에 쓰임", 2: "run-27 → v21" }),
      takeaway: "**모델 등록**은 배포 중인 파일까지 대조한다",
      narration: "run-27의 파일 묶음은 v21로 등록된다. 모델 등록 뒤에는 승인 기록과 실행 중인 endpoint의 파일이 같은지 끝까지 확인한다.",
      mentions: ["모델 등록"],
    },
    {
      label: "7.3",
      title: "빈 환경에서 같음의 기준대로 다시 확인한다",
      subtitle: "7.3 · repro-31 예시",
      diagram: focus(3, { 0: "고정 입력으로", 3: "처음 차이 보고" }),
      takeaway: "**다시 실행**은 seed 하나를 복사하는 일이 아니다",
      narration: "개발자의 cache 없이 기록만 받은 새 worker가 v21을 검증한다. 다시 실행이 어긋나면 처음 달라진 곳을 보고해 원인을 좁힌다.",
      mentions: ["다시 실행"],
    },
  ],
};
