// 장면 1 overview, 장면 2 case, 장면 3 checkpoint-management, 장면 4 bits, 장면 5 finalization-pruning,
// 장면 6 weak-subjectivity, 장면 7 failure
// epoch 번호와 64/96은 본문이 설명용으로 둔 값이다.
import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec, type ShortNode } from "../../../../../components/viz/short-explainer-types.ts";

type Cell = readonly [label: string, role: string];

/** 장 그림의 기준점의 표와 확정한 지점은 자리를 지키고, 오른쪽 위와 가운데 두 칸이 절마다 바뀐다. */
function stage(votes: string, edge: Cell, final: string, middle?: readonly [Cell, Cell]): ShortDiagram {
  const nodes: ShortNode[] = [
    { id: "votes", x: C[0], y: R[0], label: "기준점의 표", role: votes, tone: "base" },
    { id: "e-" + edge[0], x: C[1], y: R[0], label: edge[0], role: edge[1], tone: "base" },
    { id: "final", x: C[1], y: R[3], label: "확정한 지점", role: final, tone: "store" },
  ];
  if (middle) {
    nodes.push(
      { id: "a-" + middle[0][0], x: C[1], y: R[1], label: middle[0][0], role: middle[0][1], tone: "accent" },
      { id: "b-" + middle[1][0], x: C[1], y: R[2], label: middle[1][0], role: middle[1][1], tone: "accent" },
    );
  }
  const chain = middle ? [nodes[0].id, nodes[1].id, nodes[3].id, nodes[4].id, "final"] : [nodes[0].id, nodes[1].id, "final"];
  const edges = chain.slice(1).map((to, i) => ({ from: chain[i], to }));
  return {
    zoom: { path: ["4권 합의 노드", "2부 제안과 표", "4장 분기와 확정"], origin: { x: 222, y: 99 } },
    nodes,
    edges,
    highlight: middle ? [nodes[3].id, nodes[4].id] : [nodes[1].id],
    pulses: edges.map((e, i) => ({ ...e, kind: "request" as const, delay: i * 0.18 })),
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "bc132",
  tag: "분기와 확정",
  question: "무엇이 확정됐을까?",
  scenes: [
    {
      label: "질문",
      title: "표가 모인 곳과 확정한 곳은 다르다",
      subtitle: "기준점의 표 → 확정한 지점",
      diagram: stage("64 / 96", ["새 기준점", "epoch 11"], "epoch 10"),
      takeaway: "**새 기준점**은 epoch 11이고 **확정한 지점**은 epoch 10이다.",
      narration: "epoch 11에 기준점의 표 64가 모였을 때 확정한 지점이 한 칸 앞인 이유를 따라간다.",
      mentions: ["새 기준점", "확정한 지점", "기준점의 표", "64"],
    },
    {
      label: "입력",
      title: "이전 기록을 들고 시작한다",
      subtitle: "값은 설명용이다.",
      diagram: stage("64 / 96", ["새 기준점", "판정 전"], "판정 전", [["이전 기록", "0001"], ["갱신 전 기준", "epoch 10"]]),
      takeaway: "**이전 기록** 0001과 **갱신 전 기준** epoch 10이 입력이다.",
      narration: "새 표 64와 함께 이전 기록 0001, 갱신 전 기준 epoch 10을 읽는다.",
      mentions: ["이전 기록", "갱신 전 기준", "0001"],
    },
    {
      label: "경계",
      title: "표의 잔액이 3분의 2에 닿는가",
      subtitle: "나눗셈 없이 정수를 곱해 비교한다.",
      diagram: stage("64 / 96", ["2/3 판정", "통과"], "판정 전", [["표의 3배", "192"], ["전체의 2배", "192"]]),
      takeaway: "**표의 3배**와 **전체의 2배**가 192로 같아 통과한다.",
      narration: "표의 3배와 전체의 2배를 비교한다. 2/3 판정을 통과해도 아직 확정은 아니다.",
      mentions: ["표의 3배", "전체의 2배", "2/3 판정", "192"],
    },
    {
      label: "기록",
      title: "기록을 한 칸 밀고 새 칸을 켠다",
      subtitle: "오른쪽 끝이 bit 0이다.",
      diagram: stage("64 / 96", ["새 기준점", "epoch 11"], "판정 전", [["한 칸 이동", "0010"], ["새 칸 켜기", "0011"]]),
      takeaway: "**한 칸 이동**한 0010에서 **새 칸 켜기**로 0011이 된다.",
      narration: "한 칸 이동으로 0010을 만들고 새 칸 켜기를 하면 0011이 남는다.",
      mentions: ["한 칸 이동", "새 칸 켜기", "0010", "0011"],
    },
    {
      label: "확정",
      title: "보관해 둔 기준점을 확정한다",
      subtitle: "확정한 뒤에 후보를 정리한다.",
      diagram: stage("64 / 96", ["새 기준점", "epoch 11"], "epoch 10", [["간격 확인", "10+1=11"], ["후보 정리", "충돌 가지"]]),
      takeaway: "**간격 확인**이 맞으면 **확정한 지점**은 epoch 10이 된다.",
      narration: "bit 조건과 간격 확인이 맞으면 epoch 10을 확정한다. 후보 정리는 다른 함수가 맡는다.",
      mentions: ["간격 확인", "후보 정리", "확정한 지점"],
    },
    {
      label: "복귀",
      title: "오래 쉰 노드는 최근 지점을 받는다",
      subtitle: "받은 값을 자기 DB와 맞춰 본다.",
      diagram: stage("확정 전진", ["받은 지점", "epoch·root"], "대조 완료", [["블록 존재", "DB에 있음"], ["확정·구간", "둘 다 일치"]]),
      takeaway: "**받은 지점**은 **블록 존재**와 **확정·구간**을 확인한다.",
      narration: "받은 지점의 블록 존재를 보고, 확정·구간이 맞는지 확인한다.",
      mentions: ["받은 지점", "블록 존재", "확정·구간"],
    },
    {
      label: "미달",
      title: "표가 63이면 확정이 멈춘다",
      subtitle: "3×63=189는 192보다 작다.",
      diagram: stage("63 / 96", ["2/3 판정", "미달"], "기존 값 유지", [["새 칸", "꺼짐 0010"], ["현재의 끝", "계속 선택"]]),
      takeaway: "**새 칸**이 꺼지면 **확정한 지점**은 그대로다.",
      narration: "2/3 판정에 미달해 새 칸은 꺼진다. 현재의 끝은 계속 바뀔 수 있지만 확정한 지점은 그대로다.",
      mentions: ["새 칸", "현재의 끝", "확정한 지점", "2/3 판정"],
    },
    {
      label: "근거",
      title: "규칙과 코드를 나눠 본다",
      subtitle: "spec beta.4 · Prysm v7.3.1",
      diagram: stage("64 / 96", ["근거 자료", "spec·코드"], "epoch 10", [["spec beta.4", "확정 규칙"], ["Prysm v7.3.1", "코드 확인"]]),
      takeaway: "**spec beta.4**의 규칙을 **Prysm v7.3.1**에서 읽었다.",
      narration: "spec beta.4는 확정 규칙이고 Prysm v7.3.1은 코드 확인 대상이다.",
      mentions: ["spec beta.4", "Prysm v7.3.1"],
    },
    {
      label: "확인",
      title: "무엇을 세고 무엇을 믿을까?",
      subtitle: "표 잔액 · 받은 지점",
      diagram: stage("64 / 96", ["확인 질문", "네 가지"], "epoch 10", [["표 잔액", "중복 없이"], ["받은 지점", "DB 대조"]]),
      takeaway: "**표 잔액**과 **받은 지점**의 경계를 다시 묻는다.",
      narration: "표 잔액을 중복 없이 세고 받은 지점을 DB와 맞추는 이유를 묻는다.",
      mentions: ["표 잔액", "받은 지점"],
    },
  ],
};
