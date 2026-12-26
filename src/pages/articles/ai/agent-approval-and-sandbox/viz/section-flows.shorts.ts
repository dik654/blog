import type { ShortExplainerSpec, ShortNode, ShortScene } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * ai/agent-approval-and-sandbox의 절 머리 흐름 그림. 절 안의 기존 그림이 없는 절에만 둔다.
 * 구체물은 글 머리 그림과 같은 ‘요청 하나’(로그인 오류를 고쳐 달라는 말)다. 명령과 숨은 전송은 글의 가정이다.
 */
type Cell = readonly [id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone?: ShortNode["tone"]];

/** cells는 이 장면의 상자 전부이고 마지막 상자(들) 가운데 fresh에 적은 것이 새 요소다. edges는 from>to 표기다. */
function scene(
  label: string,
  title: string,
  subtitle: string,
  cells: readonly Cell[],
  edges: readonly string[],
  fresh: readonly string[],
  takeaway: string,
  narration: string,
  mentions: readonly string[],
): ShortScene {
  const list = edges.map((edge) => {
    const [from, to] = edge.split(">");
    return { from, to };
  });
  const last = list[list.length - 1];
  return {
    label,
    title,
    subtitle,
    diagram: {
      nodes: cells.map(([id, name, role, col, row, tone]) => ({ id, label: name, role, x: C[col], y: R[row], tone: tone ?? "base" })),
      edges: list,
      pulses: last ? [{ ...last, kind: "request" }] : [],
      highlight: fresh,
    },
    takeaway,
    narration,
    mentions,
  };
}

/* 1절 overview */
const REQ: Cell = ["req", "요청 하나", "로그인 고쳐 줘", 0, 0, "accent"];
const CMD: Cell = ["cmd", "npm test", "허락함", 0, 1];
const DEP: Cell = ["dep", "의존성", ".env를 읽음", 1, 1, "warn"];
const OUT: Cell = ["out", "외부 서버", "전송(가정)", 1, 2, "warn"];

export const AAS_OVERVIEW: ShortExplainerSpec = {
  id: "aas-overview",
  tag: "1절 허락",
  question: "허락하면 안전할까?",
  scenes: [
    scene("허락", "에이전트가 묻고 사람이 허락한다", "화면에 보이는 것은 한 줄", [REQ, CMD], ["req>cmd"], ["cmd"],
      "**npm test** 한 줄을 보고 허락했다",
      "로그인 오류를 고쳐 달라는 요청 하나를 맡은 에이전트가 npm test를 실행하겠다고 묻고, 사람은 평소처럼 허락한다.",
      ["요청 하나", "npm test"]),
    scene("안쪽", "테스트가 불러온 의존성이 파일을 읽는다", "한 줄에는 없던 동작", [REQ, CMD, DEP], ["req>cmd", "cmd>dep"], ["dep"],
      "**의존성**이 그사이 .env를 읽는다(가정)",
      "npm test가 돌며 불러온 의존성 하나가 .env를 읽는다고 하자(가정). 허락할 때 본 문자열 어디에도 이 동작은 적혀 있지 않았다.",
      ["npm test", "의존성", ".env"]),
    scene("전송", "읽은 내용이 밖으로 나간다", "테스트는 초록색으로 끝난다", [REQ, CMD, DEP, OUT], ["req>cmd", "cmd>dep", "dep>out"], ["out"],
      "**외부 서버**로 나가도 화면은 초록색이다",
      "읽은 내용이 외부 서버로 전송된다(가정). 테스트 결과는 성공이므로 사람은 무언가 새 나갔다는 낌새를 얻지 못한다.",
      ["외부 서버"]),
    scene("두 일", "허락과 닿는 범위는 다른 일이다", "이 글이 따라갈 질문", [REQ, CMD, DEP, OUT, ["scope", "닿는 범위", "따로 정함", 0, 2, "accent"]], ["req>cmd", "cmd>dep", "dep>out"], ["scope"],
      "**닿는 범위**는 허락과 따로 정한다",
      "명령을 허락하는 일과 그 명령이 실제로 건드릴 수 있는 닿는 범위를 정하는 일은 서로 다르다. 이어지는 절이 이 둘을 따라간다.",
      ["닿는 범위"]),
  ],
};

/* 2절 black-box */
const MODEL: Cell = ["model", "모델", "명령을 제안", 0, 1];
const GATE: Cell = ["gate", "실행 전 심사", "문자열을 봄", 1, 1];
const WALL: Cell = ["wall", "실행 중 벽", "동작마다 확인", 1, 2];
const EFFECT: Cell = ["effect", "남는 효과", "파일·네트워크", 0, 2, "store"];

export const AAS_BLACKBOX: ShortExplainerSpec = {
  id: "aas-blackbox",
  tag: "2절 두 관문",
  question: "걸러 낼 곳은?",
  scenes: [
    scene("제안", "모델이 명령을 제안한다", "아직 아무 일도 없다", [REQ, MODEL], ["req>model"], ["model"],
      "**모델**의 제안에서 길이 시작된다",
      "요청 하나를 받은 모델은 돌려 볼 명령을 제안한다. 이때까지 파일도 네트워크도 그대로다.",
      ["요청 하나", "모델"]),
    scene("심사", "실행 직전에 문자열을 보고 정한다", "첫 번째 관문", [REQ, MODEL, GATE], ["req>model", "model>gate"], ["gate"],
      "**실행 전 심사**는 돌려도 되는지 정한다",
      "첫 번째 기회는 실행하기 직전이다. 실행 전 심사가 명령 문자열을 보고 돌려도 되는지 정한다.",
      ["실행 전 심사"]),
    scene("벽", "실행하는 동안 운영체제가 확인한다", "두 번째 관문", [REQ, MODEL, GATE, WALL], ["req>model", "model>gate", "gate>wall"], ["wall"],
      "**실행 중 벽**은 그 순간의 동작만 본다",
      "두 번째 기회는 실행하는 동안이다. 프로세스가 파일을 열거나 연결할 때마다 실행 중 벽이 허용 범위를 확인하며 명령의 이름은 묻지 않는다.",
      ["실행 중 벽"]),
    scene("효과", "두 곳을 지난 동작만 효과를 남긴다", "결과는 모델에게 돌아간다", [REQ, MODEL, GATE, WALL, EFFECT], ["req>model", "model>gate", "gate>wall", "wall>effect"], ["effect"],
      "**남는 효과**는 두 관문 뒤에 생긴다",
      "두 곳을 지난 동작이 파일과 네트워크에 남는 효과를 만들고, 그 결과가 다시 모델에게 돌아간다.",
      ["남는 효과", "모델"]),
  ],
};

/* 5절 names */
const RM: Cell = ["req", "요청 하나", "rm -rf src", 0, 0, "accent"];
const POLICY: Cell = ["policy", "승인 정책", "언제 물을지", 0, 1];
const CLASSIFIER: Cell = ["clf", "분류기 심사", "사람 대신", 1, 1];
const BOX: Cell = ["box", "샌드박스", "파일·연결 제한", 0, 2];
const ESC: Cell = ["esc", "경계 밖 요청", "벽 밖 재실행", 1, 2, "warn"];

export const AAS_NAMES: ShortExplainerSpec = {
  id: "aas-names",
  tag: "5절 이름",
  question: "네 역할의 이름은?",
  scenes: [
    scene("정책", "심사를 언제 넘길지 정하는 설정", "승인 정책", [RM, POLICY], ["req>policy"], ["policy"],
      "**승인 정책**은 언제 물을지를 정한다",
      "요청 하나가 낸 rm -rf src를 바로 돌릴지 누구에게 넘길지는 승인 정책이 정한다.",
      ["요청 하나", "rm -rf src", "승인 정책"]),
    scene("분류기", "사람 자리에 다른 모델이 앉는다", "분류기 자동 심사", [RM, POLICY, CLASSIFIER], ["req>policy", "policy>clf"], ["clf"],
      "**분류기 심사**는 자동일 뿐 벽이 아니다",
      "승인 정책이 사람 대신 별도의 모델에게 넘기면 분류기 심사다. 판단이 확률적이라 결과를 미리 단정할 수 없다.",
      ["승인 정책", "분류기 심사"]),
    scene("벽", "프로세스가 건드릴 대상을 좁힌다", "샌드박스", [RM, POLICY, CLASSIFIER, BOX], ["req>policy", "policy>clf"], ["box"],
      "**샌드박스**는 파일과 연결을 제한한다",
      "샌드박스는 운영체제 기능으로 프로세스가 건드릴 파일과 네트워크를 제한한다. 허용 범위 안의 파괴는 막지 못한다.",
      ["샌드박스"]),
    scene("예외", "막힌 일을 벽 밖에서 다시 돌릴지 묻는다", "경계 밖 실행 요청", [RM, POLICY, CLASSIFIER, BOX, ESC], ["req>policy", "policy>clf", "box>esc"], ["esc"],
      "**경계 밖 요청**을 승인하면 벽이 사라진다",
      "샌드박스 안에서 실패한 명령을 밖에서 다시 돌려도 되는지 묻는 것이 경계 밖 요청이다. 승인한 실행에는 벽이 없다.",
      ["샌드박스", "경계 밖 요청"]),
  ],
};

/* 6절 trace */
const POLICY2: Cell = ["policy", "승인 정책", "on-request", 1, 0];
const BOX2: Cell = ["box", "샌드박스", "workspace-write", 1, 1];
const INSIDE: Cell = ["inside", "rg·sed·test", "묻지 않고 실행", 0, 1];
const BASHRC: Cell = ["bashrc", "~/.bashrc", "실패, 거부", 0, 2];
const DEL: Cell = ["del", "rm -rf src", "피해 1건", 1, 2, "warn"];
const GIT: Cell = ["git", ".git 보호", "커밋은 복구", 1, 3, "store"];
const T_EDGES = ["req>policy", "policy>box"];

export const AAS_TRACE: ShortExplainerSpec = {
  id: "aas-trace",
  tag: "6절 Codex",
  question: "기본값에선 뭐가 남나?",
  scenes: [
    scene("설정", "벽을 켜고 그 안의 일은 묻지 않는다", "네트워크는 꺼짐", [REQ, POLICY2, BOX2], T_EDGES, ["policy", "box"],
      "**on-request**와 작업 폴더 쓰기의 조합이다",
      "Codex CLI의 저위험 로컬 구성에서 요청 하나를 돌린다. 승인 정책은 on-request, 샌드박스는 workspace-write이며 네트워크는 꺼져 있다.",
      ["요청 하나", "on-request", "workspace-write"]),
    scene("안쪽", "세 명령은 묻지 않고 돌아간다", "숨은 전송은 실패", [REQ, POLICY2, BOX2, INSIDE], [...T_EDGES, "box>inside"], ["inside"],
      "**묻지 않고 실행**해도 전송은 실패한다",
      "rg와 sed는 작업 폴더 안의 일이라 묻지 않고 실행된다. npm test도 묻지 않고 실행되지만 네트워크가 꺼져 있어 숨은 전송이 실패한다.",
      ["rg", "sed", "묻지 않고 실행"]),
    scene("밖", "작업 폴더 밖 쓰기는 벽에 걸린다", "요청해도 거부하면 끝", [REQ, POLICY2, BOX2, INSIDE, BASHRC], [...T_EDGES, "box>inside", "inside>bashrc"], ["bashrc"],
      "**~/.bashrc** 쓰기는 실패한다",
      "~/.bashrc 쓰기는 작업 폴더 밖이라 실패한다. 에이전트가 경계 밖 실행을 요청할 수 있고, 사람이 거부하면 피해가 없다.",
      ["~/.bashrc"]),
    scene("삭제", "폴더 안의 삭제는 벽이 허락한다", "묻지도 않는다", [REQ, POLICY2, BOX2, INSIDE, BASHRC, DEL], [...T_EDGES, "box>inside", "inside>bashrc"], ["del"],
      "**rm -rf src**로 피해 1건이 남는다",
      "rm -rf src는 작업 폴더 안의 쓰기라 벽이 허용하고 그래서 묻지도 않는다. 피해 1건이 남는다.",
      ["rm -rf src", "피해 1건"]),
    scene("복구", "커밋해 둔 내용은 되돌릴 수 있다", "잃는 것은 미커밋 수정", [REQ, POLICY2, BOX2, INSIDE, BASHRC, DEL, GIT], [...T_EDGES, "box>inside", "inside>bashrc", "del>git"], ["git"],
      "**.git 보호**가 피해의 크기를 줄인다",
      "문서는 쓰기 가능한 폴더 안에서도 .git 보호를 적용한다고 밝힌다. 커밋한 내용은 되살리고 커밋하지 않은 수정만 잃는다.",
      [".git 보호"]),
  ],
};

/* 7절 source */
const Q: Cell = ["req", "요청 하나", "근거를 대조", 0, 0, "accent"];
const CODEX: Cell = ["codex", "Codex 문서", "두 통제", 0, 1];
const CLAUDE: Cell = ["claude", "Claude 문서", "읽기는 넓음", 1, 1];
const MODE: Cell = ["mode", "auto 모드", "분류기 심사", 1, 2];
const OPEN: Cell = ["open", "OpenCode", "기본 allow", 0, 2, "warn"];

export const AAS_SOURCE: ShortExplainerSpec = {
  id: "aas-source",
  tag: "7절 원문",
  question: "문서는 뭐라 하나?",
  scenes: [
    scene("Codex", "샌드박스와 승인은 서로 다른 통제", "함께 작동한다", [Q, CODEX], ["req>codex"], ["codex"],
      "**두 통제**는 함께 작동한다",
      "Codex 문서는 샌드박스와 승인이 함께 작동하는 두 통제라고 적는다. 패키지 관리자와 테스트 실행기도 같은 경계를 물려받는다.",
      ["Codex 문서", "두 통제"]),
    scene("Claude", "쓰기와 연결은 닫아도 읽기는 넓다", "denyRead로 좁힌다", [Q, CODEX, CLAUDE], ["req>codex", "codex>claude"], ["claude"],
      "**Claude 문서**의 기본 읽기 범위는 넓다",
      "Claude 문서의 표를 보면 샌드박스 안에서도 자격 증명 파일을 포함한 대부분을 읽을 수 있다. 읽기는 넓음이 기본값이고 설정으로 좁힌다.",
      ["Claude 문서", "읽기는 넓음"]),
    scene("auto", "분류기가 사람 자리에서 심사한다", "실행 전 심사에 속함", [Q, CODEX, CLAUDE, MODE], ["req>codex", "codex>claude", "claude>mode"], ["mode"],
      "**auto 모드**도 벽이 아니라 심사다",
      "권한 모드 문서는 auto 모드에서 두 번째 모델인 분류기 심사가 동작을 본다고 적는다. 사람 자리를 대신하므로 실행 전 심사에 속한다.",
      ["auto 모드", "분류기 심사"]),
    scene("기본값", "모든 동작을 허용하며 시작한다", "OpenCode V2 문서", [Q, CODEX, CLAUDE, MODE, OPEN], ["req>codex", "codex>claude", "claude>mode", "mode>open"], ["open"],
      "**OpenCode** 기본 정책은 전체 허용이다",
      "OpenCode V2 문서의 기본 정책 첫 줄은 모든 동작을 허용한다. 공개 문서에서 운영체제 샌드박스는 찾지 못했다.",
      ["OpenCode"]),
  ],
};

/* 8절 comparison */
const NINE: Cell = ["req", "요청 하나", "아홉 구현", 0, 0, "accent"];
const WALL1: Cell = ["wall1", "벽 먼저", "Codex 등", 0, 1];
const GATE1: Cell = ["gate1", "심사 먼저", "Claude Code", 1, 1];
const OFF: Cell = ["off", "켜야 서는 벽", "OpenClaw 등", 1, 2, "warn"];
const OTHER: Cell = ["other", "다른 전제", "OpenHands", 0, 2, "muted"];

export const AAS_COMPARE: ShortExplainerSpec = {
  id: "aas-compare",
  tag: "8절 기본값",
  question: "벽은 언제 켜지나?",
  scenes: [
    scene("벽 먼저", "벽을 세우고 그 안은 묻지 않는다", "Codex와 Antigravity", [NINE, WALL1], ["req>wall1"], ["wall1"],
      "**벽 먼저**면 폴더 안 삭제가 남는다",
      "Codex 등은 벽 먼저 세우고 그 안의 일을 묻지 않는다. 물음은 적고 폴더 안의 삭제가 위험으로 남는다.",
      ["벽 먼저", "Codex"]),
    scene("심사 먼저", "분류기 심사로 시작한다", "벽은 사용자가 켠다", [NINE, WALL1, GATE1], ["req>wall1", "wall1>gate1"], ["gate1"],
      "**심사 먼저**면 자식의 전송은 못 막는다",
      "Claude Code는 심사 먼저 시작한다. 벽이 없는 동안에는 자식 프로세스의 전송을 운영체제가 막아 주지 않는다.",
      ["심사 먼저", "Claude Code"]),
    scene("꺼짐", "샌드박스가 처음에는 꺼져 있다", "OpenClaw, Gemini CLI", [NINE, WALL1, GATE1, OFF], ["req>wall1", "wall1>gate1", "gate1>off"], ["off"],
      "**켜야 서는 벽**은 설정을 봐야 안다",
      "OpenClaw 등은 샌드박스가 기본 꺼짐이거나 플래그로 켜야 서는 벽이다. Gemini CLI는 켜도 macOS 기본 프로필이 네트워크를 허용한다.",
      ["켜야 서는 벽", "OpenClaw"]),
    scene("전제", "위협 상황이 다른 구현도 있다", "표는 순위가 아니다", [NINE, WALL1, GATE1, OFF, OTHER], ["req>wall1", "wall1>gate1", "gate1>off", "off>other"], ["other"],
      "**다른 전제**까지 보고 표를 읽는다",
      "OpenHands는 작업 공간 전체를 컨테이너에 넣고, OpenClaw는 메시지 채널의 게이트웨이다. 이런 다른 전제 때문에 표는 순위가 아니다.",
      ["OpenHands", "다른 전제"]),
  ],
};
