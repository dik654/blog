// 장면 1 overview, 장면 2 three-accounts, 장면 3 tags, 장면 4 two-duties, 장면 5 scope, 장면 6 handoff
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: testimony/told-but-not-believed. 장 흐름 "증언을 읽는 법"의 "전언과 믿음" 칸(222,99)을 확대한다.
 * 주인공은 장 흐름과 같은 "기록 한 줄"(왼쪽 위, accent)이고 이 글의 값은 아르고스의 불참이다.
 * 세 설명과 두 의무의 내용은 헤로도토스 『역사』 7권 148~152절을 옮긴 본문의 것이다.
 */
const ZOOM = { path: ["1권 사료 읽기", "증언을 읽는 법", "아르고스가 빠진 까닭은 셋이다"], origin: { x: 222, y: 99 } } as const;

const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });
const rec = (role: string) => N("record", "기록 한 줄", role, C[0], R[0], "accent");
const argos = (tone: ShortNode["tone"] = "base") => N("a", "아르고스 말", "조건이 안 맞음", C[1], R[0], tone);
const hellas = (tone: ShortNode["tone"] = "base") => N("b", "다른 이야기", "구실로 요구", C[1], R[1], tone);
const invite = (tone: ShortNode["tone"] = "base") => N("c", "불러들임", "전해진 말", C[1], R[2], tone);
const tag = (tone: ShortNode["tone"] = "base") => N("tag", "꼬리표", "누구의 말인지", C[0], R[1], tone);
const tell = (tone: ShortNode["tone"] = "base") => N("tell", "전할 의무", "있음", C[0], R[2], tone);
const believe = (tone: ShortNode["tone"] = "base") => N("believe", "믿을 의무", "없음", C[0], R[3], tone);
const fan = [
  { from: "record", to: "a" },
  { from: "record", to: "tag" },
] as const;
const chain = [
  { from: "a", to: "b", dir: "none" as const },
  { from: "b", to: "c", dir: "none" as const },
];

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "hi-argos",
  tag: "1.2 전언과 믿음",
  question: "기록하면 믿었다는 뜻일까?",
  scenes: [
    {
      label: "불참",
      title: "불참 하나에 까닭이 셋이다",
      subtitle: "아르고스는 왜 빠졌나",
      diagram: {
        nodes: [rec("아르고스 불참"), N("sum", "세 설명", "까닭이 셋", C[1], R[1])],
        edges: [{ from: "record", to: "sum" }],
        pulses: [{ from: "record", to: "sum", kind: "request" }],
        highlight: ["sum"],
        zoom: ZOOM,
      },
      takeaway: "**기록 한 줄** 뒤에 **세 설명**이 붙는다",
      narration: "아르고스는 페르시아에 맞서는 연합에 들어오지 않았다. 헤로도토스는 기록 한 줄로 남을 이 일에 세 설명을 나란히 적는다.",
      mentions: ["기록 한 줄", "세 설명"],
    },
    {
      label: "세 설명",
      title: "책임이 서로 다른 셋이 나란하다",
      subtitle: "하나를 고르지 않는다",
      diagram: {
        nodes: [rec("아르고스 불참"), argos("accent"), hellas("accent"), invite("accent")],
        edges: [{ from: "record", to: "a" }, ...chain],
        pulses: [{ from: "a", to: "b", kind: "payload" }],
        highlight: ["b", "c"],
        zoom: ZOOM,
      },
      takeaway: "**아르고스 말**과 **다른 이야기**와 **불러들임**이 책임을 달리 둔다",
      narration: "아르고스 말로는 조건이 맞지 않았고, 다른 이야기로는 지휘권 요구가 구실이었다. 페르시아를 불러들임이 있었다는 말도 전해진다.",
      mentions: ["아르고스 말", "다른 이야기", "불러들임"],
    },
    {
      label: "꼬리표",
      title: "누구의 말인지가 셋을 가른다",
      subtitle: "보고마다 붙은 표시",
      diagram: {
        nodes: [rec("아르고스 불참"), argos(), hellas(), invite(), tag("accent")],
        edges: [...fan, ...chain, { from: "tag", to: "b", dashed: true }],
        pulses: [{ from: "record", to: "tag", kind: "request" }],
        highlight: ["tag"],
        zoom: ZOOM,
      },
      takeaway: "**꼬리표**가 있어 모순은 저자의 것이 아니게 된다",
      narration: "셋에는 저마다 누구의 말인지 알리는 꼬리표가 붙는다. 그래서 서로 부정하는 말이 한 책에 있어도 섞이지 않는다.",
      mentions: ["꼬리표"],
    },
    {
      label: "두 의무",
      title: "전한 이야기를 모두 믿을 의무는 없다",
      subtitle: "7권 152절",
      diagram: {
        nodes: [rec("아르고스 불참"), argos(), hellas(), invite(), tag(), tell("accent"), believe("warn")],
        edges: [...fan, ...chain, { from: "tag", to: "tell" }, { from: "tell", to: "believe", dir: "none" }],
        pulses: [{ from: "tag", to: "tell", kind: "payload" }],
        highlight: ["tell", "believe"],
        zoom: ZOOM,
      },
      takeaway: "**전할 의무**는 있고 **믿을 의무**는 없다",
      narration: "저자는 전해지는 것을 전할 의무가 있지만 다 믿을 의무는 없다고 적는다. 전할 의무와 믿을 의무를 구별하면 저자가 믿지 않는 말도 기록에 남을 수 있다.",
      mentions: ["전할 의무", "믿을 의무"],
    },
    {
      label: "범위",
      title: "이 규칙은 책 전체에 걸린다",
      subtitle: "한 대목의 변명이 아니다",
      diagram: {
        nodes: [rec("아르고스 불참"), argos("muted"), hellas("muted"), invite("muted"), tag(), tell(), believe(), N("all", "책 전체", "모든 서술에", C[1], R[3], "store")],
        edges: [...fan, ...chain, { from: "tag", to: "tell" }, { from: "tell", to: "believe", dir: "none" }, { from: "believe", to: "all" }],
        pulses: [{ from: "believe", to: "all", kind: "payload" }],
        highlight: ["all"],
        zoom: ZOOM,
      },
      takeaway: "같은 규칙이 **책 전체**의 서술에 해당한다",
      narration: "저자는 이 말이 책 전체의 모든 서술에 통하는 것으로 여기라고 적는다. 다른 대목의 문장도 저자가 믿는 말이라고 바로 가정할 수 없다.",
      mentions: ["책 전체"],
    },
    {
      label: "다음",
      title: "적은 사람이 현장에 있었다면?",
      subtitle: "다음 글의 질문",
      diagram: {
        nodes: [rec("전해 들은 말"), N("a", "세 설명", "셋 다 남음", C[1], R[0], "store"), tag(), N("there", "현장의 저자", "직접 본 사람", C[1], R[1], "accent")],
        edges: [...fan, { from: "tag", to: "there", dashed: true }],
        pulses: [{ from: "tag", to: "there", kind: "request" }],
        highlight: ["there"],
        zoom: ZOOM,
      },
      takeaway: "**현장의 저자**에게도 **꼬리표**가 필요할까?",
      narration: "여기까지는 전해 들은 말에 꼬리표가 붙은 경우다. 다음에는 사건 한복판에 있었던 현장의 저자를 만난다.",
      mentions: ["현장의 저자", "꼬리표"],
    },
  ],
};
