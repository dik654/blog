import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec, type ShortNode } from "../../../../../components/viz/short-explainer-types.ts";

const node = (id: string, col: 0 | 1, row: 0 | 1 | 2 | 3, label: string, role: string, tone: ShortNode["tone"] = "base"): ShortNode =>
  ({ id, x: C[col], y: R[row], label, role, tone });

function draw(nodes: ShortNode[], links: readonly (readonly [string, string])[], highlight: string[]): ShortDiagram {
  const edges = links.map(([from, to]) => ({ from, to }));
  return {
    nodes, edges, highlight,
    pulses: edges.map((edge, i) => ({ ...edge, kind: "request" as const, delay: i * 0.18 })),
  };
}

const drawRule = node("rule", 0, 0, "미리 정한 회차", "42회차", "accent");
const backup = node("back", 1, 0, "다른 중계 서버", "42회차 요청");
const wait = node("wait", 1, 1, "응답 대기", "기한까지", "warn");
const got = node("reply", 1, 1, "검증한 서명", "42회차", "store");
const use = node("use", 0, 1, "추첨 전용 값", "용도별 해시");
const record = node("record", 0, 2, "사용 기록", "규칙과 시각");
const ask = [["rule", "back"], ["back", "reply"]] as const;

export const DRAW_RELEASE: ShortExplainerSpec = {
  id: "drand-release-rules",
  tag: "추첨 기록",
  question: "중계 서버가 응답하지 않을 때도 추첨 규칙을 지킬 수 있을까?",
  scenes: [
    {
      label: "대기", title: "중계 서버만 바꿔 다시 묻는다",
      subtitle: "42회차가 도착하지 않은 상태",
      diagram: draw([drawRule, backup, wait], [["rule", "back"], ["back", "wait"]], ["wait"]),
      takeaway: "**다른 중계 서버**에도 미리 정한 회차를 요청한다.",
      narration: "42회차를 받지 못했다면 다른 중계 서버를 찾는다. 응답 대기 기한 안에 그 결과를 확인하지 못하면 정해 둔 규칙에 따라 처리를 멈춘다.",
      mentions: ["42회차", "다른 중계 서버", "응답 대기"],
    },
    {
      label: "용도", title: "추첨에 쓸 값을 따로 만든다",
      subtitle: "같은 회차의 결과를 여러 앱이 읽을 수 있다",
      diagram: draw([drawRule, backup, got, use], [...ask, ["reply", "use"]], ["reply", "use"]),
      takeaway: "**검증한 서명** 앞에 용도와 네트워크, 회차를 붙인 뒤 해시를 계산한다.",
      narration: "검증한 서명은 같아도 용도 표시는 달리한다. 추첨 전용 값과 위원회 선출에 쓰는 값을 구분하기 위해서다.",
      mentions: ["검증한 서명", "추첨 전용 값"],
    },
    {
      label: "기록", title: "나중에 같은 조건으로 다시 대조한다",
      subtitle: "발표한 규칙에서 실제 사용 시각까지",
      diagram: draw([drawRule, backup, got, use, record], [...ask, ["reply", "use"], ["use", "record"]], ["rule", "record"]),
      takeaway: "**사용 기록**에는 검증 결과와 선택 규칙을 함께 남긴다.",
      narration: "미리 정한 회차가 42회차였는지, 실제로 그 회차를 썼는지 살핀다. 사용 기록에는 네트워크의 식별 정보와 서명, 검증 결과와 사용 시각도 있다.",
      mentions: ["미리 정한 회차", "42회차", "사용 기록"],
    },
  ],
};
