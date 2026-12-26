// 장면 1 overview, 장면 2 structured-output, 장면 3 output-paths, 장면 4 json-mode-boundary, 장면 5 output-measurement, 장면 6 output-release
/**
 * 글 머리 큰 그림: ai/prompt-structured-output(3권 2장의 더 읽기 글. 장 흐름(chapter-tool-contract)의 "도구 계약" 칸에서 갈라진다. 요청 하나의 답 문자열이 검증을 지나 record나 분명한 끝 상태가 된다.)
 */
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const ZOOM = { path: ["3권 에이전트", "도구 계약", "갈라짐"], origin: { x: 222, y: 25 } } as const;
const NODES: Record<string, ShortNode> = {
  req: { id: "req", label: "요청 하나", role: "JSON으로 답해", x: C[0], y: R[0] },
  main: { id: "main", label: "도구 계약", role: "2장의 본 흐름", x: C[1], y: R[0] },
  br: { id: "br", label: "출력 검증", role: "문자열→record", x: C[1], y: R[1] },
  c: { id: "c", label: "record 계약", role: "필드와 타입", x: C[0], y: R[1] },
  p: { id: "p", label: "세 경로", role: "만드는 방식", x: C[0], y: R[2] },
  j: { id: "j", label: "JSON mode", role: "문법만 보장", x: C[1], y: R[2] },
  m: { id: "m", label: "p95 측정", role: "실패율·지연", x: C[1], y: R[3] },
  f: { id: "f", label: "fallback", role: "분명한 끝", x: C[0], y: R[3] },
};
const EDGES: readonly { from: string; to: string; label?: string; dashed?: boolean }[] = [
  { from: "req", to: "main" },
  { from: "main", to: "br", label: "갈라짐", dashed: true },
  { from: "br", to: "c" },
  { from: "c", to: "p" },
  { from: "p", to: "j" },
  { from: "j", to: "m" },
  { from: "m", to: "f" },
];

/** ids까지 그린다. fresh는 이번 장면에서 새로 더한 상자, warn은 함정 색 상자다. */
function draw(ids: readonly string[], fresh: readonly string[], warn: readonly string[] = []) {
  const nodes = ids.map((id): ShortNode => ({ ...NODES[id], tone: warn.includes(id) ? "warn" : fresh.includes(id) ? "accent" : "base" }));
  const edges = EDGES.filter((edge) => ids.includes(edge.from) && ids.includes(edge.to));
  const last = edges.filter((edge) => fresh.includes(edge.to)).at(-1);
  return { nodes, edges, pulses: last ? [{ from: last.from, to: last.to, kind: "request" as const }] : [], highlight: fresh, zoom: ZOOM };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-so-record",
  tag: "2장 갈라짐 · 출력",
  question: "답을 언제 믿나?",
  scenes: [
    {
      label: "네 문",
      title: "답 문자열이 네 문을 지난다",
      subtitle: "1절 · 검증 경계",
      diagram: draw(["req", "main", "br"], ["req", "main", "br"]),
      takeaway: "**출력 검증**은 문자열을 record로 바꾸는 길이다",
      narration: "요청 하나가 도구 계약에서 갈라져 출력 검증을 본다. 답 문자열은 문법, 구조, 업무 규칙, 보정의 문을 지난다.",
      mentions: ["요청 하나", "도구 계약", "출력 검증"],
    },
    {
      label: "계약",
      title: "받는 쪽이 필요한 record부터 정한다",
      subtitle: "2절 · 설계와 강제",
      diagram: draw(["req", "main", "br", "c"], ["c"]),
      takeaway: "**record 계약**이 필드와 타입을 정한다",
      narration: "record 계약은 받는 쪽이 필요한 필드와 타입, 빈 값의 표현을 schema로 정한다.",
      mentions: ["record 계약", "필드", "타입"],
    },
    {
      label: "경로",
      title: "같은 계약을 만드는 길은 셋이다",
      subtitle: "3절 · 요청, 제한, 보정",
      diagram: draw(["req", "main", "br", "c", "p"], ["p"]),
      takeaway: "**세 경로**는 보장과 비용이 서로 다르다",
      narration: "세 경로는 prompt로 부탁하기, decoder에서 제한하기, 나온 뒤 고치기다.",
      mentions: ["세 경로"],
    },
    {
      label: "문법",
      title: "JSON mode는 문법까지만 책임진다",
      subtitle: "4절 · schema는 별개",
      diagram: draw(["req", "main", "br", "c", "p", "j"], ["j"]),
      takeaway: "**JSON mode** 뒤에도 schema 검사를 둔다",
      narration: "JSON mode는 문법에 맞는 JSON을 보장하지만 필요한 필드가 빠진 것은 잡지 못한다.",
      mentions: ["JSON mode", "필드", "문법"],
    },
    {
      label: "측정",
      title: "최종 실패율과 p95를 함께 잰다",
      subtitle: "5절 · 같은 요청으로",
      diagram: draw(["req", "main", "br", "c", "p", "j", "m"], ["m"]),
      takeaway: "**p95 측정**이 평균에 가려진 지연을 드러낸다",
      narration: "p95 측정은 같은 요청을 세 경로에 넣어 최종 실패율과 늦은 쪽 지연을 본다.",
      mentions: ["p95 측정", "실패율", "지연"],
    },
    {
      label: "종료",
      title: "횟수를 넘으면 분명한 값으로 끝낸다",
      subtitle: "6절 · repair의 끝",
      diagram: draw(["req", "main", "br", "c", "p", "j", "m", "f"], ["f"]),
      takeaway: "**fallback**이 모호한 record를 막는다",
      narration: "보정이 끝내 실패하면 fallback으로 typed unknown이나 사람 검토를 고른다.",
      mentions: ["fallback"],
    },
  ],
};
