import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
// 격자 상수는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: overview(contract) → selection-and-routing(places) → tool-use-loop(parallel) → error-handling-and-retry(error).
 * 사례: "실패한 테스트 test_total 하나를 고쳐 달라"에 도구 넷(read_file, edit_file, run_tests, search_code).
 * 숫자는 tool-calling-lifecycle-and-costs.tsx 머리 주석의 공유 숫자표와 같다.
 * 요청·제어(분홍 원)와 실제로 옮겨지는 값(하늘색 네모)을 나눠 그린다.
 */

const MODEL = (role: string): ShortNode => ({ id: "model", label: "모델", role, x: C[1], y: R[0], tone: "accent" });
const APP = (role: string): ShortNode => ({ id: "app", label: "내 앱", role, x: C[0], y: R[0] });

// ── 1. 도구 정의와 호출의 계약 ─────────────────────────────────
const DEF: ShortNode = { id: "def", label: "도구 정의", role: "이름·설명·스키마", x: C[0], y: R[1], tone: "store" };

export const CONTRACT_SHORT: ShortExplainerSpec = {
  id: "tool-call-contract",
  tag: "2장 · 도구 계약",
  question: "도구 정의에는 무엇을 쓰고, 호출이 틀리면 어디서 잡을까?",
  scenes: [
    {
      label: "정의",
      title: "도구 하나는 세 칸입니다",
      subtitle: "내 앱이 모델에 도구 정의를 보냅니다",
      diagram: {
        nodes: [APP("요청마다 전송"), MODEL("정의를 읽음"), DEF],
        edges: [{ from: "app", to: "model" }, { from: "app", to: "def", dir: "none" }],
        pulses: [{ from: "app", to: "model", kind: "payload" }],
        highlight: ["def"],
      },
      takeaway: "도구 정의는 **이름·설명·스키마** 세 칸입니다",
      narration: "내 앱은 요청마다 도구 정의를 모델에 보냅니다. 도구 정의는 이름·설명·스키마 세 칸이고, 설명에는 언제 쓰는지, 스키마에는 입력 칸을 적습니다.",
      mentions: ["도구 정의", "이름·설명·스키마", "모델"],
    },
    {
      label: "호출",
      title: "모델은 스키마에 맞춰 호출을 냅니다",
      subtitle: "strict를 켜면 형식은 서버가 강제합니다",
      diagram: {
        nodes: [APP("요청마다 전송"), MODEL("호출 제안"), DEF, { id: "strict", label: "strict", role: "형식을 서버가 강제", x: C[1], y: R[1], tone: "accent" }],
        edges: [{ from: "app", to: "model", dir: "both" }, { from: "app", to: "def", dir: "none" }, { from: "strict", to: "model", dashed: true }],
        pulses: [
          { from: "app", to: "model", kind: "payload" },
          { from: "model", to: "app", kind: "request", delay: 0.9 },
        ],
        highlight: ["strict"],
      },
      takeaway: "**strict**를 켜면 호출 형식은 서버가 맞춥니다",
      narration: "모델은 정의를 읽고 이름과 입력값을 담은 호출 제안을 냅니다. strict를 켜면 입력이 스키마 모양을 벗어나지 않도록 서버가 강제합니다.",
      mentions: ["strict", "호출 제안"],
    },
    {
      label: "실행 자리",
      title: "실행하는 자리가 둘로 갈립니다",
      subtitle: "내 앱이 돌리는 도구, 제공사 서버가 돌리는 도구",
      diagram: {
        nodes: [
          APP("호출을 받음"),
          MODEL("호출 제안"),
          { id: "local", label: "내 코드", role: "내 앱이 실행", x: C[0], y: R[1] },
          { id: "remote", label: "제공사 서버", role: "서버 도구 실행", x: C[1], y: R[1], tone: "muted" },
        ],
        edges: [
          { from: "model", to: "app" },
          { from: "app", to: "local" },
          { from: "model", to: "remote" },
        ],
        pulses: [
          { from: "model", to: "app", kind: "request" },
          { from: "app", to: "local", kind: "request", delay: 0.6 },
          { from: "model", to: "remote", kind: "request", delay: 0.3 },
        ],
        highlight: ["local", "remote"],
      },
      takeaway: "실행 자리가 **내 앱**과 **제공사 서버**로 갈립니다",
      narration: "내가 정의한 도구는 내 앱의 코드가 실행하고, 웹 검색 같은 서버 도구는 제공사 서버가 실행합니다. 이 글의 네 도구는 모두 내 앱 쪽입니다.",
      mentions: ["내 앱", "제공사 서버"],
    },
    {
      label: "병렬 결과",
      title: "읽기 호출 둘의 결과는 한 메시지입니다",
      subtitle: "독립된 두 호출을 함께 돌립니다",
      diagram: {
        nodes: [
          APP("호출 둘을 받음"),
          MODEL("한 응답에 둘"),
          { id: "local", label: "내 코드", role: "읽기 둘 실행", x: C[0], y: R[1] },
          { id: "res", label: "결과 묶음", role: "한 메시지에 둘", x: C[0], y: R[2], tone: "store" },
        ],
        edges: [
          { from: "model", to: "app" },
          { from: "app", to: "local" },
          { from: "local", to: "res", label: "결과 ①②" },
        ],
        pulses: [
          { from: "model", to: "app", kind: "request" },
          { from: "local", to: "res", kind: "payload" },
          { from: "local", to: "res", kind: "payload", delay: 0.5 },
        ],
        highlight: ["res"],
      },
      takeaway: "결과 둘은 **한 메시지**로 묶어 돌려보냅니다",
      narration: "읽기 호출 둘이 한 응답에 오면 내 코드가 둘을 함께 돌립니다. 결과 둘은 한 메시지에 담은 결과 묶음으로 돌려보냅니다.",
      mentions: ["한 메시지", "결과 묶음"],
    },
    {
      label: "오류 결과",
      title: "실패한 호출은 오류 결과로 돌아갑니다",
      subtitle: "모델은 오류를 읽고 고쳐서 다시 부릅니다",
      diagram: {
        nodes: [
          APP("호출을 받음"),
          MODEL("고쳐 다시 호출"),
          { id: "local", label: "내 코드", role: "실행하다 실패", x: C[0], y: R[1], tone: "warn" },
          { id: "res", label: "오류 결과", role: "is_error=true", x: C[0], y: R[2], tone: "store" },
        ],
        edges: [
          { from: "model", to: "app" },
          { from: "app", to: "local" },
          { from: "local", to: "res", label: "실패" },
        ],
        pulses: [
          { from: "local", to: "res", kind: "payload" },
          { from: "model", to: "app", kind: "request", delay: 0.8 },
        ],
        highlight: ["res"],
      },
      takeaway: "**오류 결과**를 읽은 모델이 고쳐서 다시 부릅니다",
      narration: "도구가 실패하면 예외로 끝내지 않고 is_error를 켠 오류 결과로 돌려줍니다. 모델은 그 글을 읽고 인자를 고쳐 다시 호출합니다.",
      mentions: ["오류 결과", "is_error"],
    },
  ],
};

// ── 2. 도구가 실행되는 자리 ─────────────────────────────────────
export const PLACES_SHORT: ShortExplainerSpec = {
  id: "tool-run-places",
  tag: "2장 · 실행 자리",
  question: "도구 호출은 누가 어디서 실행할까?",
  scenes: [
    {
      label: "내가 정의",
      title: "내가 정의한 도구는 내 앱이 돌립니다",
      subtitle: "read_file, edit_file, run_tests, search_code",
      diagram: {
        nodes: [
          { id: "model", label: "모델", role: "호출 제안", x: C[0], y: R[0], w: 284, tone: "accent" },
          { id: "app", label: "내 앱", role: "내 코드가 실행", x: C[0], y: R[1], w: 284 },
        ],
        edges: [{ from: "model", to: "app", dir: "both" }],
        pulses: [
          { from: "model", to: "app", kind: "request" },
          { from: "app", to: "model", kind: "payload", delay: 0.9 },
        ],
        highlight: ["app"],
      },
      takeaway: "정의한 도구는 **내 앱**이 실행하고 결과를 돌려줍니다",
      narration: "내가 이름과 스키마를 정한 도구는 모델이 호출만 제안하고, 실행은 내 앱의 코드가 합니다. 결과도 내 앱이 모델에 돌려줍니다.",
      mentions: ["내 앱", "모델"],
    },
    {
      label: "제공사 스키마",
      title: "스키마만 제공사가 정한 도구도 있습니다",
      subtitle: "bash, text_editor는 실행이 내 앱입니다",
      diagram: {
        nodes: [
          APP("내 코드가 실행"),
          MODEL("호출 제안"),
          { id: "std", label: "bash·편집기", role: "스키마는 제공사", x: C[0], y: R[1], tone: "store" },
        ],
        edges: [{ from: "model", to: "app" }, { from: "app", to: "std", label: "실행" }],
        pulses: [{ from: "model", to: "app", kind: "request" }, { from: "app", to: "std", kind: "request", delay: 0.6 }],
        highlight: ["std"],
      },
      takeaway: "**스키마는 제공사**가 정해도 실행은 내 앱입니다",
      narration: "bash와 텍스트 편집기 도구는 제공사가 스키마를 정하고 모델을 그 형식에 맞춰 훈련했습니다. 그래도 호출을 실행하는 쪽은 내 앱입니다.",
      mentions: ["스키마는 제공사", "내 앱"],
    },
    {
      label: "서버 도구",
      title: "서버 도구는 제공사 서버가 돌립니다",
      subtitle: "웹 검색, 코드 실행 같은 도구",
      diagram: {
        nodes: [
          APP("내 코드가 실행"),
          MODEL("호출 제안"),
          { id: "std", label: "bash·편집기", role: "스키마는 제공사", x: C[0], y: R[1], tone: "store" },
          { id: "web", label: "웹 검색", role: "서버 도구", x: C[1], y: R[1], tone: "muted" },
        ],
        edges: [
          { from: "model", to: "app" },
          { from: "app", to: "std" },
          { from: "model", to: "web", label: "서버 실행", labelSide: "flip" },
        ],
        pulses: [
          { from: "model", to: "web", kind: "request", delay: 0.5 },
          { from: "web", to: "model", kind: "payload", delay: 1.4 },
        ],
        highlight: ["web"],
      },
      takeaway: "**서버 도구**는 내 앱을 거치지 않고 결과가 옵니다",
      narration: "서버 도구는 제공사 서버가 직접 실행하고, 결과를 같은 응답 안에 담아 줍니다. 내 앱은 그 실행을 처리할 코드가 필요 없습니다.",
      mentions: ["서버 도구", "내 앱"],
    },
    {
      label: "섞였을 때",
      title: "한 묶음에 섞이면 내 도구 결과만 보냅니다",
      subtitle: "서버 도구 결과는 제공사가 이어 붙입니다",
      diagram: {
        nodes: [
          APP("내 코드가 실행"),
          MODEL("호출 제안"),
          { id: "std", label: "bash·편집기", role: "스키마는 제공사", x: C[0], y: R[1], tone: "store" },
          { id: "web", label: "웹 검색", role: "서버 도구", x: C[1], y: R[1], tone: "muted" },
          { id: "mine", label: "내 도구 결과", role: "이것만 돌려보냄", x: C[0], y: R[2], tone: "accent" },
        ],
        edges: [
          { from: "model", to: "app" },
          { from: "app", to: "std" },
          { from: "model", to: "web" },
          { from: "std", to: "mine" },
        ],
        pulses: [{ from: "std", to: "mine", kind: "payload" }],
        highlight: ["mine"],
      },
      takeaway: "한 묶음에 섞이면 **내 도구 결과만** 돌려보냅니다",
      narration: "한 응답에 내 도구 호출과 아직 결과가 없는 서버 도구 호출이 함께 오면, 내 도구 결과만 담아 답합니다. 서버 도구 쪽은 다음 응답에서 이어집니다.",
      mentions: ["내 도구 결과", "서버 도구"],
    },
  ],
};

// ── 3. 병렬 호출과 결과 묶기 ────────────────────────────────────
const PMODEL: ShortNode = { id: "model", label: "모델", role: "한 응답에 호출 둘", x: C[0], y: R[0], w: 284, tone: "accent" };
const CALL1: ShortNode = { id: "r1", label: "읽기 ①", role: "src/cart.py", x: C[0], y: R[1] };
const CALL2: ShortNode = { id: "r2", label: "읽기 ②", role: "test_cart.py", x: C[1], y: R[1] };
const RUN = (role: string): ShortNode => ({ id: "run", label: "내 코드", role, x: C[0], y: R[2], w: 284 });
const MSG = (role: string): ShortNode => ({ id: "msg", label: "한 메시지", role, x: C[0], y: R[3], w: 284, tone: "store" });
const PEDGES = [{ from: "model", to: "r1" }, { from: "model", to: "r2" }] as const;
const RUNEDGES = [{ from: "r1", to: "run" }, { from: "r2", to: "run" }] as const;

export const PARALLEL_SHORT: ShortExplainerSpec = {
  id: "tool-parallel-results",
  tag: "2장 · 병렬 호출",
  question: "읽기 호출 둘이 한 응답에 오면 결과는 어떻게 돌려줄까?",
  scenes: [
    {
      label: "호출 둘",
      title: "한 응답에 읽기 호출이 둘 옵니다",
      subtitle: "구현 파일과 테스트 파일",
      diagram: {
        nodes: [PMODEL, CALL1, CALL2],
        edges: [...PEDGES],
        pulses: [{ from: "model", to: "r1", kind: "request" }, { from: "model", to: "r2", kind: "request", delay: 0.3 }],
        highlight: ["r1", "r2"],
      },
      takeaway: "모델이 **읽기 호출 둘**을 한 응답에 냅니다",
      narration: "코드를 고치려면 구현과 테스트를 모두 읽어야 해서, 모델은 서로 기다릴 필요가 없는 읽기 ①과 읽기 ②를 한 응답에 냅니다.",
      mentions: ["읽기 ①", "읽기 ②", "모델"],
    },
    {
      label: "함께 실행",
      title: "둘은 서로 기다릴 이유가 없습니다",
      subtitle: "동시에 돌려도 되고 차례로 돌려도 됩니다",
      diagram: {
        nodes: [PMODEL, CALL1, CALL2, RUN("둘을 함께 실행")],
        edges: [...PEDGES, ...RUNEDGES],
        pulses: [{ from: "r1", to: "run", kind: "request" }, { from: "r2", to: "run", kind: "request" }],
        highlight: ["run"],
      },
      takeaway: "독립된 읽기는 **함께** 돌려도 됩니다",
      narration: "API는 실행 순서를 정하지 않습니다. 읽기처럼 서로 영향을 주지 않는 호출은 내 코드가 함께 돌려 기다리는 시간을 줄일 수 있습니다.",
      mentions: ["내 코드"],
    },
    {
      label: "결과 묶기",
      title: "결과 둘을 한 메시지에 담습니다",
      subtitle: "호출마다 결과 하나씩, 빠짐없이",
      diagram: {
        nodes: [PMODEL, CALL1, CALL2, RUN("둘을 함께 실행"), MSG("결과 ①②를 함께")],
        edges: [...PEDGES, ...RUNEDGES, { from: "run", to: "msg" }],
        pulses: [{ from: "run", to: "msg", kind: "payload" }, { from: "run", to: "msg", kind: "payload", delay: 0.5 }],
        highlight: ["msg"],
      },
      takeaway: "호출마다 **결과 하나**를 한 메시지에 담습니다",
      narration: "읽기 ①과 ②의 결과를 따로 보내지 않고 한 메시지에 함께 담습니다. 호출 하나라도 결과가 빠지면 API가 요청을 거절합니다.",
      mentions: ["한 메시지"],
      textOnly: ["API"], // 거절 규칙은 글로만 설명한다.
    },
    {
      label: "ID로 짝짓기",
      title: "결과는 호출 ID로 짝을 짓습니다",
      subtitle: "결과 블록이 어떤 글보다 앞에 옵니다",
      diagram: {
        nodes: [PMODEL, CALL1, CALL2, RUN("둘을 함께 실행"), MSG("tool_use_id로 짝, 맨 앞")],
        edges: [...PEDGES, ...RUNEDGES, { from: "run", to: "msg" }],
        pulses: [{ from: "run", to: "msg", kind: "payload" }],
        highlight: ["msg"],
      },
      takeaway: "**tool_use_id**로 짝을 짓고 결과를 맨 앞에 둡니다",
      narration: "돌아온 순서가 아니라 호출의 tool_use_id로 결과를 호출에 잇습니다. 결과를 담은 한 메시지에서 결과 블록은 어떤 글보다 앞에 둡니다.",
      mentions: ["tool_use_id", "한 메시지"],
    },
  ],
};

// ── 4. 오류를 결과로 돌려주기 ───────────────────────────────────
const EMODEL = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "model", label: "모델", role, x: C[0], y: R[0], w: 284, tone: tone ?? "accent" });
const EPATH = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "path", label: "인자 경로", role, x: C[0], y: R[1], w: 284, tone });
const EFAIL: ShortNode = { id: "fail", label: "내 코드", role: "열다가 실패: 파일 없음", x: C[0], y: R[2], w: 284, tone: "warn" };
const EERR: ShortNode = { id: "err", label: "오류 결과", role: "가까운 경로 src/cart.py", x: C[0], y: R[3], w: 284, tone: "store" };
const E1 = [{ from: "model", to: "path" }] as const;

export const ERROR_SHORT: ShortExplainerSpec = {
  id: "tool-error-result",
  tag: "2장 · 오류 결과",
  question: "도구가 실패하면 모델이 고칠 수 있게 무엇을 돌려줄까?",
  scenes: [
    {
      label: "틀린 호출",
      title: "edit_file이 틀린 경로로 불립니다",
      subtitle: "형식은 맞지만 cart.py는 없는 파일입니다",
      diagram: {
        nodes: [EMODEL("edit_file을 부름"), EPATH("cart.py (형식은 맞음)")],
        edges: [...E1],
        pulses: [{ from: "model", to: "path", kind: "request" }],
        highlight: ["path"],
      },
      takeaway: "형식은 맞아도 **경로 값**이 틀릴 수 있습니다",
      narration: "모델이 edit_file을 인자 경로 cart.py로 불렀습니다. 문자열이라 형식은 맞지만, 저장소에 그 경로의 파일은 없습니다.",
      mentions: ["edit_file", "인자 경로"],
      textOnly: ["경로 값"], // 그림의 "인자 경로"가 경로 값이다.
    },
    {
      label: "실행 실패",
      title: "내 코드가 파일을 못 찾습니다",
      subtitle: "실패를 숨기지 않고 잡습니다",
      diagram: {
        nodes: [EMODEL("edit_file을 부름"), EPATH("cart.py (형식은 맞음)"), EFAIL],
        edges: [...E1, { from: "path", to: "fail" }],
        pulses: [{ from: "path", to: "fail", kind: "request" }],
        highlight: ["fail"],
      },
      takeaway: "실패는 **잡아서** 모델에게 알려야 합니다",
      narration: "내 코드가 파일을 열다가 실패합니다. 여기서 프로그램을 멈추지 않고 실패를 잡아, 모델이 읽을 수 있는 글로 바꿉니다.",
      mentions: ["내 코드", "모델"],
    },
    {
      label: "오류 결과",
      title: "오류에 다음 행동을 적습니다",
      subtitle: "무엇이 틀렸고 무엇을 하면 되는지",
      diagram: {
        nodes: [EMODEL("edit_file을 부름"), EPATH("cart.py (형식은 맞음)"), EFAIL, EERR],
        edges: [...E1, { from: "path", to: "fail" }, { from: "fail", to: "err" }],
        pulses: [{ from: "fail", to: "err", kind: "payload" }],
        highlight: ["err"],
      },
      takeaway: "오류 결과에 **가까운 경로**까지 적습니다",
      narration: "오류 결과에는 파일이 없다는 사실과 가까운 경로 src/cart.py를 함께 적고 is_error를 켭니다. failed라고만 쓰면 모델은 다음 행동을 추측해야 합니다.",
      mentions: ["오류 결과", "가까운 경로"],
      textOnly: ["is_error"], // 깃발 이름은 글로만 부른다. 그림은 오류 결과 상자로 대신한다.
    },
    {
      label: "고쳐 재호출",
      title: "모델이 경로를 고쳐 다시 부릅니다",
      subtitle: "재시도 횟수는 상한을 둡니다",
      diagram: {
        nodes: [EMODEL("고쳐 다시 호출"), EPATH("src/cart.py (고친 경로)", "accent"), EFAIL, EERR],
        edges: [...E1, { from: "path", to: "fail" }, { from: "fail", to: "err" }],
        pulses: [{ from: "model", to: "path", kind: "request" }],
        highlight: ["model", "path"],
      },
      takeaway: "모델은 **고친 경로**로 한 번에 복구합니다",
      narration: "모델은 오류 결과를 읽고 경로를 src/cart.py로 바꿔 다시 호출합니다. 같은 실패가 반복되지 않도록 재시도 횟수에는 상한을 둡니다.",
      mentions: ["고친 경로", "오류 결과"],
      textOnly: ["재시도"], // 상한은 본문에서 다룬다.
    },
  ],
};
