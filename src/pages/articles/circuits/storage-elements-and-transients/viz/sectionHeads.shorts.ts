import type { ShortEdge, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 절 머리 그림: #overview, #case, #capacitor, #inductor, #handoff.
 * 숫자는 모두 본문의 가정 값이다(5 V, 1 kΩ, 1 µF, 1 H, 시간 상수 1 ms).
 */
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, x: number, y: number, tone: Tone = "base"): ShortNode => ({ id, label, role, x, y, tone });
const go = (from: string, to: string, extra: Partial<ShortEdge> = {}): ShortEdge => ({ from, to, ...extra });

export const EL_CAP_OVERVIEW_SHORT: ShortExplainerSpec = {
  id: "el-cap-time",
  tag: "켠 뒤의 시간",
  question: "출력은 언제 5 V일까?",
  scenes: [
    {
      label: "직후",
      title: "스위치를 닫은 순간 출력은 0 V다",
      subtitle: "처음 상태(가정)",
      diagram: {
        nodes: [N("src", "5 V 전원", "스위치 닫음", C[0], R[0]), N("t0", "직후", "0 V", C[0], R[1], "accent")],
        edges: [go("src", "t0")],
        highlight: ["t0"],
      },
      takeaway: "**직후**의 출력은 5 V가 아니라 0 V다",
      narration: "5 V 전원을 연결한 직후 출력은 0 V에서 출발한다.",
      mentions: ["직후", "5 V 전원"],
    },
    {
      label: "1 ms",
      title: "1 ms 뒤에는 3.16 V까지 오른다",
      subtitle: "중간값(가정)",
      diagram: {
        nodes: [N("src", "5 V 전원", "같은 입력", C[0], R[0]), N("t0", "직후", "0 V", C[0], R[1]), N("t1", "1 ms 뒤", "3.16 V", C[1], R[1], "accent")],
        edges: [go("src", "t0"), go("t0", "t1")],
        highlight: ["t1"],
      },
      takeaway: "**1 ms 뒤**의 답은 3.16 V다",
      narration: "입력은 그대로인데 1 ms 뒤 출력은 3.16 V다. 시간이 지난 만큼 답이 달라진다.",
      mentions: ["1 ms 뒤"],
    },
    {
      label: "3 ms",
      title: "3 ms 뒤에도 4.75 V다",
      subtitle: "아직 다 차지 않았다",
      diagram: {
        nodes: [N("src", "5 V 전원", "같은 입력", C[0], R[0]), N("t0", "직후", "0 V", C[0], R[1]), N("t1", "1 ms 뒤", "3.16 V", C[1], R[1]), N("t3", "3 ms 뒤", "4.75 V", C[1], R[2], "accent")],
        edges: [go("src", "t0"), go("t0", "t1"), go("t1", "t3")],
        highlight: ["t3"],
      },
      takeaway: "중간값은 **3 ms 뒤**에도 5 V에 못 미친다",
      narration: "3 ms 뒤에는 약 4.75 V다. 최종값만 구해 처음부터 넣으면 이 과정을 잃는다.",
      mentions: ["3 ms 뒤"],
    },
  ],
};

export const EL_CAP_CASE_SHORT: ShortExplainerSpec = {
  id: "el-cap-case",
  tag: "작은 회로",
  question: "무엇을 연결할까?",
  scenes: [
    {
      label: "회로",
      title: "전원, 저항, 두 판을 차례로 잇는다",
      subtitle: "모두 가정",
      diagram: {
        nodes: [N("src", "5 V 전원", "이상 전원", C[0], R[0]), N("res", "저항", "1 kΩ", C[1], R[0]), N("cap", "두 판", "처음 0 V", C[1], R[1], "store")],
        edges: [go("src", "res"), go("res", "cap")],
        highlight: ["cap"],
      },
      takeaway: "**두 판** 사이 전압을 출력으로 읽는다",
      narration: "5 V 전원 뒤에 저항을 잇고 그 뒤에 서로 닿지 않는 두 판을 둔다.",
      mentions: ["5 V 전원", "저항", "두 판"],
    },
    {
      label: "0초",
      title: "닫는 순간 5 mA가 들어온다",
      subtitle: "시각 0",
      diagram: {
        nodes: [N("src", "5 V 전원", "5 V", C[0], R[0]), N("res", "저항", "5 V 걸림", C[1], R[0], "accent"), N("cap", "두 판", "0 V", C[1], R[1], "store"), N("i", "전류", "5 mA", C[0], R[1], "accent")],
        edges: [go("src", "res"), go("res", "cap"), go("cap", "i")],
        highlight: ["i"],
      },
      takeaway: "처음 **저항**에 5 V가 다 걸려 **전류**가 5 mA다",
      narration: "스위치를 닫은 순간에는 저항에 5 V가 모두 걸리고 전류 5 mA가 두 판으로 들어온다.",
      mentions: ["저항", "전류", "두 판"],
    },
    {
      label: "1 ms",
      title: "출력이 오르면 들어오는 속도가 준다",
      subtitle: "1 ms 뒤",
      diagram: {
        nodes: [N("src", "5 V 전원", "5 V", C[0], R[0]), N("res", "저항", "1.84 V 걸림", C[1], R[0]), N("cap", "두 판", "3.16 V", C[1], R[1], "store"), N("i", "전류", "1.84 mA", C[0], R[1], "accent")],
        edges: [go("src", "res"), go("res", "cap"), go("cap", "i")],
        highlight: ["cap"],
      },
      takeaway: "**두 판**이 3.16 V면 **전류**는 1.84 mA다",
      narration: "두 판이 3.16 V까지 오르면 저항에 남는 차이가 줄어 전류도 1.84 mA로 느려진다.",
      mentions: ["두 판", "저항", "전류"],
    },
  ],
};

export const EL_CAP_CAPACITOR_SHORT: ShortExplainerSpec = {
  id: "el-cap-name",
  tag: "축전기",
  question: "두 판을 뭐라 부를까?",
  scenes: [
    {
      label: "이름",
      title: "전하를 모아 전압이 생기는 부품",
      subtitle: "축전기",
      diagram: {
        nodes: [N("cap", "축전기", "두 도체 판", C[0], R[0], "store"), N("q", "저장 전하", "q", C[0], R[1])],
        edges: [go("q", "cap")],
        highlight: ["cap"],
      },
      takeaway: "두 판에 전하를 모으는 부품이 **축전기**다",
      narration: "서로 닿지 않는 두 도체 판에 저장 전하가 모이면 두 판 사이에 전압이 생기고, 이 부품이 축전기다.",
      mentions: ["축전기", "저장 전하"],
    },
    {
      label: "용량",
      title: "1 V를 올리는 데 1 µC가 든다",
      subtitle: "정전용량 C",
      diagram: {
        nodes: [N("cap", "축전기", "두 도체 판", C[0], R[0], "store"), N("q", "저장 전하", "q=Cv", C[0], R[1]), N("c", "정전용량", "1 µF", C[1], R[0], "accent")],
        edges: [go("q", "cap"), go("c", "cap")],
        highlight: ["c"],
      },
      takeaway: "**정전용량**은 저장 전하와 전압의 비례값이다",
      narration: "q와 v의 비례값이 정전용량이다. 1 µF면 1 V를 올릴 때 1 µC가 필요하다.",
      mentions: ["정전용량"],
    },
    {
      label: "담긴 것",
      title: "5 V에서 5 µC와 12.5 µJ가 남는다",
      subtitle: "전원을 끊어도",
      diagram: {
        nodes: [N("cap", "축전기", "5 V 유지", C[0], R[0], "store"), N("q", "저장 전하", "5 µC", C[0], R[1]), N("c", "정전용량", "1 µF", C[1], R[0]), N("e", "저장 에너지", "12.5 µJ", C[1], R[1], "accent")],
        edges: [go("q", "cap"), go("c", "cap"), go("q", "e")],
        highlight: ["e"],
      },
      takeaway: "빠질 길이 없으면 **축전기**의 전압은 한동안 남는다",
      narration: "축전기가 5 V까지 차면 저장 전하 5 µC, 저장 에너지 12.5 µJ가 남는다. 실제 부품은 누설이 있어 영원하지 않다.",
      mentions: ["축전기", "저장 전하", "저장 에너지"],
    },
  ],
};

export const EL_CAP_INDUCTOR_SHORT: ShortExplainerSpec = {
  id: "el-cap-coil",
  tag: "인덕터",
  question: "감은 선은 무엇을 잇나?",
  scenes: [
    {
      label: "부품",
      title: "전류가 지나면 자기장이 생긴다",
      subtitle: "축전기 대신 감은 선",
      diagram: {
        nodes: [N("src", "5 V 전원", "1 kΩ 직렬", C[0], R[0]), N("l", "인덕터", "1 H·전류", C[1], R[0], "store"), N("b", "자기장", "에너지", C[1], R[1])],
        edges: [go("src", "l"), go("l", "b")],
        highlight: ["l"],
      },
      takeaway: "**인덕터**는 **자기장**에 에너지를 쌓는 감은 선이다",
      narration: "5 V 전원에 감은 선을 직렬로 놓는다. 전류가 지나며 자기장이 생기고 이 부품을 인덕터라고 한다.",
      mentions: ["인덕터", "자기장", "5 V 전원"],
    },
    {
      label: "처음",
      title: "전류는 0에서 한순간에 못 뛴다",
      subtitle: "처음 0 mA",
      diagram: {
        nodes: [N("src", "5 V 전원", "1 kΩ 직렬", C[0], R[0]), N("l", "인덕터", "5 V 걸림", C[1], R[0], "store"), N("i", "전류", "0 mA", C[0], R[1], "accent")],
        edges: [go("src", "l"), go("l", "i")],
        highlight: ["i"],
      },
      takeaway: "처음에는 5 V가 모두 **인덕터**에 걸린다",
      narration: "처음 전류는 0 mA라 저항 강하가 없고 5 V가 인덕터에 걸린다. 그 전압이 전류를 조금씩 키운다.",
      mentions: ["인덕터", "전류"],
    },
    {
      label: "1 ms",
      title: "1 ms 뒤 전류는 3.16 mA다",
      subtitle: "L/R=1 ms",
      diagram: {
        nodes: [N("src", "5 V 전원", "1 kΩ 직렬", C[0], R[0]), N("l", "인덕터", "1.84 V 걸림", C[1], R[0], "store"), N("i", "전류", "3.16 mA", C[0], R[1], "accent"), N("end", "오래 뒤", "5 mA에 접근", C[1], R[1])],
        edges: [go("src", "l"), go("l", "i"), go("i", "end")],
        highlight: ["end"],
      },
      takeaway: "이어지는 상태는 전압이 아니라 **전류**다",
      narration: "1 ms 뒤 전류는 최종 5 mA의 약 63.2%다. 오래 뒤에는 인덕터 양끝 전압이 0 V에 다가간다.",
      mentions: ["전류", "오래 뒤", "인덕터"],
    },
  ],
};

export const EL_CAP_HANDOFF_SHORT: ShortExplainerSpec = {
  id: "el-cap-quiz",
  tag: "예측",
  question: "식 없이 맞힐 수 있을까?",
  scenes: [
    {
      label: "63.2%",
      title: "1 ms 뒤 전압은 왜 최종값의 63.2%일까",
      subtitle: "답은 8절",
      diagram: {
        nodes: [N("c", "축전기", "전압", C[0], R[0], "store"), N("q1", "1 ms 뒤", "63.2%", C[0], R[1], "accent")],
        edges: [go("c", "q1")],
        highlight: ["q1"],
      },
      takeaway: "**축전기**에서 남은 차이가 얼마나 주는지 떠올려 보자",
      narration: "축전기의 1 ms 뒤 전압이 최종값의 63.2%인 이유를 먼저 말해 본다.",
      mentions: ["축전기", "1 ms 뒤"],
    },
    {
      label: "이어 가기",
      title: "인덕터가 직후에 이어 가는 것은",
      subtitle: "답은 9절",
      diagram: {
        nodes: [N("c", "축전기", "전압", C[0], R[0], "store"), N("q1", "1 ms 뒤", "63.2%", C[0], R[1]), N("l", "인덕터", "전압? 전류?", C[1], R[0], "accent")],
        edges: [go("c", "q1")],
        highlight: ["l"],
      },
      takeaway: "**인덕터**는 전압과 전류 중 무엇을 이어 갈까?",
      narration: "인덕터가 스위치 직후 이어 가는 것이 무엇인지 골라 본다.",
      mentions: ["인덕터"],
    },
    {
      label: "저항 두 배",
      title: "저항을 두 배로 하면 두 시간은",
      subtitle: "답은 10절",
      diagram: {
        nodes: [N("c", "축전기", "RC 시간?", C[0], R[0], "store"), N("q1", "저항 두 배", "같은 변화", C[0], R[1], "warn"), N("l", "인덕터", "L/R 시간?", C[1], R[0], "store")],
        edges: [go("q1", "c"), go("q1", "l")],
        highlight: ["q1"],
      },
      takeaway: "**저항 두 배**가 두 회로에 같은 쪽으로 작용할까?",
      narration: "저항 두 배일 때 축전기와 인덕터 회로의 시간 상수가 각각 어떻게 되는지 적어 본다.",
      mentions: ["저항 두 배", "축전기", "인덕터"],
    },
  ],
};
