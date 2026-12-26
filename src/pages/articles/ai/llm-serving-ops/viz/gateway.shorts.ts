import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
// 격자 상수는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 본문 대응: ../LiteLLMGateway.tsx(#litellm-gateway) 절 머리. 후보 이름과 조건은 설명용 가정이다. */
const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });

const req = (role: string) => N("req", "요청 하나", role, C[0], R[0], "accent");
const check = (tone?: ShortNode["tone"]) => N("chk", "호환 검사", "tool·region", C[0], R[1], tone);
const bad = N("a", "후보 A", "tool 미지원", C[1], R[1], "warn");
const good = (tone?: ShortNode["tone"]) => N("b", "후보 B", "조건 충족", C[0], R[2], tone);
const other = (tone?: ShortNode["tone"]) => N("c", "후보 C", "조건 충족", C[1], R[2], tone);
const retry = (tone?: ShortNode["tone"]) => N("r", "재시도", "남은 시간만", C[0], R[3], tone);
const trace = N("t", "trace 기록", "시도·이유", C[1], R[3], "store");

const E1 = { from: "req", to: "chk" };
const EA = { from: "chk", to: "a", dashed: true, dir: "none" as const };
const EB = { from: "chk", to: "b" };
const EC = { from: "c", to: "b", dir: "both" as const };
const ER = { from: "b", to: "r" };
const ET = { from: "r", to: "t" };

export const GATEWAY_FLOW_SHORT: ShortExplainerSpec = {
  id: "ops-gateway",
  tag: "gateway 정책",
  question: "어디로 보낼까?",
  scenes: [
    {
      label: "검사",
      title: "가격보다 조건을 먼저 본다",
      subtitle: "model 이름이 같아도 다르다",
      diagram: { nodes: [req("tool 필요"), check("accent")], edges: [E1], pulses: [{ ...E1, kind: "request" }], highlight: ["chk"] },
      takeaway: "**호환 검사**가 순위 매기기보다 앞선다",
      narration: "요청 하나가 gateway에 닿으면 context 길이, tool, 출력 형식, region 조건부터 확인하는 호환 검사를 거친다.",
      mentions: ["요청 하나", "호환 검사"],
    },
    {
      label: "제외",
      title: "못 맞추는 후보는 후보에서 뺀다",
      subtitle: "설명용 후보 두 개",
      diagram: { nodes: [req("tool 필요"), check(), bad, good("accent")], edges: [E1, EA, EB], pulses: [{ ...EB, kind: "request" }], highlight: ["a", "b"] },
      takeaway: "tool을 못 쓰는 **후보 A**는 싸도 빠진다",
      narration: "tool을 지원하지 않는 후보 A는 가격이 싸더라도 제외하고, 조건을 채우는 후보 B만 남긴다.",
      mentions: ["후보 A", "후보 B"],
    },
    {
      label: "순위",
      title: "남은 후보끼리 건강과 비용을 견준다",
      subtitle: "health · queue · cost",
      diagram: { nodes: [req("tool 필요"), check(), bad, good("accent"), other()], edges: [E1, EA, EB, EC], pulses: [{ ...EB, kind: "request" }], highlight: ["c"] },
      takeaway: "**후보 B**와 **후보 C** 가운데 한가하고 싼 쪽을 고른다",
      narration: "조건을 통과한 후보 B와 후보 C를 health, queue, cost로 비교해 route 하나를 정한다.",
      mentions: ["후보 B", "후보 C"],
    },
    {
      label: "재시도",
      title: "다시 보내는 횟수는 남은 시간이 정한다",
      subtitle: "deadline의 주인은 한 곳",
      diagram: { nodes: [req("남은 시간 확인"), check(), bad, good(), other(), retry("accent")], edges: [E1, EA, EB, EC, ER], pulses: [{ ...ER, kind: "request" }], highlight: ["r"] },
      takeaway: "세 계층이 모두 다시 보내면 **재시도**가 곱으로 불어난다",
      narration: "실패하면 재시도는 전체 deadline의 남은 시간 안에서만, 한 계층만 맡는다. 글자가 이미 나갔거나 결제 같은 외부 효과가 시작됐다면 자동으로 다시 보내지 않는다.",
      mentions: ["재시도"],
    },
    {
      label: "기록",
      title: "어디로 몇 번 갔는지 남긴다",
      subtitle: "비용 급증을 되짚는 자료",
      diagram: { nodes: [req("끝까지 추적"), check(), bad, good(), other(), retry(), trace], edges: [E1, EA, EB, EC, ER, ET], pulses: [{ ...ET, kind: "payload" }], highlight: ["t"] },
      takeaway: "**trace 기록**이 있어야 비용이 왜 늘었는지 안다",
      narration: "실제 deployment, 시도 번호, fallback 이유, token 수를 요청 하나의 trace 기록에 함께 남긴다.",
      mentions: ["trace 기록", "요청 하나"],
    },
  ],
};
