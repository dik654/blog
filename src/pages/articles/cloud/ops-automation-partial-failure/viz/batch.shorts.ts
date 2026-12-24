import type { ShortEdge, ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
// 격자 상수는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: target-state(대상별 상태·오류 분류·재시도) → idempotent-rerun(기록 전에 죽음) → rotation-order(비밀번호 교체 순서)
 *           → concurrency(동시 실행 수).
 * 숫자: 재시도 3회·간격 2초·4초·8초(가정), 37번째 장비, 한 대 30초(가정) × 100대 = 50분, 10대씩이면 약 5분,
 *       먼저 3대, 실패 5대를 넘으면 멈춤(가정).
 * 분홍 원(request)은 읽기·로그인 같은 확인 요청, 하늘색 네모(payload)는 실제로 옮겨지는 설정·비밀·결과다.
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

// ── b. 대상별 상태와 재시도 ────────────────────────────────────────────────
const TRY = node("try", "작업 시도", "장비 한 대", C[0], R[0]);
const OK = node("ok", "성공", "기록하고 다음", C[1], R[0]);
const REC = node("rec", "상태 기록", "대상별 한 줄", C[1], R[1], "store");
const WHY = node("why", "실패 이유", "예외·종료 코드", C[0], R[1]);
const TEMP = node("temp", "일시 오류", "시간 초과·끊김", C[0], R[2]);
const PERM = node("perm", "영구 오류", "인증 거부·문법", C[1], R[2], "warn");
const RETRY = node("retry", "재시도 3회", "2초·4초·8초 간격", C[0], R[3], "accent");
const HUMAN = node("human", "사람에게", "멈추고 이유 남김", C[1], R[3], "warn");
const E_STATE: readonly ShortEdge[] = [
  { from: "try", to: "ok" },
  { from: "ok", to: "rec" },
  { from: "try", to: "why" },
  { from: "why", to: "rec" },
  { from: "why", to: "temp" },
  { from: "why", to: "perm" },
  { from: "temp", to: "retry" },
  { from: "perm", to: "human" },
  { from: "retry", to: "human" },
];

export const STATE_RETRY_SHORT: ShortExplainerSpec = {
  id: "target-state-retry",
  tag: "b · 실패 나누기",
  question: "실패한 장비를 다시 해도 되는 것과 사람이 봐야 하는 것으로 어떻게 나눌까?",
  scenes: [
    {
      label: "한 대",
      title: "단위는 장비 한 대입니다",
      subtitle: "100대 작업은 작은 작업 100개입니다",
      diagram: {
        nodes: [TRY, OK],
        edges: E_STATE.slice(0, 1),
        pulses: [{ from: "try", to: "ok", kind: "payload" }],
        marks: [
          { x: 2, y: 62, text: "전체가 성공/실패가 아니라", anchor: "start" },
          { x: 2, y: 84, text: "장비마다 결과가 따로 있습니다", anchor: "start" },
        ],
        highlight: ["try"],
      },
      takeaway: "**작업 시도** 하나는 장비 한 대, 결과도 한 대씩 따로",
      narration: "작업 시도의 단위는 장비 한 대입니다. 성공하면 기록하고 다음 장비로 갑니다. 전체가 한꺼번에 성공하거나 실패하는 것이 아닙니다.",
      mentions: ["작업 시도", "장비 한 대", "성공", "기록하고 다음"],
    },
    {
      label: "기록",
      title: "끝날 때마다 한 줄을 씁니다",
      subtitle: "마지막에 몰아 쓰면 죽을 때 다 잃습니다",
      diagram: {
        nodes: [TRY, OK, REC],
        edges: E_STATE.slice(0, 2),
        pulses: [{ from: "ok", to: "rec", kind: "payload", label: "37: 성공" }],
        highlight: ["rec"],
      },
      takeaway: "**상태 기록**은 대상별 한 줄: 끝나는 즉시 파일에 씁니다",
      narration: "성공하면 상태 기록에 대상별 한 줄을 바로 씁니다. 예를 들어 37: 성공처럼 장비 번호와 결과, 시각을 남깁니다.",
      mentions: ["상태 기록", "대상별 한 줄", "37: 성공", "성공"],
    },
    {
      label: "실패 이유",
      title: "실패에는 이유가 붙어 옵니다",
      subtitle: "이유를 버리면 다음 판단을 못 합니다",
      diagram: {
        nodes: [TRY, OK, REC, WHY],
        edges: E_STATE.slice(0, 4),
        pulses: [
          { from: "try", to: "why", kind: "payload" },
          { from: "why", to: "rec", kind: "payload", delay: 0.6 },
        ],
        highlight: ["why"],
      },
      takeaway: "실패하면 **실패 이유**를 예외·종료 코드에서 읽어 함께 적습니다",
      narration: "작업 시도가 실패하면 예외·종료 코드에서 실패 이유를 읽습니다. 이유도 상태 기록에 함께 남깁니다.",
      mentions: ["실패 이유", "예외·종료 코드", "상태 기록", "작업 시도"],
    },
    {
      label: "두 갈래",
      title: "다시 하면 될 것과 안 될 것",
      subtitle: "같은 실패로 보이지만 다음 행동이 다릅니다",
      diagram: {
        nodes: [TRY, OK, REC, WHY, TEMP, PERM],
        edges: E_STATE.slice(0, 6),
        pulses: [
          { from: "why", to: "temp", kind: "request" },
          { from: "why", to: "perm", kind: "request" },
        ],
        highlight: ["temp", "perm"],
      },
      takeaway: "**일시 오류**는 다시 하면 풀리고, **영구 오류**는 몇 번을 해도 같습니다",
      narration: "실패 이유를 둘로 나눕니다. 시간 초과·끊김 같은 일시 오류는 잠시 뒤 다시 하면 풀립니다. 인증 거부·문법 같은 영구 오류는 몇 번을 해도 결과가 같습니다.",
      mentions: ["일시 오류", "시간 초과·끊김", "영구 오류", "인증 거부·문법", "실패 이유"],
    },
    {
      label: "재시도",
      title: "횟수와 간격에 끝을 둡니다",
      subtitle: "끝없는 재시도는 고장 난 장비를 더 두드립니다",
      diagram: {
        nodes: [TRY, OK, REC, WHY, TEMP, PERM, RETRY],
        edges: E_STATE.slice(0, 7),
        pulses: [{ from: "temp", to: "retry", kind: "request" }],
        highlight: ["retry"],
      },
      takeaway: "일시 오류만 **재시도 3회**, 간격은 2초·4초·8초로 늘립니다",
      narration: "일시 오류만 재시도 3회를 줍니다. 2초·4초·8초 간격으로 늘려 가며(가정) 같은 작업 시도를 다시 하고, 그 안에 되면 성공으로 기록합니다.",
      mentions: ["재시도 3회", "2초·4초·8초 간격", "일시 오류", "작업 시도"],
    },
    {
      label: "사람에게",
      title: "나머지는 멈추고 넘깁니다",
      subtitle: "자동화가 모르는 것을 아는 척하지 않습니다",
      diagram: {
        nodes: [TRY, OK, REC, WHY, TEMP, PERM, RETRY, HUMAN],
        edges: E_STATE,
        pulses: [
          { from: "perm", to: "human", kind: "payload" },
          { from: "retry", to: "human", kind: "payload", delay: 0.5 },
        ],
        highlight: ["human"],
      },
      takeaway: "영구 오류와 3회를 다 쓴 장비는 **사람에게**: 멈추고 이유를 남깁니다",
      narration: "영구 오류와 재시도 3회를 다 쓴 장비는 사람에게 넘깁니다. 그 장비는 멈추고 이유 남김으로 끝내고, 나머지 장비는 계속합니다.",
      mentions: ["사람에게", "멈추고 이유 남김", "영구 오류", "재시도 3회"],
    },
  ],
};

// ── c. 기록 전에 죽음: 설정처럼 다시 읽을 수 있는 상태 ───────────────────────────────
const script = (role: string): ShortNode => node("script", "스크립트", role, C[0], R[0]);
const dev37 = (role: string, tone?: Tone): ShortNode => node("dev", "장비 37", role, C[1], R[0], tone);
const log = (role: string, tone: Tone = "store"): ShortNode => node("log", "상태 기록", role, C[0], R[1], tone);
const READBACK = node("readback", "실제 값 읽기", "기록 대신 장비를", C[1], R[1], "accent");
const AGAIN = node("again", "또 바꾸기", "바뀐 걸 또 바꿈", C[0], R[2], "warn");
const SAME = node("same", "비교", "원하는 값과 같다", C[1], R[2]);
const NOOP = node("noop", "변경 없음", "기록만 고침", C[1], R[3], "store");

export const RERUN_CRASH_SHORT: ShortExplainerSpec = {
  id: "idempotent-rerun-crash",
  tag: "c · 기록 전에 죽음",
  question: "장비엔 바꿨는데 기록하기 전에 스크립트가 죽었다. 재실행은 무엇을 믿어야 할까?",
  scenes: [
    {
      label: "쓰기",
      title: "장비 37에 새 설정을 썼습니다",
      subtitle: "여기까지는 성공입니다",
      diagram: {
        nodes: [script("장비 37 작업 중"), dev37("설정 = 새 값", "accent")],
        edges: [{ from: "script", to: "dev" }],
        pulses: [{ from: "script", to: "dev", kind: "payload" }],
        marks: [
          { x: 2, y: 62, text: "① 장비에 새 값 쓰기: 끝남", anchor: "start" },
          { x: 2, y: 84, text: "② 결과 기록하기: 아직", anchor: "start" },
        ],
        highlight: ["dev"],
      },
      takeaway: "장비 37은 이미 **설정 = 새 값**입니다",
      narration: "스크립트가 장비 37에 새 설정을 썼습니다. 장비는 이제 설정 = 새 값입니다. 다음 순서는 결과를 적는 일입니다.",
      mentions: ["스크립트", "장비 37", "설정 = 새 값"],
    },
    {
      label: "죽음",
      title: "기록하기 직전에 죽었습니다",
      subtitle: "전원, 네트워크, 예외 하나면 충분합니다",
      diagram: {
        nodes: [script("여기서 죽음"), dev37("설정 = 새 값"), log("37: 진행 중", "warn")],
        edges: [{ from: "script", to: "dev" }, { from: "script", to: "log", dashed: true }],
        highlight: ["log"],
      },
      takeaway: "장비는 **새 값**, 상태 기록은 **37: 진행 중**: 둘이 어긋났습니다",
      narration: "스크립트가 상태 기록을 고치기 직전에 죽었습니다. 장비 37은 새 값인데 상태 기록에는 37: 진행 중이 남아 있습니다.",
      mentions: ["상태 기록", "37: 진행 중", "장비 37", "새 값"],
    },
    {
      label: "기록만 믿으면",
      title: "기록만 믿고 다시 하면",
      subtitle: "'진행 중이었으니 다시 바꾸자'",
      diagram: {
        nodes: [script("재실행"), dev37("설정 = 새 값"), log("37: 진행 중", "warn"), AGAIN],
        edges: [{ from: "script", to: "log" }, { from: "log", to: "again" }],
        pulses: [{ from: "log", to: "again", kind: "request" }],
        highlight: ["again"],
      },
      takeaway: "기록만 믿으면 **또 바꾸기**: 재시작이 두 번, 줄이 두 번 들어갑니다",
      narration: "재실행한 스크립트가 상태 기록만 믿으면 또 바꾸기로 갑니다. 바뀐 걸 또 바꿈이라, 서비스가 두 번 재시작되거나 같은 줄이 두 번 들어갑니다.",
      mentions: ["또 바꾸기", "바뀐 걸 또 바꿈", "상태 기록", "스크립트"],
    },
    {
      label: "장비를 읽기",
      title: "기록 대신 장비에게 묻습니다",
      subtitle: "기록은 힌트이고 사실은 장비에 있습니다",
      diagram: {
        nodes: [script("재실행"), dev37("설정 = 새 값"), log("37: 진행 중", "warn"), AGAIN, READBACK],
        edges: [{ from: "script", to: "readback" }, { from: "readback", to: "dev", dir: "both" }],
        pulses: [
          { from: "readback", to: "dev", kind: "request", label: "읽어 줘", labelSide: "flip" },
          { from: "dev", to: "readback", kind: "payload", delay: 0.8 },
        ],
        highlight: ["readback"],
      },
      takeaway: "재실행은 **실제 값 읽기**부터: 기록 대신 장비를 봅니다",
      narration: "올바른 재실행은 실제 값 읽기부터 합니다. 장비 37에 읽어 줘 하고 요청해, 기록 대신 장비를 사실로 삼습니다.",
      mentions: ["실제 값 읽기", "기록 대신 장비를", "장비 37", "읽어 줘"],
    },
    {
      label: "비교",
      title: "읽어 보니 이미 맞습니다",
      subtitle: "지난번에 바꾼 것이 남아 있었습니다",
      diagram: {
        nodes: [script("재실행"), dev37("설정 = 새 값"), log("37: 진행 중", "warn"), AGAIN, READBACK, SAME],
        edges: [{ from: "script", to: "readback" }, { from: "readback", to: "dev", dir: "both" }, { from: "readback", to: "same" }],
        pulses: [{ from: "readback", to: "same", kind: "payload", label: "새 값" }],
        highlight: ["same"],
      },
      takeaway: "읽은 값을 **비교**하니 원하는 값과 같습니다: 바꿀 것이 없습니다",
      narration: "읽은 새 값을 비교 단계에 넣으면 원하는 값과 같다는 결과가 나옵니다. 지난 실행이 장비를 이미 바꿔 놓았기 때문입니다.",
      mentions: ["비교", "원하는 값과 같다", "새 값"],
    },
    {
      label: "기록 고치기",
      title: "장비는 그대로 두고 기록만 고칩니다",
      subtitle: "어긋남이 풀렸습니다",
      diagram: {
        nodes: [script("재실행"), dev37("설정 = 새 값"), log("37: 변경 없음"), AGAIN, READBACK, SAME, NOOP],
        edges: [
          { from: "script", to: "readback" },
          { from: "readback", to: "dev", dir: "both" },
          { from: "readback", to: "same" },
          { from: "same", to: "noop" },
        ],
        pulses: [{ from: "same", to: "noop", kind: "payload" }],
        highlight: ["noop", "log"],
      },
      takeaway: "결과는 **변경 없음**: 장비는 건드리지 않고 상태 기록만 고칩니다",
      narration: "결과는 변경 없음입니다. 장비 37은 건드리지 않고 기록만 고침으로 끝나, 상태 기록이 37: 변경 없음이 됩니다.",
      mentions: ["변경 없음", "기록만 고침", "37: 변경 없음", "상태 기록", "장비 37"],
    },
  ],
};

// ── d. 비밀번호 교체: 다시 읽어 볼 수 없는 상태는 의도를 먼저 적는다 ───────────────────────
const maker = (role: string): ShortNode => node("maker", "스크립트", role, C[0], R[0]);
const vault = (role: string, tone: Tone = "store"): ShortNode => node("vault", "비밀 저장소", role, C[1], R[0], tone);
const PENDING = node("pending", "대기 칸", "새 비밀을 먼저", C[0], R[1], "accent");
const device = (role: string, tone?: Tone): ShortNode => node("device", "장비", role, C[1], R[1], tone);
const LOGIN = node("login", "로그인 확인", "새 비밀로 접속", C[1], R[2]);
const PROMOTE = node("promote", "승격", "대기 → 현재", C[0], R[2], "store");
const RESUME = node("resume", "재실행", "대기가 남았나?", C[1], R[3], "accent");

export const ROTATION_ORDER_SHORT: ShortExplainerSpec = {
  id: "secret-rotation-pending",
  tag: "d · 교체 순서",
  question: "다시 읽어 볼 수 없는 비밀번호를 바꾸다 죽으면 어떻게 복구할까?",
  scenes: [
    {
      label: "잘못된 순서",
      title: "장비부터 바꾸고 죽으면",
      subtitle: "비밀번호는 장비에서 다시 읽을 수 없습니다",
      diagram: {
        nodes: [maker("새 비밀 생성"), vault("옛 비밀만 있음", "warn"), device("비밀 = 새 것")],
        edges: [{ from: "maker", to: "device" }, { from: "maker", to: "vault", dashed: true }],
        pulses: [{ from: "maker", to: "device", kind: "payload" }],
        highlight: ["vault"],
      },
      takeaway: "장비는 **새 것**, 비밀 저장소에는 **옛 비밀만**: 아무도 못 들어갑니다",
      narration: "스크립트가 새 비밀 생성 뒤 장비부터 바꾸고 죽으면, 장비는 비밀 = 새 것인데 비밀 저장소에는 옛 비밀만 있음입니다. 새 비밀을 아는 곳이 없습니다.",
      mentions: ["스크립트", "새 비밀 생성", "장비", "비밀 = 새 것", "비밀 저장소", "옛 비밀만 있음"],
    },
    {
      label: "먼저 적기",
      title: "바꾸기 전에 새 비밀부터 적습니다",
      subtitle: "'이 값으로 바꿀 예정'이라는 의도",
      diagram: {
        nodes: [maker("새 비밀 생성"), vault("현재 = 옛 비밀"), device("비밀 = 옛 것"), PENDING],
        edges: [{ from: "maker", to: "pending" }],
        pulses: [{ from: "maker", to: "pending", kind: "payload", label: "① 저장", labelSide: "flip" }],
        highlight: ["pending"],
      },
      takeaway: "① 새 비밀을 **대기 칸**에 먼저 저장합니다",
      narration: "순서를 바꿉니다. 첫 단계는 ① 저장, 곧 새 비밀을 먼저 대기 칸에 넣는 일입니다. 비밀 저장소의 현재 = 옛 비밀은 그대로 둡니다.",
      mentions: ["대기 칸", "① 저장", "새 비밀을 먼저", "현재 = 옛 비밀"],
    },
    {
      label: "장비 바꾸기",
      title: "그다음에 장비를 바꿉니다",
      subtitle: "여기서 죽어도 새 비밀은 남아 있습니다",
      diagram: {
        nodes: [maker("② 장비에 적용"), vault("현재 = 옛 비밀"), device("비밀 = 새 것", "accent"), PENDING],
        edges: [{ from: "maker", to: "pending" }, { from: "maker", to: "device" }],
        pulses: [{ from: "maker", to: "device", kind: "payload" }],
        highlight: ["device"],
      },
      takeaway: "② 장비에 적용: 죽어도 새 비밀은 **대기 칸**에 있습니다",
      narration: "둘째 단계는 ② 장비에 적용입니다. 장비가 비밀 = 새 것으로 바뀐 직후에 죽더라도, 같은 값이 대기 칸에 남아 있습니다.",
      mentions: ["② 장비에 적용", "비밀 = 새 것", "대기 칸", "장비"],
    },
    {
      label: "확인",
      title: "새 비밀로 들어가 봅니다",
      subtitle: "바뀌었는지 아는 유일한 방법",
      diagram: {
        nodes: [maker("③ 접속 시험"), vault("현재 = 옛 비밀"), device("비밀 = 새 것"), PENDING, LOGIN],
        edges: [{ from: "maker", to: "pending" }, { from: "login", to: "device" }],
        pulses: [{ from: "login", to: "device", kind: "request", label: "접속", labelSide: "flip" }],
        highlight: ["login"],
      },
      takeaway: "③ **로그인 확인**: 새 비밀로 접속이 되어야 바뀐 것입니다",
      narration: "셋째 단계는 로그인 확인입니다. 장비에 새 비밀로 접속해 보는 것이, 값을 읽을 수 없는 비밀번호가 바뀌었는지 아는 유일한 방법입니다.",
      mentions: ["로그인 확인", "새 비밀로 접속", "접속", "장비"],
    },
    {
      label: "승격",
      title: "되면 대기를 현재로 올립니다",
      subtitle: "이때 비로소 옛 비밀을 버립니다",
      diagram: {
        nodes: [maker("④ 마무리"), vault("현재 = 새 비밀"), device("비밀 = 새 것"), PENDING, LOGIN, PROMOTE],
        edges: [{ from: "login", to: "device" }, { from: "login", to: "promote" }, { from: "pending", to: "promote" }],
        pulses: [
          { from: "login", to: "promote", kind: "request" },
          { from: "pending", to: "promote", kind: "payload", delay: 0.6 },
        ],
        highlight: ["promote", "vault"],
      },
      takeaway: "④ **승격**: 대기 → 현재. 비밀 저장소가 현재 = 새 비밀이 됩니다",
      narration: "로그인 확인이 되면 승격합니다. 대기 → 현재로 올려 비밀 저장소가 현재 = 새 비밀이 되고, 대기 칸을 비웁니다.",
      mentions: ["승격", "대기 → 현재", "현재 = 새 비밀", "비밀 저장소", "로그인 확인", "대기 칸"],
    },
    {
      label: "재실행",
      title: "어디서 죽었든 대기 칸부터 봅니다",
      subtitle: "남아 있으면 그 값으로 로그인해 봅니다",
      diagram: {
        nodes: [maker("죽었다가 다시"), vault("현재 = 옛 비밀"), device("옛 것? 새 것?", "warn"), PENDING, LOGIN, PROMOTE, RESUME],
        edges: [{ from: "resume", to: "login" }, { from: "login", to: "device" }, { from: "login", to: "promote" }, { from: "pending", to: "promote" }],
        pulses: [
          { from: "resume", to: "login", kind: "request" },
          { from: "login", to: "device", kind: "request", delay: 0.6 },
        ],
        highlight: ["resume"],
      },
      takeaway: "**재실행**: 대기 칸의 비밀로 로그인되면 승격, 안 되면 ②부터 다시",
      narration: "재실행은 대기가 남았나? 부터 묻습니다. 대기 칸의 값으로 로그인 확인이 되면 승격만 하고, 안 되면 장비는 아직 옛 것이므로 적용 단계부터 다시 합니다.",
      mentions: ["재실행", "대기가 남았나?", "대기 칸", "로그인 확인", "승격", "장비"],
    },
  ],
};

// ── e. 동시 실행 수 ─────────────────────────────────────────────────────
const TARGETS = node("targets", "대상 100대", "아직 안 한 장비", C[0], R[0]);
const pool = (role: string, tone: Tone = "accent"): ShortNode => node("pool", "작업자 풀", role, C[1], R[0], tone);
const shared = (role: string, tone?: Tone): ShortNode => node("shared", "공용 장치", role, C[0], R[1], tone);
const COUNT = node("count", "실패 세기", "5대 넘으면 멈춤", C[1], R[1]);
const STOP = node("stop", "멈춤", "나머지는 그대로", C[1], R[2], "warn");

export const WORKER_POOL_SHORT: ShortExplainerSpec = {
  id: "worker-pool-limit",
  tag: "e · 동시 실행 수",
  question: "100대를 한 대씩 하면 느리고 한꺼번에 하면 위험하다. 몇 대씩 돌려야 할까?",
  scenes: [
    {
      label: "한 대씩",
      title: "한 대씩이면 안전하지만 느립니다",
      subtitle: "응답 없는 장비 하나가 전체를 붙잡습니다",
      diagram: {
        nodes: [TARGETS, pool("한 번에 1대", "base")],
        edges: [{ from: "targets", to: "pool" }],
        pulses: [{ from: "targets", to: "pool", kind: "payload" }],
        marks: [
          { x: 2, y: 62, text: "한 대 30초(가정) × 100대 = 50분", anchor: "start" },
          { x: 2, y: 84, text: "그동안 서버마다 설정이 다릅니다", anchor: "start" },
        ],
        highlight: ["pool"],
      },
      takeaway: "한 번에 1대: 30초 × 100대 = **50분**(가정)",
      narration: "작업자 풀이 한 번에 1대만 하면, 한 대 30초로 잡아 대상 100대에 50분이 걸립니다(가정).",
      mentions: ["작업자 풀", "한 번에 1대", "대상 100대", "50분"],
    },
    {
      label: "전부 동시",
      title: "한꺼번에 100대를 돌리면",
      subtitle: "장비 말고 뒤에 있는 것이 먼저 쓰러집니다",
      diagram: {
        nodes: [TARGETS, pool("한 번에 100대", "warn"), shared("인증 100건 동시", "warn")],
        edges: [{ from: "targets", to: "pool" }, { from: "pool", to: "shared" }],
        pulses: [0, 0.2, 0.4].map((delay) => ({ from: "pool", to: "shared", kind: "request" as const, delay })),
        highlight: ["shared"],
      },
      takeaway: "한 번에 100대는 **공용 장치**를 인증 100건으로 한꺼번에 두드립니다",
      narration: "작업자 풀이 한 번에 100대를 돌리면, 모든 작업이 함께 쓰는 공용 장치에 인증 100건 동시 요청이 몰립니다. 설정이 틀렸다면 100대가 함께 망가집니다.",
      mentions: ["작업자 풀", "한 번에 100대", "공용 장치", "인증 100건 동시"],
    },
    {
      label: "10대씩",
      title: "정한 수만큼만 동시에",
      subtitle: "한 자리가 비면 다음 장비가 들어갑니다",
      diagram: {
        nodes: [TARGETS, pool("동시에 10대만"), shared("인증 서버·저장소")],
        edges: [{ from: "targets", to: "pool" }, { from: "pool", to: "shared" }],
        pulses: [{ from: "pool", to: "shared", kind: "request" }],
        marks: [
          { x: 2, y: 142, text: "10대씩 10묶음 × 30초 = 약 5분(가정)", anchor: "start" },
          { x: 2, y: 164, text: "공용 장치에는 많아야 10건", anchor: "start" },
        ],
        highlight: ["pool"],
      },
      takeaway: "**동시에 10대만**: 약 5분, 공용 장치에는 많아야 10건",
      narration: "작업자 풀을 동시에 10대만으로 정하면 약 5분에 끝나고(가정), 인증 서버·저장소 같은 공용 장치에는 많아야 10건이 걸립니다.",
      mentions: ["작업자 풀", "동시에 10대만", "약 5분", "인증 서버·저장소", "공용 장치"],
    },
    {
      label: "먼저 3대",
      title: "처음 몇 대로 먼저 해 봅니다",
      subtitle: "틀린 설정이 100대에 닿기 전에 걸립니다",
      diagram: {
        nodes: [TARGETS, pool("3대 먼저 → 10대"), shared("인증 서버·저장소")],
        edges: [{ from: "targets", to: "pool" }, { from: "pool", to: "shared" }],
        pulses: [{ from: "targets", to: "pool", kind: "payload" }],
        marks: [
          { x: 2, y: 142, text: "3대가 끝나고 확인까지 통과하면", anchor: "start" },
          { x: 2, y: 164, text: "나머지 97대를 10대씩", anchor: "start" },
        ],
        highlight: ["pool"],
      },
      takeaway: "**3대 먼저**: 통과하면 나머지 97대를 10대씩 돌립니다",
      narration: "작업자 풀은 3대 먼저 → 10대 순서로 돕니다. 3대가 끝나고 확인까지 통과하면 나머지 97대를 10대씩 돌립니다.",
      mentions: ["작업자 풀", "3대 먼저 → 10대", "나머지 97대"],
    },
    {
      label: "실패 세기",
      title: "실패가 쌓이면 새 작업을 멈춥니다",
      subtitle: "장비 탓이 아니라 작업 탓일 수 있습니다",
      diagram: {
        nodes: [TARGETS, pool("3대 먼저 → 10대"), shared("인증 서버·저장소"), COUNT],
        edges: [{ from: "targets", to: "pool" }, { from: "pool", to: "shared" }, { from: "pool", to: "count" }],
        pulses: [{ from: "pool", to: "count", kind: "payload", label: "결과" }],
        highlight: ["count"],
      },
      takeaway: "**실패 세기**: 실패가 5대를 넘으면 멈춥니다(가정)",
      narration: "작업자 풀의 결과를 실패 세기가 모읍니다. 5대 넘으면 멈춤이라는 선을 미리 정해 둡니다(가정).",
      mentions: ["실패 세기", "5대 넘으면 멈춤", "결과", "작업자 풀"],
    },
    {
      label: "멈춤",
      title: "반쯤 망가진 채 멈추지 않게",
      subtitle: "빨리 끝내는 것보다 먼저입니다",
      diagram: {
        nodes: [TARGETS, pool("새 작업을 안 받음", "warn"), shared("인증 서버·저장소"), COUNT, STOP],
        edges: [{ from: "targets", to: "pool", dashed: true }, { from: "pool", to: "shared" }, { from: "pool", to: "count" }, { from: "count", to: "stop" }],
        pulses: [{ from: "count", to: "stop", kind: "request" }],
        highlight: ["stop"],
      },
      takeaway: "선을 넘으면 **멈춤**: 돌던 것만 끝내고 나머지는 그대로 둡니다",
      narration: "실패 세기가 선을 넘으면 멈춤입니다. 작업자 풀은 새 작업을 안 받음 상태가 되고, 대상 100대 가운데 나머지는 그대로 남습니다.",
      mentions: ["멈춤", "나머지는 그대로", "새 작업을 안 받음", "실패 세기", "대상 100대"],
    },
  ],
};
