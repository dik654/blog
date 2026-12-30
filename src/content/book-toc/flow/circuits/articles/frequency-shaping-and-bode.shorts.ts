// 장면 1 overview, 장면 2 outside, 장면 3 case, 장면 4 picture, 장면 5 why, 장면 6 names, 장면 7 corner, 장면 8 db, 장면 9 plot, 장면 10 other-output, 장면 11 limits
import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

type Cell = readonly [id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone?: ShortNode["tone"]];
function draw(cells: readonly Cell[], links: readonly (readonly [string, string])[], highlight: readonly string[]): ShortDiagram {
  return {
    nodes: cells.map(([id, label, role, col, row, tone]) => ({ id, label, role, tone, x: C[col], y: R[row] })),
    edges: links.map(([from, to]) => ({ from, to })),
    pulses: links.map(([from, to], i) => ({ from, to, kind: "payload" as const, delay: i * 0.35 })),
    highlight,
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "el-bode",
  tag: "주파수 응답",
  question: "속도를 바꾸면 출력은?",
  scenes: [
    {
      label: "두 속도",
      title: "느린 입력과 빠른 입력은 다르게 남는다",
      subtitle: "1절 · 5 V를 두 속도로",
      diagram: draw([["in", "입력 5 V", "반복 파형", 0, 0, "accent"], ["rc", "R·C 회로", "1 kΩ·1 µF", 1, 0], ["slow", "느린 반복", "약 4.98 V", 0, 1, "store"], ["fast", "빠른 반복", "약 0.50 V", 1, 1, "store"]], [["in", "rc"], ["rc", "fast"]], ["slow", "fast"]),
      takeaway: "같은 **5 V**가 속도에 따라 4.98 V도 0.50 V도 된다.",
      narration: "입력 5 V를 R·C 회로에 넣는다. 느린 반복에서는 약 4.98 V가, 빠른 반복에서는 약 0.50 V가 남는다(가정).",
      mentions: ["입력 5 V", "R·C 회로", "느린 반복", "빠른 반복"],
    },
    {
      label: "재는 비",
      title: "상자 앞뒤에서 무엇을 나눌까?",
      subtitle: "2절 · 출력을 입력으로 나눈다",
      diagram: draw([["in", "입력 5 V", "반복 파형", 0, 0, "accent"], ["rc", "R·C 회로", "1 kΩ·1 µF", 1, 0], ["out", "출력", "C 양끝", 1, 1], ["rat", "출력÷입력", "크기 비", 0, 1]], [["in", "rc"], ["rc", "out"], ["out", "rat"]], ["rat"]),
      takeaway: "견주는 값은 **출력÷입력**, 곧 크기 비다.",
      narration: "입력 5 V와 R·C 회로, 그리고 출력을 한 줄로 잇는다. 줄어든 정도는 출력÷입력으로 읽는다.",
      mentions: ["입력 5 V", "R·C 회로", "출력", "출력÷입력"],
    },
    {
      label: "세 속도",
      title: "열 배씩 빠르게 세 번 넣는다",
      subtitle: "3절 · 1 kΩ 뒤에 1 µF",
      diagram: draw([["in", "입력 5 V", "반복 파형", 0, 0, "accent"], ["rc", "R·C 회로", "1 kΩ·1 µF", 1, 0], ["out", "출력", "C 양끝", 1, 1], ["rat", "출력÷입력", "크기 비", 0, 1], ["spd", "세 속도", "15.9~1592 Hz", 0, 2], ["outs", "세 출력", "4.98·3.54·0.50", 1, 2, "store"]], [["in", "rc"], ["rc", "out"], ["out", "rat"]], ["spd", "outs"]),
      takeaway: "**세 속도**의 세 출력은 4.98·3.54·0.50 V다.",
      narration: "세 속도 15.915, 159.15, 1591.5 Hz를 차례로 넣으면 세 출력이 4.98, 3.54, 0.50 V로 나온다.",
      mentions: ["세 속도", "세 출력"],
    },
    {
      label: "고정",
      title: "속도만 바꾸고 출력점은 그대로",
      subtitle: "4절 · 같은 회로의 관측 세 건",
      diagram: draw([["in", "입력 5 V", "반복 파형", 0, 0, "accent"], ["rc", "R·C 회로", "1 kΩ·1 µF", 1, 0], ["out", "출력", "C 양끝", 1, 1], ["rat", "출력÷입력", "크기 비", 0, 1], ["spd", "세 속도", "15.9~1592 Hz", 0, 2], ["outs", "세 출력", "4.98·3.54·0.50", 1, 2, "store"], ["pt", "같은 출력점", "C 양끝 고정", 0, 3]], [["in", "rc"], ["rc", "out"], ["out", "rat"]], ["pt"]),
      takeaway: "필터 셋이 아니라 **한 회로**를 세 번 읽은 것이다.",
      narration: "같은 출력점인 C 양끝을 고정한 채 세 속도를 바꾼다. 세 출력은 한 회로의 서로 다른 관측이다.",
      mentions: ["같은 출력점", "세 속도", "세 출력"],
    },
    {
      label: "눈금",
      title: "열 배를 같은 거리에 놓는다",
      subtitle: "5절 · 가로와 세로의 눈금",
      diagram: draw([["in", "입력 5 V", "반복 파형", 0, 0, "accent"], ["rc", "R·C 회로", "1 kΩ·1 µF", 1, 0], ["out", "출력", "C 양끝", 1, 1], ["rat", "출력÷입력", "크기 비", 0, 1], ["spd", "세 속도", "15.9~1592 Hz", 0, 2], ["outs", "세 출력", "4.98·3.54·0.50", 1, 2, "store"], ["log", "로그 눈금", "열 배=같은 거리", 1, 3]], [["in", "rc"], ["rc", "out"], ["out", "rat"]], ["log"]),
      takeaway: "**로그 눈금**은 점의 값을 바꾸지 않는다.",
      narration: "로그 눈금에서는 열 배마다 같은 거리를 쓴다. 세 속도가 고르게 놓이고 세 출력의 값은 그대로다.",
      mentions: ["로그 눈금", "세 속도", "세 출력"],
    },
    {
      label: "이름",
      title: "남기는 쪽과 그림에 이름을 붙인다",
      subtitle: "6절 · 저역 통과와 보드 선도",
      diagram: draw([["in", "입력 5 V", "반복 파형", 0, 0, "accent"], ["rc", "R·C 회로", "1 kΩ·1 µF", 1, 0], ["out", "출력", "C 양끝", 1, 1], ["rat", "출력÷입력", "크기 비", 0, 1], ["lp", "저역 통과", "느린 쪽을 남김", 0, 2], ["bd", "보드 선도", "dB와 위상", 1, 2], ["log", "로그 눈금", "열 배=같은 거리", 1, 3]], [["in", "rc"], ["rc", "out"], ["out", "rat"]], ["lp", "bd"]),
      takeaway: "느린 쪽을 남기면 **저역 통과**, 두 곡선 그림은 **보드 선도**다.",
      narration: "이 연결은 저역 통과 필터다. 로그 눈금 위에 크기 비와 각도를 나란히 그린 것이 보드 선도다.",
      mentions: ["저역 통과", "보드 선도", "로그 눈금"],
    },
    {
      label: "경계",
      title: "RC 1 ms에서 경계가 나온다",
      subtitle: "7절 · ωRC = 1",
      diagram: draw([["in", "입력 5 V", "반복 파형", 0, 0, "accent"], ["rc", "R·C 회로", "1 kΩ·1 µF", 1, 0], ["out", "출력", "C 양끝", 1, 1], ["rat", "출력÷입력", "크기 비", 0, 1], ["lp", "저역 통과", "느린 쪽을 남김", 0, 2], ["bd", "보드 선도", "dB와 위상", 1, 2], ["cor", "경계 159 Hz", "3.54 V · −45°", 0, 3, "accent"]], [["in", "rc"], ["rc", "out"], ["out", "rat"]], ["cor"]),
      takeaway: "**경계 159 Hz**에서 출력은 0이 아니라 3.54 V다.",
      narration: "RC가 1 ms라서 경계 159 Hz에서 크기 비가 1/√2가 되고, 출력은 3.54 V로 남으며 45° 늦는다.",
      mentions: ["경계 159 Hz", "출력", "3.54 V"],
    },
    {
      label: "dB",
      title: "0.707배를 다른 자로 읽는다",
      subtitle: "8절 · 20 log₁₀",
      diagram: draw([["in", "입력 5 V", "반복 파형", 0, 0, "accent"], ["rc", "R·C 회로", "1 kΩ·1 µF", 1, 0], ["out", "출력", "C 양끝", 1, 1], ["rat", "출력÷입력", "크기 비", 0, 1], ["lp", "저역 통과", "느린 쪽을 남김", 0, 2], ["bd", "보드 선도", "dB와 위상", 1, 2], ["cor", "경계 159 Hz", "3.54 V · −45°", 0, 3, "accent"], ["db", "−3.01 dB", "0.707배", 1, 3, "store"]], [["in", "rc"], ["rc", "out"], ["out", "rat"]], ["db"]),
      takeaway: "0.707배는 **−3.01 dB**이고 다시 0.707로 돌아온다.",
      narration: "경계 159 Hz의 크기 비 0.707에 20 log₁₀을 적용하면 −3.01 dB다. 비를 옮겨 적었을 뿐 출력은 그대로다.",
      mentions: ["경계 159 Hz", "−3.01 dB"],
    },
    {
      label: "기울기",
      title: "정확한 곡선과 근사선을 가른다",
      subtitle: "9절 · fc에서 10fc까지",
      diagram: draw([["in", "입력 5 V", "반복 파형", 0, 0, "accent"], ["rc", "R·C 회로", "1 kΩ·1 µF", 1, 0], ["out", "출력", "C 양끝", 1, 1], ["rat", "출력÷입력", "크기 비", 0, 1], ["ex", "−17.03 dB", "fc→10fc 곡선", 0, 2], ["ap", "−20 dB/dec", "높은 쪽 근사", 1, 2], ["cor", "경계 159 Hz", "3.54 V · −45°", 0, 3, "accent"], ["db", "−3.01 dB", "0.707배", 1, 3, "store"]], [["in", "rc"], ["rc", "out"], ["out", "rat"]], ["ex", "ap"]),
      takeaway: "**−20 dB/dec**는 근사이고 첫 구간은 −17.03 dB다.",
      narration: "경계에서 열 배까지의 곡선은 −17.03 dB 내려간다. −20 dB/dec는 훨씬 높은 주파수에서 맞는 근사다.",
      mentions: ["−17.03 dB", "−20 dB/dec"],
    },
    {
      label: "출력 교체",
      title: "R 양끝을 읽으면 방향이 뒤집힌다",
      subtitle: "10절 · C 먼저, R 접지",
      diagram: draw([["in", "입력 5 V", "반복 파형", 0, 0, "accent"], ["rc", "R·C 회로", "1 kΩ·1 µF", 1, 0], ["out", "출력", "R 양끝", 1, 1], ["rat", "출력÷입력", "크기 비", 0, 1], ["hp", "고역 통과", "빠른 쪽을 남김", 0, 2, "accent"], ["ap", "10fc에서", "0.995배", 1, 2], ["cor", "경계 159 Hz", "3.54 V · +45°", 0, 3, "accent"], ["db", "−3.01 dB", "0.707배", 1, 3, "store"]], [["in", "rc"], ["rc", "out"], ["out", "rat"]], ["hp"]),
      takeaway: "어디서 읽느냐가 **고역 통과**를 정한다.",
      narration: "입력이 C를 먼저 지나게 바꾸고 R 양끝을 읽으면 고역 통과다. 경계 159 Hz는 그대로다.",
      mentions: ["고역 통과", "경계 159 Hz"],
    },
    {
      label: "부하",
      title: "뒤에 무엇이 붙었는지까지 본다",
      subtitle: "11절 · 무부하 조건의 바깥",
      diagram: draw([["in", "입력 5 V", "반복 파형", 0, 0, "accent"], ["rc", "R·C 회로", "1 kΩ·1 µF", 1, 0], ["out", "출력", "C 양끝", 1, 1], ["rat", "출력÷입력", "크기 비", 0, 1], ["lp", "저역 통과", "C에 부하 연결", 0, 2, "accent"], ["ap", "−20 dB/dec", "무부하 근사", 1, 2], ["cor", "무부하 159 Hz", "3.54 V · −45°", 0, 3, "accent"], ["load", "부하", "전류가 갈라짐", 1, 3, "warn"]], [["in", "rc"], ["rc", "out"], ["out", "rat"]], ["load"]),
      takeaway: "**부하**가 붙으면 분배가 달라져 다시 계산해야 한다.",
      narration: "다시 C 양끝에서 출력을 읽는다. 부하를 달면 전류가 갈라진다. 159 Hz에서 3.54 V는 부하가 없을 때의 값이다.",
      mentions: ["부하", "출력", "3.54 V"],
    },
  ],
};
