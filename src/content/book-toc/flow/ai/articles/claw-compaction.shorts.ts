// 장면 1 overview, 장면 2 compact-pipeline, 장면 3 summary-merge, 장면 4 summary-compression
/**
 * 글 머리 큰 그림: ai/claw-compaction(3권 2부 5장의 사례 글). 장 흐름(chapter:context-window)의 "차오른 창" 칸에서 갈라진다.
 * 주인공 "요청 하나"(속이 빈 분홍 원)는 장 흐름과 같은 자리·이름이고, 여기서는 로그인 401 작업의 기록이 실려 있다.
 * 숫자는 글에 있는 값만 쓴다(최근 4개, 160자, 1,200자·24줄).
 */
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";
const ZOOM = { path: ["3권 에이전트", "창 관리", "차오른 창"], origin: { x: 222, y: 25 } } as const;

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "art-claw-compact",
  tag: "5장 사례",
  question: "긴 기록을 어떻게 줄일까?",
  scenes: [
    {
      label: "갈라짐",
      title: "차오른 창에서 갈라진 Claw Code 압축 사례",
      subtitle: "로그인 401 작업 하나를 따라간다",
      diagram: {
        nodes: [
          { id: "req", label: "요청 하나", role: "로그인 401", x: C[0], y: R[0], tone: "accent" },
          { id: "win", label: "차오른 창", role: "5장 주 흐름", x: C[1], y: R[0], tone: "muted" },
          { id: "claw", label: "압축 사례", role: "기록을 다시 짬", x: C[1], y: R[1], tone: "accent" },
          { id: "ws", label: "작업 폴더", role: "수정은 남음", x: C[0], y: R[1] },
        ],
        edges: [{ from: "req", to: "win" }, { from: "win", to: "claw", label: "갈라짐", dashed: true }],
        pulses: [{ from: "win", to: "claw", kind: "request" }],
        zoom: ZOOM,
        highlight: ["claw", "ws"],
      },
      takeaway: "**압축 사례**는 창을 줄일 뿐 수정은 되돌리지 않는다",
      narration: "5장 주 흐름의 차오른 창에서 갈라진 사례다. 로그인 401 요청 하나의 기록을 Claw Code가 줄여도 작업 폴더의 수정은 그대로 남는다.",
      mentions: ["압축 사례", "차오른 창", "요청 하나", "작업 폴더"],
    },
    {
      label: "한 번 압축",
      title: "앞부분은 요약하고 최근 4개는 원문으로 남긴다",
      subtitle: "compact_session은 규칙으로 뽑는다",
      diagram: {
        nodes: [
          { id: "req", label: "요청 하나", role: "로그인 401", x: C[0], y: R[0] },
          { id: "win", label: "차오른 창", role: "5장 주 흐름", x: C[1], y: R[0], tone: "muted" },
          { id: "claw", label: "압축 사례", role: "규칙으로 뽑음", x: C[1], y: R[1], tone: "accent" },
          { id: "ws", label: "작업 폴더", role: "수정은 남음", x: C[0], y: R[1], tone: "muted" },
          { id: "out", label: "새 창", role: "요약+최근 4개", x: C[1], y: R[2], tone: "accent" },
        ],
        edges: [{ from: "req", to: "win" }, { from: "win", to: "claw", label: "갈라짐", dashed: true }, { from: "claw", to: "out" }],
        pulses: [{ from: "claw", to: "out", kind: "payload" }],
        highlight: ["out"],
      },
      takeaway: "**새 창**은 요약과 최근 원문 4개를 이어 붙인 것이다",
      narration: "압축 사례의 compact_session은 오래된 메시지를 규칙으로 요약하고 최근 4개를 원문으로 붙여 새 창을 만든다. 도구 호출과 결과는 짝으로 남긴다.",
      mentions: ["압축 사례", "새 창", "최근 4개"],
    },
    {
      label: "또 압축",
      title: "다시 차면 이전 highlight를 같은 층에 둔다",
      subtitle: "요약 안에 요약을 넣지 않는다",
      diagram: {
        nodes: [
          { id: "req", label: "요청 하나", role: "로그인 401", x: C[0], y: R[0] },
          { id: "win", label: "차오른 창", role: "5장 주 흐름", x: C[1], y: R[0], tone: "muted" },
          { id: "claw", label: "압축 사례", role: "규칙으로 뽑음", x: C[1], y: R[1], tone: "muted" },
          { id: "ws", label: "작업 폴더", role: "수정은 남음", x: C[0], y: R[1], tone: "muted" },
          { id: "out", label: "새 창", role: "요약+최근 4개", x: C[1], y: R[2], tone: "base" },
          { id: "again", label: "2차 압축", role: "핵심 줄 펼침", x: C[0], y: R[2], tone: "accent" },
        ],
        edges: [{ from: "req", to: "win" }, { from: "win", to: "claw", label: "갈라짐", dashed: true }, { from: "claw", to: "out" }, { from: "out", to: "again" }],
        pulses: [{ from: "out", to: "again", kind: "payload" }],
        highlight: ["again"],
      },
      takeaway: "**2차 압축**은 이전 요약을 감싸지 않고 펼친다",
      narration: "새 창이 다시 차면 2차 압축이 돈다. 이전 핵심 줄은 같은 층에 두고 새 구간의 요약을 붙이며, 이전 timeline은 버린다.",
      mentions: ["새 창", "2차 압축", "핵심 줄"],
    },
    {
      label: "검사",
      title: "별도 도구와 채택 전 검사는 따로 본다",
      subtitle: "줄 예산 도구는 이 경로에 없다",
      diagram: {
        nodes: [
          { id: "req", label: "요청 하나", role: "로그인 401", x: C[0], y: R[0] },
          { id: "win", label: "차오른 창", role: "5장 주 흐름", x: C[1], y: R[0], tone: "muted" },
          { id: "claw", label: "압축 사례", role: "규칙으로 뽑음", x: C[1], y: R[1], tone: "muted" },
          { id: "ws", label: "작업 폴더", role: "수정은 남음", x: C[0], y: R[1], tone: "muted" },
          { id: "out", label: "새 창", role: "요약+최근 4개", x: C[1], y: R[2], tone: "muted" },
          { id: "again", label: "2차 압축", role: "핵심 줄 펼침", x: C[0], y: R[2], tone: "base" },
          { id: "check", label: "복원 검사", role: "401이 남았나", x: C[0], y: R[3], tone: "accent" },
          { id: "help", label: "줄 예산 도구", role: "연결 안 됨", x: C[1], y: R[3], tone: "warn" },
        ],
        edges: [{ from: "req", to: "win" }, { from: "win", to: "claw", label: "갈라짐", dashed: true }, { from: "claw", to: "out" }, { from: "out", to: "again" }, { from: "again", to: "check" }],
        pulses: [{ from: "again", to: "check", kind: "request" }],
        highlight: ["check", "help"],
      },
      takeaway: "**복원 검사**를 통과해야 새 창을 믿는다",
      narration: "summary_compression.rs의 줄 예산 도구는 이 경로에 연결돼 있지 않다. 그래서 401 실패와 권한이 남았는지 보는 복원 검사를 따로 둔다.",
      mentions: ["줄 예산 도구", "복원 검사", "401"],
    },
  ],
};
