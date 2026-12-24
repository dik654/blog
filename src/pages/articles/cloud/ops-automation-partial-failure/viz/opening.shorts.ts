import type { ShortEdge, ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
// 격자 상수는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: overview(1분 요약, 100대 중 37번째에서 멈춤) → run-command(subprocess, shell=True, 종료 코드).
 * 숫자: 장비 100대, 37번째 장비를 바꾼 직후 기록 전에 죽음. host 값 "sw-01"과 "x; rm -rf ~"(가정).
 * 분홍 원(request)은 읽기 요청·명령, 하늘색 네모(payload)는 실제로 옮겨지는 설정 값·문자열이다.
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

// ── 1분 요약: 장비 한 대가 지나는 길을 격자 오른쪽 줄로 내려가고, 왼쪽 줄은 목록·기록·재실행 ──────────
const LIST = node("list", "대상 목록", "장비 100대", C[0], R[0]);
const READ = node("read", "현재 값 읽기", "장비의 실제 설정", C[1], R[0], "accent");
const CMP = node("cmp", "비교", "원하는 값과 같나", C[1], R[1]);
const apply = (role: string, tone?: Tone): ShortNode => node("apply", "바꾸기", role, C[1], R[2], tone);
const VERIFY = node("verify", "다시 읽어 확인", "바뀐 값이 맞나", C[1], R[3]);
const rec = (role: string, tone: Tone = "store"): ShortNode => node("rec", "상태 기록", role, C[0], R[3], tone);
const SKIP = node("skip", "변경 없음", "같으면 여기서 끝", C[0], R[2], "store");
const RERUN = node("rerun", "재실행", "같은 순서로 다시", C[0], R[1], "accent");
const E_FLOW: readonly ShortEdge[] = [
  { from: "list", to: "read" },
  { from: "read", to: "cmp" },
  { from: "cmp", to: "apply" },
  { from: "apply", to: "verify" },
  { from: "verify", to: "rec" },
  { from: "cmp", to: "skip" },
  { from: "skip", to: "rec" },
];

export const BATCH_SUMMARY_SHORT: ShortExplainerSpec = {
  id: "batch-rerun-summary",
  tag: "운영 자동화 · 1분 요약",
  question: "장비 100대 작업이 37번째에서 멈췄다. 다시 돌려도 안전하려면 무엇이 필요할까?",
  scenes: [
    {
      label: "읽기",
      title: "바꾸기 전에 먼저 읽습니다",
      subtitle: "목록의 장비 한 대를 꺼내 지금 값을 봅니다",
      diagram: {
        nodes: [LIST, READ],
        edges: E_FLOW.slice(0, 1),
        pulses: [{ from: "list", to: "read", kind: "request" }],
        marks: [
          { x: 2, y: 62, text: "작업: 설정 파일 한 개를 100대에 배포", anchor: "start" },
          { x: 2, y: 84, text: "한 대씩 같은 순서를 밟습니다", anchor: "start" },
        ],
        highlight: ["read"],
      },
      takeaway: "장비마다 첫 단계는 **현재 값 읽기**입니다",
      narration: "대상 목록에는 장비 100대가 있습니다. 한 대를 꺼내면 손대기 전에 현재 값 읽기부터 해서 장비의 실제 설정을 가져옵니다.",
      mentions: ["대상 목록", "장비 100대", "현재 값 읽기", "장비의 실제 설정"],
    },
    {
      label: "비교",
      title: "원하는 값과 견줍니다",
      subtitle: "같으면 손댈 이유가 없습니다",
      diagram: {
        nodes: [LIST, READ, CMP],
        edges: E_FLOW.slice(0, 2),
        pulses: [{ from: "read", to: "cmp", kind: "payload", label: "읽은 값" }],
        highlight: ["cmp"],
      },
      takeaway: "읽은 값을 원하는 값과 **비교**합니다",
      narration: "읽은 값을 비교 단계로 넘겨 원하는 값과 같나 봅니다. 이 한 단계가 나중에 전체를 다시 돌리는 일을 안전하게 만듭니다.",
      mentions: ["비교", "읽은 값", "원하는 값과 같나"],
    },
    {
      label: "바꾸기",
      title: "다를 때만 바꿉니다",
      subtitle: "실제로 장비를 건드리는 유일한 단계",
      diagram: {
        nodes: [LIST, READ, CMP, apply("다를 때만")],
        edges: E_FLOW.slice(0, 3),
        pulses: [{ from: "cmp", to: "apply", kind: "payload", label: "새 설정" }],
        highlight: ["apply"],
      },
      takeaway: "값이 **다를 때만** 바꾸기로 내려갑니다",
      narration: "비교해서 다를 때만 바꾸기 단계가 새 설정을 장비에 씁니다. 실패가 생기는 곳도 주로 여기입니다.",
      mentions: ["바꾸기", "다를 때만", "새 설정", "비교"],
    },
    {
      label: "확인",
      title: "쓴 뒤에 다시 읽습니다",
      subtitle: "명령이 성공했다는 말을 그대로 믿지 않습니다",
      diagram: {
        nodes: [LIST, READ, CMP, apply("다를 때만"), VERIFY],
        edges: E_FLOW.slice(0, 4),
        pulses: [{ from: "apply", to: "verify", kind: "request", label: "읽어 줘" }],
        highlight: ["verify"],
      },
      takeaway: "**다시 읽어 확인**: 바뀐 값이 원하는 값인지 봅니다",
      narration: "바꾸기가 끝나면 장비에 읽어 줘 하고 다시 요청합니다. 다시 읽어 확인 단계에서 바뀐 값이 맞나 보고 나서야 성공입니다.",
      mentions: ["다시 읽어 확인", "바뀐 값이 맞나", "읽어 줘", "바꾸기"],
    },
    {
      label: "기록",
      title: "대상마다 한 줄을 남깁니다",
      subtitle: "성공, 실패와 이유, 시각",
      diagram: {
        nodes: [LIST, READ, CMP, apply("다를 때만"), VERIFY, rec("대상별 결과·시각")],
        edges: E_FLOW.slice(0, 5),
        pulses: [{ from: "verify", to: "rec", kind: "payload" }],
        highlight: ["rec"],
      },
      takeaway: "**상태 기록**: 대상별 결과와 시각을 한 줄씩",
      narration: "확인이 끝나면 상태 기록에 대상별 결과·시각을 남깁니다. 전체가 몇 대 성공했는지가 아니라 어느 장비가 어떻게 끝났는지가 남아야 합니다.",
      mentions: ["상태 기록", "대상별 결과·시각"],
    },
    {
      label: "변경 없음",
      title: "이미 맞는 장비는 건너뜁니다",
      subtitle: "건너뛴 것도 결과로 적습니다",
      diagram: {
        nodes: [LIST, READ, CMP, apply("다를 때만"), VERIFY, rec("대상별 결과·시각"), SKIP],
        edges: E_FLOW,
        pulses: [
          { from: "cmp", to: "skip", kind: "request" },
          { from: "skip", to: "rec", kind: "payload", delay: 0.7 },
        ],
        highlight: ["skip"],
      },
      takeaway: "값이 같으면 **변경 없음**으로 끝: 이것이 멱등입니다",
      footnote: "멱등: 한 번 하나 여러 번 하나 결과가 같은 성질",
      narration: "비교에서 값이 같으면 변경 없음으로 빠져 상태 기록으로 갑니다. 같으면 여기서 끝이라, 몇 번을 다시 돌려도 장비는 그대로입니다.",
      mentions: ["변경 없음", "같으면 여기서 끝", "상태 기록", "비교"],
    },
    {
      label: "37번째",
      title: "37번째에서 스크립트가 죽었습니다",
      subtitle: "장비는 바뀌었는데 기록은 없습니다",
      diagram: {
        nodes: [LIST, READ, CMP, apply("37번째에서 죽음", "warn"), VERIFY, rec("36대까지만 있음", "warn"), SKIP],
        edges: [...E_FLOW.slice(0, 3), { from: "apply", to: "verify", dashed: true }, { from: "verify", to: "rec", dashed: true }, ...E_FLOW.slice(5)],
        pulses: [{ from: "cmp", to: "apply", kind: "payload" }],
        highlight: ["apply", "rec"],
      },
      takeaway: "**37번째에서 죽음**: 바꾸기는 끝났고 상태 기록은 36대까지만",
      narration: "바꾸기 단계가 37번째에서 죽음을 맞았습니다. 장비는 이미 바뀌었지만 상태 기록에는 36대까지만 있음입니다. 기록과 실제가 어긋났습니다.",
      mentions: ["37번째에서 죽음", "36대까지만 있음", "상태 기록", "바꾸기"],
    },
    {
      label: "재실행",
      title: "처음부터 다시, 같은 순서로",
      subtitle: "기록이 아니라 장비를 다시 읽으니 안전합니다",
      diagram: {
        nodes: [LIST, READ, CMP, apply("다를 때만"), VERIFY, rec("100대 모두 한 줄씩"), SKIP, RERUN],
        edges: [...E_FLOW, { from: "rerun", to: "read" }],
        pulses: [
          { from: "rerun", to: "read", kind: "request" },
          { from: "cmp", to: "skip", kind: "request", delay: 0.8 },
        ],
        highlight: ["rerun"],
      },
      takeaway: "**재실행**은 100대 모두 읽기부터: 맞는 37대는 변경 없음으로 끝",
      narration: "재실행은 같은 순서로 다시, 100대 모두 현재 값 읽기부터 시작합니다. 이미 맞는 37대는 변경 없음으로 끝나고, 남은 63대만 바꾸기로 갑니다.",
      mentions: ["재실행", "같은 순서로 다시", "현재 값 읽기", "변경 없음", "바꾸기"],
    },
  ],
};

// ── a. 명령 실행: 왼쪽 줄은 셸을 거치는 길, 오른쪽 줄은 장비 목록과 인자 리스트 ─────────────────
const script = (role: string): ShortNode => node("script", "스크립트", role, C[0], R[0]);
const hosts = (role: string, tone?: Tone): ShortNode => node("hosts", "장비 목록", role, C[1], R[0], tone);
const SHELL = node("shell", "셸", "문자열을 해석", C[0], R[1]);
const ping = (role: string): ShortNode => node("ping", "ping", role, C[0], R[2]);
const RM = node("rm", "rm -rf ~", "끼어든 명령", C[1], R[2], "warn");
const ARGV = node("argv", "인자 리스트", "셸 없이 실행", C[1], R[1], "accent");
const EXIT = node("exit", "종료 코드", "0 성공, 그 외 실패", C[0], R[3], "store");
const RAISE = node("raise", "예외로 올림", "check · timeout", C[1], R[3], "accent");

export const RUN_COMMAND_SHORT: ShortExplainerSpec = {
  id: "subprocess-shell-injection",
  tag: "a · 명령 실행",
  question: "장비 이름을 문자열에 붙여 셸로 실행하면 무슨 일이 생길까?",
  scenes: [
    {
      label: "값 끼우기",
      title: "목록의 값을 명령에 끼웁니다",
      subtitle: "값이 깨끗하면 아무 문제가 없어 보입니다",
      diagram: {
        nodes: [script("host 값을 끼움"), hosts("외부 파일에서 옴")],
        edges: [{ from: "hosts", to: "script" }],
        pulses: [{ from: "hosts", to: "script", kind: "payload" }],
        marks: [
          { x: 2, y: 62, text: "host = \"sw-01\"", anchor: "start" },
          { x: 2, y: 84, text: "실행할 명령: ping -c 1 sw-01", anchor: "start" },
        ],
        highlight: ["script"],
      },
      takeaway: "장비 목록의 **host 값**이 명령 문자열에 그대로 들어갑니다",
      narration: "스크립트는 장비 목록에서 host 값을 받아 명령에 끼웁니다. 값이 sw-01이면 실행할 명령은 ping -c 1 sw-01입니다.",
      mentions: ["스크립트", "장비 목록", "host 값", "sw-01"],
    },
    {
      label: "shell=True",
      title: "문자열 한 줄을 셸에 넘깁니다",
      subtitle: "shell=True가 하는 일",
      diagram: {
        nodes: [script("host 값을 끼움"), hosts("외부 파일에서 옴"), SHELL],
        edges: [{ from: "hosts", to: "script" }, { from: "script", to: "shell" }],
        pulses: [{ from: "script", to: "shell", kind: "payload", label: "문자열 한 줄", labelSide: "flip" }],
        highlight: ["shell"],
      },
      takeaway: "shell=True면 **셸**이 문자열 한 줄을 받아 해석합니다",
      narration: "shell=True로 실행하면 스크립트가 만든 문자열 한 줄이 셸로 갑니다. 셸은 그 문자열을 해석해 무엇을 실행할지 스스로 정합니다.",
      mentions: ["셸", "문자열 한 줄", "문자열을 해석"],
    },
    {
      label: "정상",
      title: "값이 평범하면 의도대로 돕니다",
      subtitle: "그래서 시험할 때는 드러나지 않습니다",
      diagram: {
        nodes: [script("host 값을 끼움"), hosts("외부 파일에서 옴"), SHELL, ping("원래 의도")],
        edges: [{ from: "hosts", to: "script" }, { from: "script", to: "shell" }, { from: "shell", to: "ping" }],
        pulses: [{ from: "shell", to: "ping", kind: "request", label: "실행", labelSide: "flip" }],
        highlight: ["ping"],
      },
      takeaway: "평범한 값이면 셸은 **ping** 하나만 실행합니다",
      narration: "값이 sw-01처럼 평범하면 셸은 원래 의도대로 ping 하나만 실행합니다. 문제는 값에 셸이 뜻을 두는 글자가 섞일 때입니다.",
      mentions: ["ping", "원래 의도", "실행", "셸"],
    },
    {
      label: "주입",
      title: "값에 세미콜론이 섞이면",
      subtitle: "셸에게 세미콜론은 명령을 나누는 글자입니다",
      diagram: {
        nodes: [script("host 값을 끼움"), hosts("x; rm -rf ~ 섞임", "warn"), SHELL, ping("x: 없는 이름"), RM],
        edges: [{ from: "hosts", to: "script" }, { from: "script", to: "shell" }, { from: "shell", to: "ping" }, { from: "shell", to: "rm" }],
        pulses: [
          { from: "shell", to: "ping", kind: "request" },
          { from: "shell", to: "rm", kind: "request", delay: 0.6 },
        ],
        highlight: ["rm", "hosts"],
      },
      takeaway: "값 `x; rm -rf ~`는 셸에서 **명령 두 개**가 됩니다",
      footnote: "명령 주입(command injection): 데이터로 넣은 값이 명령으로 해석되어 실행되는 취약점",
      narration: "장비 목록에 x; rm -rf ~ 섞임이 있으면, 셸은 ping x를 돌린 뒤 rm -rf ~라는 끼어든 명령까지 실행합니다.",
      mentions: ["x; rm -rf ~ 섞임", "rm -rf ~", "끼어든 명령", "장비 목록", "셸", "ping"],
    },
    {
      label: "리스트",
      title: "인자를 리스트로 넘기면",
      subtitle: "셸을 거치지 않고 프로그램을 바로 실행합니다",
      diagram: {
        nodes: [script("인자를 따로 넘김"), hosts("x; rm -rf ~ 섞임", "warn"), SHELL, ping("이상한 이름 1개"), RM, ARGV],
        edges: [{ from: "hosts", to: "script" }, { from: "script", to: "argv" }, { from: "argv", to: "ping" }],
        pulses: [
          { from: "script", to: "argv", kind: "payload" },
          { from: "argv", to: "ping", kind: "request", delay: 0.6 },
        ],
        highlight: ["argv"],
      },
      takeaway: "**인자 리스트**로 넘기면 그 값은 이상한 이름 1개일 뿐입니다",
      narration: "스크립트가 인자 리스트로 넘기면 셸 없이 실행됩니다. 같은 값이 ping에게 이상한 이름 1개로 전달되어 ping이 실패할 뿐, rm -rf ~는 실행되지 않습니다.",
      mentions: ["인자 리스트", "셸 없이 실행", "이상한 이름 1개", "ping", "rm -rf ~", "스크립트"],
    },
    {
      label: "종료 코드",
      title: "실패를 실패로 읽어야 합니다",
      subtitle: "확인하지 않으면 실패도 성공으로 기록됩니다",
      diagram: {
        nodes: [script("인자를 따로 넘김"), hosts("외부 파일에서 옴"), SHELL, ping("이상한 이름 1개"), RM, ARGV, EXIT, RAISE],
        edges: [
          { from: "hosts", to: "script" },
          { from: "script", to: "argv" },
          { from: "argv", to: "ping" },
          { from: "ping", to: "exit" },
          { from: "exit", to: "raise" },
        ],
        pulses: [
          { from: "ping", to: "exit", kind: "payload", label: "2", labelSide: "flip" },
          { from: "exit", to: "raise", kind: "request", delay: 0.6 },
        ],
        highlight: ["exit", "raise"],
      },
      takeaway: "**check=True**와 **timeout**이 종료 코드와 멈춤을 예외로 올립니다",
      narration: "ping이 실패하면 종료 코드 2처럼 0이 아닌 값을 냅니다. check · timeout을 주면 그 실패와 응답 없는 멈춤이 예외로 올림 되어, 스크립트가 모르고 지나치지 않습니다.",
      mentions: ["종료 코드", "check · timeout", "예외로 올림", "ping", "스크립트"],
    },
  ],
};
