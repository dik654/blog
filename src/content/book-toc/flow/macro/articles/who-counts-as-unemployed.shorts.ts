// 장면 1 overview, 장면 2 three-conditions, 장면 3 denominator, 장면 4 four-measures, 장면 5 moving-the-line, 장면 6 how-to-read, 장면 7 handoff
import type { ShortDiagram, ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

type Cell = readonly [name: string, value: string];

// 한 번의 선택에서 출발한다. 두 경우를 비교할 때는 왼쪽과 오른쪽을 각각 아래로 읽는다.
const compare = (topic: string, rule: string, a: Cell, b: Cell, c: Cell, d: Cell): ShortDiagram => ({
  zoom: { path: ["1권 시장과 경제", "경제 지표", "실업률"], origin: { x: 66, y: 173 } },
  nodes: [
    { id: "pick", x: C[0], y: R[0], label: "한 번의 선택", role: topic, tone: "accent" },
    { id: "rule", x: C[1], y: R[0], label: "실업률", role: rule, tone: "base" },
    { id: "a", x: C[0], y: R[1], label: a[0], role: a[1], tone: "base" },
    { id: "b", x: C[1], y: R[1], label: b[0], role: b[1], tone: "base" },
    { id: "c", x: C[0], y: R[2], label: c[0], role: c[1], tone: "store" },
    { id: "d", x: C[1], y: R[2], label: d[0], role: d[1], tone: "store" },
  ],
  edges: [
    { from: "pick", to: "rule" },
    { from: "a", to: "c" }, { from: "b", to: "d" },
  ],
  pulses: [
    { from: "pick", to: "rule", kind: "request" },
    { from: "a", to: "c", kind: "payload", delay: 0.2 },
    { from: "b", to: "d", kind: "payload", delay: 0.2 },
  ],
  highlight: ["rule", "c", "d"],
});

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "ec-job-count",
  tag: "실업률",
  question: "일자리가 늘었을까?",
  scenes: [
    {
      label: "구직 중단",
      title: "여전히 일하고 싶은데 구직을 멈췄다면",
      subtitle: "일할 나이 100명 (가정)",
      diagram: compare("계속 찾을까", "분류의 기준",
        ["구직하던 때", "당장 가능"], ["최근 넉 주", "구직 활동 없음"],
        ["실업자", "노동력에 포함"], ["잠재 노동력", "아직 일하고 싶음"]),
      takeaway: "**최근 넉 주**에 구직을 멈춘 이 사람은 실업자 수에서 빠진다",
      narration: "반년 동안 구직하다 멈춘 뒤에도 일하고 싶고 지금 가능하다고 하자. 최근 넉 주에 구직 활동이 없으면 이 예에서는 잠재 노동력에 들어간다.",
      mentions: ["최근 넉 주", "잠재 노동력"],
    },
    {
      label: "세 조건",
      title: "취업하지 않은 사람 중 누구를 셀까?",
      subtitle: "100명 예시 (가정)",
      diagram: compare("취업자 제외", "실업자 계산",
        ["취업 60명", "한 시간 이상"], ["구직 12명", "미취업자 중"],
        ["남은 40명", "그중 28명 미구직"], ["가능한 9명", "3명은 당장 못 함"]),
      takeaway: "**남은 40명** 모두를 실업자로 세지 않는다",
      narration: "취업 60명을 제외한다. 남은 40명 중 12명이 최근에 구직 활동을 했다. 여기서 당장 일할 수 없는 3명을 빼면 가능한 9명이 남는다.",
      mentions: ["취업 60명", "남은 40명"],
    },
    {
      label: "분모",
      title: "실업자 9명을 몇 명으로 나눌까?",
      subtitle: "같은 100명 (가정)",
      diagram: compare("비율을 구함", "노동력 계산",
        ["취업자 60명", "실업자 9명 더함"], ["실업자 9명", "분자에 들어감"],
        ["노동력 69명", "분모에 들어감"], ["약 13.0%", "9 ÷ 69"]),
      takeaway: "**노동력 69명**을 분모로 쓰면 실업률은 약 13.0%다",
      narration: "취업자 60명과 실업자 9명을 더한 노동력 69명에 실업자가 차지하는 비율이다. 일할 나이 100명 전체를 분모로 쓰지 않는다.",
      mentions: ["실업자 9명", "노동력 69명"],
    },
    {
      label: "범위",
      title: "분모를 넓혀야 하는 경우는 따로 있다",
      subtitle: "시간 부족 7명, 잠재 8명 (가정)",
      diagram: compare("누구를 더할까", "다른 두 지표",
        ["시간 부족", "7명은 취업자"], ["잠재 노동력", "8명은 노동력 밖"],
        ["LU2", "16 ÷ 69"], ["LU3", "17 ÷ 77"]),
      takeaway: "**LU2**는 69명으로 나누고 LU3은 77명으로 나눈다",
      narration: "시간 부족으로 분자에 더한 7명은 이미 분모에 있다. 잠재 노동력 8명을 세는 LU3은 분모도 늘린다. LU2와 LU3의 차이다.",
      mentions: ["LU2", "LU3"],
    },
    {
      label: "기준 변경",
      title: "한 사람이 취업자에서 빠진다면",
      subtitle: "시간 기준을 바꾼 가정",
      diagram: compare("최소 시간 변경", "두 경우",
        ["구직과 준비", "실업자에 포함"], ["한 조건 미달", "노동력 밖"],
        ["10 ÷ 69", "약 14.5%"], ["9 ÷ 68", "약 13.2%"]),
      takeaway: "**구직과 준비**를 모두 충족하면 실업자가 한 명 늘어난다",
      narration: "구직과 준비를 모두 갖추면 10 ÷ 69, 갖추지 못하면 9 ÷ 68이다. 같은 조사 결과라도 시간을 어디에서 끊었는지에 따라 사람이 다르게 분류된다.",
      mentions: ["10 ÷ 69", "9 ÷ 68"],
    },
    {
      label: "두 하락",
      title: "같은 출발점에서 한 사람만 옮긴다",
      subtitle: "처음 노동력 69명 (가정)",
      diagram: compare("실업자 한 명", "두 가지 결과",
        ["취업 성공", "일할 시간도 충분"], ["구직 중단", "잠재 노동력"],
        ["8 ÷ 69", "약 11.6%"], ["8 ÷ 68", "약 11.8%"]),
      takeaway: "**취업 성공**과 구직 중단 모두 실업률을 낮춘다",
      narration: "취업 성공이면 실업자가 한 명 줄어도 노동력은 그대로다. 구직 중단 뒤 여전히 일할 뜻이 있고 바로 시작할 수 있으면 잠재 노동력으로 옮겨 간다.",
      mentions: ["취업 성공", "구직 중단"],
    },
    {
      label: "다음 단계",
      title: "통계를 만든 조건부터 확인한다",
      subtitle: "같은 두 경우 (가정)",
      diagram: compare("잠재 노동력", "LU3으로 비교",
        ["취업했을 때", "8 + 8"], ["찾기를 멈춤", "8 + 9"],
        ["16 ÷ 77", "약 20.8%"], ["17 ÷ 77", "약 22.1%"]),
      takeaway: "**17 ÷ 77**은 처음과 같다. 이 경우에는 일자리가 늘지 않았다",
      narration: "잠재 노동력까지 세면 취업했을 때는 16 ÷ 77, 구직을 멈춘 때는 17 ÷ 77이다. 다음 장에서는 교역의 이득을 말할 때 어떤 조건부터 확인할지 본다.",
      mentions: ["16 ÷ 77", "17 ÷ 77"],
    },
  ],
};
