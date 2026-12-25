import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
// 격자 상수는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: code-mode-definition(5절, 프로그램이 도구를 부르면 실행이 멈추고 내 앱이 결과를 보낸다) → code-mode-cost(6절, 요약 150토큰).
 * 사례: 30일 CI 기록 10,000행(100,000토큰)에서 test_total이 실패한 실행 25개의 로그를 모으는 일. 숫자는 ../../agent-code-mode.tsx 머리 주석과 같고 모두 가정이다.
 * 요청·제어(분홍 원)와 실제로 옮겨지는 값(하늘색 네모)을 나눠 그린다.
 */
const MODEL = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "model", label: "모델", role, x: C[0], y: R[0], tone }) ;
const ENV = (role: string, tone: ShortNode["tone"] = "accent"): ShortNode => ({ id: "env", label: "실행 환경", role, x: C[1], y: R[0], tone });
const APP = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "app", label: "내 앱", role, x: C[1], y: R[1], tone });
const TOOL: ShortNode = { id: "tool", label: "도구 서버", role: "CI 기록", x: C[0], y: R[1] };

export const CODE_PROGRAM_SHORT: ShortExplainerSpec = {
  id: "code-mode-program-flow",
  tag: "7장 · 프로그램 호출",
  question: "프로그램이 도구를 부를 때 누가 무엇을 할까?",
  scenes: [
    {
      label: "프로그램",
      title: "모델이 프로그램을 써서 환경에 맡긴다",
      subtitle: "프로그램은 250토큰이다",
      diagram: {
        nodes: [MODEL("프로그램을 씀"), ENV("프로그램 실행")],
        edges: [{ from: "model", to: "env" }],
        pulses: [{ from: "model", to: "env", kind: "payload" }],
        marks: [{ x: 144, y: 118, text: "250토큰 프로그램", anchor: "middle" }],
        highlight: ["model", "env"],
      },
      takeaway: "모델은 **프로그램** 하나를 환경에 넘긴다",
      narration: "모델은 도구를 하나씩 고르지 않고 250토큰짜리 프로그램을 쓴다. 그 프로그램은 제공사의 실행 환경이 돌린다.",
      mentions: ["모델", "실행 환경", "프로그램"],
    },
    {
      label: "멈춤",
      title: "도구를 부르는 줄에서 실행이 멈춘다",
      subtitle: "응답으로 tool_use가 돌아온다",
      diagram: {
        nodes: [MODEL("기다림", "muted"), ENV("호출에서 멈춤", "warn"), APP("호출을 받음")],
        edges: [{ from: "model", to: "env", dir: "none" }, { from: "env", to: "app", label: "호출" }],
        pulses: [{ from: "env", to: "app", kind: "request" }],
        marks: [{ x: 2, y: 190, text: "응답은 tool_use 블록", anchor: "start" }],
        highlight: ["app"],
      },
      takeaway: "프로그램이 도구를 부르면 **내 앱**에 요청이 온다",
      narration: "프로그램이 도구를 부르는 줄에 닿으면 실행이 멈추고, API가 tool_use 블록을 내 앱에 돌려준다. 프로그램은 제공사 쪽에서 돌아도 도구는 내 앱이 실행한다.",
      mentions: ["내 앱", "tool_use"],
    },
    {
      label: "실행",
      title: "내 앱이 도구를 실행해 결과를 받는다",
      subtitle: "인자와 권한은 여기서 검사한다",
      diagram: {
        nodes: [MODEL("기다림", "muted"), ENV("호출에서 멈춤", "muted"), APP("도구를 실행", "accent"), TOOL],
        edges: [{ from: "env", to: "app", dir: "none" }, { from: "app", to: "tool", dir: "both" }],
        pulses: [{ from: "app", to: "tool", kind: "request" }, { from: "tool", to: "app", kind: "payload", delay: 0.8 }],
        highlight: ["tool"],
      },
      takeaway: "도구는 **내 앱**이 실행하고 검사도 여기서 한다",
      narration: "내 앱이 도구 서버를 호출해 결과를 받는다. 프로그램이 부른 호출이어도 인자와 권한을 확인하는 곳은 프로그램 안이 아니라 내 앱이다.",
      mentions: ["내 앱", "도구 서버"],
    },
    {
      label: "이어감",
      title: "결과를 환경으로 보내면 프로그램이 이어진다",
      subtitle: "같은 왕복이 26번 돈다",
      diagram: {
        nodes: [MODEL("기다림", "muted"), ENV("이어서 실행"), APP("결과를 보냄"), TOOL],
        edges: [{ from: "env", to: "app", dir: "both" }, { from: "app", to: "tool", dir: "none" }],
        pulses: [{ from: "app", to: "env", kind: "payload", label: "결과" }],
        marks: [{ x: 2, y: 190, text: "결과는 모델 창에 안 감", anchor: "start", tone: "warn" }],
        highlight: ["env"],
      },
      takeaway: "결과는 **실행 환경** 안에서만 쓰이고 모델 창에는 가지 않는다",
      narration: "내 앱이 결과를 보내면 프로그램은 멈춘 줄부터 이어서 돈다. 조회 결과 1만 행과 로그 25개는 환경 안에서 걸러질 뿐 모델 창에는 들어가지 않는다.",
      mentions: ["실행 환경", "결과"],
    },
    {
      label: "출력",
      title: "마지막 출력만 모델에 돌아온다",
      subtitle: "다섯 줄 요약은 150토큰이다",
      diagram: {
        nodes: [MODEL("150토큰만 읽음", "accent"), ENV("프로그램 끝"), APP("결과를 보냄", "muted"), TOOL],
        edges: [{ from: "env", to: "model", label: "요약" }, { from: "env", to: "app", dir: "none" }, { from: "app", to: "tool", dir: "none" }],
        pulses: [{ from: "env", to: "model", kind: "payload" }],
        highlight: ["model"],
      },
      takeaway: "모델은 요약 **150**토큰만 읽는다",
      narration: "프로그램이 끝나면 다섯 줄 요약만 출력으로 모델에 돌아와 150토큰을 읽는다. 직접 호출이었다면 231,000토큰이 지나갈 일이다.",
      mentions: ["모델", "요약"],
    },
  ],
};
