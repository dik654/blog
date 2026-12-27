// 장면 1 overview, 장면 2 outside, 장면 3 case, 장면 4 picture, 장면 5 why, 장면 6 names, 장면 7 transfer, 장면 8 resolution, 장면 9 overlay, 장면 10 limits
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: semiconductors/lithography-and-resolution.
 * 주인공은 200 nm 선 위의 120 nm 연결 창이다. 치수와 광학 값은 본문의 설명용 가정이다.
 * 질문 하나: 창을 원하는 크기로, 원하는 자리에 냈을까?
 */
const N = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x: C[col], y: R[row], tone });

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "el-litho",
  tag: "해상도와 정렬",
  question: "작게, 제자리에 냈나?",
  scenes: [
    {
      label: "두 확인",
      title: "연결 창은 폭과 놓인 위치가 모두 맞아야 한다",
      subtitle: "1절 · 폭과 위치",
      diagram: {
        nodes: [
          N("win", "연결 창", "폭 120 nm", 0, 0, "accent"),
          N("line", "아래 선", "폭 200 nm", 1, 0, "store"),
          N("width", "창의 폭", "크기 확인", 0, 1),
          N("pos", "놓인 위치", "옆 밀림 확인", 1, 1),
        ],
        edges: [{ from: "win", to: "line" }, { from: "win", to: "width" }, { from: "line", to: "pos" }],
        highlight: ["win"],
      },
      takeaway: "**연결 창**의 폭과 위치를 따로 확인한다",
      narration: "200 nm 아래 선 위에 120 nm 연결 창을 낸다(가정). 창의 폭이 맞아도 놓인 위치가 옆으로 밀리면 선을 벗어날 수 있다.",
      mentions: ["연결 창", "아래 선", "창의 폭", "놓인 위치"],
    },
    {
      label: "밖에서",
      title: "빛으로 기록한 자리가 아래 층의 열린 자리가 된다",
      subtitle: "2절 · 가공을 밖에서",
      diagram: {
        nodes: [
          N("win", "연결 창", "폭 120 nm", 0, 0, "accent"),
          N("line", "아래 선", "폭 200 nm", 1, 0, "store"),
          N("rec", "빛으로 기록", "무늬를 적기", 0, 1),
          N("cut", "아래 층 열기", "실제 구조로", 0, 2),
        ],
        edges: [{ from: "win", to: "line" }, { from: "rec", to: "cut" }],
        pulses: [{ from: "rec", to: "cut", kind: "payload" }],
        highlight: ["rec", "cut"],
      },
      takeaway: "**빛으로 기록**한 다음 **아래 층 열기**를 한다",
      narration: "무늬와 찍을 위치를 넣으면 빛으로 기록을 거쳐 아래 층 열기가 된다. 끝에 폭과 위치를 모두 잰다.",
      mentions: ["빛으로 기록", "아래 층 열기"],
    },
    {
      label: "사례",
      title: "중심을 30 nm 옮기면 한쪽 여유가 10 nm로 준다",
      subtitle: "3절 · 같은 치수",
      diagram: {
        nodes: [
          N("win", "연결 창", "폭 120 nm", 0, 0, "accent"),
          N("line", "아래 선", "폭 200 nm", 1, 0, "store"),
          N("rec", "빛으로 기록", "무늬를 적기", 0, 1),
          N("cut", "아래 층 열기", "실제 구조로", 0, 2),
          N("mid", "중앙 정렬", "양쪽 40 nm", 0, 3),
          N("s30", "30 nm 밀림", "10 · 70 nm", 1, 3, "warn"),
        ],
        edges: [{ from: "win", to: "line" }, { from: "rec", to: "cut" }, { from: "mid", to: "s30" }],
        pulses: [{ from: "mid", to: "s30", kind: "payload" }],
        highlight: ["mid", "s30"],
      },
      takeaway: "**중앙 정렬** 40 nm가 **30 nm 밀림**에서 10 nm가 된다",
      narration: "중앙 정렬이면 양쪽 40 nm가 남는다. 30 nm 밀림이면 오른쪽 10 nm, 왼쪽 70 nm다. 50 nm면 선을 10 nm 넘는다.",
      mentions: ["중앙 정렬", "30 nm 밀림"],
    },
    {
      label: "경로",
      title: "막, 빛, 씻기, 가공이 차례로 무늬를 내려보낸다",
      subtitle: "4절 · 이름 없는 그림",
      diagram: {
        nodes: [
          N("win", "연결 창", "폭 120 nm", 0, 0, "accent"),
          N("line", "아래 선", "폭 200 nm", 1, 0, "store"),
          N("rec", "빛 반응 막", "위에 바름", 0, 1),
          N("light", "무늬 판·빛", "줄여 비춤", 1, 1),
          N("wash", "씻어 내기", "열 자리", 1, 2),
          N("cut", "아래 층 가공", "열린 곳만", 0, 2),
        ],
        edges: [{ from: "win", to: "line" }, { from: "rec", to: "light" }, { from: "light", to: "wash" }, { from: "wash", to: "cut" }],
        pulses: [{ from: "light", to: "wash", kind: "payload" }],
        highlight: ["light", "wash"],
      },
      takeaway: "**무늬 판·빛**이 기록하고 **씻어 내기**가 자리를 연다",
      narration: "빛 반응 막에 무늬 판·빛이 선택한 위치의 성질을 바꾼다. 씻어 내기 뒤에 아래 층 가공을 한다.",
      mentions: ["빛 반응 막", "무늬 판·빛", "씻어 내기", "아래 층 가공"],
    },
    {
      label: "이유",
      title: "아래 층을 통째로 깎으면 120 nm 창만 열 수 없다",
      subtitle: "5절 · 나눠 가공하는 이유",
      diagram: {
        nodes: [
          N("win", "연결 창", "폭 120 nm", 0, 0, "accent"),
          N("line", "아래 선", "폭 200 nm", 1, 0, "store"),
          N("rec", "빛 반응 막", "위에 바름", 0, 1),
          N("light", "무늬 판·빛", "줄여 비춤", 1, 1),
          N("wash", "씻어 내기", "열 자리", 1, 2),
          N("cut", "아래 층 가공", "열린 곳만", 0, 2),
          N("all", "전부 깎기", "창만 못 고름", 0, 3, "warn"),
          N("drop", "임시 막 제거", "마지막에", 1, 3),
        ],
        edges: [{ from: "win", to: "line" }, { from: "rec", to: "light" }, { from: "light", to: "wash" }, { from: "wash", to: "cut" }],
        highlight: ["all", "drop"],
      },
      takeaway: "**전부 깎기** 대신 막으로 가리고 **임시 막 제거**를 한다",
      narration: "전부 깎기로는 창만 고를 수 없다. 막에 먼저 기록해 범위를 가리고 임시 막 제거로 마친다.",
      mentions: ["전부 깎기", "임시 막 제거"],
    },
    {
      label: "이름",
      title: "그림에서 본 막, 빛, 씻기에 이름이 붙는다",
      subtitle: "6절 · 공정 이름",
      diagram: {
        nodes: [
          N("win", "연결 창", "폭 120 nm", 0, 0, "accent"),
          N("line", "아래 선", "폭 200 nm", 1, 0, "store"),
          N("rec", "감광막", "무늬를 기록", 0, 1),
          N("light", "레티클·노광", "줄여 비춤", 1, 1),
          N("wash", "현상", "골라 씻어냄", 1, 2),
          N("cut", "식각", "아래 층 제거", 0, 2),
          N("ov", "오버레이", "층간 위치 차", 0, 3, "warn"),
        ],
        edges: [{ from: "win", to: "line" }, { from: "rec", to: "light" }, { from: "light", to: "wash" }, { from: "wash", to: "cut" }],
        highlight: ["ov"],
      },
      takeaway: "**감광막**, **현상**, **식각**, **오버레이**로 부른다",
      narration: "감광막, 레티클·노광, 현상, 식각이 앞 그림의 순서다. 두 층의 위치 차이는 오버레이다.",
      mentions: ["감광막", "레티클·노광", "현상", "식각", "오버레이"],
    },
    {
      label: "전달",
      title: "감광막의 창이 식각을 거쳐 아래 층의 창이 된다",
      subtitle: "7절 · 무늬 전달",
      diagram: {
        nodes: [
          N("win", "연결 창", "폭 120 nm", 0, 0, "accent"),
          N("line", "아래 선", "폭 200 nm", 1, 0, "store"),
          N("rec", "감광막", "무늬를 기록", 0, 1),
          N("light", "레티클·노광", "줄여 비춤", 1, 1),
          N("wash", "현상", "골라 씻어냄", 1, 2),
          N("cut", "식각", "아래 층 제거", 0, 2),
          N("done", "감광막 제거", "창이 남음", 1, 3),
        ],
        edges: [{ from: "win", to: "line" }, { from: "rec", to: "light" }, { from: "light", to: "wash" }, { from: "wash", to: "cut" }, { from: "cut", to: "done" }],
        pulses: [{ from: "cut", to: "done", kind: "payload" }],
        highlight: ["done"],
      },
      takeaway: "**식각** 뒤 **감광막 제거**로 아래 층에 창이 남는다",
      narration: "감광막을 현상해 연 창으로 아래 층을 식각한다. 감광막 제거 뒤에 아래 막에 창이 남는다.",
      mentions: ["식각", "감광막 제거", "감광막"],
    },
    {
      label: "크기",
      title: "가정한 광학 조건의 크기 기준은 96.5 nm다",
      subtitle: "8절 · CD=k₁λ/NA",
      diagram: {
        nodes: [
          N("win", "연결 창", "폭 120 nm", 0, 0, "accent"),
          N("line", "아래 선", "폭 200 nm", 1, 0, "store"),
          N("cd", "임계 치수", "96.5 nm", 0, 1, "accent"),
          N("opt", "193 nm 빛", "NA 0.8·k₁ 0.4", 1, 1),
        ],
        edges: [{ from: "win", to: "line" }, { from: "opt", to: "cd" }],
        pulses: [{ from: "opt", to: "cd", kind: "payload" }],
        highlight: ["cd", "opt"],
      },
      takeaway: "**임계 치수** 96.5 nm보다 120 nm 창을 크게 골랐다",
      narration: "193 nm 빛과 NA 0.8, k₁ 0.4의 임계 치수는 96.5 nm다(가정). 층 정렬은 이 값으로 알 수 없다.",
      mentions: ["임계 치수", "193 nm 빛"],
    },
    {
      label: "위치",
      title: "위치가 어긋나면 크기가 맞아도 연결이 부족할 수 있다",
      subtitle: "9절 · 오버레이",
      diagram: {
        nodes: [
          N("win", "연결 창", "폭 120 nm", 0, 0, "accent"),
          N("line", "아래 선", "폭 200 nm", 1, 0, "store"),
          N("cd", "임계 치수", "96.5 nm", 0, 1, "accent"),
          N("s30", "30 nm 밀림", "여유 10 nm", 0, 2),
          N("s50", "50 nm 밀림", "여유 −10 nm", 1, 2, "warn"),
        ],
        edges: [{ from: "win", to: "line" }, { from: "s30", to: "s50" }],
        pulses: [{ from: "s30", to: "s50", kind: "payload" }],
        highlight: ["s30", "s50"],
      },
      takeaway: "**30 nm 밀림**은 10 nm, **50 nm 밀림**은 −10 nm다",
      narration: "30 nm 밀림이면 가까운 쪽 여유 10 nm, 50 nm 밀림이면 −10 nm다. 임계 치수와는 다른 측정이다.",
      mentions: ["30 nm 밀림", "50 nm 밀림", "임계 치수"],
    },
    {
      label: "남은 확인",
      title: "계산한 크기와 여유는 식각 뒤에 다시 재야 한다",
      subtitle: "10절 · 검사까지",
      diagram: {
        nodes: [
          N("win", "연결 창", "폭 120 nm", 0, 0, "accent"),
          N("line", "아래 선", "폭 200 nm", 1, 0, "store"),
          N("cd", "임계 치수", "96.5 nm", 0, 1, "accent"),
          N("s30", "30 nm 밀림", "여유 10 nm", 0, 2),
          N("meas", "식각 뒤 실측", "구조를 재기", 0, 3),
          N("elec", "전기 연결", "따로 확인", 1, 3, "warn"),
        ],
        edges: [{ from: "win", to: "line" }, { from: "meas", to: "elec" }],
        pulses: [{ from: "meas", to: "elec", kind: "request" }],
        highlight: ["meas", "elec"],
      },
      takeaway: "**식각 뒤 실측**과 **전기 연결** 확인이 남는다",
      narration: "식각 뒤 실측으로 실제 구조를 재고, 전기 연결은 이후 검사에서 확인한다. 계산만으로 양품이라 할 수 없다.",
      mentions: ["식각 뒤 실측", "전기 연결"],
    },
  ],
};
