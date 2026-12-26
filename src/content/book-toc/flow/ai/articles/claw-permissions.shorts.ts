// 장면 1 overview, 장면 2 policy, 장면 3 enforcer, 장면 4 context-override
/**
 * 글 머리 큰 그림: ai/claw-permissions(3권 곁가지). 장 흐름(chapter:approval-sandbox)의 '승인·격리' 칸에서 갈라진다.
 * 주인공 '요청 하나'는 장 흐름과 같은 이름이다(로그인 401 수정).
 */
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const ZOOM = { path: ["3권 에이전트", "승인·격리", "갈라짐"], origin: { x: 222, y: 25 } } as const;

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "art-claw-perm",
  tag: "12장 권한",
  question: "누가 실행을 허락할까?",
  scenes: [
    {
      label: "갈라짐",
      title: "model이 낸 수정 제안은 판정을 기다린다",
      subtitle: "12장 승인·격리 칸에서 갈라짐",
      diagram: {
        nodes: [
          { id: "a", label: "요청 하나", role: "로그인 401", x: C[0], y: R[0], tone: "base" },
          { id: "b", label: "승인·격리", role: "12장 칸", x: C[1], y: R[0], tone: "muted" },
          { id: "c", label: "host 판정", role: "실행 전 결정", x: C[1], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "a", to: "b", dashed: true }, { from: "b", to: "c" }],
        pulses: [{ from: "b", to: "c", kind: "request" }],
        highlight: ["c"],
        zoom: ZOOM,
      },
      takeaway: "**요청 하나**의 수정은 **host 판정** 뒤에 실행된다",
      narration: "12장 승인·격리 칸에서 갈라지는 글이다. 요청 하나를 처리하는 model의 edit 제안은 권한이 아니어서 host 판정을 거친다.",
      mentions: ["요청 하나", "승인·격리", "host 판정"],
    },
    {
      label: "판정 순서",
      title: "금지부터 보고 mode를 마지막에 본다",
      subtitle: "deny가 가장 먼저",
      diagram: {
        nodes: [
          { id: "a", label: "요청 하나", role: "edit 제안", x: C[0], y: R[0], tone: "base" },
          { id: "d", label: "deny 검사", role: "목록·rule", x: C[1], y: R[0], tone: "warn" },
          { id: "m", label: "rule·mode", role: "그다음 판정", x: C[1], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "a", to: "d" }, { from: "d", to: "m" }],
        pulses: [{ from: "d", to: "m", kind: "request" }],
        highlight: ["d", "m"],
        zoom: ZOOM,
      },
      takeaway: "**deny 검사**를 지난 뒤에 **rule·mode**를 본다",
      narration: "요청 하나의 edit은 denied_tools와 deny rule을 먼저 지나고, hook 의견, ask·allow rule, mode 순서로 판정한다.",
      mentions: ["요청 하나", "deny 검사", "rule·mode"],
    },
    {
      label: "실행 앞",
      title: "판정은 executor를 열지 말지로 바뀐다",
      subtitle: "enforcer는 선택 사항",
      diagram: {
        nodes: [
          { id: "a", label: "요청 하나", role: "auth.ts edit", x: C[0], y: R[0], tone: "base" },
          { id: "f", label: "enforcer", role: "Allowed·Denied", x: C[1], y: R[0], tone: "accent" },
          { id: "e", label: "executor", role: "파일 수정", x: C[1], y: R[1], tone: "base" },
        ],
        edges: [{ from: "a", to: "f" }, { from: "f", to: "e" }],
        pulses: [{ from: "f", to: "e", kind: "payload" }],
        highlight: ["f"],
        zoom: ZOOM,
      },
      takeaway: "**enforcer**가 **executor** 호출을 가른다",
      narration: "요청 하나의 경로를 읽어 필요한 mode를 정한 뒤 enforcer가 막으면 executor를 시작하지 않는다. 주입되지 않은 경로도 있다.",
      mentions: ["요청 하나", "enforcer", "executor"],
    },
    {
      label: "예외",
      title: "hook과 승인도 상위 deny를 못 지운다",
      subtitle: "실패를 넣어 확인",
      diagram: {
        nodes: [
          { id: "a", label: "요청 하나", role: "승인된 edit", x: C[0], y: R[0], tone: "base" },
          { id: "h", label: "hook·승인", role: "임시 예외", x: C[1], y: R[0], tone: "base" },
          { id: "d", label: "상위 deny", role: "그대로 남음", x: C[1], y: R[1], tone: "warn" },
        ],
        edges: [{ from: "a", to: "h" }, { from: "h", to: "d", dashed: true }],
        highlight: ["d"],
        zoom: ZOOM,
      },
      takeaway: "**hook·승인**은 **상위 deny**를 넘지 못한다",
      narration: "hook의 Allow나 승인이 있어도 요청 하나는 상위 deny를 넘지 못한다. 배포 전에는 실패를 주입해 무단 실행이 없는지 본다.",
      mentions: ["요청 하나", "hook·승인", "상위 deny"],
    },
  ],
};
