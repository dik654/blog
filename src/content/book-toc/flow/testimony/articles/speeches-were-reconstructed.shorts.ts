// 장면 1 overview, 2 two-kinds, 3 speeches, 4 events, 5 why-they-diverge, 6 handoff
import type { ShortEdge, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: testimony/speeches-were-reconstructed(증언을 읽는 법 장 첫 글). 장 흐름의 "연설과 사건" 칸(222,25)을 확대한 그림이다.
 * 주인공은 장 그림과 같은 "기록 한 줄"(왼쪽 위, accent)이다. 앞 칸에서 전쟁사 속 연설을 받아 "다시 쓴 말과 확인한 사건"을 넘긴다.
 * 근거는 투키디데스 『펠로폰네소스 전쟁사』 1권 22절(Crawley 영역)이며, "모으면 줄어드는가"는 원문이 아니라 이 글의 풀이다.
 */
const ZOOM = { path: ["1권 사료 읽기", "증언을 읽는 법", "저자는 말과 사건을 달리 적었다"], origin: { x: 222, y: 25 } } as const;
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, x: number, y: number, tone: Tone = "base"): ShortNode => ({ id, label, role, x, y, tone });
const REC = (role: string) => N("rec", "기록 한 줄", role, C[0], R[0], "accent");
const NOTE = (role: string, tone: Tone = "store") => N("note", "저자의 진술", role, C[1], R[0], tone);
const SAY = (role: string, tone: Tone = "base") => N("say", "연설", role, C[0], R[1], tone);
const EVT = (role: string, tone: Tone = "base") => N("evt", "사건", role, C[1], R[1], tone);

const E_RS: ShortEdge = { from: "rec", to: "say" };
const E_RE: ShortEdge = { from: "rec", to: "evt" };
const ask = (from: string, to: string) => ({ from, to, kind: "request" as const });

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "hi-speech",
  tag: "연설과 사건",
  question: "이 문장은 어떻게 만들었나?",
  scenes: [
    {
      label: "출발",
      title: "긴 연설은 그대로 들은 말일까",
      subtitle: "책에 실린 연설",
      diagram: {
        nodes: [REC("장군의 연설"), NOTE("책 앞쪽 문단", "accent"), SAY("길게 실린 말")],
        edges: [{ from: "note", to: "rec", dashed: true }, E_RS],
        pulses: [ask("note", "rec")],
        zoom: ZOOM,
        highlight: ["note"],
      },
      takeaway: "**기록 한 줄**을 믿기 전에 **저자의 진술**부터 읽는다",
      narration: "2,400년 전 전쟁사에 장군의 연설이 길게 실려 있다. 기록 한 줄을 그대로 들은 말로 읽기 쉽지만 저자의 진술은 그렇지 않다고 밝힌다.",
      mentions: ["장군의 연설", "기록 한 줄", "저자의 진술"],
    },
    {
      label: "두 칸",
      title: "투키디데스는 연설과 사건을 어떻게 적었을까?",
      subtitle: "1절 · 두 가지",
      diagram: {
        nodes: [REC("어느 칸에서?"), NOTE("만든 법"), SAY("다시 쓴 말", "accent"), EVT("검토한 증언", "accent")],
        edges: [E_RS, E_RE],
        pulses: [ask("rec", "say")],
        zoom: ZOOM,
        highlight: ["say", "evt"],
      },
      takeaway: "**연설**과 **사건**은 기록한 방식이 다르다",
      narration: "저자의 진술에 따르면 그는 연설을 원래 취지에 맞춰 다시 썼다. 사건을 기록할 때는 여러 증언을 서로 견주었다.",
      mentions: ["저자의 진술", "연설", "사건"],
    },
    {
      label: "연설",
      title: "한 마디씩 기억하기는 어려웠다",
      subtitle: "2절 · 연설",
      diagram: {
        nodes: [REC("연설 문장"), NOTE("만든 법"), SAY("다시 쓴 말", "accent"), EVT("시험한 보고"), N("need", "자리의 요구", "저자가 판단", C[0], R[2], "accent"), N("sense", "실제 뜻", "가깝게 맞춤", C[0], R[3], "accent")],
        edges: [E_RS, E_RE, { from: "need", to: "say" }, { from: "sense", to: "need", dir: "none" }],
        pulses: [ask("need", "say")],
        zoom: ZOOM,
        highlight: ["need", "sense"],
      },
      takeaway: "**연설**은 **자리의 요구**와 **실제 뜻**이라는 두 제약으로 지었다",
      narration: "연설은 직접 들은 것도 남에게서 얻은 것도 한 마디씩 담아 두기 어려웠다. 그래서 자리의 요구를 따르되 실제 뜻에 되도록 가깝게 지었다.",
      mentions: ["연설", "자리의 요구", "실제 뜻"],
    },
    {
      label: "사건",
      title: "투키디데스는 사건을 기록하기 전에 증언을 대조했다",
      subtitle: "3절 · 사건",
      diagram: {
        nodes: [REC("사건 문장"), NOTE("만든 법"), SAY("다시 쓴 말"), EVT("검토한 증언", "accent"), N("rep", "두 보고", "본 것·들은 것", C[1], R[2], "accent"), N("test", "대조", "정확한가", C[1], R[3], "accent")],
        edges: [E_RS, E_RE, { from: "rep", to: "evt" }, { from: "test", to: "rep" }],
        pulses: [ask("test", "rep")],
        zoom: ZOOM,
        highlight: ["rep", "test"],
      },
      takeaway: "직접 본 **사건**도 다른 목격자의 증언과 **대조**했다",
      narration: "투키디데스는 처음 들은 이야기나 자신의 인상에만 기대지 않았다. 직접 본 일과 남에게 들은 일, 두 보고가 얼마나 정확한지 따졌다.",
      mentions: ["사건", "두 보고", "대조"],
    },
    {
      label: "어긋남",
      title: "목격자가 갈린 이유는 둘이다",
      subtitle: "4절 · 두 가지 이유",
      diagram: {
        nodes: [REC("사건 문장"), NOTE("만든 법"), SAY("다시 쓴 말"), EVT("시험한 보고"), N("mem", "기억", "온전치 않음", C[0], R[2], "warn"), N("rep", "두 보고", "서로 어긋남", C[1], R[2]), N("bias", "편들기", "한쪽으로", C[0], R[3], "warn")],
        edges: [E_RS, E_RE, { from: "rep", to: "evt" }, { from: "mem", to: "rep" }, { from: "bias", to: "rep" }],
        pulses: [ask("bias", "rep")],
        zoom: ZOOM,
        highlight: ["mem", "bias"],
      },
      takeaway: "**기억**의 흠과 **편들기**가 **두 보고**를 어긋나게 한다",
      narration: "원문은 기억이 온전하지 않거나 편들기가 지나친 탓을 적었다. 이 글의 풀이로는 편들기 쏠림은 두 보고를 더 모아도 남는다.",
      mentions: ["기억", "편들기", "두 보고"],
    },
    {
      label: "전언과 믿음",
      title: "책에 옮긴 이야기를 저자는 모두 믿었을까?",
      subtitle: "다음 글",
      diagram: {
        nodes: [REC("연설과 사건"), NOTE("기록한 방법"), SAY("다시 쓴 말", "store"), EVT("확인한 사건", "store"), N("next", "헤로도토스", "믿을 의무", C[0], R[2], "accent")],
        edges: [E_RS, E_RE, { from: "say", to: "next", dashed: true }],
        pulses: [ask("say", "next")],
        zoom: ZOOM,
        highlight: ["next"],
      },
      takeaway: "**헤로도토스**는 전할 의무와 믿을 의무를 구별했다",
      narration: "투키디데스는 다시 쓴 말과 확인한 사건을 구별했다. 헤로도토스는 들은 것을 전할 의무가 있어도 모두 믿을 의무는 없다고 썼다. 아르고스의 불참을 두고 그가 세 설명을 나란히 적은 까닭은 무엇일까?",
      mentions: ["다시 쓴 말", "확인한 사건", "헤로도토스", "믿을 의무"],
    },
  ],
};
