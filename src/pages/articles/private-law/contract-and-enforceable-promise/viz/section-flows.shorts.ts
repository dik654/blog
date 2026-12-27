import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: #overview, #remedy-choice, #incomplete, #boundary — 절 전체를 보이는 기존 그림이 없는 절의 머리 흐름.
 * 구체물은 글 머리 그림과 같은 약속 한 건(물건을 대기로 함, 가정)이다.
 */
const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });
const CASE = (role: string) => N("req", "사건 한 건", role, C[0], R[0], "accent");

export const CEP_OVERVIEW: ShortExplainerSpec = {
  id: "pl-cep-ov",
  tag: "1절 출발",
  question: "약속은 언제 설까?",
  scenes: [
    {
      label: "국가 밖",
      title: "강제할 자리가 없으면 조건이 많다",
      subtitle: "앞 시리즈에서 본 것",
      diagram: {
        nodes: [CASE("물건 대기 약속"), N("again", "다시 만남", "같은 상대", C[1], R[0]), N("see", "알아챔", "어긴 것을", C[1], R[1]), N("back", "되갚음", "할 수 있어야", C[0], R[1])],
        edges: [{ from: "req", to: "again" }, { from: "again", to: "see" }, { from: "see", to: "back" }],
        pulses: [{ from: "req", to: "again", kind: "request" }],
        highlight: ["again", "see", "back"],
      },
      takeaway: "**다시 만남**·**알아챔**·**되갚음**이 있어야 약속이 선다",
      narration: "강제할 자리가 없을 때는 같은 상대를 다시 만남, 어긴 것을 알아챔, 그리고 되갚음이 갖춰져야 사건 한 건의 약속이 선다.",
      mentions: ["다시 만남", "알아챔", "되갚음"],
    },
    {
      label: "국가 안",
      title: "강제할 곳이 생기면 조건이 느슨해진다",
      subtitle: "되갚을 힘이 없어도",
      diagram: {
        nodes: [CASE("물건 대기 약속"), N("again", "강제할 곳", "국가 안", C[1], R[0], "accent"), N("see", "한 번 상대", "약속이 선다", C[1], R[1]), N("back", "힘 없는 쪽", "약속을 받음", C[0], R[1])],
        edges: [{ from: "req", to: "again" }, { from: "again", to: "see" }, { from: "again", to: "back" }],
        pulses: [{ from: "req", to: "again", kind: "request" }],
        highlight: ["again", "see", "back"],
      },
      takeaway: "**강제할 곳**이 있으면 **한 번 상대**와도 약속이 선다",
      narration: "국가 안에는 강제할 곳이 있다. 한 번 상대와도 약속이 설 수 있고 되갚을 힘 없는 쪽도 약속을 받는다.",
      mentions: ["강제할 곳", "한 번 상대", "힘 없는 쪽"],
    },
    {
      label: "남는 선택",
      title: "힘을 붙일지와 무엇을 물릴지가 남는다",
      subtitle: "이 글이 푸는 질문",
      diagram: {
        nodes: [CASE("물건 대기 약속"), N("again", "어떤 약속", "힘을 붙일까", C[1], R[0], "accent"), N("see", "무엇을 물릴까", "이행·돈", C[1], R[1]), N("back", "행동 변화", "사전의 유인", C[0], R[1])],
        edges: [{ from: "req", to: "again" }, { from: "again", to: "see" }, { from: "see", to: "back" }],
        pulses: [{ from: "again", to: "see", kind: "request" }],
        highlight: ["again", "see", "back"],
      },
      takeaway: "**어떤 약속**에 붙이고 **무엇을 물릴까**가 행동을 바꾼다",
      narration: "남는 것은 선택이다. 어떤 약속에 힘을 붙일지, 어기면 무엇을 물릴까, 그 선택이 행동 변화를 어떻게 낳는지를 차례로 본다.",
      mentions: ["어떤 약속", "무엇을 물릴까", "행동 변화"],
    },
  ],
};

export const CEP_REMEDY: ShortExplainerSpec = {
  id: "pl-cep-remedy",
  tag: "3절 구제",
  question: "지키게 할까?",
  scenes: [
    {
      label: "두 길",
      title: "어긴 약속 앞의 두 가지 길",
      subtitle: "체를 지난 약속",
      diagram: {
        nodes: [CASE("약속을 어겼다"), N("act", "이행 시키기", "약속대로", C[1], R[0]), N("money", "돈 물리기", "대신 지급", C[1], R[1])],
        edges: [{ from: "req", to: "act" }, { from: "req", to: "money" }],
        pulses: [{ from: "req", to: "act", kind: "request" }],
        highlight: ["act", "money"],
      },
      takeaway: "**이행 시키기**와 **돈 물리기**는 다른 구제다",
      narration: "법은 약속대로 하게 하는 이행 시키기나, 하지 않은 대신 돈 물리기를 할 수 있다. 약속은 지켜야 하니 앞쪽이 자연스러워 보인다.",
      mentions: ["이행 시키기", "돈 물리기"],
    },
    {
      label: "감독",
      title: "오래 걸리는 일은 지켜보기 어렵다",
      subtitle: "품질과 노동의 문제",
      diagram: {
        nodes: [CASE("몇 달짜리 일"), N("act", "이행 시키기", "계속 감독", C[1], R[0], "warn"), N("watch", "법원의 한계", "품질 못 지켜봄", C[0], R[1]), N("work", "노동 강제", "다른 문제", C[1], R[1], "warn")],
        edges: [{ from: "act", to: "work" }, { from: "watch", to: "act", dashed: true }],
        pulses: [{ from: "req", to: "act", kind: "request" }],
        highlight: ["watch", "work"],
      },
      takeaway: "**이행 시키기**에는 감독과 **노동 강제**의 부담이 있다",
      narration: "몇 달에 걸쳐 어떤 품질로 일하게 하는 이행 시키기는 법원이 감독할 수 없다. 사람에게 특정한 일을 억지로 하게 하는 노동 강제는 그 자체로 다른 문제를 부른다.",
      mentions: ["이행 시키기", "노동 강제"],
    },
    {
      label: "예외",
      title: "돈으로 못 메울 때 이행을 시킨다",
      subtitle: "영미법 · 나라마다 다르다",
      diagram: {
        nodes: [CASE("약속을 어겼다"), N("money", "돈 물리기", "기본", C[1], R[0], "accent"), N("act", "이행 시키기", "예외", C[1], R[1]), N("only", "하나뿐인 것", "대체할 곳 없음", C[0], R[1], "accent")],
        edges: [{ from: "req", to: "money" }, { from: "only", to: "act" }],
        pulses: [{ from: "only", to: "act", kind: "request" }],
        highlight: ["only"],
      },
      takeaway: "**하나뿐인 것**처럼 돈으로 못 메우면 이행을 시킨다",
      narration: "영미법에서는 돈 물리기가 기본이고, 세상에 하나뿐인 것이나 대체할 곳이 없는 권리에서 이행 시키기가 예외다. 법제마다 다르다.",
      mentions: ["돈 물리기", "하나뿐인 것", "이행 시키기"],
    },
  ],
};

export const CEP_BLANK: ShortExplainerSpec = {
  id: "pl-cep-blank",
  tag: "5절 빈칸",
  question: "빈칸은 누가 메울까?",
  scenes: [
    {
      label: "못 적음",
      title: "일어날 일을 다 적을 수는 없다",
      subtitle: "사안은 한 건뿐",
      diagram: {
        nodes: [CASE("물건 대기 약속"), N("write", "미리 적기", "비용이 비쌈", C[1], R[0]), N("blank", "계약의 빈칸", "반드시 남음", C[1], R[1], "accent")],
        edges: [{ from: "req", to: "write" }, { from: "write", to: "blank" }],
        pulses: [{ from: "write", to: "blank", kind: "request" }],
        highlight: ["write", "blank"],
      },
      takeaway: "**미리 적기**가 비싸 **계약의 빈칸**이 남는다",
      narration: "일어날 일을 전부 떠올릴 수 없고, 전부 적으려 하면 협상이 끝나지 않는다. 당사자에게는 사안이 한 건뿐이라 미리 적기는 대체로 비싸고, 계약의 빈칸이 남는다.",
      mentions: ["미리 적기", "계약의 빈칸"],
    },
    {
      label: "차례",
      title: "문언에서 기본값까지 차례로 찾는다",
      subtitle: "빈칸을 처리하는 절차",
      diagram: {
        nodes: [CASE("물건 대기 약속"), N("blank", "계약의 빈칸", "확인부터", C[1], R[0]), N("write", "합의했을 것", "협상 자료", C[1], R[1], "accent"), N("custom", "거래 관행", "그 분야", C[0], R[1], "accent"), N("std", "기본값", "마지막에", C[0], R[2])],
        edges: [{ from: "blank", to: "write" }, { from: "write", to: "custom" }, { from: "custom", to: "std" }],
        pulses: [{ from: "custom", to: "std", kind: "request" }],
        highlight: ["write", "custom", "std"],
      },
      takeaway: "**거래 관행**까지 보고도 남으면 **기본값**을 쓴다",
      narration: "먼저 다른 조항에서 읽어 낼 수 있는지 확인하고, 합의했을 것을 자료에서 찾는다. 그다음 거래 관행을 보고, 그래도 남으면 법의 기본값을 적용한다.",
      mentions: ["합의했을 것", "거래 관행", "기본값"],
    },
    {
      label: "원칙",
      title: "대부분이 원할 내용을 기본값으로 둔다",
      subtitle: "예외만 따로 적는다",
      diagram: {
        nodes: [CASE("물건 대기 약속"), N("std", "기본값", "대부분의 합의", C[1], R[0], "accent"), N("own", "다르게 적음", "적은 쪽 우선", C[1], R[1])],
        edges: [{ from: "req", to: "std" }, { from: "own", to: "std", dashed: true, dir: "none" }],
        pulses: [{ from: "req", to: "std", kind: "request" }],
        highlight: ["std", "own"],
      },
      takeaway: "**기본값**이 맞으면 예외인 사람만 **다르게 적음**",
      narration: "대부분의 당사자가 합의했을 법한 내용을 기본값으로 두면 예외인 사람만 다르게 적음으로 족하다. 적은 내용이 기본값보다 우선한다.",
      mentions: ["기본값", "다르게 적음"],
    },
    {
      label: "반대 설계",
      title: "말하게 하려고 불편한 값을 두기도 한다",
      subtitle: "한쪽만 아는 사정 (예)",
      diagram: {
        nodes: [CASE("큰 손해의 사정"), N("std", "아는 쪽", "불리한 초기값", C[1], R[0], "warn"), N("own", "먼저 알림", "따로 적음", C[1], R[1], "accent"), N("risk", "안 알리면", "위험은 아는 쪽", C[0], R[1], "warn")],
        edges: [{ from: "req", to: "std" }, { from: "std", to: "own" }, { from: "std", to: "risk" }],
        pulses: [{ from: "std", to: "own", kind: "request" }],
        highlight: ["std", "own", "risk"],
      },
      takeaway: "**아는 쪽**에 불리한 값이 **먼저 알림**을 끌어낸다",
      narration: "손해가 특별히 클 사정을 아는 쪽이 있다고 하자. 통상 손해까지만 물어 주는 값을 두면 아는 쪽이 먼저 알림에 나서고, 안 알리면 그 위험을 진다.",
      mentions: ["아는 쪽", "먼저 알림", "안 알리면"],
    },
  ],
};

export const CEP_BOUNDARY: ShortExplainerSpec = {
  id: "pl-cep-bound",
  tag: "6절 범위",
  question: "누구까지 묶일까?",
  scenes: [
    {
      label: "두 사람",
      title: "약속은 약속한 두 사람을 묶는다",
      subtitle: "물건을 대기로 함 (가정)",
      diagram: {
        nodes: [CASE("물건 대기 약속"), N("party", "약속 상대", "배상을 물림", C[1], R[0], "accent"), N("scope", "약속의 범위", "두 사람", C[0], R[1])],
        edges: [{ from: "req", to: "party" }],
        pulses: [{ from: "req", to: "party", kind: "request" }],
        highlight: ["party"],
      },
      takeaway: "어긴 책임은 **약속 상대**끼리 따진다",
      narration: "물건을 대기로 한 사람이 어기면 약속 상대는 그 사람에게 물릴 수 있다. 사건 한 건의 힘은 여기에서 온다.",
      mentions: ["약속 상대", "사건 한 건"],
    },
    {
      label: "제삼자",
      title: "가로챈 사람에게는 계약이 안 통한다",
      subtitle: "계약 밖의 사람",
      diagram: {
        nodes: [CASE("물건 대기 약속"), N("party", "약속 상대", "배상을 물림", C[1], R[0]), N("third", "제삼자", "가로챔", C[1], R[1], "warn")],
        edges: [{ from: "req", to: "party" }, { from: "req", to: "third", dashed: true }],
        pulses: [{ from: "req", to: "party", kind: "request" }],
        highlight: ["third"],
      },
      takeaway: "**제삼자**에게는 이 계약을 들이댈 수 없다",
      narration: "그 물건을 가로챈 제삼자에게는 이 계약을 들이댈 수 없다. 약속 상대와 맺은 약속이기 때문이다.",
      mentions: ["제삼자", "약속 상대"],
    },
    {
      label: "재산",
      title: "내 물건이라는 주장은 약속 밖에도 통한다",
      subtitle: "다음 글의 질문",
      diagram: {
        nodes: [CASE("물건 대기 약속"), N("third", "제삼자", "물건을 가짐", C[1], R[1]), N("own", "재산의 권리", "약속 밖에도", C[0], R[1], "accent")],
        edges: [{ from: "own", to: "third" }],
        pulses: [{ from: "own", to: "third", kind: "request" }],
        highlight: ["own"],
      },
      takeaway: "**재산의 권리**는 **제삼자**에게도 주장한다",
      narration: "내 물건이라는 재산의 권리는 약속하지 않은 제삼자에게도 통한다. 어떻게 두 사람의 범위를 넘는지는 다음 글에서 다룬다.",
      mentions: ["재산의 권리", "제삼자"],
    },
  ],
};
