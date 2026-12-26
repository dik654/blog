// 장면 1 overview, 장면 2 slash-commands, 장면 3 rendering, 장면 4 init
/**
 * 글 머리 큰 그림: ai/claw-cli(3권 1장 곁가지). 장 흐름(chapter:agent-loop)의 '도구 루프' 칸에서 갈라진다.
 * 주인공 '요청 하나'는 장 흐름과 같은 이름·같은 말(테스트 고쳐 줘)이다.
 */
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const ZOOM = { path: ["3권 에이전트", "도구 루프", "갈라짐"], origin: { x: 222, y: 25 } } as const;

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "art-claw-cli",
  tag: "1장 사례",
  question: "입력 한 줄은 어디로?",
  scenes: [
    {
      label: "갈라짐",
      title: "테스트 고쳐 줘는 CLI를 거쳐 루프로 들어간다",
      subtitle: "1장 도구 루프 칸에서 갈라짐",
      diagram: {
        nodes: [{ id: "a", label: "요청 하나", role: "테스트 고쳐 줘", x: C[0], y: R[0], tone: "base" }, { id: "loop", label: "도구 루프", role: "1장 칸", x: C[1], y: R[0], tone: "muted" }, { id: "c", label: "CLI", role: "입력을 가름", x: C[1], y: R[1], tone: "accent" }],
        edges: [{ from: "a", to: "loop", dashed: true }, { from: "a", to: "c" }],
        pulses: [{ from: "a", to: "c", kind: "request" }],
        highlight: ["c"], zoom: ZOOM,
      },
      takeaway: "**CLI**가 입력의 갈 곳을 먼저 정한다",
      narration: "1장 도구 루프 칸에서 갈라지는 글이다. CLI는 일반 요청 하나는 model turn으로, slash command는 로컬 명령으로, EOF는 종료로 보낸다.",
      mentions: ["도구 루프", "요청 하나", "CLI"],
    },
    {
      label: "로컬 명령",
      title: "/status는 모델에게 가지 않는다",
      subtitle: "registry에서 끝남",
      diagram: {
        nodes: [{ id: "a", label: "/status", role: "slash 입력", x: C[0], y: R[0], tone: "base" }, { id: "c", label: "CLI", role: "입력을 가름", x: C[1], y: R[1], tone: "base" }, { id: "h", label: "handler", role: "로컬에서 처리", x: C[1], y: R[2], tone: "accent" }],
        edges: [{ from: "a", to: "c" }, { from: "c", to: "h" }],
        pulses: [{ from: "c", to: "h", kind: "request" }],
        highlight: ["a", "h"], zoom: ZOOM,
      },
      takeaway: "**handler**가 로컬에서 끝낸다",
      narration: "/status 같은 slash command는 CLI가 등록된 handler를 찾아 처리하므로 model request가 없다.",
      mentions: ["/status", "handler"],
    },
    {
      label: "화면",
      title: "event를 상태로 줄인 뒤에 그린다",
      subtitle: "권장 설계 · TTY와 JSONL",
      diagram: {
        nodes: [{ id: "a", label: "요청 하나", role: "delta 도착", x: C[0], y: R[0], tone: "base" }, { id: "r", label: "reducer", role: "번호순 적용", x: C[1], y: R[1], tone: "accent" }, { id: "v", label: "화면", role: "TTY·JSONL", x: C[1], y: R[2], tone: "base" }],
        edges: [{ from: "a", to: "r" }, { from: "r", to: "v" }],
        pulses: [{ from: "r", to: "v", kind: "request" }],
        highlight: ["r", "v"], zoom: ZOOM,
      },
      takeaway: "**reducer**를 두면 같은 상태를 재현할 수 있다",
      narration: "권장 설계에서는 모델 응답 조각과 tool event를 reducer가 번호순으로 적용하고, 그 상태를 화면과 JSONL로 각각 내보낸다.",
      mentions: ["reducer", "화면"],
    },
    {
      label: "초기화",
      title: "init은 있는 파일을 덮지 않는다",
      subtitle: "없을 때만 만든다",
      diagram: {
        nodes: [{ id: "a", label: "claw init", role: "파일 점검", x: C[0], y: R[0], tone: "base" }, { id: "f", label: "없는 파일", role: "새로 만듦", x: C[1], y: R[1], tone: "accent" }, { id: "k", label: "있는 파일", role: "건너뜀", x: C[0], y: R[1], tone: "store" }],
        edges: [{ from: "a", to: "f" }, { from: "a", to: "k" }],
        pulses: [{ from: "a", to: "k", kind: "request" }],
        highlight: ["f", "k"], zoom: ZOOM,
      },
      takeaway: "**있는 파일**은 그대로 남는다",
      narration: "claw init은 starter 파일이 없을 때만 만들고 기존 CLAUDE.md는 건너뛴다. transaction이나 rollback은 source에서 확인되지 않는다.",
      mentions: ["claw init", "있는 파일"],
    },
  ],
};
