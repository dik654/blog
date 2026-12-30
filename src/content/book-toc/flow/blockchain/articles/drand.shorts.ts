// overview → threshold-round → verification → release
import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec, type ShortNode } from "../../../../../components/viz/short-explainer-types.ts";

const node = (id: string, col: 0 | 1, row: 0 | 1 | 2 | 3, label: string, role: string, tone: ShortNode["tone"] = "base"): ShortNode =>
  ({ id, x: C[col], y: R[row], label, role, tone });

function draw(nodes: ShortNode[], links: readonly (readonly [string, string])[], highlight: string[]): ShortDiagram {
  const edges = links.map(([from, to]) => ({ from, to }));
  return {
    zoom: { path: ["6권 파일 보관", "2부 보관 확인", "5장 기준 시각"], origin: { x: 222, y: 99 } },
    nodes, edges, highlight,
    pulses: edges.map((edge, i) => ({ ...edge, kind: "request" as const, delay: i * 0.18 })),
  };
}

const rule = node("rule", 0, 0, "추첨 규칙", "42회차", "accent");
const round = node("round", 1, 0, "공개한 회차", "42회차");
const result = node("result", 1, 1, "그 회차의 값", "검증 전", "store");
const signed = node("result", 1, 1, "공동 서명", "42회차", "store");
const check = node("verify", 0, 1, "서명 확인", "공동 공개 키");
const sum = node("hash", 0, 2, "공개 난수", "서명의 해시");
const path = [["rule", "round"], ["round", "result"]] as const;
const verify = [...path, ["result", "verify"], ["verify", "hash"]] as const;

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "bc-drand",
  tag: "회차별 값",
  question: "두 사람이 42회차의 추첨 결과를 어떻게 대조할까?",
  scenes: [
    {
      label: "회차", title: "같은 추첨 규칙에서 출발한다",
      subtitle: "결과를 보기 전에 42회차를 고른다",
      diagram: draw([rule, round, result], path, ["rule", "round"]),
      takeaway: "두 사람이 **공개한 회차**를 먼저 맞춰야 그 회차의 값을 비교할 수 있다.",
      narration: "추첨 규칙은 42회차를 가리킨다. 한 사람이 나중에 읽어도 공개한 회차가 같다면 그 회차의 값을 대조할 수 있다.",
      mentions: ["추첨 규칙", "42회차", "공개한 회차", "그 회차의 값"],
    },
    {
      label: "서명", title: "세 번째 부분 서명이 도착한다",
      subtitle: "이 예에서는 다섯 노드 가운데 셋이 필요하다",
      diagram: draw([rule, round, signed, node("three", 0, 1, "부분 서명", "1번·3번·5번")], [...path, ["three", "result"]], ["three", "result"]),
      takeaway: "같은 회차에 낸 유효한 **부분 서명** 세 개로 공동 서명 하나를 얻는다.",
      narration: "1번과 3번만 서명한 동안에는 기다린다. 5번이 같은 메시지에 낸 부분 서명까지 확인하면 42회차의 공동 서명을 얻는다.",
      mentions: ["부분 서명", "42회차", "공동 서명"],
    },
    {
      label: "확인", title: "중계 서버에서 받은 값을 직접 확인한다",
      subtitle: "요청한 회차와 응답에 적힌 회차부터 맞춘다",
      diagram: draw([rule, round, signed, check, sum], verify, ["verify", "hash"]),
      takeaway: "**서명 확인**을 마친 다음 서명의 해시를 구해 공개 난수를 대조한다.",
      narration: "42회차의 공동 서명을 네트워크의 공동 공개 키로 검증한다. 서명의 해시가 그 회차의 공개 난수다.",
      mentions: ["42회차", "공동 서명", "공동 공개 키", "서명의 해시", "공개 난수"],
    },
    {
      label: "추첨", title: "검증한 값을 미리 정한 용도로만 쓴다",
      subtitle: "어떤 회차를 왜 썼는지 기록을 남긴다",
      diagram: draw([rule, round, signed, check, sum, node("log", 1, 2, "추첨 기록", "42회차 사용", "accent")], [...verify, ["result", "log"]], ["rule", "log"]),
      takeaway: "**추첨 규칙**과 추첨 기록에 같은 네트워크의 같은 회차가 남아야 한다.",
      narration: "앱은 공동 서명에 용도 표시와 네트워크 정보, 회차를 붙여 추첨에 쓴다. 추첨 규칙과 검증 결과를 함께 남겨 추첨 기록을 다시 확인할 수 있다.",
      mentions: ["공동 서명", "추첨 규칙", "추첨 기록"],
    },
  ],
};
