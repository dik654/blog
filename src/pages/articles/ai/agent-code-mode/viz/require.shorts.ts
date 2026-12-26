import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 본문 대응: requirements(7절). 제공사 문서의 조건만 옮긴다. */
const SANDBOX = (role: string, tone: ShortNode["tone"] = "base"): ShortNode => ({ id: "box", label: "샌드박스", role, x: C[0], y: R[0], tone });
const APP = (role: string, tone: ShortNode["tone"] = "base"): ShortNode => ({ id: "app", label: "내 앱", role, x: C[1], y: R[0], tone });
const TOOL: ShortNode = { id: "tool", label: "도구", role: "내 쪽에서 실행", x: C[1], y: R[1] };

export const REQUIRE_SHORT: ShortExplainerSpec = {
  id: "code-mode-require",
  tag: "7장 · 실행 조건",
  question: "코드를 돌릴 때 무엇이 필요할까?",
  scenes: [
    {
      label: "가두기",
      title: "모델이 쓴 코드는 가둬서 돌린다",
      subtitle: "믿을 수 없는 코드",
      diagram: {
        nodes: [SANDBOX("코드를 가둠", "accent"), APP("아직 조용함", "muted")],
        marks: [{ x: 2, y: 100, text: "네트워크·파일 없음", anchor: "start" }],
        highlight: ["box"],
      },
      takeaway: "모델이 쓴 코드는 **샌드박스**에서 돈다",
      narration: "OpenAI는 매번 새 격리 런타임에 네트워크, 일반 파일 시스템, 하위 프로세스가 없고 열어 준 도구로만 바깥에 닿는다고 설명한다. 직접 만든 환경이면 샌드박스, 자원 한도, 감시를 내가 갖춰야 한다.",
      mentions: ["샌드박스", "네트워크"],
      textOnly: ["도구"],
    },
    {
      label: "검사",
      title: "도구 인자와 권한은 내 앱이 검사한다",
      subtitle: "도구는 내 쪽에서 돈다",
      diagram: {
        nodes: [SANDBOX("호출에서 멈춤"), APP("인자와 권한 검사", "accent"), TOOL],
        edges: [{ from: "box", to: "app" }, { from: "app", to: "tool" }],
        pulses: [{ from: "box", to: "app", kind: "request" }],
        marks: [{ x: 2, y: 160, text: "tool_use 블록", anchor: "start" }],
        highlight: ["app"],
      },
      takeaway: "검사 지점은 프로그램 안이 아니라 **내 앱**이다",
      narration: "프로그램이 제공사에서 돌아도 도구를 부르면 tool_use가 내 앱에 돌아오고 내 앱이 결과를 보낸다. 그래서 인자와 권한은 내 앱에서 확인한다.",
      mentions: ["내 앱", "tool_use"],
    },
    {
      label: "호출자",
      title: "caller 필드로 누가 불렀는지 가린다",
      subtitle: "막는 장치는 아니다",
      diagram: {
        nodes: [SANDBOX("프로그램 호출"), APP("caller 확인", "accent"), TOOL, { id: "model", label: "모델 직접", role: "직접 호출", x: C[0], y: R[1] }],
        edges: [{ from: "box", to: "app" }, { from: "app", to: "tool" }],
        pulses: [{ from: "box", to: "app", kind: "request" }],
        marks: [{ x: 2, y: 160, text: "allowed_callers는 안내", anchor: "start", tone: "warn" }],
        highlight: ["model"],
      },
      takeaway: "**allowed_callers**는 호출을 막지 않는다",
      narration: "tool_use의 caller 필드가 모델 직접 호출과 코드 실행의 호출을 가려 준다. allowed_callers는 보이는 방식의 안내일 뿐이라 어떤 도구에도 직접 호출이 올 수 있게 준비해야 한다.",
      mentions: ["allowed_callers", "caller", "직접 호출"],
      textOnly: ["도구"],
    },
    {
      label: "쓰기",
      title: "쓰기와 승인은 직접 호출로 남긴다",
      subtitle: "루프 안의 쓰기는 안 보인다",
      diagram: {
        nodes: [SANDBOX("읽기만 처리", "muted"), APP("직접 호출 받음"), { id: "ok", label: "승인", role: "사람이 허락", x: C[1], y: R[1], tone: "warn" }, { id: "model", label: "모델 직접", role: "쓰기 요청", x: C[0], y: R[1], tone: "accent" }],
        edges: [{ from: "model", to: "app", dir: "none" }, { from: "app", to: "ok" }],
        pulses: [{ from: "app", to: "ok", kind: "request" }],
        highlight: ["ok"],
      },
      takeaway: "쓰기는 사람의 **승인**을 거쳐 한 번씩 실행한다",
      narration: "프로그램의 for문이 파일 수정을 25번 부르면 사람은 중간을 볼 수 없고 되돌릴 수 없는 결과가 남는다. 그래서 쓰기는 직접 호출로 남겨 승인한다.",
      mentions: ["승인", "직접 호출"],
    },
  ],
};
