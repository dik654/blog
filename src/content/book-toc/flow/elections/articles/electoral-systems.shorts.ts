// 장면 1 overview, 장면 2 district-magnitude, 장면 3 plurality, 장면 4 proportional, 장면 5 disproportionality, 장면 6 mixed, 장면 7 boundary
import type { ShortExplainerSpec, ShortNode, ShortScene } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: elections/electoral-systems. 장 층(chapter:pol-votes)의 "의석 배분" 칸(222,25)을 확대한 그림이다.
 * 주인공은 세 정당의 900표(396·369·135)이고, 분홍 원이 절마다 다음 칸으로 간다.
 */
const ZOOM = { path: ["2권 대표와 집행", "선거와 대표", "의석 배분"], origin: { x: 222, y: 25 } } as const;

// 왼쪽 줄을 따라 내려갔다가 오른쪽 줄로 올라오는 한 길. 첫 장면부터 두 줄을 써서 무대가 비지 않게 한다.
const SLOTS = [
  { id: "seat", x: C[0], y: R[1] },
  { id: "size", x: C[0], y: R[2] },
  { id: "first", x: C[0], y: R[3] },
  { id: "share", x: C[1], y: R[3] },
  { id: "index", x: C[1], y: R[2] },
  { id: "mixed", x: C[1], y: R[1] },
  { id: "limit", x: C[1], y: R[0] },
] as const;
type Box = readonly [label: string, role: string];

/** 900표에서 시작해 boxes를 SLOTS 순서로 잇는다. 마지막 상자가 이번 절의 새 요소다. */
function draw(boxes: readonly Box[], zoom = false): ShortScene["diagram"] {
  const nodes: ShortNode[] = [{ id: "votes", x: C[0], y: R[0], label: "900표", role: "396·369·135", tone: "accent" }];
  boxes.forEach(([label, role], i) => {
    nodes.push({ ...SLOTS[i], label, role, tone: i === boxes.length - 1 ? "accent" : "base" });
  });
  const ids = ["votes", ...SLOTS.slice(0, boxes.length).map((s) => s.id)];
  const edges = ids.slice(1).map((to, i) => ({ from: ids[i], to }));
  const last = ids[ids.length - 1];
  return {
    nodes,
    edges,
    pulses: [{ from: ids[ids.length - 2], to: last, kind: "request" }],
    highlight: [last],
    ...(zoom ? { zoom: ZOOM } : {}),
  };
}

const SEAT: Box = ["의석 배분", "9석을 나눔"];
const SIZE: Box = ["선거구 크기", "나눌 여지"];
const FIRST: Box = ["1등만", "9·0·0석"];
const SHARE: Box = ["몫 순서", "4·4·1석"];
const INDEX: Box = ["불비례 지수", "50.2와 3.7"];
const MIXED: Box = ["두 방식 섞기", "더하기·채우기"];
const LIMIT: Box = ["남는 판단", "무엇을 버릴까"];

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "pl-electoral",
  tag: "의석 배분",
  question: "같은 표, 왜 다른 의석?",
  scenes: [
    {
      label: "출발",
      title: "같은 900표가 9석이 되기도, 3석이 되기도 한다",
      subtitle: "세 정당의 표 (가정)",
      diagram: draw([SEAT], true),
      takeaway: "**의석 배분** 규칙이 같은 표의 결과를 가른다.",
      narration: "가당 396표, 나당 369표, 다당 135표로 모두 900표다. 가당은 아홉 곳에서 1등이면 9석을 모두 얻지만, 선거구 경계를 다시 그으면 3석만 얻는다. 의석 배분을 어떻게 하느냐가 문제다.",
      mentions: ["900표", "의석 배분"],
    },
    {
      label: "선거구",
      title: "몇 명을 뽑느냐가 나눌 여지를 정한다",
      subtitle: "선거구 크기와 문턱",
      diagram: draw([SEAT, SIZE]),
      takeaway: "**선거구 크기**는 여지를, 공식은 결과를 정한다.",
      narration: "한 명만 뽑으면 한 자리를 나눌 수 없다. 여러 명을 뽑으면 나눌 여지가 생기지만, 열 석을 모두 1등에게 주면 선거구 크기가 커져도 비례에 가까워지지 않는다. 봉쇄조항은 배분에 참여할 정당을 먼저 가린다.",
      mentions: ["선거구 크기"],
    },
    {
      label: "1등만",
      title: "1등만 뽑으면 나머지 표는 의석이 되지 못한다",
      subtitle: "남는 표와 경계",
      diagram: draw([SEAT, SIZE, FIRST]),
      takeaway: "**1등만** 가져가면 표가 몰린 곳이 결과를 바꾼다.",
      narration: "아홉 곳의 1등만 의석을 가져가면 9·0·0석이다. 이기는 데 필요한 것은 1등이라서, 경계를 다시 그으면 득표는 그대로인데 가당의 의석이 3석으로 준다.",
      mentions: ["1등만", "9·0·0석"],
    },
    {
      label: "몫 순서",
      title: "몫이 큰 순서로 아홉 석을 하나씩 나눈다",
      subtitle: "D’Hondt 방식",
      diagram: draw([SEAT, SIZE, FIRST, SHARE]),
      takeaway: "**몫 순서**로 나누면 4·4·1석이 된다.",
      narration: "표를 1, 2, 3으로 나눈 몫을 큰 순서로 세워 아홉 개를 고른다. 이 몫 순서를 전국 표에 적용하면 4·4·1석이다. 나누는 수를 1, 3, 5로 바꿔도 이 예의 아홉 석은 같다.",
      mentions: ["몫 순서", "4·4·1석"],
    },
    {
      label: "불비례",
      title: "득표율과 의석률의 어긋남을 수 하나로 잰다",
      subtitle: "최소제곱지수",
      diagram: draw([SEAT, SIZE, FIRST, SHARE, INDEX]),
      takeaway: "**불비례 지수**는 50.2에서 3.7로 내려간다.",
      narration: "9·0·0석의 불비례 지수는 약 50.2이고 4·4·1석은 약 3.7이다. 값이 작다고 곧바로 더 좋은 제도는 아니다. 단독 과반이나 지역 대표는 이 수에 없다.",
      mentions: ["불비례 지수", "50.2", "3.7"],
    },
    {
      label: "섞기",
      title: "따로 더할까, 전체를 먼저 정할까",
      subtitle: "지역구와 비례 (가정)",
      diagram: draw([SEAT, SIZE, FIRST, SHARE, INDEX, MIXED]),
      takeaway: "**두 방식 섞기**는 잇는 방법에 따라 갈린다.",
      narration: "지역구 3·6·0석에 비례 9석을 따로 더하면 7·10·1석이 되고, 전체 18석의 몫을 먼저 정해 빈 칸을 채우면 8·8·2석이 된다. 두 방식 섞기의 원리가 다르다.",
      mentions: ["두 방식 섞기"],
    },
    {
      label: "한계",
      title: "제도는 버릴 것을 고를 뿐 정답을 주지 않는다",
      subtitle: "남는 판단",
      diagram: draw([SEAT, SIZE, FIRST, SHARE, INDEX, MIXED, LIMIT]),
      takeaway: "**남는 판단**은 하나의 기준으로 끝나지 않는다.",
      narration: "다수제와 비례제는 얻는 것과 버리는 것이 다르고, 유권자도 규칙을 보고 표를 바꾼다. 남는 판단에는 집계 규칙 자체의 한계도 있는데, 이는 다음 글에서 다룬다.",
      mentions: ["남는 판단"],
    },
  ],
};
