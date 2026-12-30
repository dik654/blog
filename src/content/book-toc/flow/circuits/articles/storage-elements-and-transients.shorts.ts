// 장면 1 overview, 2 outside, 3 case, 4 picture, 5 why, 6 capacitor,
// 장면 7 trace, 8 rc, 9 inductor, 10 boundary, 11 handoff
import type { ShortEdge, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: circuits/storage-elements-and-transients(회로 2장 "시간과 신호"의 충전 칸).
 * 구체물은 5 V를 1 kΩ 너머의 저장 부품에 연결한 가상 회로 하나다.
 * 숫자(5 V, 1 kΩ, 1 µF, 1 H, 3.16 V, 1.84 mA, 4.75 V, 5 µC, 12.5 µJ, 36.8%, 4.605 ms, 3.16 mA, 2 ms, 0.5 ms)는 모두 글에 있는 값이다.
 */
const ZOOM = { path: ["회로", "시간과 신호", "충전"], origin: { x: 222, y: 25 } } as const;
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, x: number, y: number, tone: Tone = "base"): ShortNode => ({ id, label, role, x, y, tone });
const SRC = (role: string, tone: Tone = "base") => N("src", "5 V 전원", role, C[0], R[0], tone);
const RES = (label: string, role: string, tone: Tone = "base") => N("res", label, role, C[1], R[0], tone);
const OUT = (label: string, role: string, tone: Tone = "accent") => N("out", label, role, C[0], R[1], tone);
const STO = (label: string, role: string, tone: Tone = "store") => N("sto", label, role, C[1], R[1], tone);
const A = (id: string, label: string, role: string, tone: Tone = "base") => N(id, label, role, C[0], R[2], tone);
const B = (id: string, label: string, role: string, tone: Tone = "base") => N(id, label, role, C[1], R[2], tone);
const go = (from: string, to: string, extra: Partial<ShortEdge> = {}): ShortEdge => ({ from, to, ...extra });
const move = (from: string, to: string) => ({ from, to, kind: "payload" as const });
const PATH = [go("src", "res"), go("res", "sto"), go("sto", "out")];

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "el-cap-big",
  tag: "시간과 신호",
  question: "왜 바로 5 V가 안 될까?",
  scenes: [
    {
      label: "증상",
      title: "5 V를 걸어도 출력은 시간을 두고 오른다",
      subtitle: "1절 · 직후와 오래 뒤",
      diagram: {
        nodes: [SRC("스위치 켬"), OUT("출력 전압", "1 ms 3.16 V")],
        edges: [go("src", "out")],
        zoom: ZOOM,
        highlight: ["out"],
      },
      takeaway: "**출력 전압**은 1 ms에 3.16 V, 3 ms에 4.75 V다",
      narration: "5 V 전원을 켜도 출력 전압은 곧바로 5 V가 되지 않는다. 회로 안에 직전의 상태가 남기 때문이다(값은 가정).",
      mentions: ["5 V 전원", "출력 전압"],
    },
    {
      label: "이전 상태",
      title: "입력만으로는 지금 출력을 못 정한다",
      subtitle: "2절 · 상태 하나",
      diagram: {
        nodes: [SRC("같은 입력"), OUT("출력 전압", "직후·1 ms"), STO("이전 상태", "0 V? 5 V?")],
        edges: [go("src", "out"), go("sto", "out")],
        zoom: ZOOM,
        highlight: ["sto"],
      },
      takeaway: "**이전 상태**가 다르면 같은 5 V라도 출발점이 다르다",
      narration: "처음 0 V인 장치와 이미 5 V가 남은 장치는 같은 5 V 전원을 걸어도 다르게 움직인다. 그래서 이전 상태와 경과 시간이 필요하다.",
      mentions: ["이전 상태", "5 V 전원"],
    },
    {
      label: "사례",
      title: "0 V인 두 판을 1 kΩ 너머에 잇는다",
      subtitle: "3절 · 작은 회로(가정)",
      diagram: {
        nodes: [SRC("5 V 계단"), RES("저항 1 kΩ", "처음 5 mA"), STO("두 판", "1 V당 1 µC"), OUT("출력 전압", "처음 0 V")],
        edges: PATH,
        zoom: ZOOM,
        highlight: ["res"],
      },
      takeaway: "처음에는 **저항 1 kΩ**에 5 V가 다 걸려 5 mA가 든다",
      narration: "저항 1 kΩ 뒤에 두 판을 잇는다. 출력 전압이 오를수록 저항에 남는 차이가 줄어 들어오는 속도가 느려진다.",
      mentions: ["저항 1 kΩ", "두 판", "출력 전압"],
    },
    {
      label: "자리",
      title: "공급·통로·저장·관측이 한 전류로 묶인다",
      subtitle: "4절 · 네 자리",
      diagram: {
        nodes: [SRC("공급"), RES("저항 1 kΩ", "통로"), STO("두 판", "저장"), OUT("출력 전압", "관측")],
        edges: PATH,
        pulses: [move("res", "sto")],
        zoom: ZOOM,
        highlight: ["sto"],
      },
      takeaway: "**두 판**에 전하가 쌓이면 통로의 차이가 줄어든다",
      narration: "통로를 지난 전하가 두 판에 쌓인다. 쌓일수록 출력 전압이 오르고 저항 1 kΩ에 걸리는 차이는 작아진다.",
      mentions: ["두 판", "출력 전압", "저항 1 kΩ"],
    },
    {
      label: "속도",
      title: "유한한 전류로는 5 µC를 한 번에 못 옮긴다",
      subtitle: "5절 · 시간이 드는 이유",
      diagram: {
        nodes: [SRC("5 V"), RES("저항 1 kΩ", "전류 5 mA"), STO("두 판", "빈 상태"), OUT("출력 전압", "0 V"), B("q", "옮길 전하", "5 µC", "warn")],
        edges: [...PATH, go("q", "sto")],
        zoom: ZOOM,
        highlight: ["q"],
      },
      takeaway: "**옮길 전하**는 5 µC인데 전류는 많아야 5 mA다",
      narration: "0에서 5 V로 올리려면 옮길 전하가 5 µC다. 저항 1 kΩ을 지나는 전류는 처음 5 mA이고 그 뒤에는 더 작아진다.",
      mentions: ["옮길 전하", "저항 1 kΩ"],
    },
    {
      label: "이름",
      title: "두 판은 축전기, 비례값은 정전용량이다",
      subtitle: "6절 · 축전기",
      diagram: {
        nodes: [SRC("5 V"), RES("저항 1 kΩ", "통로"), STO("축전기", "C=1 µF"), OUT("출력 전압", "q=Cv"), B("en", "저장 에너지", "12.5 µJ")],
        edges: [...PATH, go("sto", "en")],
        zoom: ZOOM,
        highlight: ["sto", "en"],
      },
      takeaway: "**축전기**가 5 V에 닿으면 5 µC와 12.5 µJ를 담는다",
      narration: "저장 전하와 전압의 비례값이 정전용량이다. 1 µF 축전기가 5 V까지 차면 저장 에너지는 12.5 µJ다.",
      mentions: ["축전기", "저장 에너지"],
    },
    {
      label: "추적",
      title: "1 ms와 3 ms의 전압과 전류를 따라간다",
      subtitle: "7절 · 한 회로 따라가기",
      diagram: {
        nodes: [SRC("5 V"), RES("저항 1 kΩ", "5−v만 걸림"), STO("축전기", "1 µF"), OUT("출력 전압", "1 ms 3.16 V"), A("cur", "전류", "1.84 mA"), B("t3", "3 ms 뒤", "4.75 V")],
        edges: [...PATH, go("out", "cur"), go("sto", "t3")],
        zoom: ZOOM,
        highlight: ["cur", "t3"],
      },
      takeaway: "시간은 세 배인데 **출력 전압**은 세 배가 아니다",
      narration: "1 ms 뒤 출력 전압은 3.16 V, 전류는 1.84 mA다. 3 ms 뒤에는 4.75 V까지만 오른다. 저항에 남는 전압이 줄어서다.",
      mentions: ["출력 전압", "전류", "3 ms 뒤"],
    },
    {
      label: "적분",
      title: "남은 차이가 지수로 줄어든다",
      subtitle: "8절 · 식과 1% 시간",
      diagram: {
        nodes: [SRC("5 V"), RES("저항 1 kΩ", "RC=1 ms"), STO("축전기", "1 µF"), OUT("출력 전압", "3.16 V"), A("gap", "남은 차이", "36.8%", "warn"), B("one", "1% 시각", "4.605 ms")],
        edges: [...PATH, go("out", "gap"), go("gap", "one")],
        zoom: ZOOM,
        highlight: ["gap", "one"],
      },
      takeaway: "**남은 차이**는 1τ에 36.8%, 4.605τ에 1%가 된다",
      narration: "남은 차이 u=5−v는 u=5e^(−t/RC)로 줄어든다. 그래서 1 ms 뒤 3.16 V이고 1% 시각은 4.605 ms다.",
      mentions: ["남은 차이", "1% 시각"],
    },
    {
      label: "인덕터",
      title: "감은 선을 넣으면 이어지는 것은 전류다",
      subtitle: "9절 · 저장 방식 교체",
      diagram: {
        nodes: [SRC("5 V"), RES("저항 1 kΩ", "L/R=1 ms"), STO("인덕터", "L=1 H"), OUT("전류", "1 ms 3.16 mA"), A("mag", "자기장 에너지", "5 mA일 때 12.5 µJ")],
        edges: [...PATH, go("out", "mag")],
        zoom: ZOOM,
        highlight: ["sto", "mag"],
      },
      takeaway: "**인덕터**는 전류를 직전 값에서 이어 간다",
      narration: "축전기 대신 인덕터를 넣으면 전류가 0에서 시작해 1 ms 뒤 3.16 mA가 된다. 오래 뒤 5 mA에 이르면 자기장에 12.5 µJ가 쌓인다.",
      mentions: ["인덕터", "자기장", "전류"],
      textOnly: ["축전기"], // 바꾸기 전 부품 이름이라 지금 그림에는 두지 않는다
    },
    {
      label: "저항 두 배",
      title: "같은 2 kΩ이 두 시간을 반대로 민다",
      subtitle: "10절 · 저항을 늘리면",
      diagram: {
        nodes: [SRC("5 V"), RES("저항 2 kΩ", "두 배", "warn"), STO("저장 부품", "C 또는 L"), OUT("관측값", "v 또는 i"), A("rc", "RC 시간", "1 → 2 ms"), B("rl", "RL 시간", "1 → 0.5 ms")],
        edges: [...PATH, go("out", "rc"), go("sto", "rl")],
        zoom: ZOOM,
        highlight: ["res", "rc", "rl"],
      },
      takeaway: "**RC 시간**은 길어지고 **RL 시간**은 짧아진다",
      narration: "저항 2 kΩ으로 바꾸면 RC 시간은 2 ms가 되고 RL 시간은 0.5 ms가 된다. 무엇을 저장하는지가 방향을 정한다.",
      mentions: ["저항 2 kΩ", "RC 시간", "RL 시간"],
    },
    {
      label: "예측",
      title: "입력을 계속 흔들면 어떻게 될까",
      subtitle: "11절 · 다음 질문",
      diagram: {
        nodes: [SRC("반복 입력", "accent"), RES("저항 1 kΩ", "열로 나감"), STO("저장 부품", "전압·전류"), OUT("관측값", "늦고 작게?"), A("next", "다음 글", "주파수 응답")],
        edges: [...PATH, go("out", "next")],
        zoom: ZOOM,
        highlight: ["next"],
      },
      takeaway: "다음에는 **반복 입력**에 얼마나 늦고 작아지는지 본다",
      narration: "한 번의 스위치 대신 반복 입력을 주면 저장 부품의 전압과 전류가 늦어지고 작아진다. 다음 글이 이를 잰다.",
      mentions: ["반복 입력", "저장 부품", "다음 글"],
    },
  ],
};
