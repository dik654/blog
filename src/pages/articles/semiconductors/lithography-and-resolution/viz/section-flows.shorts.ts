import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * semiconductors/lithography-and-resolution의 절 머리 흐름 그림(1·3·5·6·8·10절).
 * 구체물은 글 전체와 같은 200 nm 선 위 120 nm 연결 창이다. 치수·광학 값은 본문의 설명용 가정이다.
 */
const N = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x: C[col], y: R[row], tone });

export const LITHO_OVERVIEW: ShortExplainerSpec = {
  id: "el-litho-ov",
  tag: "1절 폭과 위치",
  question: "무엇을 따로 볼까?",
  scenes: [
    {
      label: "두 도형",
      title: "선 위에 작은 연결 창을 낸다",
      subtitle: "아래 선과 새 창",
      diagram: {
        nodes: [
          N("win", "연결 창", "새로 내기", 0, 0, "accent"),
          N("line", "아래 선", "폭 200 nm", 0, 1, "store"),
        ],
        edges: [{ from: "win", to: "line" }],
        highlight: ["win"],
      },
      takeaway: "**연결 창**은 **아래 선** 위에 놓여야 한다",
      narration: "아래에 놓인 금속선이 아래 선이고, 그 위에 연결 창을 새로 낸다.",
      mentions: ["연결 창", "아래 선"],
    },
    {
      label: "폭",
      title: "원하는 크기로 나왔는가",
      subtitle: "첫 번째 확인",
      diagram: {
        nodes: [
          N("win", "연결 창", "새로 내기", 0, 0, "accent"),
          N("line", "아래 선", "폭 200 nm", 0, 1, "store"),
          N("width", "창의 폭", "크기 확인", 1, 0),
        ],
        edges: [{ from: "win", to: "width" }],
        pulses: [{ from: "win", to: "width", kind: "request" }],
        highlight: ["width"],
      },
      takeaway: "**창의 폭**은 얼마나 작게 만드는지의 문제다",
      narration: "먼저 창의 폭이 원하는 크기인지 본다. 크기만 맞아서는 자리를 알 수 없다.",
      mentions: ["창의 폭"],
    },
    {
      label: "위치",
      title: "어디에 놓였는가",
      subtitle: "두 번째 확인",
      diagram: {
        nodes: [
          N("win", "연결 창", "새로 내기", 0, 0, "accent"),
          N("line", "아래 선", "폭 200 nm", 0, 1, "store"),
          N("width", "창의 폭", "크기 확인", 1, 0),
          N("pos", "놓인 위치", "옆으로 밀림", 1, 1, "warn"),
        ],
        edges: [{ from: "win", to: "width" }, { from: "line", to: "pos" }],
        pulses: [{ from: "line", to: "pos", kind: "request" }],
        highlight: ["pos"],
      },
      takeaway: "**놓인 위치**가 밀리면 선 가장자리를 벗어난다",
      narration: "폭이 맞아도 놓인 위치가 옆으로 밀리면 창이 선 가장자리를 벗어날 수 있다.",
      mentions: ["놓인 위치"],
    },
  ],
};

export const LITHO_CASE: ShortExplainerSpec = {
  id: "el-litho-case",
  tag: "3절 가정한 치수",
  question: "옮기면 얼마 남나?",
  scenes: [
    {
      label: "치수",
      title: "200 nm 선과 120 nm 창",
      subtitle: "모두 설명용 가정",
      diagram: {
        nodes: [
          N("win", "연결 창", "폭 120 nm", 0, 0, "accent"),
          N("line", "아래 선", "폭 200 nm", 0, 1, "store"),
        ],
        edges: [{ from: "win", to: "line" }],
        highlight: ["win", "line"],
      },
      takeaway: "**연결 창** 120 nm를 200 nm **아래 선**에 놓는다",
      narration: "이전 층의 아래 선은 200 nm, 새 연결 창은 120 nm라고 가정한다.",
      mentions: ["연결 창", "아래 선"],
    },
    {
      label: "중앙",
      title: "중심을 맞춘 경우",
      subtitle: "(200−120)/2",
      diagram: {
        nodes: [
          N("win", "연결 창", "폭 120 nm", 0, 0, "accent"),
          N("line", "아래 선", "폭 200 nm", 0, 1, "store"),
          N("mid", "중앙 정렬", "양쪽 40 nm", 1, 0),
        ],
        edges: [{ from: "win", to: "mid" }],
        highlight: ["mid"],
      },
      takeaway: "**중앙 정렬**이면 양쪽에 40 nm가 남는다",
      narration: "두 중심을 맞춘 중앙 정렬에서는 선 끝부터 창 끝까지 양쪽 40 nm다.",
      mentions: ["중앙 정렬", "양쪽 40 nm"],
    },
    {
      label: "30 nm",
      title: "오른쪽으로 30 nm",
      subtitle: "폭은 그대로",
      diagram: {
        nodes: [
          N("win", "연결 창", "폭 120 nm", 0, 0, "accent"),
          N("line", "아래 선", "폭 200 nm", 0, 1, "store"),
          N("mid", "중앙 정렬", "양쪽 40 nm", 1, 0),
          N("s30", "30 nm 밀림", "10 · 70 nm", 1, 1),
        ],
        edges: [{ from: "win", to: "mid" }, { from: "mid", to: "s30" }],
        pulses: [{ from: "mid", to: "s30", kind: "payload" }],
        highlight: ["s30"],
      },
      takeaway: "**30 nm 밀림**이면 오른쪽 10 nm, 왼쪽 70 nm다",
      narration: "창에 오른쪽으로 30 nm 밀림이 생기면 오른쪽 거리는 10 nm로 줄고 왼쪽은 70 nm로 늘어난다.",
      mentions: ["30 nm 밀림"],
    },
    {
      label: "50 nm",
      title: "50 nm를 옮기면",
      subtitle: "선을 넘는다",
      diagram: {
        nodes: [
          N("win", "연결 창", "폭 120 nm", 0, 0, "accent"),
          N("line", "아래 선", "폭 200 nm", 0, 1, "store"),
          N("mid", "중앙 정렬", "양쪽 40 nm", 1, 0),
          N("s30", "30 nm 밀림", "10 · 70 nm", 1, 1),
          N("s50", "50 nm 밀림", "−10 nm", 1, 2, "warn"),
        ],
        edges: [{ from: "win", to: "mid" }, { from: "mid", to: "s30" }, { from: "s30", to: "s50" }],
        pulses: [{ from: "s30", to: "s50", kind: "payload" }],
        highlight: ["s50"],
      },
      takeaway: "**50 nm 밀림**이면 창 끝이 선을 10 nm 넘는다",
      narration: "50 nm 밀림에서는 −10 nm, 곧 오른쪽 창 끝이 선을 넘는다. 달라진 것은 중심 위치뿐이다.",
      mentions: ["50 nm 밀림"],
    },
  ],
};

export const LITHO_WHY: ShortExplainerSpec = {
  id: "el-litho-why",
  tag: "5절 나눠 가공",
  question: "왜 두 번에 나눌까?",
  scenes: [
    {
      label: "전부",
      title: "한꺼번에 깎으면 골라낼 수 없다",
      subtitle: "아래 층 전체",
      diagram: {
        nodes: [
          N("under", "아래 층", "가공할 곳", 0, 0, "store"),
          N("allc", "전부 깎기", "창만 못 고름", 0, 1, "warn"),
        ],
        edges: [{ from: "under", to: "allc" }],
        highlight: ["allc"],
      },
      takeaway: "**전부 깎기**로는 **아래 층**의 창만 열 수 없다",
      narration: "아래 층에 같은 조건의 전부 깎기를 하면 120 nm 창만 골라 열 수 없다.",
      mentions: ["아래 층", "전부 깎기"],
    },
    {
      label: "기록",
      title: "먼저 무늬를 기록한다",
      subtitle: "빛으로 구분",
      diagram: {
        nodes: [
          N("under", "아래 층", "가공할 곳", 0, 0, "store"),
          N("allc", "전부 깎기", "창만 못 고름", 0, 1, "warn"),
          N("rec", "빛 반응 막", "무늬 기록", 1, 0, "accent"),
        ],
        edges: [{ from: "under", to: "allc" }, { from: "under", to: "rec" }],
        pulses: [{ from: "under", to: "rec", kind: "request" }],
        highlight: ["rec"],
      },
      takeaway: "**빛 반응 막**에 무늬를 먼저 적는다",
      narration: "그래서 빛으로 구분할 수 있는 빛 반응 막에 무늬를 먼저 기록한다.",
      mentions: ["빛 반응 막"],
    },
    {
      label: "가림",
      title: "막이 가공 범위를 정한다",
      subtitle: "쓴 막은 제거",
      diagram: {
        nodes: [
          N("under", "아래 층", "가공할 곳", 0, 0, "store"),
          N("allc", "전부 깎기", "창만 못 고름", 0, 1, "warn"),
          N("rec", "빛 반응 막", "무늬 기록", 1, 0, "accent"),
          N("mask", "범위 가림", "열 곳만 남김", 1, 1),
          N("drop", "임시 막 제거", "마지막에", 1, 2),
        ],
        edges: [{ from: "under", to: "allc" }, { from: "under", to: "rec" }, { from: "rec", to: "mask" }, { from: "mask", to: "drop" }],
        pulses: [{ from: "rec", to: "mask", kind: "payload" }],
        highlight: ["mask", "drop"],
      },
      takeaway: "**범위 가림** 뒤에 **임시 막 제거**로 끝낸다",
      narration: "그 막의 범위 가림으로 열 곳만 가공하고, 마지막에 임시 막 제거를 한다.",
      mentions: ["범위 가림", "임시 막 제거"],
    },
    {
      label: "위치",
      title: "층마다 위치도 맞춘다",
      subtitle: "폭과 다른 값",
      diagram: {
        nodes: [
          N("under", "아래 층", "가공할 곳", 0, 0, "store"),
          N("allc", "전부 깎기", "창만 못 고름", 0, 1, "warn"),
          N("rec", "빛 반응 막", "무늬 기록", 1, 0, "accent"),
          N("mask", "범위 가림", "열 곳만 남김", 1, 1),
          N("drop", "임시 막 제거", "마지막에", 1, 2),
          N("pos", "위치 맞춤", "층마다 따로", 0, 2, "warn"),
        ],
        edges: [{ from: "under", to: "allc" }, { from: "under", to: "rec" }, { from: "rec", to: "mask" }, { from: "mask", to: "drop" }],
        highlight: ["pos"],
      },
      takeaway: "폭이 맞아도 **위치 맞춤**은 따로 확인한다",
      narration: "새 층을 찍을 때마다 이전 층과의 위치 맞춤이 필요하다. 120 nm 폭을 맞추는 조절과는 다른 값이다.",
      mentions: ["위치 맞춤"],
    },
  ],
};

export const LITHO_NAMES: ShortExplainerSpec = {
  id: "el-litho-name",
  tag: "6절 이름",
  question: "무엇이라 부를까?",
  scenes: [
    {
      label: "막과 판",
      title: "기록할 막과 무늬 판",
      subtitle: "두 물건",
      diagram: {
        nodes: [
          N("a", "감광막", "무늬를 기록", 0, 0, "accent"),
          N("b", "레티클", "옮길 무늬 판", 0, 1),
        ],
        edges: [{ from: "b", to: "a" }],
        highlight: ["a", "b"],
      },
      takeaway: "**감광막**에 **레티클**의 무늬를 기록한다",
      narration: "빛에 반응해 무늬를 기록하는 막이 감광막, 옮길 무늬가 담긴 판이 레티클이다.",
      mentions: ["감광막", "레티클"],
    },
    {
      label: "빛과 씻기",
      title: "비추고 씻어 낸다",
      subtitle: "두 단계",
      diagram: {
        nodes: [
          N("a", "감광막", "무늬를 기록", 0, 0, "accent"),
          N("b", "레티클", "옮길 무늬 판", 0, 1),
          N("c", "노광", "빛을 비춤", 1, 1),
          N("d", "현상", "골라 씻어냄", 1, 2),
        ],
        edges: [{ from: "b", to: "a" }, { from: "b", to: "c" }, { from: "c", to: "d" }],
        pulses: [{ from: "c", to: "d", kind: "payload" }],
        highlight: ["c", "d"],
      },
      takeaway: "**노광** 다음이 **현상**이다",
      narration: "감광막에 빛을 비추는 일이 노광, 선택한 부분을 씻어 내는 일이 현상이다.",
      mentions: ["노광", "현상"],
    },
    {
      label: "제거",
      title: "아래 층을 깎는다",
      subtitle: "마지막 가공",
      diagram: {
        nodes: [
          N("a", "감광막", "무늬를 기록", 0, 0, "accent"),
          N("b", "레티클", "옮길 무늬 판", 0, 1),
          N("c", "노광", "빛을 비춤", 1, 1),
          N("d", "현상", "골라 씻어냄", 1, 2),
          N("e", "식각", "아래 층 제거", 0, 2),
        ],
        edges: [{ from: "b", to: "a" }, { from: "b", to: "c" }, { from: "c", to: "d" }, { from: "d", to: "e" }],
        pulses: [{ from: "d", to: "e", kind: "payload" }],
        highlight: ["e"],
      },
      takeaway: "**식각**은 아래 층의 물질을 없앤다",
      narration: "열린 자리를 통해 아래 층의 물질을 제거하는 일이 식각이다.",
      mentions: ["식각"],
    },
    {
      label: "위치 차",
      title: "두 층의 어긋남",
      subtitle: "폭과는 다른 말",
      diagram: {
        nodes: [
          N("a", "감광막", "무늬를 기록", 0, 0, "accent"),
          N("b", "레티클", "옮길 무늬 판", 0, 1),
          N("c", "노광", "빛을 비춤", 1, 1),
          N("d", "현상", "골라 씻어냄", 1, 2),
          N("e", "식각", "아래 층 제거", 0, 2),
          N("f", "오버레이", "층간 위치 차", 0, 3, "warn"),
        ],
        edges: [{ from: "b", to: "a" }, { from: "b", to: "c" }, { from: "c", to: "d" }, { from: "d", to: "e" }],
        highlight: ["f"],
      },
      takeaway: "**오버레이**는 두 층의 상대 위치 차이다",
      narration: "창 중심이 30 nm 이동했다는 말은 오버레이 차이를 가리키며, 창 폭이 30 nm 늘었다는 말이 아니다.",
      mentions: ["오버레이"],
    },
  ],
};

export const LITHO_CD: ShortExplainerSpec = {
  id: "el-litho-cd",
  tag: "8절 크기 식",
  question: "얼마나 작게?",
  scenes: [
    {
      label: "가정",
      title: "파장, 개구, 계수를 고른다",
      subtitle: "설명용 가정",
      diagram: {
        nodes: [
          N("opt", "193 nm 빛", "NA 0.8", 0, 0, "store"),
          N("k4", "공정 계수", "k₁ = 0.4", 0, 1),
        ],
        highlight: ["opt", "k4"],
      },
      takeaway: "**193 nm 빛**과 **공정 계수**를 식에 넣는다",
      narration: "193 nm 빛, NA 0.8, 공정 계수 0.4를 함께 가정한다.",
      mentions: ["193 nm 빛", "공정 계수"],
    },
    {
      label: "계산",
      title: "k₁·λ/NA",
      subtitle: "0.4×193/0.8",
      diagram: {
        nodes: [
          N("opt", "193 nm 빛", "NA 0.8", 0, 0, "store"),
          N("k4", "공정 계수", "k₁ = 0.4", 0, 1),
          N("cd", "임계 치수", "96.5 nm", 1, 0, "accent"),
        ],
        edges: [{ from: "opt", to: "cd" }],
        pulses: [{ from: "opt", to: "cd", kind: "payload" }],
        highlight: ["cd"],
      },
      takeaway: "**임계 치수**는 96.5 nm다",
      narration: "0.4에 193을 곱해 0.8로 나눈 임계 치수가 96.5 nm다.",
      mentions: ["임계 치수", "96.5 nm"],
    },
    {
      label: "k₁ 변화",
      title: "계수만 0.3으로",
      subtitle: "다른 조건 고정",
      diagram: {
        nodes: [
          N("opt", "193 nm 빛", "NA 0.8", 0, 0, "store"),
          N("k4", "공정 계수", "k₁ = 0.4", 0, 1),
          N("cd", "임계 치수", "96.5 nm", 1, 0, "accent"),
          N("k3", "k₁ = 0.3", "약 72.4 nm", 1, 1),
        ],
        edges: [{ from: "opt", to: "cd" }, { from: "k4", to: "k3" }],
        pulses: [{ from: "k4", to: "k3", kind: "request" }],
        highlight: ["k3"],
      },
      takeaway: "**k₁ = 0.3**이면 약 72.4 nm다",
      narration: "나머지를 고정하고 k₁ = 0.3만 가정하면 약 72.4 nm가 된다.",
      mentions: ["k₁ = 0.3", "약 72.4 nm"],
    },
    {
      label: "대수",
      title: "NA를 두 배로 놓으면",
      subtitle: "식 위의 계산",
      diagram: {
        nodes: [
          N("opt", "193 nm 빛", "NA 0.8", 0, 0, "store"),
          N("k4", "공정 계수", "k₁ = 0.4", 0, 1),
          N("cd", "임계 치수", "96.5 nm", 1, 0, "accent"),
          N("k3", "k₁ = 0.3", "약 72.4 nm", 1, 1),
          N("na", "NA 1.6 대입", "48.25 nm", 1, 2, "warn"),
        ],
        edges: [{ from: "opt", to: "cd" }, { from: "k4", to: "k3" }],
        highlight: ["na"],
      },
      takeaway: "**NA 1.6 대입**은 계산일 뿐 실현 보장이 아니다",
      narration: "NA 1.6 대입은 48.25 nm를 주지만, 같은 광학계에서 만들 수 있다는 뜻은 아니다.",
      mentions: ["NA 1.6 대입", "48.25 nm"],
    },
  ],
};

export const LITHO_LIMITS: ShortExplainerSpec = {
  id: "el-litho-lim",
  tag: "10절 남은 확인",
  question: "계산이면 충분할까?",
  scenes: [
    {
      label: "계산",
      title: "식과 도형이 낸 값",
      subtitle: "96.5 nm와 10 nm",
      diagram: {
        nodes: [
          N("calc", "계산값", "CD·여유 10", 0, 0, "accent"),
          N("chg", "공정 영향", "높낮이·화학", 0, 1, "warn"),
        ],
        edges: [{ from: "chg", to: "calc" }],
        highlight: ["chg"],
      },
      takeaway: "**계산값** 밖에 **공정 영향**이 있다",
      narration: "계산값은 식과 도형의 결과다. 아래 층의 높낮이, 감광막 화학, 식각 같은 공정 영향이 구조를 바꾼다.",
      mentions: ["계산값", "공정 영향"],
    },
    {
      label: "실측",
      title: "식각 뒤에도 잰다",
      subtitle: "계측 표적과 구조",
      diagram: {
        nodes: [
          N("calc", "계산값", "CD·여유 10", 0, 0, "accent"),
          N("chg", "공정 영향", "높낮이·화학", 0, 1, "warn"),
          N("meas", "식각 뒤 실측", "구조를 재기", 1, 0),
        ],
        edges: [{ from: "chg", to: "calc" }, { from: "calc", to: "meas" }],
        pulses: [{ from: "calc", to: "meas", kind: "request" }],
        highlight: ["meas"],
      },
      takeaway: "**식각 뒤 실측**으로 실제 구조를 본다",
      narration: "오버레이와 초점은 계측 표적에서 살피고, 식각 뒤 실측도 따로 한다.",
      mentions: ["식각 뒤 실측"],
    },
    {
      label: "연결",
      title: "전기 연결은 그다음",
      subtitle: "검사까지",
      diagram: {
        nodes: [
          N("calc", "계산값", "CD·여유 10", 0, 0, "accent"),
          N("chg", "공정 영향", "높낮이·화학", 0, 1, "warn"),
          N("meas", "식각 뒤 실측", "구조를 재기", 1, 0),
          N("elec", "전기 연결", "검사로 확인", 1, 1),
        ],
        edges: [{ from: "chg", to: "calc" }, { from: "calc", to: "meas" }, { from: "meas", to: "elec" }],
        pulses: [{ from: "meas", to: "elec", kind: "request" }],
        highlight: ["elec"],
      },
      takeaway: "**전기 연결**은 검사해야 안다",
      narration: "10 nm 여유가 있다고 양품은 아니다. 원하는 전기 연결은 이후 공정과 검사에서 확인한다.",
      mentions: ["전기 연결"],
    },
    {
      label: "다음",
      title: "창 안에 넣은 불순물",
      subtitle: "열을 받으면",
      diagram: {
        nodes: [
          N("calc", "계산값", "CD·여유 10", 0, 0, "accent"),
          N("chg", "공정 영향", "높낮이·화학", 0, 1, "warn"),
          N("meas", "식각 뒤 실측", "구조를 재기", 1, 0),
          N("elec", "전기 연결", "검사로 확인", 1, 1),
          N("nxt", "다음 글", "열과 확산", 1, 2, "muted"),
        ],
        edges: [{ from: "chg", to: "calc" }, { from: "calc", to: "meas" }, { from: "meas", to: "elec" }, { from: "elec", to: "nxt" }],
        highlight: ["nxt"],
      },
      takeaway: "**다음 글**은 열을 받은 불순물의 확산을 계산한다",
      narration: "창 위치를 잘 잡아도 가열에서 접합 깊이와 옆 범위가 달라질 수 있어, 다음 글에서 계산한다.",
      mentions: ["다음 글"],
    },
  ],
};
