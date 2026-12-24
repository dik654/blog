import type { ShortEdge, ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
// 격자 상수는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: secret-leak(비밀이 새는 네 길, 하드코딩, secrets와 random).
 * 숫자: secrets.token_urlsafe(32) → 32바이트 = 256비트 난수, Base64로 약 43자.
 * 하늘색 네모(payload)는 비밀 값 자체가 옮겨지는 것, 분홍 원(request)은 난수를 달라는 요청이다.
 */

type Tone = ShortNode["tone"];
const node = (id: string, label: string, role: string, x: number, y: number, tone?: Tone): ShortNode => ({
  id,
  label,
  role,
  x,
  y,
  ...(tone ? { tone } : {}),
});

// ── f. 비밀이 새는 길: 왼쪽은 비밀을 둔 자리, 오른쪽은 그것을 보게 되는 곳 ──────────────────
const arg = (role: string, tone?: Tone): ShortNode => node("arg", "명령 인자", role, C[0], R[0], tone);
const ps = (tone: Tone = "warn"): ShortNode => node("ps", "ps · /proc", "같은 서버 사용자", C[1], R[0], tone);
const debug = (role: string, tone?: Tone): ShortNode => node("debug", "디버그 로그", role, C[0], R[1], tone);
const collect = (tone: Tone = "warn"): ShortNode => node("collect", "로그 수집기", "읽는 사람 전부", C[1], R[1], tone);
const typed = (role: string, tone?: Tone): ShortNode => node("typed", "셸에 직접 입력", role, C[0], R[2], tone);
const hist = (tone: Tone = "warn"): ShortNode => node("hist", "history 파일", "디스크에 남음", C[1], R[2], tone);
const code = (role: string, tone?: Tone): ShortNode => node("code", "코드에 적음", role, C[0], R[3], tone);
const repo = (role: string, tone: Tone = "warn"): ShortNode => node("repo", "저장소 기록", role, C[1], R[3], tone);
const E_LEAK: readonly ShortEdge[] = [
  { from: "arg", to: "ps" },
  { from: "debug", to: "collect" },
  { from: "typed", to: "hist" },
  { from: "code", to: "repo" },
];

export const SECRET_LEAK_SHORT: ShortExplainerSpec = {
  id: "secret-leak-paths",
  tag: "f · 비밀이 새는 길",
  question: "자동화 스크립트의 비밀번호는 어떤 길로 새고, 어떻게 넘겨야 할까?",
  scenes: [
    {
      label: "명령 인자",
      title: "인자로 준 비밀은 남에게 보입니다",
      subtitle: "실행 중인 명령 줄은 숨겨진 정보가 아닙니다",
      diagram: {
        nodes: [arg("비밀을 인자로 줌"), ps()],
        edges: E_LEAK.slice(0, 1),
        pulses: [{ from: "arg", to: "ps", kind: "payload" }],
        marks: [
          { x: 2, y: 62, text: "tool --password S3cr3t (가정)", anchor: "start" },
          { x: 2, y: 84, text: "→ 프로세스 목록에 그대로 보임", anchor: "start" },
        ],
        highlight: ["ps"],
      },
      takeaway: "**명령 인자**의 비밀은 ps · /proc에서 같은 서버 사용자가 봅니다",
      narration: "비밀을 명령 인자로 주면 실행되는 동안 ps · /proc에 명령 줄이 그대로 보입니다. 같은 서버 사용자라면 누구나 읽을 수 있습니다.",
      mentions: ["명령 인자", "ps · /proc", "같은 서버 사용자"],
    },
    {
      label: "로그",
      title: "로그는 생각보다 멀리 갑니다",
      subtitle: "문제가 생기면 디버그를 켜기 마련입니다",
      diagram: {
        nodes: [arg("비밀을 인자로 줌"), ps(), debug("인자·환경을 찍음"), collect()],
        edges: E_LEAK.slice(0, 2),
        pulses: [{ from: "debug", to: "collect", kind: "payload" }],
        highlight: ["debug", "collect"],
      },
      takeaway: "**디버그 로그**가 인자·환경을 찍으면 로그 수집기까지 따라갑니다",
      narration: "디버그 로그는 실행한 명령과 인자·환경을 찍음이 기본입니다. 그 줄은 로그 수집기로 옮겨져 읽는 사람 전부에게 보이고, 보관 기간만큼 남습니다.",
      mentions: ["디버그 로그", "인자·환경을 찍음", "로그 수집기", "읽는 사람 전부"],
    },
    {
      label: "셸 기록",
      title: "손으로 친 명령도 파일에 남습니다",
      subtitle: "급할 때 한 번 친 것이 가장 오래 남습니다",
      diagram: {
        nodes: [arg("비밀을 인자로 줌"), ps(), debug("인자·환경을 찍음"), collect(), typed("명령 줄에 비밀"), hist()],
        edges: E_LEAK.slice(0, 3),
        pulses: [{ from: "typed", to: "hist", kind: "payload" }],
        highlight: ["typed", "hist"],
      },
      takeaway: "**셸에 직접 입력**한 비밀은 history 파일로 디스크에 남습니다",
      narration: "셸에 직접 입력한 명령 줄에 비밀이 있으면 history 파일에 적혀 디스크에 남음입니다. 백업과 홈 디렉터리 복사본에도 함께 갑니다.",
      mentions: ["셸에 직접 입력", "history 파일", "디스크에 남음"],
    },
    {
      label: "하드코딩",
      title: "코드에 적은 비밀은 지워지지 않습니다",
      subtitle: "다음 커밋에서 지워도 옛 기록에 있습니다",
      diagram: {
        nodes: [arg("비밀을 인자로 줌"), ps(), debug("인자·환경을 찍음"), collect(), typed("명령 줄에 비밀"), hist(), code("하드코딩"), repo("지워도 남음")],
        edges: E_LEAK,
        pulses: [{ from: "code", to: "repo", kind: "payload" }],
        highlight: ["code", "repo"],
      },
      takeaway: "**코드에 적음**(하드코딩): 저장소 기록에 지워도 남습니다",
      narration: "비밀을 코드에 적음, 곧 하드코딩하면 저장소 기록에 들어갑니다. 지워도 남음이라, 저장소를 받은 모든 사람과 모든 복사본이 그 값을 가집니다.",
      mentions: ["코드에 적음", "하드코딩", "저장소 기록", "지워도 남음"],
    },
    {
      label: "넘기는 법",
      title: "네 길을 각각 막습니다",
      subtitle: "비밀은 실행하는 순간에만 손에 듭니다",
      diagram: {
        nodes: [
          arg("→ 표준 입력·파일", "accent"),
          ps("muted"),
          debug("→ 가려서 찍기", "accent"),
          collect("muted"),
          typed("→ 프롬프트 입력", "accent"),
          hist("muted"),
          code("→ 실행 때 읽기", "accent"),
          repo("지워도 남음", "muted"),
        ],
        edges: E_LEAK.map((edge) => ({ ...edge, dashed: true })),
        highlight: ["arg", "debug", "typed", "code"],
      },
      takeaway: "인자 대신 **표준 입력·파일**, 코드 대신 **실행 때 읽기**",
      narration: "명령 인자 대신 표준 입력·파일로 넘기고, 디버그 로그는 가려서 찍기로 바꿉니다. 손으로 넣을 때는 프롬프트 입력을 쓰고, 코드에는 값 대신 실행 때 읽기를 둡니다.",
      mentions: ["명령 인자", "표준 입력·파일", "디버그 로그", "가려서 찍기", "프롬프트 입력", "실행 때 읽기"],
    },
    {
      label: "샜다면",
      title: "샌 비밀은 지우지 말고 바꿉니다",
      subtitle: "지웠다는 것을 증명할 방법이 없습니다",
      diagram: {
        nodes: [
          arg("→ 표준 입력·파일"),
          ps("muted"),
          debug("→ 가려서 찍기"),
          collect("muted"),
          typed("→ 프롬프트 입력"),
          hist("muted"),
          code("→ 실행 때 읽기"),
          repo("남았으면 교체", "accent"),
        ],
        edges: E_LEAK.map((edge) => ({ ...edge, dashed: true })),
        highlight: ["repo"],
      },
      takeaway: "한 번 샌 비밀은 **교체**합니다: 기록을 지우는 것으로는 끝나지 않습니다",
      narration: "저장소 기록이나 로그에 한 번이라도 남았으면 교체가 답입니다. 누가 복사해 갔는지 알 수 없으므로, 값을 바꿔 옛 비밀을 쓸모없게 만듭니다.",
      mentions: ["저장소 기록", "교체"],
    },
  ],
};

// ── g. secrets와 random: 왼쪽 줄은 예측되는 길, 오른쪽 줄은 예측할 수 없는 길 ─────────────────
const RANDOM = node("random", "random", "시뮬레이션용", C[0], R[0]);
const STATE = node("state", "내부 상태", "출력에서 드러남", C[0], R[1]);
const NEXT = node("next", "다음 값", "계산으로 예측", C[0], R[2], "warn");
const OSRNG = node("osrng", "OS 난수원", "커널이 모은 잡음", C[1], R[0], "store");
const SECRETS = node("secrets", "secrets", "보안용 난수", C[1], R[1], "accent");
const TOKEN = node("token", "토큰 43자", "256비트 난수", C[1], R[2], "store");

export const SECRETS_RANDOM_SHORT: ShortExplainerSpec = {
  id: "secrets-vs-random",
  tag: "g · 보안용 난수",
  question: "임시 비밀번호를 random으로 만들면 왜 안 될까?",
  scenes: [
    {
      label: "random",
      title: "random은 계산으로 만든 수열입니다",
      subtitle: "같은 상태에서는 늘 같은 값이 나옵니다",
      diagram: {
        nodes: [RANDOM, STATE],
        edges: [{ from: "random", to: "state", dir: "both" }],
        pulses: [{ from: "state", to: "random", kind: "payload" }],
        highlight: ["state"],
      },
      takeaway: "**random**은 내부 상태에서 다음 수를 계산해 내는 시뮬레이션용입니다",
      narration: "random 모듈은 내부 상태 하나에서 다음 수를 계산해 냅니다. 통계와 시뮬레이션용으로 설계되어 빠르고 고르지만, 숨길 생각으로 만든 것이 아닙니다.",
      mentions: ["random", "내부 상태", "시뮬레이션용"],
    },
    {
      label: "예측",
      title: "출력을 모으면 다음이 보입니다",
      subtitle: "비밀번호 몇 개를 본 사람은 다음 것을 계산합니다",
      diagram: {
        nodes: [RANDOM, STATE, NEXT],
        edges: [{ from: "random", to: "state", dir: "both" }, { from: "state", to: "next" }],
        pulses: [{ from: "state", to: "next", kind: "payload", label: "복원", labelSide: "flip" }],
        highlight: ["next"],
      },
      takeaway: "출력에서 내부 상태가 드러나면 **다음 값**은 계산으로 예측됩니다",
      narration: "random의 출력을 충분히 모으면 내부 상태가 출력에서 드러남, 곧 복원됩니다. 그러면 다음 값은 계산으로 예측할 수 있습니다.",
      mentions: ["random", "내부 상태", "출력에서 드러남", "복원", "다음 값", "계산으로 예측"],
    },
    {
      label: "secrets",
      title: "secrets는 OS에게 난수를 받습니다",
      subtitle: "커널이 하드웨어 잡음을 모아 둔 곳",
      diagram: {
        nodes: [RANDOM, STATE, NEXT, OSRNG, SECRETS],
        edges: [{ from: "random", to: "state", dir: "both" }, { from: "state", to: "next" }, { from: "osrng", to: "secrets", dir: "both" }],
        pulses: [
          { from: "secrets", to: "osrng", kind: "request", label: "난수 줘" },
          { from: "osrng", to: "secrets", kind: "payload", delay: 0.8 },
        ],
        highlight: ["secrets", "osrng"],
      },
      takeaway: "**secrets**는 OS 난수원에서 받아 옵니다: 앞의 출력으로 다음을 못 맞힙니다",
      narration: "secrets 모듈은 OS 난수원에 난수 줘 하고 요청해 받아 옵니다. 커널이 모은 잡음에서 나오는 보안용 난수라, 앞의 출력을 봐도 다음을 계산할 수 없습니다.",
      mentions: ["secrets", "OS 난수원", "난수 줘", "커널이 모은 잡음", "보안용 난수"],
    },
    {
      label: "토큰",
      title: "한 줄이면 토큰이 나옵니다",
      subtitle: "secrets.token_urlsafe(32)",
      diagram: {
        nodes: [RANDOM, STATE, NEXT, OSRNG, SECRETS, TOKEN],
        edges: [
          { from: "random", to: "state", dir: "both" },
          { from: "state", to: "next" },
          { from: "osrng", to: "secrets" },
          { from: "secrets", to: "token" },
        ],
        pulses: [{ from: "secrets", to: "token", kind: "payload", label: "32바이트" }],
        highlight: ["token"],
      },
      takeaway: "32바이트를 받으면 **256비트 난수**, 글자로는 약 43자입니다",
      narration: "secrets에 32바이트를 달라고 하면 256비트 난수가 나오고, 주소에 넣을 수 있는 글자로 바꾸면 토큰 43자쯤 됩니다. 비밀번호, 토큰, 임시 링크는 모두 이쪽으로 만듭니다.",
      mentions: ["secrets", "32바이트", "256비트 난수", "토큰 43자"],
    },
  ],
};
