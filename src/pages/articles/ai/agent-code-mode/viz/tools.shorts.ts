import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
// 격자 상수는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: overview(정의가 먼저 찬다) → tool-discovery(찾아서 싣기) → result-passes(큰 결과가 두 번 지난다)
 * → code-mode-definition(프로그램) → code-mode-cost(요약만 온다) → requirements(쓰기는 직접 호출).
 * 사례: "실패한 테스트 하나를 고쳐 달라"에 저장소 도구 서버 다섯 개(도구 60개)를 붙인 작업. 모든 숫자는 설명용 가정이다.
 * 숫자는 ../../agent-code-mode.tsx 머리 주석의 공유 숫자표와 같다.
 * 요청·제어(분홍 원)와 실제로 옮겨지는 값(하늘색 네모)을 나눠 그린다. 가로선에는 라벨이 들어가지 않아 세로선에만 라벨을 둔다.
 */

const MODEL = (role: string, tone: ShortNode["tone"] = "accent"): ShortNode => ({ id: "model", label: "모델", role, x: C[0], y: R[0], tone });
const APP = (role: string): ShortNode => ({ id: "app", label: "내 앱", role, x: C[1], y: R[0] });

export const TOOLS_AT_SCALE_SHORT: ShortExplainerSpec = {
  id: "tools-at-scale",
  tag: "7장 · 도구가 많을 때",
  question: "도구가 60개 늘면 정의와 중간 결과가 창을 채운다. 각각 어떻게 덜어 낼까?",
  scenes: [
    {
      label: "정의",
      title: "첫 요청 전에 정의가 창을 채웁니다",
      subtitle: "도구 서버 다섯 개를 붙인 뒤입니다",
      diagram: {
        nodes: [
          MODEL("요청을 읽음"),
          APP("매 요청 전송"),
          { id: "defs", label: "도구 정의", role: "64개 9,600", x: C[0], y: R[1], tone: "warn" },
        ],
        edges: [{ from: "app", to: "model" }, { from: "defs", to: "model", dir: "none" }],
        pulses: [{ from: "app", to: "model", kind: "payload" }],
        highlight: ["defs"],
      },
      takeaway: "일하기 전에 **9,954 token**이 찹니다(앞 장은 954)",
      narration: "내 앱은 요청마다 도구 정의 64개 9,600 token에 안내 354를 더한 9,954 token을 모델에 보냅니다. 앞 장의 도구 4개일 때는 954 token이었습니다.",
      footnote: "모든 숫자는 설명용 가정입니다.",
      mentions: ["도구 정의", "내 앱"],
    },
    {
      label: "찾기",
      title: "정의는 창고에 두고 필요한 것만 싣습니다",
      subtitle: "모델이 검색 도구로 찾은 정의만 창에 들어옵니다",
      diagram: {
        nodes: [
          MODEL("요청을 읽음"),
          APP("매 요청 전송"),
          { id: "search", label: "검색 도구", role: "찾아서 싣기", x: C[0], y: R[1], tone: "accent" },
          { id: "defs", label: "정의 창고", role: "60개 창 밖", x: C[0], y: R[2], tone: "store" },
        ],
        edges: [
          { from: "app", to: "model" },
          { from: "model", to: "search", dir: "both" },
          { from: "search", to: "defs", dir: "none" },
        ],
        pulses: [
          { from: "model", to: "search", kind: "request", label: "찾기" },
          { from: "search", to: "model", kind: "payload", label: "3개 450", labelSide: "flip", delay: 0.8 },
        ],
        highlight: ["search", "defs"],
      },
      takeaway: "앞부분 **1,104**에 찾은 3개 **450**만 더합니다",
      narration: "정의는 요청에 모두 담겨 가지만 창에는 들어가지 않고 정의 창고에 있습니다. 모델이 검색 도구로 정의 3개를 찾으면 450 token만 창에 더해지고, 앞부분은 954에 검색 도구 150을 더한 1,104입니다.",
      mentions: ["검색 도구", "정의 창고"],
    },
    {
      label: "큰 결과",
      title: "큰 결과가 모델을 두 번 지나갑니다",
      subtitle: "읽고, 다음 인자로 다시 적습니다",
      diagram: {
        nodes: [
          MODEL("10만 읽고 적음"),
          APP("도구를 실행"),
          { id: "search", label: "검색 도구", role: "찾아서 싣기", x: C[0], y: R[1], tone: "muted" },
          { id: "defs", label: "정의 창고", role: "60개 창 밖", x: C[0], y: R[2], tone: "muted" },
          { id: "server", label: "도구 서버", role: "CI 기록", x: C[1], y: R[1], tone: "warn" },
        ],
        edges: [
          { from: "app", to: "model", dir: "both" },
          { from: "app", to: "server", dir: "both" },
          { from: "search", to: "defs", dir: "none" },
        ],
        pulses: [
          { from: "app", to: "server", kind: "request", label: "호출" },
          { from: "server", to: "app", kind: "payload", label: "1만 행", labelSide: "flip", delay: 0.6 },
          { from: "app", to: "model", kind: "payload", delay: 1.2 },
          { from: "model", to: "app", kind: "request", delay: 1.8 },
        ],
        highlight: ["server"],
      },
      takeaway: "1만 행 **100,000 token**이 모델을 지나갑니다",
      narration: "도구 서버가 CI 기록 1만 행을 돌려주면 내 앱이 그대로 모델에 넘겨 100,000 token을 읽게 합니다. 모델은 실패한 실행 25개를 골라 다음 호출의 인자로 다시 적고, 이 결과는 이후 요청에도 실립니다.",
      mentions: ["도구 서버", "내 앱"],
    },
    {
      label: "프로그램",
      title: "모델이 프로그램을 쓰면 호출이 환경 안에서 돕니다",
      subtitle: "도구를 26번 부르는 일이 모델 밖에서 일어납니다",
      diagram: {
        nodes: [
          MODEL("프로그램 250"),
          APP("도구를 실행"),
          { id: "env", label: "실행 환경", role: "프로그램 실행", x: C[0], y: R[1], tone: "accent" },
          { id: "server", label: "도구 서버", role: "CI 기록", x: C[1], y: R[1] },
        ],
        edges: [
          { from: "app", to: "model" },
          { from: "model", to: "env", dir: "both" },
          { from: "env", to: "server", dir: "both" },
        ],
        pulses: [
          { from: "model", to: "env", kind: "payload", label: "프로그램" },
          { from: "env", to: "server", kind: "request", delay: 0.8 },
          { from: "server", to: "env", kind: "payload", delay: 1.4 },
        ],
        highlight: ["env"],
      },
      takeaway: "호출 26번이 **실행 환경 안**에서 돕니다",
      narration: "모델은 도구를 하나씩 고르는 대신 250 token짜리 프로그램을 씁니다. 실행 환경이 도구 서버를 26번 부르는 동안 1만 행과 로그 25개는 환경 안을 오갈 뿐 모델에는 가지 않습니다.",
      mentions: ["실행 환경", "도구 서버"],
    },
    {
      label: "요약",
      title: "창으로는 요약 다섯 줄만 옵니다",
      subtitle: "원본은 환경 안에 남습니다",
      diagram: {
        nodes: [
          MODEL("요약 150 읽음"),
          APP("도구를 실행"),
          { id: "env", label: "실행 환경", role: "걸러서 집계", x: C[0], y: R[1], tone: "accent" },
          { id: "server", label: "도구 서버", role: "CI 기록", x: C[1], y: R[1] },
          { id: "data", label: "원본 1만 행", role: "환경 안에 남음", x: C[0], y: R[2], tone: "store" },
        ],
        edges: [
          { from: "app", to: "model" },
          { from: "model", to: "env", dir: "both" },
          { from: "env", to: "server", dir: "both" },
          { from: "env", to: "data", dir: "none" },
        ],
        pulses: [{ from: "env", to: "model", kind: "payload", label: "5줄 150", labelSide: "flip" }],
        highlight: ["data"],
      },
      takeaway: "모델이 읽는 것은 **150 token**입니다(10만이 아님)",
      narration: "프로그램이 1만 행에서 실패한 25개를 걸러 로그를 모으고 요약 다섯 줄 150 token만 모델에 돌려줍니다. 원본 1만 행 100,000 token은 실행 환경 안에 남습니다.",
      mentions: ["실행 환경", "원본 1만 행"],
    },
    {
      label: "쓰기",
      title: "쓰기와 승인이 필요한 호출은 직접 남깁니다",
      subtitle: "프로그램 안에서 부르지 않습니다",
      diagram: {
        nodes: [
          MODEL("편집을 요청"),
          APP("직접 호출 받음"),
          { id: "env", label: "실행 환경", role: "읽기만 처리", x: C[0], y: R[1], tone: "muted" },
          { id: "approve", label: "승인", role: "사람이 허락", x: C[1], y: R[1], tone: "warn" },
          { id: "server", label: "도구 서버", role: "edit_file", x: C[1], y: R[2] },
          { id: "data", label: "원본 1만 행", role: "환경 안에 남음", x: C[0], y: R[2], tone: "muted" },
        ],
        edges: [
          { from: "model", to: "app", dir: "both" },
          { from: "model", to: "env", dir: "none" },
          { from: "env", to: "data", dir: "none" },
          { from: "app", to: "approve" },
          { from: "approve", to: "server" },
        ],
        pulses: [
          { from: "model", to: "app", kind: "request" },
          { from: "app", to: "approve", kind: "request", label: "쓰기", delay: 0.8 },
          { from: "approve", to: "server", kind: "request", label: "허락 뒤", labelSide: "flip", delay: 1.6 },
        ],
        highlight: ["approve"],
      },
      takeaway: "쓰기는 **직접 호출**로 승인을 거쳐 실행됩니다",
      narration: "파일을 고치는 호출은 프로그램 안에 넣지 않고 모델이 직접 요청합니다. 내 앱이 사람의 승인을 받은 뒤에 도구 서버가 실행하므로 루프 안에서 쓰기가 사람 눈을 지나치지 못합니다.",
      mentions: ["승인", "도구 서버"],
      textOnly: ["직접 호출"],
    },
  ],
};
