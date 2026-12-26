/**
 * 절 머리 흐름 그림(본문 대응: 각 export 주석의 절). 상자와 화살표로 갈라짐·합류를 보인다.
 */
import type { ShortEdge, ShortExplainerSpec, ShortNode, ShortScene } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

type Box = readonly [label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3];
type Link = readonly [from: string, to: string, label?: string];

/** 앞 장면의 상자를 남긴 채 shown까지 그린다. 이번 장면에서 새로 온 상자만 켠다. */
function scene(
  boxes: Record<string, Box>,
  links: readonly Link[],
  shown: readonly string[],
  fresh: readonly string[],
  text: Omit<ShortScene, "diagram">,
): ShortScene {
  const nodes = shown.map((id): ShortNode => {
    const [label, role, col, row] = boxes[id];
    return { id, label, role, x: C[col], y: R[row], tone: fresh.includes(id) ? "accent" : "base" };
  });
  const edges: ShortEdge[] = links
    .filter(([from, to]) => shown.includes(from) && shown.includes(to))
    .map(([from, to, label]) => ({ from, to, label }));
  const pulses = edges.filter((edge) => fresh.includes(edge.to)).map((edge) => ({ from: edge.from, to: edge.to, kind: "request" as const }));
  return { ...text, diagram: { nodes, edges, pulses, highlight: [...fresh] } };
}

/** 본문 대응: #overview */
const REPL_HEAD_BOXES: Record<string, Box> = {
  in: ["입력 한 줄", "REPL", 0, 1],
  cmd: ["/status", "로컬 handler", 1, 0],
  model: ["model turn", "일반 prompt", 1, 1],
  eof: ["EOF", "종료 코드", 1, 2],
};
const REPL_HEAD_LINKS: readonly Link[] = [
  ["in", "cmd"],
  ["in", "model"],
  ["in", "eof"],
];

export const REPL_HEAD_SHORT: ShortExplainerSpec = {
  id: "claw-cli-route",
  tag: "입력 갈래",
  question: "입력은 어디로 가나?",
  scenes: [
    scene(REPL_HEAD_BOXES, REPL_HEAD_LINKS, ["in", "cmd"], ["in", "cmd"], {
      label: "명령",
      title: "slash 명령은 로컬에서 끝난다",
      subtitle: "model request 없음",
      takeaway: "**/status**는 모델에게 가지 않는다",
      narration: "입력 한 줄이 /status면 로컬 handler가 처리한다.",
      mentions: ["입력 한 줄", "/status"],
    }),
    scene(REPL_HEAD_BOXES, REPL_HEAD_LINKS, ["in", "cmd", "model"], ["model"], {
      label: "요청",
      title: "일반 문장은 모델로 간다",
      subtitle: "session 문맥과 함께",
      takeaway: "**model turn**만 모델을 부른다",
      narration: "일반 prompt는 model turn이 된다.",
      mentions: ["model turn"],
    }),
    scene(REPL_HEAD_BOXES, REPL_HEAD_LINKS, ["in", "cmd", "model", "eof"], ["eof"], {
      label: "종료",
      title: "EOF도 따로 끝낸다",
      subtitle: "model text가 아니다",
      takeaway: "**EOF**는 모델에 보내지 않고 끝낸다",
      narration: "EOF는 일반 문장과 떼어 마지막 상태와 종료 코드를 확정한다.",
      mentions: ["EOF"],
    }),
  ],
};

/** 본문 대응: #slash-commands */
const SLASH_HEAD_BOXES: Record<string, Box> = {
  ps: ["parse", "이름·인자", 0, 0],
  rs: ["resolve", "handler 조회", 1, 1],
  un: ["오류", "세션 유지", 0, 2],
  au: ["권한 확인", "부수 효과", 1, 2],
  ap: ["결과 반영", "구조화 결과", 1, 3],
};
const SLASH_HEAD_LINKS: readonly Link[] = [
  ["ps", "rs"],
  ["rs", "un"],
  ["rs", "au"],
  ["au", "ap"],
];

export const SLASH_HEAD_SHORT: ShortExplainerSpec = {
  id: "claw-cli-slash",
  tag: "명령 처리",
  question: "명령은 어디서 막히나?",
  scenes: [
    scene(SLASH_HEAD_BOXES, SLASH_HEAD_LINKS, ["ps", "rs"], ["ps", "rs"], {
      label: "조회",
      title: "이름을 나누고 handler를 찾는다",
      subtitle: "canonical name·alias",
      takeaway: "**resolve**가 handler 하나를 고른다",
      narration: "parse가 명령 이름과 인자를 나누면 resolve가 handler를 찾는다.",
      mentions: ["parse", "resolve"],
    }),
    scene(SLASH_HEAD_BOXES, SLASH_HEAD_LINKS, ["ps", "rs", "un"], ["un"], {
      label: "실패",
      title: "모르는 명령은 오류로 끝난다",
      subtitle: "세션은 그대로",
      takeaway: "**오류**가 나도 세션은 유지한다",
      narration: "handler를 찾지 못하면 오류를 알리고 세션을 그대로 둔다.",
      mentions: ["오류", "세션"],
    }),
    scene(SLASH_HEAD_BOXES, SLASH_HEAD_LINKS, ["ps", "rs", "un", "au", "ap"], ["au", "ap"], {
      label: "반영",
      title: "효과가 있으면 확인한다",
      subtitle: "권장 설계",
      takeaway: "**권한 확인** 뒤에 결과를 반영한다",
      narration: "설정 변경 같은 명령은 권한 확인을 거쳐 결과 반영으로 가는 것이 권장 설계다.",
      mentions: ["권한 확인", "결과 반영"],
    }),
  ],
};

/** 본문 대응: #rendering */
const RENDER_HEAD_BOXES: Record<string, Box> = {
  ev: ["공통 event", "text·tool", 0, 0],
  st: ["화면 상태", "누적·정리", 1, 1],
  tty: ["TTY", "ANSI 화면", 0, 2],
  js: ["JSONL", "자동화", 1, 2],
};
const RENDER_HEAD_LINKS: readonly Link[] = [
  ["ev", "st"],
  ["st", "tty"],
  ["st", "js"],
];

export const RENDER_HEAD_SHORT: ShortExplainerSpec = {
  id: "claw-cli-render",
  tag: "출력 갈래",
  question: "같은 event, 다른 화면?",
  scenes: [
    scene(RENDER_HEAD_BOXES, RENDER_HEAD_LINKS, ["ev", "st"], ["ev", "st"], {
      label: "누적",
      title: "event를 상태에 쌓는다",
      subtitle: "권장 설계",
      takeaway: "**화면 상태**는 event를 누적해 만든다",
      narration: "공통 event를 받아 화면 상태를 갱신하는 구조를 권한다.",
      mentions: ["공통 event", "화면 상태"],
    }),
    scene(RENDER_HEAD_BOXES, RENDER_HEAD_LINKS, ["ev", "st", "tty"], ["tty"], {
      label: "화면",
      title: "사람에게는 꾸며서 보인다",
      subtitle: "너비·색에 맞춤",
      takeaway: "**TTY**에는 ANSI 화면을 낸다",
      narration: "TTY에서는 너비와 색에 맞춰 그린다.",
      mentions: ["TTY"],
    }),
    scene(RENDER_HEAD_BOXES, RENDER_HEAD_LINKS, ["ev", "st", "tty", "js"], ["js"], {
      label: "기계",
      title: "자동화에는 record로 낸다",
      subtitle: "커서 제어 없음",
      takeaway: "**JSONL**은 순서를 보존한다",
      narration: "같은 상태를 JSONL로 내면 색과 커서 제어 없이 읽을 수 있다.",
      mentions: ["JSONL"],
    }),
  ],
};

/** 본문 대응: #init */
const INIT_HEAD_BOXES: Record<string, Box> = {
  in: ["claw init", "파일 점검", 0, 0],
  new: ["없음", "새로 만듦", 1, 1],
  old: ["있음", "건너뜀", 0, 1],
  plan: ["plan·확인", "목표 설계", 0, 2],
};
const INIT_HEAD_LINKS: readonly Link[] = [
  ["in", "new"],
  ["in", "old"],
  ["old", "plan", "확장"],
];

export const INIT_HEAD_SHORT: ShortExplainerSpec = {
  id: "claw-cli-init",
  tag: "초기화",
  question: "있는 파일은 어떻게?",
  scenes: [
    scene(INIT_HEAD_BOXES, INIT_HEAD_LINKS, ["in", "new"], ["in", "new"], {
      label: "생성",
      title: "없는 파일만 만든다",
      subtitle: "현재 source",
      takeaway: "**claw init**은 없는 starter 파일을 만든다",
      narration: "claw init이 파일을 점검해 없음이면 새로 만든다.",
      mentions: ["claw init", "없음"],
    }),
    scene(INIT_HEAD_BOXES, INIT_HEAD_LINKS, ["in", "new", "old"], ["old"], {
      label: "보존",
      title: "있는 파일은 건너뛴다",
      subtitle: "덮어쓰지 않음",
      takeaway: "**있음**이면 그대로 둔다",
      narration: "파일이 있음이면 건너뛴다.",
      mentions: ["있음"],
    }),
    scene(INIT_HEAD_BOXES, INIT_HEAD_LINKS, ["in", "new", "old", "plan"], ["plan"], {
      label: "목표",
      title: "바꾸려면 먼저 보여 준다",
      subtitle: "아직 구현 아님",
      takeaway: "**plan·확인**은 앞으로 더할 흐름이다",
      narration: "있는 파일을 고치려면 plan·확인 단계를 두는 것이 목표다.",
      mentions: ["plan·확인"],
    }),
  ],
};
