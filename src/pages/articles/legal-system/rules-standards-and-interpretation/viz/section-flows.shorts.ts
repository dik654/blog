import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: #two-timings, #boundary — 절 안에 절 전체를 보이는 기존 그림이 없는 두 절의 머리 흐름 그림.
 * 구체물은 글 머리 그림과 같은 사건(빙판길 시속 95km, 가정)이다.
 */
const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });
const CASE = (role: string) => N("req", "사건 한 건", role, C[0], R[0], "accent");

export const RSI_TIMING: ShortExplainerSpec = {
  id: "pl-rsi-timing",
  tag: "2절 두 시점",
  question: "언제 답을 채울까?",
  scenes: [
    {
      label: "행동 전",
      title: "선은 출발하기 전부터 있다",
      subtitle: "규칙 (가정)",
      diagram: { nodes: [CASE("빙판길 95km/h"), N("rule", "규칙", "100km/h 선", C[1], R[0], "accent"), N("meter", "계기판", "결과를 앎", C[0], R[1])], edges: [{ from: "req", to: "rule" }], pulses: [{ from: "req", to: "rule", kind: "request" }], highlight: ["rule"] },
      takeaway: "**규칙**은 측정값을 선과 견주면 끝난다",
      narration: "행동 전에 내용을 정해 둔 규칙 앞에서 사건 한 건의 95는 선을 넘지 않는다. 운전자는 계기판으로 미리 알 수 있지만 빙판의 위험은 놓친다.",
      mentions: ["규칙", "사건 한 건"],
    },
    {
      label: "사건 뒤",
      title: "사정은 일이 생긴 뒤에 살핀다",
      subtitle: "기준 (가정)",
      diagram: { nodes: [CASE("빙판길 95km/h"), N("rule", "규칙", "100km/h 선", C[1], R[0], "muted"), N("meter", "계기판", "결과를 앎", C[0], R[1], "muted"), N("std", "기준", "안전한 속도", C[1], R[1], "accent"), N("road", "사실 조사", "노면·시야·교통", C[1], R[2])], edges: [{ from: "road", to: "std" }], pulses: [{ from: "road", to: "std", kind: "request" }], highlight: ["road", "std"] },
      takeaway: "**기준**은 **사실 조사**를 거쳐야 답이 나온다",
      narration: "안전한 속도라고만 적은 기준에서는 사건 뒤에 사실 조사를 한다. 실제 위험에는 더 잘 맞출 수 있지만 결과를 미리 정확히 알기 어렵다.",
      mentions: ["기준", "사실 조사"],
    },
    {
      label: "치르는 값",
      title: "비용과 오차가 남는 자리가 다르다",
      subtitle: "길이가 아니라 시점이 가른다",
      diagram: { nodes: [CASE("같은 안전 목표"), N("rule", "규칙", "제정 때 비용", C[1], R[0]), N("std", "기준", "사건마다 비용", C[1], R[1]), N("meter", "남는 오차", "선 양쪽", C[0], R[1], "warn"), N("road", "남는 불확실", "판단의 차이", C[1], R[2], "warn")], edges: [{ from: "std", to: "road" }], highlight: ["meter", "road"] },
      takeaway: "**규칙**은 오차를, **기준**은 불확실을 남긴다",
      narration: "규칙은 제정할 때 비용을 먼저 치르고 선 양쪽에 남는 오차를 안는다. 기준은 사건마다 비용을 치르며 남는 불확실이 있다. 빙판의 95는 선에 걸리지 않고 안전한 직선도로의 105는 걸릴 수 있다.",
      mentions: ["규칙", "기준", "남는 오차", "남는 불확실"],
    },
  ],
};

export const RSI_CLOSE: ShortExplainerSpec = {
  id: "pl-rsi-close",
  tag: "6절 고르기",
  question: "어느 형식을 고를까?",
  scenes: [
    {
      label: "세 값",
      title: "건수와 비용, 어긋남을 함께 놓는다",
      subtitle: "하나만 보고 고르지 않는다",
      diagram: { nodes: [CASE("빙판길 95km/h"), N("three", "세 값", "건수·비용·오차", C[1], R[0], "accent"), N("rule", "어긋남", "고정선의 오차", C[0], R[1])], edges: [{ from: "req", to: "three" }], pulses: [{ from: "req", to: "three", kind: "request" }], highlight: ["three"] },
      takeaway: "**세 값**을 함께 보아야 형식을 고를 수 있다",
      narration: "사건 한 건을 어느 형식으로 다룰지는 사안 수, 사건별 판단 비용, 고정선의 어긋남 손해라는 세 값을 함께 보고 따진다.",
      mentions: ["세 값", "사건 한 건"],
    },
    {
      label: "갈림",
      title: "조건에 따라 나은 쪽이 달라진다",
      subtitle: "(가정) 같은 사례가 잦은가",
      diagram: { nodes: [CASE("빙판길 95km/h"), N("three", "세 값", "건수·비용·오차", C[1], R[0]), N("rule", "규칙", "잦고 어긋남 작음", C[0], R[1], "accent"), N("std", "기준", "사정 차이 큼", C[1], R[1], "accent")], edges: [{ from: "three", to: "std" }], highlight: ["rule", "std"] },
      takeaway: "**규칙**도 **기준**도 언제나 우월하지는 않다",
      narration: "같은 사례가 잦고 선의 어긋남이 작으면 규칙이 반복 비용과 불확실성을 줄인다. 도로 상태가 크게 다르고 고정선의 오차가 크면 기준이 나을 수 있다.",
      mentions: ["규칙", "기준"],
    },
    {
      label: "남는 일",
      title: "비용 밖의 한계와 해석이 남는다",
      subtitle: "다음 글은 선례",
      diagram: { nodes: [CASE("빙판길 95km/h"), N("three", "세 값", "건수·비용·오차", C[1], R[0]), N("rule", "규칙", "잦고 어긋남 작음", C[0], R[1]), N("std", "기준", "사정 차이 큼", C[1], R[1]), N("limit", "다른 한계", "기본권·권한", C[0], R[2], "accent"), N("next", "메운 회색", "다음 사건 근거", C[1], R[2], "store")], edges: [{ from: "std", to: "next" }], pulses: [{ from: "std", to: "next", kind: "request" }], highlight: ["limit", "next"] },
      takeaway: "**메운 회색**은 다음 사건의 근거가 되기 시작한다",
      narration: "기본권과 권한 배분 같은 다른 한계는 비용만으로 바꿀 수 없다. 어느 쪽을 택해도 해석은 남고, 한 사건에서 메운 회색이 다음 사건의 근거가 되기 시작한다.",
      mentions: ["다른 한계", "메운 회색"],
    },
  ],
};
