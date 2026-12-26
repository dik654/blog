import type { ShortExplainerSpec, ShortNode } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";

/**
 * 4권 2부 ‘과제별 모델’ 흐름. 권 그림의 2부 칸(C1·R1) 확대다: zoom.origin이 그 상자 가운데(222, 99)다.
 * 본문 대응: 2부의 세 장(tabular → practical-cv → embedding-retrieval).
 * 주인공 ‘요청 하나’는 분홍 원 점. 장마다 들어오는 모양이 표 한 줄, 사진 한 장, 문장 하나로 바뀐다.
 */
const ZOOM = { path: ["4권 만들기", "과제별 모델"], origin: { x: 222, y: 99 } } as const;
const SLOTS = [
  { id: "req", label: "요청 하나", role: "세 가지 입력", x: C[0], y: R[0] },
  { id: "c8", label: "표 데이터", role: "트리와 신경망", x: C[1], y: R[0] },
  { id: "c9", label: "이미지 분류", role: "사진에서 판정", x: C[1], y: R[1] },
  { id: "c10", label: "임베딩 검색", role: "가까운 것 찾기", x: C[0], y: R[1] },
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

export const BUILD_BY_TASK_FLOW_SHORT: ShortExplainerSpec = {
  id: "flow-build-task",
  tag: "2부 과제별",
  question: "입력 모양이 바뀌면?",
  scenes: [
    {
      label: "입력",
      title: "데이터를 읽고 검증을 정한 뒤 과제를 만난다",
      subtitle: "표와 사진, 문장",
      diagram: focus(0),
      takeaway: "**요청 하나**의 모양이 모델을 고르는 출발점이다",
      narration: "1부에서 데이터와 검증 방법을 정했다. 이제 요청 하나가 표 한 줄, 사진 한 장, 문장 하나로 모양을 바꿔 들어오고, 모양마다 잘 맞는 모델이 달라진다.",
      mentions: ["요청 하나"],
    },
    {
      label: "8장",
      title: "표 한 줄은 나무를 차례로 더해 맞힌다",
      subtitle: "다음 층에서 확대: 8장의 글 네 편",
      diagram: focus(1, { 0: "표 한 줄" }),
      takeaway: "**표 데이터**에서는 부스팅과 신경망을 견줘 고른다",
      narration: "8장의 입력은 열마다 뜻이 다른 표 한 줄이다. 표 데이터는 틀린 만큼을 새 나무가 메우는 부스팅을 먼저 익힌 뒤 표용 신경망이 더 배울 것이 있는지 본다.",
      mentions: ["표 데이터", "표 한 줄"],
    },
    {
      label: "9장",
      title: "사진 한 장은 점수를 거쳐 행동이 된다",
      subtitle: "다음 층에서 확대: 9장의 글 여섯 편",
      diagram: focus(2, { 0: "사진 한 장" }),
      takeaway: "**이미지 분류**는 데이터 경계부터 백본 선택까지 간다",
      narration: "9장에서는 사진 한 장이 들어온다. 이미지 분류는 같은 대상이 학습과 검증에 섞이지 않게 나눈 다음 비용과 확률 판정, 백본 선택을 차례로 다룬다.",
      mentions: ["이미지 분류", "사진 한 장"],
    },
    {
      label: "10장",
      title: "문장 하나는 벡터가 되어 가까운 것을 찾는다",
      subtitle: "다음 층에서 확대: 10장의 글 여섯 편",
      diagram: focus(3, { 0: "문장 하나" }),
      takeaway: "**임베딩 검색**은 가까움의 뜻을 학습으로 정한다",
      narration: "10장의 입력은 문장 하나다. 임베딩 검색은 문장을 벡터로 바꾸고 무엇이 가까워야 하는지 가르친 뒤, 많은 문서에서 찾고 채점한다.",
      mentions: ["임베딩 검색", "문장 하나"],
    },
  ],
};
