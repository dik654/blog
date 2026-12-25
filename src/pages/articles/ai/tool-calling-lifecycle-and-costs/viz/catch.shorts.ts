import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
// 격자 상수는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: small-case(3절 표) → argument-generation-and-invocation(5절 strict) → description-prompt(8절) → error-handling-and-retry(7절).
 * 사례: edit_file 호출이 틀리는 세 가지. 모양은 스키마(strict), 도구 선택은 설명, 값은 내 앱의 실행 직전 검사가 잡는다.
 * 설명은 모델이 읽는 쪽이라 왼쪽, 호출이 지나는 길은 오른쪽 줄에 위에서 아래로 놓는다.
 */
const MODEL = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "model", label: "모델", role, x: C[0], y: R[0], tone });
const CALL = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "call", label: "호출", role, x: C[1], y: R[0], tone });
const SCHEMA = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "schema", label: "스키마", role, x: C[1], y: R[1], tone });
const DESC = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "desc", label: "설명", role, x: C[0], y: R[1], tone });
const APP = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "app", label: "내 앱", role, x: C[1], y: R[2], tone });
const ERR: ShortNode = { id: "err", label: "오류 결과", role: "고칠 방법까지", x: C[0], y: R[2], tone: "accent" };

export const TOOL_CATCH_SHORT: ShortExplainerSpec = {
  id: "tool-call-catch-places",
  tag: "2장 · 틀린 호출",
  question: "틀린 호출 세 가지는 각각 어디서 잡힐까?",
  scenes: [
    {
      label: "호출",
      title: "모델이 호출 하나를 냅니다",
      subtitle: "edit_file을 부르려는 응답입니다",
      diagram: {
        nodes: [MODEL("정의를 읽음"), CALL("edit_file")],
        edges: [{ from: "model", to: "call" }],
        pulses: [{ from: "model", to: "call", kind: "payload" }],
        marks: [{ x: 144, y: 118, text: "모양 · 선택 · 값", anchor: "middle" }],
        highlight: ["model", "call"],
      },
      takeaway: "호출 하나가 **세 자리**를 차례로 지납니다",
      narration: "모델이 정의를 읽고 edit_file을 부르는 호출을 냅니다. 이 호출이 틀릴 수 있는 방식은 모양, 도구 선택, 값 세 가지입니다.",
      mentions: ["모델", "호출", "edit_file"],
    },
    {
      label: "모양",
      title: "모양이 틀린 호출은 스키마가 막습니다",
      subtitle: "새 글 칸이 비면 strict가 서버에서 맞춥니다",
      diagram: {
        nodes: [MODEL("정의를 읽음", "muted"), CALL("새 글 칸 없음", "warn"), SCHEMA("strict로 고정", "accent")],
        edges: [{ from: "model", to: "call", dir: "none" }, { from: "call", to: "schema", label: "검사" }],
        pulses: [{ from: "call", to: "schema", kind: "request" }],
        highlight: ["schema"],
      },
      takeaway: "필수 칸이 빠진 호출은 **strict**가 막습니다",
      narration: "edit_file 호출에 새 글 칸이 없으면 strict가 켜진 서버가 스키마에 맞춰 호출 자체를 만들어 냅니다. 모양이 틀린 호출은 여기서 사라집니다.",
      mentions: ["스키마", "strict", "호출"],
    },
    {
      label: "선택",
      title: "도구 선택이 틀리면 설명을 고칩니다",
      subtitle: "읽을 자리에서 search_code를 불렀습니다",
      diagram: {
        nodes: [MODEL("search_code 선택", "warn"), CALL("엉뚱한 도구", "muted"), SCHEMA("strict로 고정", "muted"), DESC("서너 문장으로", "accent")],
        edges: [{ from: "model", to: "call", dir: "none" }, { from: "call", to: "schema", dir: "none" }, { from: "desc", to: "model", label: "읽음" }],
        pulses: [{ from: "desc", to: "model", kind: "payload" }],
        highlight: ["desc"],
      },
      takeaway: "도구 선택은 스키마가 아니라 **설명**이 바로잡습니다",
      narration: "모델은 설명을 읽고 도구를 고르므로, 읽을 자리에서 search_code를 부른 실수는 스키마가 알 수 없습니다. 설명을 서너 문장으로 늘려 언제 쓰고 언제 쓰지 않는지를 적습니다.",
      mentions: ["설명", "search_code", "모델"],
    },
    {
      label: "값",
      title: "값이 틀린 호출은 스키마를 통과합니다",
      subtitle: "path가 cart.py인데 파일은 src/cart.py입니다",
      diagram: {
        nodes: [MODEL("정의를 읽음", "muted"), CALL("path: cart.py", "warn"), SCHEMA("문자열이면 통과", "muted"), APP("실행 직전 검사", "accent")],
        edges: [{ from: "model", to: "call", dir: "none" }, { from: "call", to: "schema", label: "통과" }, { from: "schema", to: "app", label: "실행" }],
        pulses: [{ from: "schema", to: "app", kind: "request" }],
        highlight: ["app"],
      },
      takeaway: "값이 옳은지는 **내 앱**이 실행 직전에 봅니다",
      narration: "cart.py는 문자열이라 스키마를 통과하지만 저장소에는 없는 파일입니다. 값이 가리키는 대상이 있는지는 내 앱이 실행 직전에 확인합니다.",
      mentions: ["내 앱", "스키마", "통과"],
    },
    {
      label: "알림",
      title: "잡은 실패는 오류 결과로 돌려줍니다",
      subtitle: "모델이 읽고 경로를 고쳐 다시 부릅니다",
      diagram: {
        nodes: [MODEL("고쳐 다시 부름"), CALL("path: cart.py", "muted"), SCHEMA("문자열이면 통과", "muted"), APP("파일을 못 찾음"), ERR],
        edges: [{ from: "model", to: "call", dir: "none" }, { from: "call", to: "schema", dir: "none" }, { from: "schema", to: "app", dir: "none" }, { from: "app", to: "err", label: "알림" }],
        pulses: [{ from: "app", to: "err", kind: "payload" }],
        marks: [{ x: 2, y: 252, text: "다시 부름: src/cart.py", anchor: "start" }],
        highlight: ["err"],
      },
      takeaway: "**오류 결과**에 가까운 경로를 적어 한 번에 복구합니다",
      narration: "내 앱이 파일을 못 찾았다는 사실과 가까운 경로를 오류 결과에 적어 돌려주면, 모델이 읽고 다음 호출에서 경로를 src/cart.py로 고칩니다.",
      mentions: ["오류 결과", "내 앱"],
    },
  ],
};
