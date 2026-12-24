import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
// 격자 상수는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: overview(세션이 끝나면) → memo(메모 한 줄) → layers·injection-budget(작은 색인) → memo(필요할 때 읽기)
 *   → lifecycle(오프라인 정리) → wrong-note(틀린 메모).
 * 사례: "실패한 테스트 하나를 고쳐 달라". 어제 알아낸 "테스트 전에 DB를 띄운다"가 오늘 새 세션에 전해지는 길.
 * 숫자는 ../../agent-memory-lifecycle.tsx 머리 주석의 공유 숫자표와 같다(모두 가정).
 * 요청·제어(분홍 원)와 실제로 옮겨지는 값(하늘색 네모)을 나눠 그린다.
 */

const SESSION = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "session", label: "어제 세션", role, x: C[0], y: R[0], tone });
const LOG: ShortNode = { id: "log", label: "기록", role: "대화 전체", x: C[1], y: R[0], tone: "store" };
const MEMO = (role: string, tone: ShortNode["tone"] = "store"): ShortNode => ({ id: "memo", label: "메모 파일", role, x: C[0], y: R[1], tone });
const SWEEP: ShortNode = { id: "sweep", label: "오프라인 정리", role: "세션 밖에서 실행", x: C[1], y: R[1], tone: "accent" };
const NEXT = (role: string, tone: ShortNode["tone"] = "base"): ShortNode => ({ id: "next", label: "새 세션", role, x: C[0], y: R[2], tone });
const INDEX = (role: string, tone: ShortNode["tone"] = "accent"): ShortNode => ({ id: "index", label: "작은 색인", role, x: C[1], y: R[2], tone });

export const MEMORY_LAYERS_SHORT: ShortExplainerSpec = {
  id: "agent-memory-layers",
  tag: "8장 · 메모리와 지시 파일",
  question: "어제 알아낸 것을 오늘 새 세션은 어떻게 알까?",
  scenes: [
    {
      label: "끝남",
      title: "세션이 끝나면 창은 사라집니다",
      subtitle: "남는 것은 기록뿐입니다",
      diagram: {
        nodes: [SESSION("끝나면 창이 사라짐", "muted"), LOG, NEXT("빈 창에서 시작", "muted")],
        edges: [{ from: "session", to: "log", label: "남김" }],
        pulses: [{ from: "session", to: "log", kind: "payload" }],
        highlight: ["log"],
      },
      takeaway: "창은 사라지고 **기록**만 남습니다",
      narration: "어제 세션이 끝나면 모델의 창은 사라지고 대화 전체가 기록으로만 남습니다. 오늘 새 세션은 이 기록을 읽지 않고 빈 창에서 시작합니다.",
      mentions: ["기록", "어제 세션", "새 세션"],
    },
    {
      label: "메모",
      title: "에이전트가 메모 파일에 한 줄 적습니다",
      subtitle: "테스트 전에 DB를 띄운다",
      diagram: {
        nodes: [SESSION("한 줄을 적음"), LOG, MEMO("DB 먼저 띄움"), NEXT("빈 창에서 시작", "muted")],
        edges: [{ from: "session", to: "log" }, { from: "session", to: "memo", label: "한 줄 쓰기" }],
        pulses: [{ from: "session", to: "memo", kind: "payload" }],
        highlight: ["memo"],
      },
      takeaway: "알아낸 것을 **메모 파일**에 한 줄 적습니다",
      narration: "어제 세션이 테스트 전에 DB를 띄워야 한다는 것을 알아내면 메모 파일에 한 줄 쓰기로 남깁니다. 기록 전체가 아니라 다음에 쓸 한 줄입니다.",
      mentions: ["메모 파일", "한 줄 쓰기"],
    },
    {
      label: "색인",
      title: "새 세션에는 작은 색인만 처음부터 실립니다",
      subtitle: "메모 한 줄마다 색인 한 줄",
      diagram: {
        nodes: [SESSION("한 줄을 적음", "muted"), LOG, MEMO("DB 먼저 띄움"), NEXT("색인을 받고 시작"), INDEX("메모 한 줄씩")],
        edges: [{ from: "session", to: "memo", dir: "none" }, { from: "memo", to: "index", dir: "none" }, { from: "index", to: "next", label: "주입" }],
        pulses: [{ from: "index", to: "next", kind: "payload" }],
        highlight: ["index"],
      },
      takeaway: "새 세션은 **작은 색인**만 받고 시작합니다",
      narration: "오늘 새 세션이 시작되면 메모 전체가 아니라 메모마다 한 줄씩 적은 작은 색인만 처음부터 창에 주입됩니다.",
      mentions: ["작은 색인", "새 세션", "주입"],
    },
    {
      label: "읽기",
      title: "필요할 때 색인이 가리키는 메모를 읽습니다",
      subtitle: "테스트를 돌리려는 순간",
      diagram: {
        nodes: [SESSION("한 줄을 적음", "muted"), LOG, MEMO("DB 먼저 띄움"), NEXT("테스트를 돌리려 함", "accent"), INDEX("메모 한 줄씩", "base")],
        edges: [{ from: "next", to: "memo", dir: "both", label: "읽기" }, { from: "memo", to: "index", dir: "none" }, { from: "index", to: "next", dashed: true }],
        pulses: [
          { from: "next", to: "memo", kind: "request" },
          { from: "memo", to: "next", kind: "payload", delay: 0.8 },
        ],
        highlight: ["memo"],
      },
      takeaway: "색인이 가리킨 **메모 파일**을 그때 읽습니다",
      narration: "새 세션이 테스트를 돌리려는 순간 색인에서 DB 메모를 찾아 읽기를 요청합니다. 메모 본문은 필요한 때에만 창에 들어옵니다.",
      mentions: ["메모 파일", "읽기"],
    },
    {
      label: "정리",
      title: "오프라인 정리가 기록을 읽어 메모를 고칩니다",
      subtitle: "중복은 합치고 낡은 것은 뺍니다",
      diagram: {
        nodes: [SESSION("한 줄을 적음", "muted"), LOG, MEMO("DB 먼저 띄움"), NEXT("테스트를 돌리려 함", "muted"), INDEX("메모 한 줄씩", "base"), SWEEP],
        edges: [{ from: "log", to: "sweep" }, { from: "sweep", to: "memo" }, { from: "memo", to: "index", dir: "none" }, { from: "index", to: "next", dashed: true }],
        pulses: [
          { from: "log", to: "sweep", kind: "payload" },
          { from: "sweep", to: "memo", kind: "payload", delay: 0.8 },
        ],
        highlight: ["sweep"],
      },
      takeaway: "**오프라인 정리**가 메모를 합치고 고칩니다",
      narration: "세션이 없는 시간에 오프라인 정리가 기록을 읽어 메모를 합치고 고칩니다. 색인은 그 결과에 맞춰 다시 짧게 만들어집니다.",
      mentions: ["오프라인 정리", "기록"],
    },
    {
      label: "오염",
      title: "틀린 메모 하나가 모든 세션에 실립니다",
      subtitle: "고치는 길이 있어야 합니다",
      diagram: {
        nodes: [SESSION("한 줄을 적음", "muted"), LOG, MEMO("포트가 틀림", "warn"), NEXT("틀린 줄을 믿음", "warn"), INDEX("틀린 한 줄 포함", "warn"), SWEEP],
        edges: [{ from: "log", to: "sweep" }, { from: "sweep", to: "memo" }, { from: "memo", to: "index", dir: "none" }, { from: "index", to: "next" }],
        pulses: [{ from: "index", to: "next", kind: "payload" }],
        highlight: ["memo"],
      },
      takeaway: "틀린 **메모 파일** 한 줄이 매 세션에 실립니다",
      narration: "메모에 틀린 포트가 한 줄 적히면 색인이 그 줄을 모든 새 세션에 싣습니다. 오프라인 정리가 기록과 대조해 고치는 길이 있어야 합니다.",
      mentions: ["메모 파일", "오프라인 정리"],
    },
  ],
};
