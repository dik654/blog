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
const OVERVIEW_HEAD_BOXES: Record<string, Box> = {
  req: ["로그인 401", "요청", 0, 0],
  prop: ["edit 제안", "provider stream", 1, 1],
  perm: ["permission", "허용·거부", 1, 2],
  exec: ["executor", "edit·test", 1, 3],
  stop: ["중단", "deny면 그대로", 0, 2],
  rec: ["session 기록", "diff·exit code", 0, 3],
};
const OVERVIEW_HEAD_LINKS: readonly Link[] = [
  ["req", "prop"],
  ["prop", "perm"],
  ["perm", "exec", "allow"],
  ["perm", "stop"],
  ["exec", "rec"],
];

export const OVERVIEW_HEAD_SHORT: ShortExplainerSpec = {
  id: "claw-over-turn",
  tag: "한 turn의 길",
  question: "제안은 어디서 멈추나?",
  scenes: [
    scene(OVERVIEW_HEAD_BOXES, OVERVIEW_HEAD_LINKS, ["req", "prop"], ["req", "prop"], {
      label: "제안",
      title: "모델 응답은 제안으로 도착한다",
      subtitle: "stream을 조립한 결과다",
      takeaway: "**edit 제안**만으로 file은 바뀌지 않는다",
      narration: "로그인 401 요청에 provider stream이 edit 제안을 돌려준다.",
      mentions: ["로그인 401", "edit 제안"],
    }),
    scene(OVERVIEW_HEAD_BOXES, OVERVIEW_HEAD_LINKS, ["req", "prop", "perm", "stop"], ["perm", "stop"], {
      label: "판정",
      title: "permission에서 길이 갈린다",
      subtitle: "허용과 거부",
      takeaway: "**중단**으로 가면 실행에 닿지 않는다",
      narration: "permission이 deny면 중단하고 file은 그대로다.",
      mentions: ["permission", "중단"],
    }),
    scene(OVERVIEW_HEAD_BOXES, OVERVIEW_HEAD_LINKS, ["req", "prop", "perm", "stop", "exec"], ["exec"], {
      label: "실행",
      title: "허용된 호출만 실행한다",
      subtitle: "workspace effect",
      takeaway: "**executor**가 허용된 edit와 test를 돌린다",
      narration: "allow를 받은 호출은 executor가 edit와 test로 실행한다.",
      mentions: ["executor"],
    }),
    scene(OVERVIEW_HEAD_BOXES, OVERVIEW_HEAD_LINKS, ["req", "prop", "perm", "stop", "exec", "rec"], ["rec"], {
      label: "기록",
      title: "결과를 근거로 끝낸다",
      subtitle: "diff와 exit code",
      takeaway: "**session 기록**이 완료의 근거다",
      narration: "변경 내용과 exit code를 session 기록에 남긴다.",
      mentions: ["session 기록", "exit code"],
    }),
  ],
};

/** 본문 대응: #crate-map */
const CRATE_HEAD_BOXES: Record<string, Box> = {
  cli: ["CLI·plugin", "화면·조립", 0, 0],
  rt: ["runtime", "loop·session", 1, 1],
  tools: ["tools", "실행 구현", 0, 2],
  test: ["parity test", "검증", 1, 3],
};
const CRATE_HEAD_LINKS: readonly Link[] = [
  ["cli", "rt", "호출"],
  ["tools", "rt", "의존"],
  ["test", "rt", "호출"],
];

export const CRATE_HEAD_SHORT: ShortExplainerSpec = {
  id: "claw-crate-deps",
  tag: "crate 방향",
  question: "누가 누구를 아나?",
  scenes: [
    scene(CRATE_HEAD_BOXES, CRATE_HEAD_LINKS, ["cli", "rt"], ["cli", "rt"], {
      label: "호출",
      title: "호출은 runtime으로 들어온다",
      subtitle: "state의 주인",
      takeaway: "**runtime**이 loop와 session을 소유한다",
      narration: "CLI·plugin은 runtime의 contract를 호출한다.",
      mentions: ["CLI·plugin", "runtime"],
    }),
    scene(CRATE_HEAD_BOXES, CRATE_HEAD_LINKS, ["cli", "rt", "tools"], ["tools"], {
      label: "역전",
      title: "tools가 runtime을 알고 있다",
      subtitle: "compile-time 의존",
      takeaway: "**의존**은 호출과 거꾸로 tools에서 나간다",
      narration: "실행 때는 runtime이 tool을 부르지만 compile-time 의존은 tools에서 runtime으로 향한다.",
      mentions: ["의존", "tools", "runtime"],
    }),
    scene(CRATE_HEAD_BOXES, CRATE_HEAD_LINKS, ["cli", "rt", "tools", "test"], ["test"], {
      label: "검증",
      title: "test는 바깥에서 부른다",
      subtitle: "거꾸로 의존하지 않는다",
      takeaway: "**parity test**는 runtime을 부를 뿐이다",
      narration: "parity test가 runtime을 호출해 검증하고, runtime은 test를 import하지 않는다.",
      mentions: ["parity test", "runtime"],
    }),
  ],
};

/** 본문 대응: #python-layer */
const PYTHON_HEAD_BOXES: Record<string, Box> = {
  fx: ["공통 fixture", "입력·mock I/O", 1, 0],
  py: ["Python", "reference", 0, 1],
  rs: ["Rust", "정본 runtime", 1, 1],
  diff: ["의미 비교", "정규화 뒤", 0, 2],
};
const PYTHON_HEAD_LINKS: readonly Link[] = [
  ["fx", "py"],
  ["fx", "rs"],
  ["py", "diff"],
  ["rs", "diff"],
];

export const PYTHON_HEAD_SHORT: ShortExplainerSpec = {
  id: "claw-py-rust",
  tag: "두 구현 비교",
  question: "무엇이 같아야 하나?",
  scenes: [
    scene(PYTHON_HEAD_BOXES, PYTHON_HEAD_LINKS, ["fx", "py"], ["fx", "py"], {
      label: "입력",
      title: "같은 입력에서 출발한다",
      subtitle: "shared fixture",
      takeaway: "**공통 fixture**가 비교의 출발점이다",
      narration: "공통 fixture를 Python에 넣는다.",
      mentions: ["공통 fixture", "Python"],
    }),
    scene(PYTHON_HEAD_BOXES, PYTHON_HEAD_LINKS, ["fx", "py", "rs"], ["rs"], {
      label: "갈래",
      title: "Rust에도 똑같이 준다",
      subtitle: "두 갈래 실행",
      takeaway: "**Rust**가 현재 구현의 정본이다",
      narration: "같은 fixture를 Rust 정본 runtime에도 넣는다.",
      mentions: ["Rust", "정본"],
    }),
    scene(PYTHON_HEAD_BOXES, PYTHON_HEAD_LINKS, ["fx", "py", "rs", "diff"], ["diff"], {
      label: "합류",
      title: "결과를 한곳에서 견준다",
      subtitle: "시각·UUID는 정규화",
      takeaway: "**의미 비교**는 내부 class를 보지 않는다",
      narration: "비결정 값을 정규화한 뒤 의미 비교를 한다. Python이 자동 정답은 아니다.",
      mentions: ["의미 비교", "Python"],
    }),
  ],
};

/** 본문 대응: #parity-harness */
const PARITY_HEAD_BOXES: Record<string, Box> = {
  fx: ["요청 fixture", "invariant 고정", 0, 0],
  mock: ["mock stream", "SSE 재생", 1, 1],
  rt: ["Rust runtime", "host loop", 1, 2],
  chk: ["assertion", "상태·순서", 1, 3],
  out: ["실제 provider", "따로 확인", 0, 3],
};
const PARITY_HEAD_LINKS: readonly Link[] = [
  ["fx", "mock"],
  ["mock", "rt"],
  ["rt", "chk"],
];

export const PARITY_HEAD_SHORT: ShortExplainerSpec = {
  id: "claw-parity-run",
  tag: "재현 검사",
  question: "같은 실패가 또 나나?",
  scenes: [
    scene(PARITY_HEAD_BOXES, PARITY_HEAD_LINKS, ["fx", "mock"], ["fx", "mock"], {
      label: "고정",
      title: "외부 변수를 고정한다",
      subtitle: "요청과 응답",
      takeaway: "**mock stream**이 같은 frame을 재생한다",
      narration: "요청 fixture를 정하면 mock stream이 SSE 응답을 같은 순서로 재생한다.",
      mentions: ["요청 fixture", "mock stream"],
    }),
    scene(PARITY_HEAD_BOXES, PARITY_HEAD_LINKS, ["fx", "mock", "rt"], ["rt"], {
      label: "실행",
      title: "정본 경로를 그대로 돌린다",
      subtitle: "parser·permission·loop",
      takeaway: "**Rust runtime**은 가짜가 아니다",
      narration: "Rust runtime이 parser, permission, agent loop를 실행한다.",
      mentions: ["Rust runtime"],
    }),
    scene(PARITY_HEAD_BOXES, PARITY_HEAD_LINKS, ["fx", "mock", "rt", "chk", "out"], ["chk", "out"], {
      label: "판정",
      title: "invariant와 비교한다",
      subtitle: "증명 범위의 끝",
      takeaway: "**assertion**은 실제 provider를 증명하지 않는다",
      narration: "assertion이 상태와 event 순서를 검사한다. 실제 provider 동작은 따로 확인한다.",
      mentions: ["assertion", "실제 provider"],
    }),
  ],
};
