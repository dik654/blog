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
  // 표, 사진, 문장은 각각 다른 과제의 입력이다.
  const edges = active > 0 && active <= 3 ? [{ from: SLOTS[0].id, to: SLOTS[active].id }] : [];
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
      title: "표와 사진, 문장을 각각 어떤 모델로 처리할까?",
      subtitle: "표와 사진, 문장",
      diagram: focus(0),
      takeaway: "**요청 하나**에 담긴 입력과 원하는 출력부터 확인한다",
      narration: "1부에서 익힌 검증 방법을 세 과제에 적용한다. 요청 하나의 입력이 표 한 줄인지, 사진 한 장인지, 문장 하나인지에 따라 필요한 출력과 모델이 달라진다.",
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
      narration: "이미지 분류의 예로 상품 사진 한 장을 받는다. 보정해 합친 신발 확률이 .6935라면 자동 분류 기준 .700에 못 미쳐 검토를 기다린다. 같은 상품이 학습과 검증에 섞이지 않도록 먼저 나누고, 사진을 처리하는 비용과 백본을 고르는 기준도 따진다.",
      mentions: ["이미지 분류", "사진 한 장"],
    },
    {
      label: "10장",
      title: "문장 하나는 벡터가 되어 가까운 것을 찾는다",
      subtitle: "다음 층에서 확대: 10장의 글 여섯 편",
      diagram: focus(3, { 0: "문장 하나" }),
      takeaway: "**임베딩 검색**은 가까움의 뜻을 학습으로 정한다",
      narration: "임베딩 검색의 한 예로 문장 하나를 받아 가까운 문서를 찾는다. 어떤 문서가 가까워야 하는지 가르치고, 정답 문서를 몇 개 찾았는지와 각각 몇 위에 나왔는지 확인한다.",
      mentions: ["임베딩 검색", "문장 하나"],
    },
  ],
};
