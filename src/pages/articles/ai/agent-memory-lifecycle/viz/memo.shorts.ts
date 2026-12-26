import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 본문 대응: memo(2절). 메모 도구 문서의 동작과 설명용 가정(메모 60 token, 8턴 12,000)만 쓴다. */
const MODEL = (role: string, tone: ShortNode["tone"] = "base"): ShortNode => ({ id: "model", label: "모델", role, x: C[0], y: R[0], tone });
const APP = (role: string, tone: ShortNode["tone"] = "base"): ShortNode => ({ id: "app", label: "내 앱", role, x: C[1], y: R[0], tone });
const DIR = (role: string): ShortNode => ({ id: "dir", label: "/memories", role, x: C[1], y: R[1], tone: "store" });

export const MEMORY_MEMO_SHORT: ShortExplainerSpec = {
  id: "memory-memo-tool",
  tag: "8장 · 메모 도구",
  question: "메모는 누가 저장할까?",
  scenes: [
    {
      label: "요청",
      title: "모델이 파일 명령을 요청한다",
      subtitle: "여섯 명령",
      diagram: {
        nodes: [MODEL("create를 요청", "accent"), APP("명령을 받음"), DIR("메모 디렉터리")],
        edges: [{ from: "model", to: "app" }],
        pulses: [{ from: "model", to: "app", kind: "request" }],
        marks: [{ x: 2, y: 190, text: "view · str_replace · delete", anchor: "start" }],
        highlight: ["model"],
      },
      takeaway: "**모델**은 파일 명령을 요청만 한다",
      narration: "모델은 파일을 만들고 읽고 고치고 지우는 명령을 요청한다. 명령은 view, create, str_replace, insert, delete, rename 여섯 개다.",
      mentions: ["모델", "view", "create"],
    },
    {
      label: "실행",
      title: "내 앱이 /memories 아래에서 실행한다",
      subtitle: "저장소는 클라이언트 몫",
      diagram: {
        nodes: [MODEL("결과를 받음"), APP("실행하고 검사", "accent"), DIR("한 줄 60 token")],
        edges: [{ from: "app", to: "dir" }, { from: "app", to: "model" }],
        pulses: [{ from: "app", to: "dir", kind: "payload" }],
        highlight: ["app", "dir"],
      },
      takeaway: "저장은 **내 앱**이 하고 경로도 내 앱이 막는다",
      narration: "내 앱이 명령을 /memories 아래에서 실제로 실행하고 결과를 돌려준다. 경로가 밖으로 벗어나지 않게 막고 크기 상한을 두고 오래 안 읽힌 파일을 지우는 일이 내 책임이다.",
      mentions: ["내 앱", "/memories"],
    },
    {
      label: "읽기",
      title: "새 세션이 한 줄을 읽고 8턴을 건너뛴다",
      subtitle: "60 token 대 12,000 token",
      diagram: {
        nodes: [MODEL("오늘의 새 세션", "accent"), APP("읽어 돌려줌"), DIR("DB 먼저 띄움")],
        edges: [{ from: "dir", to: "app" }, { from: "app", to: "model" }],
        pulses: [{ from: "dir", to: "app", kind: "payload" }, { from: "app", to: "model", kind: "payload", delay: 0.8 }],
        marks: [{ x: 2, y: 190, text: "8 × 1,500 = 12,000", anchor: "start" }],
        highlight: ["dir"],
      },
      takeaway: "한 번만 맞아도 **60 token** 메모가 이긴다",
      narration: "도구가 켜지면 작업 전에 먼저 /memories를 보라는 문장이 시스템 지시에 붙는다. 헤맨 8턴의 기록 12,000 token 대신 60 token 한 줄을 읽는다.",
      mentions: ["/memories", "8", "12,000"],
    },
  ],
};
