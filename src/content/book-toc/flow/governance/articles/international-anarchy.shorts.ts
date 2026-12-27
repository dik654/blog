import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

// 장면 1 overview, 장면 2 no-sovereign, 장면 3 security-dilemma, 장면 4 shadow, 장면 5 institutions, 장면 6 limits, 장면 7 boundary
/**
 * 글 머리 큰 그림: governance/international-anarchy. 정치 장 그림(pol-map-enforcement)의 "국가 간 협력" 칸(222,99)을 확대한다.
 * 주인공은 "공동 결정"(속이 빈 분홍 원)이고 순찰선 제한 약속이 절을 지나며 바뀐다. 숫자는 모두 본문의 가상 값이다.
 */
export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "pl-anarchy",
  tag: "국가 간 협력",
  question: "약속은 어떻게 설까?",
  scenes: [
    {
      label: "출발",
      title: "강제할 곳이 없어도 지켜질까?",
      subtitle: "해협의 A국과 B국 (가정)",
      diagram: {
        nodes: [
          { id: "req", x: C[0], y: R[0], label: "공동 결정", role: "순찰선 제한", tone: "base" },
          { id: "gain", x: C[1], y: R[0], label: "두 나라", role: "지키면 각 3", tone: "accent" },
        ],
        edges: [{ from: "req", to: "gain" }],
        pulses: [{ from: "req", to: "gain", kind: "request" }],
        marks: [{ x: 216, y: 96, text: "혼자 5 · 둘 다 1" }],
        highlight: ["gain"],
        zoom: { path: ["2권 대표와 집행", "집행과 국제질서", "국가 간 협력"], origin: { x: 222, y: 99 }, sourceView: { x: 0, y: -37, w: 288, h: 272 } },
      },
      takeaway: "위에서 강제하지 않는 **약속**은 언제 설까?",
      narration: "두 나라가 순찰선 수를 제한한다. 둘 다 지키면 각 3을 얻고, 혼자 늘리면 5, 둘 다 늘리면 1이 남는다.",
      mentions: ["두 나라", "순찰선", "3"],
    },
    {
      label: "빈자리",
      title: "마지막에 말해 줄 정부가 없다",
      subtitle: "1. 국제 무정부",
      diagram: {
        nodes: [
          { id: "req", x: C[0], y: R[0], label: "공동 결정", role: "스스로 대비", tone: "base" },
          { id: "gain", x: C[1], y: R[0], label: "두 나라", role: "지키면 각 3", tone: "base" },
          { id: "self", x: C[1], y: R[1], label: "최종 집행자", role: "없어 자력구제", tone: "accent" },
        ],
        edges: [{ from: "req", to: "gain" }, { from: "gain", to: "self" }],
        pulses: [{ from: "gain", to: "self", kind: "request" }],
        highlight: ["self"],
      },
      takeaway: "없는 것은 질서가 아니라 **최종 집행자**다.",
      narration: "두 나라 위에는 최종 판정하고 집행할 정부가 없다. 재판과 중재가 있어도 마지막에는 자력구제에 기댄다.",
      mentions: ["최종 집행자", "자력구제"],
    },
    {
      label: "딜레마",
      title: "방어가 위협으로 읽힌다",
      subtitle: "2. 안보 딜레마",
      diagram: {
        nodes: [
          { id: "req", x: C[0], y: R[0], label: "공동 결정", role: "서로 증강", tone: "base" },
          { id: "gain", x: C[1], y: R[0], label: "두 나라", role: "지키면 각 3", tone: "base" },
          { id: "self", x: C[1], y: R[1], label: "최종 집행자", role: "없어 자력구제", tone: "base" },
          { id: "dil", x: C[0], y: R[1], label: "안보 딜레마", role: "순찰선 +2척씩", tone: "accent" },
        ],
        edges: [{ from: "req", to: "gain" }, { from: "gain", to: "self" }, { from: "self", to: "dil" }],
        pulses: [{ from: "self", to: "dil", kind: "request" }],
        highlight: ["dil"],
      },
      takeaway: "악의가 없어도 **안보 딜레마**가 생긴다.",
      narration: "A국이 방어용 순찰선 두 척을 늘리면 B국은 위협으로 읽고 두 척을 늘린다. 둘 다 더 쓰고 더 불안해진다.",
      mentions: ["안보 딜레마", "순찰선"],
    },
    {
      label: "문턱",
      title: "다음 해를 얼마나 크게 볼까",
      subtitle: "3. 반복 협력",
      diagram: {
        nodes: [
          { id: "req", x: C[0], y: R[0], label: "공동 결정", role: "지킬 값 견주기", tone: "base" },
          { id: "gain", x: C[1], y: R[0], label: "두 나라", role: "지키면 각 3", tone: "base" },
          { id: "self", x: C[1], y: R[1], label: "최종 집행자", role: "없어 자력구제", tone: "base" },
          { id: "dil", x: C[0], y: R[1], label: "안보 딜레마", role: "순찰선 +2척씩", tone: "base" },
          { id: "gate", x: C[0], y: R[2], label: "다음 만남", role: "문턱 δ=0.5", tone: "accent" },
        ],
        edges: [{ from: "req", to: "gain" }, { from: "gain", to: "self" }, { from: "self", to: "dil" }, { from: "dil", to: "gate" }],
        pulses: [{ from: "dil", to: "gate", kind: "request" }],
        highlight: ["gate"],
      },
      takeaway: "**다음 만남**의 가치가 0.5보다 크면 지킨다.",
      narration: "계속 지킬 때와 한 번 어길 때를 견주면 문턱은 δ=0.5다. 위반을 알아채고 대응할 수 있어야 하는 계산이다.",
      mentions: ["다음 만남", "0.5"],
    },
    {
      label: "제도",
      title: "벌하는 대신 계산을 바꾼다",
      subtitle: "4. 국제 제도",
      diagram: {
        nodes: [
          { id: "req", x: C[0], y: R[0], label: "공동 결정", role: "위반이 보인다", tone: "base" },
          { id: "gain", x: C[1], y: R[0], label: "두 나라", role: "지키면 각 3", tone: "base" },
          { id: "self", x: C[1], y: R[1], label: "최종 집행자", role: "없어 자력구제", tone: "base" },
          { id: "dil", x: C[0], y: R[1], label: "안보 딜레마", role: "순찰선 +2척씩", tone: "base" },
          { id: "gate", x: C[0], y: R[2], label: "다음 만남", role: "문턱 δ=0.5", tone: "base" },
          { id: "inst", x: C[1], y: R[2], label: "국제 제도", role: "확인·대응·연계", tone: "accent" },
        ],
        edges: [{ from: "req", to: "gain" }, { from: "gain", to: "self" }, { from: "self", to: "dil" }, { from: "dil", to: "gate" }, { from: "gate", to: "inst" }],
        pulses: [{ from: "gate", to: "inst", kind: "request" }],
        highlight: ["inst"],
      },
      takeaway: "**국제 제도**는 확인·대응·연계를 만든다.",
      narration: "국제 제도는 공동 위치 기록으로 위반을 보이게 하고, 정기 점검으로 다음 만남을 확실하게 하며, 사안 연계로 잃을 것을 키운다.",
      mentions: ["국제 제도", "연계"],
    },
    {
      label: "한계",
      title: "이익의 격차와 국내 비준",
      subtitle: "5. 둘 다 이익이어도",
      diagram: {
        nodes: [
          { id: "req", x: C[0], y: R[0], label: "공동 결정", role: "상한 정하기", tone: "base" },
          { id: "gain", x: C[1], y: R[0], label: "두 나라", role: "지키면 각 3", tone: "base" },
          { id: "self", x: C[1], y: R[1], label: "최종 집행자", role: "없어 자력구제", tone: "base" },
          { id: "dil", x: C[0], y: R[1], label: "안보 딜레마", role: "순찰선 +2척씩", tone: "base" },
          { id: "gate", x: C[0], y: R[2], label: "다음 만남", role: "문턱 δ=0.5", tone: "base" },
          { id: "inst", x: C[1], y: R[2], label: "국제 제도", role: "확인·대응·연계", tone: "base" },
          { id: "lim", x: C[1], y: R[3], label: "남는 조건", role: "비준 3~4척", tone: "accent" },
        ],
        edges: [{ from: "req", to: "gain" }, { from: "gain", to: "self" }, { from: "self", to: "dil" }, { from: "dil", to: "gate" }, { from: "gate", to: "inst" }, { from: "inst", to: "lim" }],
        pulses: [{ from: "inst", to: "lim", kind: "request" }],
        highlight: ["lim"],
      },
      takeaway: "**남는 조건**은 격차와 국내 비준이다.",
      narration: "A국 4, B국 8처럼 둘 다 이익이어도 격차 때문에 멈출 수 있다. 비준 범위가 2~4척과 3~5척이면 3~4척만 남는다.",
      mentions: ["남는 조건", "비준", "3~4척"],
    },
    {
      label: "정리",
      title: "위반 뒤의 계산까지 설계한다",
      subtitle: "6. 선의보다 설계",
      diagram: {
        nodes: [
          { id: "req", x: C[0], y: R[0], label: "공동 결정", role: "합의 살피기", tone: "base" },
          { id: "gain", x: C[1], y: R[0], label: "두 나라", role: "지키면 각 3", tone: "base" },
          { id: "self", x: C[1], y: R[1], label: "최종 집행자", role: "없어 자력구제", tone: "base" },
          { id: "dil", x: C[0], y: R[1], label: "안보 딜레마", role: "순찰선 +2척씩", tone: "base" },
          { id: "gate", x: C[0], y: R[2], label: "다음 만남", role: "문턱 δ=0.5", tone: "base" },
          { id: "inst", x: C[1], y: R[2], label: "국제 제도", role: "확인·대응·연계", tone: "base" },
          { id: "lim", x: C[1], y: R[3], label: "남는 조건", role: "비준 3~4척", tone: "base" },
          { id: "chk", x: C[0], y: R[3], label: "실제 합의", role: "다섯 가지 확인", tone: "accent" },
        ],
        edges: [{ from: "req", to: "gain" }, { from: "gain", to: "self" }, { from: "self", to: "dil" }, { from: "dil", to: "gate" }, { from: "gate", to: "inst" }, { from: "inst", to: "lim" }, { from: "lim", to: "chk" }],
        pulses: [{ from: "lim", to: "chk", kind: "request" }],
        highlight: ["chk"],
      },
      takeaway: "**실제 합의**는 다섯 가지를 차례로 본다.",
      narration: "실제 합의에서는 위반 확인, 대응, 다음 만남, 이익 격차, 국내 비준 범위를 본다. 선의만 묻는 것으로는 부족하다.",
      mentions: ["실제 합의", "다섯 가지"],
    },
  ],
};
