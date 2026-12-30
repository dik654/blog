// 장면 1 overview, 장면 2 contract, 장면 3 lane-math, 장면 4 deadline, 장면 5 shared-pool, 장면 6 preempt-cost, 장면 7 limits
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/batch-inference-lane-and-shared-pool(44.5). 장 층(chapter:operate-serving)의 "배치 차선" 칸(C1·R2)을 확대한 그림이다.
 * 장면 i ↔ 본문 절: 위 주석의 목록과 같다.
 * 무대 틀: 요청 하나(분홍 원)는 C0·R0, 배치 차선은 C1·R0에 모든 장면에서 있고, 그 절이 다루는 것 둘을 아래 줄에 놓는다.
 * 숫자는 모두 글에 있는 값(설명용 가정)이다.
 */
const ZOOM = { path: ["2권 추론", "운영", "서빙 운영", "배치 차선"], origin: { x: 222, y: 153 } } as const;

type Box = readonly [id: string, label: string, role: string, tone?: ShortNode["tone"]];

function scene(label: string, title: string, subtitle: string, request: string, lane: string, boxes: readonly [Box, Box], takeaway: string, narration: string, mentions: readonly string[]) {
  const nodes: ShortNode[] = [
    { id: "req", label: "요청 하나", role: request, x: C[0], y: R[0], tone: "accent" },
    { id: "lane", label: "배치 차선", role: lane, x: C[1], y: R[0], tone: "store" },
    ...boxes.map(([id, name, role, tone], i): ShortNode => ({ id, label: name, role, x: i === 0 ? C[1] : C[0], y: R[2], tone: tone ?? "base" })),
  ];
  const path = ["req", "lane", ...boxes.map((box) => box[0])];
  const edges = path.slice(1).map((to, i) => ({ from: path[i], to }));
  return {
    label,
    title,
    subtitle,
    diagram: { nodes, edges, pulses: [{ ...edges[0], kind: "request" as const }], zoom: ZOOM, highlight: boxes.map((box) => box[0]) },
    takeaway,
    narration,
    mentions,
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-batch-lane",
  tag: "배치 차선",
  question: "급하지 않은 요청을 빈 시간에 처리하면 무엇이 달라질까?",
  scenes: [
    scene("빈 자리", "첨두에 맞춘 풀은 나머지 시간에 빈다", "1절 · 노는 GPU",
      "급하지 않음", "빈 자리로", [["pool", "풀 16장", "176 사용"], ["idle", "빈 시간", "208 GPU-시간", "accent"]],
      "**빈 시간** 208 GPU-시간이 배치 자리다",
      "급하지 않은 요청 하나는 배치 차선으로 간다. 풀 16장은 하루에 176 GPU-시간만 쓰여 빈 시간이 남는다. 가정이다.",
      ["요청 하나", "배치 차선", "풀 16장", "빈 시간"]),
    scene("약속", "이 배치 API는 결과를 나중에 주고 요금을 절반만 받는다", "2절 · 공개 배치 API",
      "파일로 제출", "24시간 창", [["price", "가격", "표준의 50%", "accent"], ["result", "결과 파일", "id로 맞춤"]],
      "**표준의 50%**를 내고 **결과 파일**을 받는다",
      "요청 하나는 파일에 담겨 들어가고, 24시간 창 안에 끝난 건이 결과 파일로 온다. 가격은 표준의 50%다.",
      ["요청 하나", "24시간 창", "표준의 50%", "결과 파일"]),
    scene("셈", "빈 시간이 일감보다 큰지 센다", "3절 · 빈 GPU-시간",
      "2억 token 중", "일감 넣기", [["idle", "빈 시간", "208 GPU-시간"], ["work", "배치 일감", "55.6 GPU-시간", "accent"]],
      "**배치 일감**은 빈 시간의 3.7분의 1이다",
      "하루 2억 token의 배치 일감은 55.6 GPU-시간이고 빈 시간은 208 GPU-시간이다. 처리량 1,000 token/s는 가정이다.",
      ["배치 일감", "빈 시간", "2억 token"]),
    scene("시간대", "같은 일감도 밤과 낮이 다르다", "4절 · 마감",
      "마감이 있다", "시간대 확인", [["night", "밤 12장", "4.6시간", "accent"], ["day", "낮 4장", "13.9시간", "warn"]],
      "**밤 12장**이면 4.6시간, **낮 4장**이면 13.9시간",
      "요청 하나의 마감은 시간대별 빈 양으로 판정한다. 밤 12장이면 4.6시간이고 낮 4장이면 13.9시간이다.",
      ["밤 12장", "낮 4장", "4.6시간", "13.9시간"]),
    scene("나눔", "대화형이 돌아오면 빌린 몫을 내준다", "5절 · 한 풀 나눠 쓰기",
      "빌린 자리에", "몫 12 + 4", [["inter", "대화형", "기본 몫 12"], ["batch", "빌린 몫", "8장까지", "accent"]],
      "**대화형**이 요구하면 **빌린 몫**을 회수한다",
      "대화형과 배치의 기본 몫은 12 + 4다. 배치 차선은 빌린 몫 8장까지 더 쓰다가 대화형이 요구하면 내놓는다.",
      ["대화형", "빌린 몫", "배치 차선", "12 + 4"]),
    scene("선점", "쫓겨날 때 잃는 것은 조각 크기가 정한다", "6절 · 선점 비용",
      "도중에 쫓김", "8장 회수", [["small", "10분 조각", "2.2% 낭비", "store"], ["big", "6시간 조각", "44% 낭비", "warn"]],
      "**10분 조각**은 2.2%, **6시간 조각**은 44%",
      "요청 하나가 도중에 쫓겨나면 저장하지 않은 진행을 잃는다. 10분 조각은 하루의 2.2%, 6시간 조각은 44%를 낭비한다.",
      ["요청 하나", "10분 조각", "6시간 조각"]),
    scene("한계", "밤에 쓸 GPU가 줄면 작업 시간은 얼마나 늘어날까?", "7절 · 깨지는 곳",
      "만료될 수 있음", "예측에 기댐", [["night", "밤에 GPU 8장", "7시간", "warn"], ["due", "처리 기한", "24시간"]],
      "**밤에 GPU 8장**을 쓰면 약 7시간이 걸리고, 배치 API의 **처리 기한**은 24시간이다",
      "밤에 쓰는 GPU가 8장으로 줄면 같은 일을 마치는 데 약 7시간이 걸린다. 배치 API에 맡긴 요청 하나가 처리 기한인 24시간을 넘기면 만료될 수 있다.",
      ["밤에 GPU 8장", "처리 기한", "24시간", "요청 하나"]),
  ],
};
