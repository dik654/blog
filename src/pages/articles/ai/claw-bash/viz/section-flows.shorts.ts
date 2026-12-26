/**
 * ai/claw-bash의 절 머리 흐름 그림 4개(overview·validation-pipeline·command-intent·sandbox).
 * 구체물은 로그인 401 조사의 rg 명령 하나다. 내용은 각 절 본문에 있는 것만 쓴다.
 */
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

export const BASH_OVERVIEW: ShortExplainerSpec = {
  id: "bash-overview",
  tag: "실행 경계",
  question: "문자열이 effect가 되려면?",
  scenes: [
    {
      label: "제안",
      title: "모델이 가진 것은 실행 제안까지다",
      subtitle: "권한은 host가 준다",
      diagram: {
        nodes: [{ id: "m", label: "모델", role: "명령 제안", x: C[0], y: R[0], tone: "base" }, { id: "h", label: "host 판정", role: "allow·deny", x: C[1], y: R[0], tone: "accent" }, { id: "p", label: "process", role: "처음 effect", x: C[1], y: R[1], tone: "muted" }, { id: "o", label: "관측 결과", role: "exit·출력", x: C[0], y: R[1], tone: "muted" }, { id: "t", label: "회귀 test", role: "401 확인", x: C[0], y: R[2], tone: "muted" }],
        edges: [{ from: "m", to: "h" }],
        pulses: [{ from: "m", to: "h", kind: "request" }],
        highlight: ["h"],
      },
      takeaway: "**모델**의 제안은 **host 판정**을 거친다",
      narration: "모델이 rg 검색 명령을 제안하면 host 판정이 shell 해석과 permission을 따진다. 여기까지는 외부 effect가 없다.",
      mentions: ["모델", "host 판정"],
    },
    {
      label: "실행",
      title: "허용한 뒤에야 process가 생긴다",
      subtitle: "deny면 process가 없다",
      diagram: {
        nodes: [{ id: "m", label: "모델", role: "명령 제안", x: C[0], y: R[0], tone: "base" }, { id: "h", label: "host 판정", role: "allow·deny", x: C[1], y: R[0], tone: "base" }, { id: "p", label: "process", role: "처음 effect", x: C[1], y: R[1], tone: "accent" }, { id: "o", label: "관측 결과", role: "exit·출력", x: C[0], y: R[1], tone: "muted" }, { id: "t", label: "회귀 test", role: "401 확인", x: C[0], y: R[2], tone: "muted" }],
        edges: [{ from: "m", to: "h" }, { from: "h", to: "p" }],
        pulses: [{ from: "h", to: "p", kind: "request" }],
        highlight: ["p"],
      },
      takeaway: "**process**가 생기면서 처음 effect가 난다",
      narration: "허용된 command만 제한한 조건에서 process로 시작한다. deny면 process를 만들지 않는다.",
      mentions: ["process"],
    },
    {
      label: "관측",
      title: "허가 기록과 실제 결과는 다르다",
      subtitle: "stdout·stderr·timeout",
      diagram: {
        nodes: [{ id: "m", label: "모델", role: "명령 제안", x: C[0], y: R[0], tone: "base" }, { id: "h", label: "host 판정", role: "allow·deny", x: C[1], y: R[0], tone: "base" }, { id: "p", label: "process", role: "처음 effect", x: C[1], y: R[1], tone: "base" }, { id: "o", label: "관측 결과", role: "exit·출력", x: C[0], y: R[1], tone: "accent" }, { id: "t", label: "회귀 test", role: "401 확인", x: C[0], y: R[2], tone: "muted" }],
        edges: [{ from: "m", to: "h" }, { from: "h", to: "p" }, { from: "p", to: "o" }],
        pulses: [{ from: "p", to: "o", kind: "request" }],
        highlight: ["o"],
      },
      takeaway: "**관측 결과**는 종료 상태를 나눠 담는다",
      narration: "관측 결과는 stdout·stderr·종료 상태·timeout·잘림을 구분한다. 실행을 허가했다는 기록과는 다른 것이다.",
      mentions: ["관측 결과"],
    },
    {
      label: "확인",
      title: "exit 0만으로 고쳤다고 하지 않는다",
      subtitle: "같은 cwd에서 다시 test",
      diagram: {
        nodes: [{ id: "m", label: "모델", role: "명령 제안", x: C[0], y: R[0], tone: "base" }, { id: "h", label: "host 판정", role: "allow·deny", x: C[1], y: R[0], tone: "base" }, { id: "p", label: "process", role: "처음 effect", x: C[1], y: R[1], tone: "base" }, { id: "o", label: "관측 결과", role: "exit·출력", x: C[0], y: R[1], tone: "base" }, { id: "t", label: "회귀 test", role: "401 확인", x: C[0], y: R[2], tone: "accent" }],
        edges: [{ from: "m", to: "h" }, { from: "h", to: "p" }, { from: "p", to: "o" }, { from: "o", to: "t" }],
        pulses: [{ from: "o", to: "t", kind: "request" }],
        highlight: ["t"],
      },
      takeaway: "**회귀 test**가 통과해야 401을 고친 것이다",
      narration: "같은 수정본과 cwd에서 회귀 test가 통과하고 예상한 diff만 남아야 401을 고쳤다는 결론을 낸다.",
      mentions: ["회귀 test"],
    },
  ],
};

export const BASH_VALIDATION: ShortExplainerSpec = {
  id: "bash-validation",
  tag: "검증 경로",
  question: "검사는 어디에 연결되나?",
  scenes: [
    {
      label: "분류",
      title: "실제 dispatch는 첫 단어로 mode를 정한다",
      subtitle: "pinned tools dispatch",
      diagram: {
        nodes: [{ id: "in", label: "rg 명령", role: "JSON input", x: C[0], y: R[0], tone: "base" }, { id: "c", label: "mode 분류", role: "첫 단어·path", x: C[1], y: R[0], tone: "accent" }, { id: "e", label: "enforcer", role: "있을 때만", x: C[1], y: R[1], tone: "muted" }, { id: "r", label: "run_bash", role: "sh -lc", x: C[0], y: R[1], tone: "muted" }, { id: "v", label: "검증 module", role: "연결 미확인", x: C[0], y: R[2], tone: "muted" }],
        edges: [{ from: "in", to: "c" }],
        pulses: [{ from: "in", to: "c", kind: "request" }],
        highlight: ["c"],
      },
      takeaway: "**mode 분류**가 필요한 권한을 정한다",
      narration: "rg 명령의 JSON input을 읽은 뒤 mode 분류가 첫 단어와 path 신호로 필요한 권한 등급을 정한다.",
      mentions: ["rg 명령", "mode 분류"],
    },
    {
      label: "검사",
      title: "enforcer는 주입됐을 때만 막는다",
      subtitle: "없으면 그대로 통과",
      diagram: {
        nodes: [{ id: "in", label: "rg 명령", role: "JSON input", x: C[0], y: R[0], tone: "base" }, { id: "c", label: "mode 분류", role: "첫 단어·path", x: C[1], y: R[0], tone: "base" }, { id: "e", label: "enforcer", role: "있을 때만", x: C[1], y: R[1], tone: "accent" }, { id: "r", label: "run_bash", role: "sh -lc", x: C[0], y: R[1], tone: "muted" }, { id: "v", label: "검증 module", role: "연결 미확인", x: C[0], y: R[2], tone: "muted" }],
        edges: [{ from: "in", to: "c" }, { from: "c", to: "e" }],
        pulses: [{ from: "c", to: "e", kind: "request" }],
        highlight: ["e"],
      },
      takeaway: "**enforcer**가 없으면 비교 없이 지나간다",
      narration: "enforcer가 있으면 권한이 부족한 명령을 거부한다. 선택 인자라서 없는 경로에서는 이 검사를 건너뛴다.",
      mentions: ["enforcer"],
    },
    {
      label: "실행",
      title: "통과한 명령은 sh -lc로 실행된다",
      subtitle: "process 생성",
      diagram: {
        nodes: [{ id: "in", label: "rg 명령", role: "JSON input", x: C[0], y: R[0], tone: "base" }, { id: "c", label: "mode 분류", role: "첫 단어·path", x: C[1], y: R[0], tone: "base" }, { id: "e", label: "enforcer", role: "있을 때만", x: C[1], y: R[1], tone: "base" }, { id: "r", label: "run_bash", role: "sh -lc", x: C[0], y: R[1], tone: "accent" }, { id: "v", label: "검증 module", role: "연결 미확인", x: C[0], y: R[2], tone: "muted" }],
        edges: [{ from: "in", to: "c" }, { from: "c", to: "e" }, { from: "e", to: "r" }],
        pulses: [{ from: "e", to: "r", kind: "request" }],
        highlight: ["r"],
      },
      takeaway: "**run_bash**가 shell 문자열을 실행한다",
      narration: "검사를 지난 명령은 run_bash를 거쳐 sh -lc로 실행된다. 그래서 거부는 이 앞에서 끝나야 한다.",
      mentions: ["run_bash"],
    },
    {
      label: "별도",
      title: "검증 module은 함수가 있어도 따로 있다",
      subtitle: "production 호출 경로 없음",
      diagram: {
        nodes: [{ id: "in", label: "rg 명령", role: "JSON input", x: C[0], y: R[0], tone: "base" }, { id: "c", label: "mode 분류", role: "첫 단어·path", x: C[1], y: R[0], tone: "base" }, { id: "e", label: "enforcer", role: "있을 때만", x: C[1], y: R[1], tone: "base" }, { id: "r", label: "run_bash", role: "sh -lc", x: C[0], y: R[1], tone: "base" }, { id: "v", label: "검증 module", role: "연결 미확인", x: C[0], y: R[2], tone: "accent" }],
        edges: [{ from: "in", to: "c" }, { from: "c", to: "e" }, { from: "e", to: "r" }],
        highlight: ["v"],
      },
      takeaway: "**검증 module**은 실행 경로에 연결이 확인되지 않는다",
      narration: "bash_validation.rs의 검증 module은 unit test만 확인된다. 함수가 있다는 사실과 실행 전에 강제된다는 사실은 다르다.",
      mentions: ["검증 module"],
    },
  ],
};

export const BASH_INTENT: ShortExplainerSpec = {
  id: "bash-intent",
  tag: "의도 분류",
  question: "첫 단어만 보면 될까?",
  scenes: [
    {
      label: "첫 단어",
      title: "같은 rg로 시작해도 effect는 다르다",
      subtitle: "첫 token은 triage용",
      diagram: {
        nodes: [{ id: "a", label: "rg 검색", role: "읽기로 보임", x: C[0], y: R[0], tone: "base" }, { id: "b", label: "뒤에 붙음", role: "> 또는 | sh", x: C[1], y: R[0], tone: "accent" }, { id: "c", label: "전체 effect", role: "write·Unknown", x: C[1], y: R[1], tone: "muted" }, { id: "d", label: "명시 판정", role: "prompt·deny", x: C[0], y: R[1], tone: "muted" }],
        edges: [{ from: "a", to: "b" }],
        pulses: [{ from: "a", to: "b", kind: "request" }],
        highlight: ["b"],
      },
      takeaway: "**rg 검색** 뒤에 붙는 것이 effect를 바꾼다",
      narration: "rg 검색은 읽기처럼 보인다. 뒤에 붙은 > report.txt는 file을 쓰고 | sh는 결과를 코드로 실행한다.",
      mentions: ["rg 검색"],
    },
    {
      label: "전체",
      title: "shell 전체를 보고 effect를 적는다",
      subtitle: "list·pipeline·expansion",
      diagram: {
        nodes: [{ id: "a", label: "rg 검색", role: "읽기로 보임", x: C[0], y: R[0], tone: "base" }, { id: "b", label: "뒤에 붙음", role: "> 또는 | sh", x: C[1], y: R[0], tone: "base" }, { id: "c", label: "전체 effect", role: "write·Unknown", x: C[1], y: R[1], tone: "accent" }, { id: "d", label: "명시 판정", role: "prompt·deny", x: C[0], y: R[1], tone: "muted" }],
        edges: [{ from: "a", to: "b" }, { from: "b", to: "c" }],
        pulses: [{ from: "b", to: "c", kind: "request" }],
        highlight: ["c"],
      },
      takeaway: "**전체 effect**에는 모르는 부분도 남는다",
      narration: "전체 effect는 shell list와 pipeline을 모두 담아야 한다. 해석하지 못한 부분은 Unknown으로 남긴다.",
      mentions: ["전체 effect"],
    },
    {
      label: "판정",
      title: "Unknown은 자동 허용이 아니다",
      subtitle: "분류는 권한이 아니다",
      diagram: {
        nodes: [{ id: "a", label: "rg 검색", role: "읽기로 보임", x: C[0], y: R[0], tone: "base" }, { id: "b", label: "뒤에 붙음", role: "> 또는 | sh", x: C[1], y: R[0], tone: "base" }, { id: "c", label: "전체 effect", role: "write·Unknown", x: C[1], y: R[1], tone: "base" }, { id: "d", label: "명시 판정", role: "prompt·deny", x: C[0], y: R[1], tone: "accent" }],
        edges: [{ from: "a", to: "b" }, { from: "b", to: "c" }, { from: "c", to: "d" }],
        pulses: [{ from: "c", to: "d", kind: "request" }],
        highlight: ["d"],
      },
      takeaway: "**명시 판정**이 Unknown을 막는다",
      narration: "분류 결과는 신호일 뿐이므로 Unknown과 parse failure는 명시 판정, 곧 prompt나 deny로 보낸다.",
      mentions: ["명시 판정"],
    },
  ],
};

export const BASH_SANDBOX: ShortExplainerSpec = {
  id: "bash-sandbox",
  tag: "실행 격리",
  question: "어디까지 막아 줄까?",
  scenes: [
    {
      label: "launcher",
      title: "pinned 격리는 unshare launcher다",
      subtitle: "bubblewrap·VM이 아니다",
      diagram: {
        nodes: [{ id: "a", label: "허용 명령", role: "sh -lc", x: C[0], y: R[0], tone: "base" }, { id: "b", label: "unshare", role: "namespace", x: C[1], y: R[0], tone: "accent" }, { id: "c", label: "남은 빈틈", role: "mount·자원", x: C[1], y: R[1], tone: "muted" }, { id: "d", label: "정리 확인", role: "descendant", x: C[0], y: R[1], tone: "muted" }, { id: "e", label: "probe", role: "실제 backend", x: C[0], y: R[2], tone: "muted" }],
        edges: [{ from: "a", to: "b" }],
        pulses: [{ from: "a", to: "b", kind: "request" }],
        highlight: ["b"],
      },
      takeaway: "**unshare**가 namespace를 새로 만든다",
      narration: "허용 명령은 unshare launcher 안에서 실행될 수 있다. network 격리는 요청했을 때만 붙는다.",
      mentions: ["허용 명령", "unshare"],
    },
    {
      label: "빈틈",
      title: "namespace만으로 file 접근이 막히지 않는다",
      subtitle: "지원 안 되면 직접 실행",
      diagram: {
        nodes: [{ id: "a", label: "허용 명령", role: "sh -lc", x: C[0], y: R[0], tone: "base" }, { id: "b", label: "unshare", role: "namespace", x: C[1], y: R[0], tone: "base" }, { id: "c", label: "남은 빈틈", role: "mount·자원", x: C[1], y: R[1], tone: "accent" }, { id: "d", label: "정리 확인", role: "descendant", x: C[0], y: R[1], tone: "muted" }, { id: "e", label: "probe", role: "실제 backend", x: C[0], y: R[2], tone: "muted" }],
        edges: [{ from: "a", to: "b" }, { from: "b", to: "c" }],
        pulses: [{ from: "b", to: "c", kind: "request" }],
        highlight: ["c"],
      },
      takeaway: "**남은 빈틈**은 mount 제한과 자원 상한이다",
      narration: "mount 규칙, seccomp, cgroup은 확인되지 않는다. 이 남은 빈틈 때문에 untrusted 명령은 fail-closed가 필요하다.",
      mentions: ["남은 빈틈"],
    },
    {
      label: "정리",
      title: "timeout은 정리 완료의 증거가 아니다",
      subtitle: "child·grandchild",
      diagram: {
        nodes: [{ id: "a", label: "허용 명령", role: "sh -lc", x: C[0], y: R[0], tone: "base" }, { id: "b", label: "unshare", role: "namespace", x: C[1], y: R[0], tone: "base" }, { id: "c", label: "남은 빈틈", role: "mount·자원", x: C[1], y: R[1], tone: "base" }, { id: "d", label: "정리 확인", role: "descendant", x: C[0], y: R[1], tone: "accent" }, { id: "e", label: "probe", role: "실제 backend", x: C[0], y: R[2], tone: "muted" }],
        edges: [{ from: "a", to: "b" }, { from: "b", to: "c" }, { from: "c", to: "d" }],
        pulses: [{ from: "c", to: "d", kind: "request" }],
        highlight: ["d"],
      },
      takeaway: "**정리 확인**은 executor가 따로 맡는다",
      narration: "결과가 timeout으로 돌아와도 descendant가 남을 수 있다. 정리 확인과 effect 대조를 마친 뒤에 다시 실행한다.",
      mentions: ["정리 확인", "descendant"],
    },
    {
      label: "시험",
      title: "실제 backend에 probe를 돌려 확인한다",
      subtitle: "status 값만 믿지 않는다",
      diagram: {
        nodes: [{ id: "a", label: "허용 명령", role: "sh -lc", x: C[0], y: R[0], tone: "base" }, { id: "b", label: "unshare", role: "namespace", x: C[1], y: R[0], tone: "base" }, { id: "c", label: "남은 빈틈", role: "mount·자원", x: C[1], y: R[1], tone: "base" }, { id: "d", label: "정리 확인", role: "descendant", x: C[0], y: R[1], tone: "base" }, { id: "e", label: "probe", role: "실제 backend", x: C[0], y: R[2], tone: "accent" }],
        edges: [{ from: "a", to: "b" }, { from: "b", to: "c" }, { from: "c", to: "d" }, { from: "d", to: "e" }],
        pulses: [{ from: "d", to: "e", kind: "request" }],
        highlight: ["e"],
      },
      takeaway: "**probe**가 통과해야 release한다",
      narration: "probe는 workspace 밖 접근, network, 남은 process를 실제 실행 환경에서 시험한다.",
      mentions: ["probe"],
    },
  ],
};
