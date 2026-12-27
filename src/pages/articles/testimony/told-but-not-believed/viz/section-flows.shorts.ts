import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * testimony/told-but-not-believed의 절 머리 그림. 절 안의 기존 그림이 절 전체를 보이지 않는 절에만 둔다.
 * 주인공은 글 머리 그림과 같은 "기록 한 줄"이다. 내용은 헤로도토스 『역사』 7권 148~152절을 옮긴 본문의 것이다.
 */
const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });
const rec = (role: string) => N("record", "기록 한 줄", role, C[0], R[0], "accent");

/* three-accounts */
const a = N("a", "아르고스 말", "조건이 안 맞음", C[1], R[0]);
const b = N("b", "다른 이야기", "구실로 요구", C[1], R[1]);
const c = N("c", "불러들임", "전해진 말", C[1], R[2], "warn");
const oracle = N("oracle", "델포이 신탁", "창을 거두라", C[0], R[1], "muted");
const asked = { from: "record", to: "oracle" };

export const ARGOS_THREE_SHORT: ShortExplainerSpec = {
  id: "hi-argos-three",
  tag: "부품 1 세 설명",
  question: "왜 빠졌다고 하나?",
  scenes: [
    {
      label: "첫째",
      title: "신탁을 받고 조건을 걸었다",
      subtitle: "아르고스인 스스로의 말",
      diagram: { nodes: [rec("아르고스 불참"), a, oracle], edges: [{ from: "record", to: "a" }, asked], pulses: [{ from: "record", to: "a", kind: "payload" }], highlight: ["a"] },
      takeaway: "**아르고스 말**로는 조건이 맞지 않았다",
      narration: "아르고스 말로는 신탁을 받은 뒤 30년 화평과 지휘권 절반을 조건으로 걸었고, 맞지 않자 사절을 돌려보냈다.",
      mentions: ["아르고스 말"],
    },
    {
      label: "둘째",
      title: "헬라스에는 다른 이야기가 돌았다",
      subtitle: "요구는 구실이었다",
      diagram: { nodes: [rec("아르고스 불참"), a, oracle, b], edges: [{ from: "record", to: "a" }, asked, { from: "a", to: "b", dir: "none" }], pulses: [{ from: "a", to: "b", kind: "payload" }], highlight: ["b"] },
      takeaway: "**다른 이야기**에서 같은 요구는 구실이 된다",
      narration: "다른 이야기에서는 크세르크세스의 사자가 먼저 왔고, 아르고스는 가만히 있을 구실을 얻으려고 지휘권을 요구했다.",
      mentions: ["다른 이야기"],
    },
    {
      label: "셋째",
      title: "침략을 불렀다는 말도 있다",
      subtitle: "가장 무거운 책임",
      diagram: { nodes: [rec("아르고스 불참"), a, oracle, b, c], edges: [{ from: "record", to: "a" }, asked, { from: "a", to: "b", dir: "none" }, { from: "b", to: "c", dir: "none" }], pulses: [{ from: "b", to: "c", kind: "payload" }], highlight: ["c"] },
      takeaway: "**불러들임**은 아르고스를 침략의 당사자로 둔다",
      narration: "맨 끝에는 아르고스인이 페르시아를 불러들였다는 말이 붙는다. 이 불러들임 이야기도 전해지는 말로 적힌다.",
      mentions: ["불러들임"],
    },
  ],
};

/* tags */
const s1 = N("s1", "첫째 설명", "신탁과 조건", C[0], R[1]);
const t1 = N("t1", "아르고스 보고", "그들은 말한다", C[1], R[1], "store");
const s2 = N("s2", "둘째 설명", "사자와 구실", C[0], R[2]);
const t2 = N("t2", "헬라스 전언", "다른 이야기", C[1], R[2], "store");
const s3 = N("s3", "셋째 설명", "불러들임", C[0], R[3]);
const t3 = N("t3", "또 다른 전언", "이런 말도", C[1], R[3], "store");
const pair = (i: number) => ({ from: `s${i}`, to: `t${i}` });
const rootEdge = { from: "record", to: "s1" };
const down = [{ from: "s1", to: "s2", dir: "none" as const }, { from: "s2", to: "s3", dir: "none" as const }];

export const ARGOS_TAGS_SHORT: ShortExplainerSpec = {
  id: "hi-argos-tags",
  tag: "부품 2 꼬리표",
  question: "셋은 왜 안 섞이나?",
  scenes: [
    {
      label: "첫째 표시",
      title: "첫째는 아르고스의 보고다",
      subtitle: "문단 안에서도 계속 붙는다",
      diagram: { nodes: [rec("세 설명 적기"), s1, t1], edges: [rootEdge, pair(1)], pulses: [{ ...pair(1), kind: "payload" }], highlight: ["t1"] },
      takeaway: "**아르고스 보고**라는 표시가 저자의 말과 가른다",
      narration: "첫째 설명은 아르고스 보고로 들어온다. 그들은 말한다는 표시가 되풀이되어 저자의 서술로 넘어가지 않는다.",
      mentions: ["아르고스 보고", "그들은 말한다"],
    },
    {
      label: "둘째 표시",
      title: "둘째는 헬라스에 전해진 말이다",
      subtitle: "출처가 바뀐다",
      diagram: { nodes: [rec("세 설명 적기"), s1, t1, s2, t2], edges: [rootEdge, pair(1), down[0], pair(2)], pulses: [{ ...pair(2), kind: "payload" }], highlight: ["t2"] },
      takeaway: "**헬라스 전언**은 아르고스의 말과 따로 선다",
      narration: "둘째 설명은 헬라스 전언으로 들어온다. 같은 지휘권 요구를 다뤄도 말한 쪽이 다르다는 것이 먼저 적힌다.",
      mentions: ["헬라스 전언"],
    },
    {
      label: "셋째 표시",
      title: "셋째에도 전해진다는 표시가 있다",
      subtitle: "셋 다 남의 보고",
      diagram: { nodes: [rec("세 설명 적기"), s1, t1, s2, t2, s3, t3], edges: [rootEdge, pair(1), down[0], pair(2), down[1], pair(3)], pulses: [{ ...pair(3), kind: "payload" }], highlight: ["t3"] },
      takeaway: "**또 다른 전언**까지 모순은 당대 사람들 사이에 남는다",
      narration: "셋째 설명은 또 다른 전언으로 붙는다. 셋이 서로 어긋나도 저자의 모순이 아니라 갈린 보고가 된다.",
      mentions: ["또 다른 전언"],
    },
  ],
};

/* scope */
const rule = N("rule", "믿을 의무", "없음", C[1], R[1], "warn");
const all = N("all", "책 전체", "모든 서술에", C[1], R[2], "store");
const check = N("check", "꼬리표 확인", "누구의 말인가", C[0], R[1]);
const judge = N("judge", "저자 판단", "따로 적었나", C[0], R[2], "accent");

export const ARGOS_SCOPE_SHORT: ShortExplainerSpec = {
  id: "hi-argos-scope",
  tag: "부품 4 범위",
  question: "어디까지 걸리나?",
  scenes: [
    {
      label: "한 대목",
      title: "아르고스 대목에서 나온 말이다",
      subtitle: "다 믿을 의무는 없다",
      diagram: { nodes: [rec("아르고스 대목"), rule], edges: [{ from: "record", to: "rule" }], pulses: [{ from: "record", to: "rule", kind: "request" }], highlight: ["rule"] },
      takeaway: "**믿을 의무**가 없다는 말은 어디까지일까?",
      narration: "저자는 아르고스 대목에서 전해지는 것을 다 믿을 의무는 없다고 적는다. 이 믿을 의무의 범위가 남은 문제다.",
      mentions: ["믿을 의무", "아르고스 대목"],
    },
    {
      label: "책 전체",
      title: "모든 서술에 통한다고 못 박았다",
      subtitle: "선언이 범위를 정한다",
      diagram: { nodes: [rec("아르고스 대목"), rule, all], edges: [{ from: "record", to: "rule" }, { from: "rule", to: "all" }], pulses: [{ from: "rule", to: "all", kind: "payload" }], highlight: ["all"] },
      takeaway: "규칙은 **책 전체**에 걸린다",
      narration: "저자는 이 말이 책 전체의 모든 서술에 대해 유효하게 여겨지라고 적는다. 아르고스 한 자리의 변명이 아니다.",
      mentions: ["책 전체"],
    },
    {
      label: "인용할 때",
      title: "인용하기 전에 두 가지를 본다",
      subtitle: "독자의 할 일",
      diagram: { nodes: [rec("인용할 문장"), rule, all, check, judge], edges: [{ from: "record", to: "check" }, { from: "rule", to: "all" }, { from: "check", to: "judge" }], pulses: [{ from: "record", to: "check", kind: "request" }], highlight: ["check", "judge"] },
      takeaway: "**꼬리표 확인** 뒤에 **저자 판단**을 찾는다",
      narration: "이 책의 문장을 인용할 때는 먼저 꼬리표 확인을 하고, 저자 판단이 따로 적혀 있는지 본다.",
      mentions: ["꼬리표 확인", "저자 판단"],
    },
  ],
};

/* handoff */
const tagged = N("tag", "꼬리표", "전해 들은 말", C[1], R[1]);
const there = N("there", "현장의 저자", "편을 바꾼 사람", C[1], R[2], "accent");
const ask = N("ask", "다음 질문", "표시가 필요한가", C[0], R[2], "store");

export const ARGOS_NEXT_SHORT: ShortExplainerSpec = {
  id: "hi-argos-next",
  tag: "다음 글로",
  question: "직접 봤다면?",
  scenes: [
    {
      label: "지금까지",
      title: "전해 들은 말에는 표시가 붙었다",
      subtitle: "이번 글의 경우",
      diagram: { nodes: [rec("전해진 이야기"), tagged], edges: [{ from: "record", to: "tag" }], pulses: [{ from: "record", to: "tag", kind: "payload" }], highlight: ["tag"] },
      takeaway: "전해 들은 말은 **꼬리표**와 함께 남았다",
      narration: "이번 글의 기록은 전해진 이야기였고, 저자는 누구의 말인지 알리는 꼬리표를 붙였다.",
      mentions: ["꼬리표"],
    },
    {
      label: "당사자",
      title: "한복판에 있던 사람이 적는다면",
      subtitle: "게다가 편을 옮겼다",
      diagram: { nodes: [rec("전해진 이야기"), tagged, there], edges: [{ from: "record", to: "tag" }, { from: "tag", to: "there", dashed: true }], pulses: [{ from: "tag", to: "there", kind: "request" }], highlight: ["there"] },
      takeaway: "**현장의 저자**는 직접 본 것을 적는다",
      narration: "다음 현장의 저자는 사건 한복판에 있었고, 한쪽에서 싸우다 다른 쪽으로 넘어간 당사자다.",
      mentions: ["현장의 저자"],
    },
    {
      label: "질문",
      title: "다른 종류의 표시가 필요할까",
      subtitle: "다음 글이 답한다",
      diagram: { nodes: [rec("전해진 이야기"), tagged, there, ask], edges: [{ from: "record", to: "tag" }, { from: "tag", to: "there", dashed: true }, { from: "there", to: "ask" }], pulses: [{ from: "there", to: "ask", kind: "request" }], highlight: ["ask"] },
      takeaway: "**다음 질문**은 직접 본 말에도 표시가 필요한가다",
      narration: "직접 보았으니 꼬리표가 필요 없는지, 다른 종류의 꼬리표가 필요한지가 다음 질문이다.",
      mentions: ["다음 질문", "꼬리표"],
    },
  ],
};
