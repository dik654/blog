/**
 * 절 머리 작은 흐름 그림: ai/claw-mcp. 본문 대응: #lifecycle.
 * 장면은 상자를 한두 개씩 더한다. 숫자는 본문의 값(설명용 가정)만 쓴다.
 */
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const SLOTS = [
  { x: C[0], y: R[0] },
  { x: C[1], y: R[0] },
  { x: C[1], y: R[1] },
  { x: C[0], y: R[1] },
  { x: C[0], y: R[2] },
  { x: C[1], y: R[2] },
] as const;

type Box = readonly [label: string, role: string];
type Step = readonly [label: string, title: string, subtitle: string, count: number, takeaway: string, narration: string, mentions: readonly string[]];

/** 모든 상자를 흐리게 깔고 앞에서부터 count개를 켜서 한 줄로 잇는다. */
function scenes(boxes: readonly Box[], steps: readonly Step[]): ShortExplainerSpec["scenes"] {
  return steps.map(([label, title, subtitle, count, takeaway, narration, mentions]) => {
    const nodes = boxes.map(([name, role], i) => ({ id: `n${i}`, label: name, role, ...SLOTS[i], tone: i === count - 1 ? ("accent" as const) : i < count ? ("base" as const) : ("muted" as const) }));
    const edges = nodes.slice(1, count).map((node, i) => ({ from: `n${i}`, to: node.id }));
    return {
      label,
      title,
      subtitle,
      diagram: { nodes, edges, pulses: [{ ...edges[edges.length - 1], kind: "request" as const }], highlight: [`n${count - 1}`] },
      takeaway,
      narration,
      mentions,
    };
  });
}

export const MCP_LIFECYCLE: ShortExplainerSpec = {
  id: "claw-mcp-ready",
  tag: "Ready 상태",
  question: "언제 Ready인가?",
  scenes: scenes([["서버 설정", "docs 등록"], ["process", "stdio spawn"], ["initialize", "legacy 합의"], ["발견", "tools/list"], ["modern 경로", "server/discover"], ["11 phase", "연결 미확인"]], [
    ["실행", "설정을 읽고 process를 띄운다", "등록과 실행은 다름", 2, "**서버 설정**과 살아 있는 **process**는 다르다", "Pinned manager는 서버 설정에서 bootstrap을 만들고 stdio면 자식 process를 pipe로 잇는다.", ["서버 설정", "process"]],
    ["합의", "initialize 뒤에야 발견한다", "legacy 경로", 4, "**initialize**가 성공해야 **발견**으로 간다", "initialize가 성공해야 tool 목록의 발견을 진행할 수 있다. 여섯 단계는 pinned Claw의 legacy 경로다.", ["initialize", "발견"]],
    ["경계", "modern 경로와 미확인 상태", "일반화하지 않기", 6, "**modern 경로**에는 initialize가 없다", "2026-07-28의 modern 경로는 server/discover를 쓰며 modern stdio에는 initialize가 없다. 11 phase 모듈의 연결은 확인하지 못했다.", ["modern 경로", "11 phase"]],
  ]),
};
