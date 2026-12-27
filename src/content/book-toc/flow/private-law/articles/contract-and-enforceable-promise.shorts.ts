// 장면 1 overview, 장면 2 which-promises, 장면 3 remedy-choice, 장면 4 damages, 장면 5 incomplete, 장면 6 boundary
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: private-law/contract-and-enforceable-promise. 장 그림(law-rights)의 "계약과 배상" 칸(222,25)을 확대한다.
 * 주인공은 장 그림과 같은 "사건 한 건"(물건을 대기로 한 약속, 가정)이고 분홍 원이 그 약속의 이동을 보인다.
 * 숫자는 모두 글에 있는 값이다: 상대 이익 100, 이행 비용 130, 배상 100·150.
 */
const ZOOM = { path: ["1권 규범과 권리", "사람 사이의 법", "계약과 배상"], origin: { x: 222, y: 25 }, sourceView: { x: 0, y: -37, w: 288, h: 272 } } as const;

const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });
const CASE = (role: string) => N("req", "사건 한 건", role, C[0], R[0], "accent");

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "pl-cep-head",
  tag: "계약과 배상",
  question: "약속을 어기면?",
  scenes: [
    {
      label: "출발",
      title: "강제할 곳이 있으면 한 번의 약속도 선다",
      subtitle: "1절 · 물건을 대기로 한 약속 (가정)",
      diagram: {
        nodes: [CASE("물건 대기 약속"), N("state", "강제할 곳", "국가 안에 있음", C[1], R[0]), N("limit", "아무 약속?", "그렇지 않다", C[1], R[1], "warn")],
        edges: [{ from: "req", to: "state" }, { from: "state", to: "limit" }],
        pulses: [{ from: "req", to: "state", kind: "request" }],
        highlight: ["state", "limit"],
        zoom: ZOOM,
      },
      takeaway: "**강제할 곳**이 있어도 **아무 약속**에나 힘이 붙지는 않는다",
      narration: "물건을 대기로 한 사건 한 건이 있다. 국가 안에는 강제할 곳이 있어 다시 만날 일 없는 상대와도 약속이 설 수 있다. 다만 아무 약속에나 그 힘을 붙여 주지는 않는다.",
      mentions: ["강제할 곳", "아무 약속"],
    },
    {
      label: "거르기",
      title: "네 가지 체를 지나야 힘이 붙는다",
      subtitle: "2절 · 지켜 주는 약속",
      diagram: {
        nodes: [CASE("물건 대기 약속"), N("sieve", "네 가지 체", "합의~적법성", C[1], R[0], "accent"), N("force", "법의 힘", "어기면 따짐", C[1], R[1])],
        edges: [{ from: "req", to: "sieve" }, { from: "sieve", to: "force" }],
        pulses: [{ from: "sieve", to: "force", kind: "request" }],
        marks: [{ x: 66, y: 99, text: "합의·묶일 뜻" }, { x: 66, y: 123, text: "확정성·적법성" }],
        highlight: ["sieve", "force"],
      },
      takeaway: "**네 가지 체**를 지난 약속에만 **법의 힘**이 붙는다",
      narration: "합의, 묶일 뜻, 확정성, 적법성이라는 네 가지 체를 차례로 지나야 한다. 모든 약속에 법의 힘을 붙이면 가벼운 말조차 어려워지기 때문이다.",
      mentions: ["네 가지 체", "법의 힘"],
    },
    {
      label: "구제",
      title: "지키게 할까, 돈을 물릴까",
      subtitle: "3절 · 나라마다 범위가 다르다",
      diagram: {
        nodes: [CASE("약속을 어겼다"), N("force", "법의 힘", "구제를 고름", C[1], R[0]), N("money", "돈 물리기", "기본 구제", C[1], R[1], "accent"), N("act", "이행 시키기", "예외", C[0], R[1])],
        edges: [{ from: "force", to: "money" }, { from: "force", to: "act" }],
        pulses: [{ from: "force", to: "money", kind: "request" }],
        highlight: ["money", "act"],
      },
      takeaway: "영미법은 **돈 물리기**가 기본, **이행 시키기**가 예외다",
      narration: "약속을 어기면 법은 약속대로 하게 하거나 대신 돈을 물릴 수 있다. 영미법에서는 감독의 어려움 등으로 돈 물리기가 기본, 이행 시키기가 예외다. 한국 민법은 강제이행을 청구할 수 있다.",
      mentions: ["돈 물리기", "이행 시키기"],
    },
    {
      label: "배상액",
      title: "배상이 100인지 150인지가 선택을 가른다",
      subtitle: "4절 · 상대 이익 100, 비용 130 (가정)",
      diagram: {
        nodes: [CASE("이행 비용 130"), N("money", "배상 100", "파기를 고름", C[1], R[0], "accent"), N("act", "배상 150", "이행을 고름", C[1], R[1], "warn"), N("gain", "상대 이익", "100", C[0], R[1])],
        edges: [{ from: "req", to: "money" }, { from: "req", to: "act" }],
        pulses: [{ from: "req", to: "money", kind: "request" }],
        highlight: ["money", "act"],
      },
      takeaway: "**배상 100**은 상대 이익과 맞고 **배상 150**은 30을 잃게 한다",
      narration: "이행 비용이 130이고 상대 이익이 100이라고 하자. 배상 100이면 파기를 고르고 이는 사회의 판정과 같다. 배상 150이면 이행을 고르는데, 130을 들여 100짜리를 만드니 30이 사라진다.",
      mentions: ["배상 100", "배상 150", "상대 이익"],
    },
    {
      label: "빈칸",
      title: "다 적지 못한 자리는 기본값이 메운다",
      subtitle: "5절 · 계약의 빈칸",
      diagram: {
        nodes: [CASE("적지 못한 일"), N("money", "계약의 빈칸", "반드시 남음", C[1], R[0], "accent"), N("act", "기본값", "대부분의 합의", C[1], R[1]), N("own", "다르게 적음", "적은 쪽 우선", C[0], R[1])],
        edges: [{ from: "money", to: "act" }, { from: "own", to: "act", dashed: true, dir: "none" }],
        pulses: [{ from: "money", to: "act", kind: "request" }],
        highlight: ["money", "act"],
      },
      takeaway: "**계약의 빈칸**은 **기본값**이 메우고 당사자는 바꿀 수 있다",
      narration: "계약서는 미래를 다 적을 수 없어 계약의 빈칸이 남는다. 법은 대부분의 당사자가 합의했을 법한 기본값으로 메워 두고, 당사자가 다르게 적으면 그쪽을 따른다.",
      mentions: ["계약의 빈칸", "기본값"],
    },
    {
      label: "범위",
      title: "약속의 힘은 상대에게만 미친다",
      subtitle: "6절 · 다음 글은 재산",
      diagram: {
        nodes: [CASE("두 사람의 약속"), N("money", "약속 상대", "배상을 물림", C[1], R[0]), N("act", "제삼자", "계약 못 들이댐", C[1], R[1], "warn"), N("gain", "재산의 권리", "누구에게나", C[0], R[2], "accent")],
        edges: [{ from: "req", to: "money" }, { from: "req", to: "act", dashed: true }],
        pulses: [{ from: "req", to: "money", kind: "request" }],
        highlight: ["act", "gain"],
      },
      takeaway: "계약은 **제삼자**에게 못 미치고 **재산의 권리**는 다르다",
      narration: "물건을 대기로 한 사람이 어기면 약속 상대로서 물릴 수 있다. 그러나 그 물건을 가로챈 제삼자에게는 이 계약을 들이댈 수 없다. 누구에게나 통하는 재산의 권리는 다음 글에서 다룬다.",
      mentions: ["약속 상대", "제삼자", "재산의 권리"],
    },
  ],
};
