// 장면 1 overview, 2 black-box, 3 case, 4 picture, 5 need, 6 names, 7 mechanism, 8 source, 9 comparison, 10 limits
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: philosophical-traditions/akan-personhood-community-and-agency(2권 2부 6장 6.2절).
 * 장 층(chapter:ph-personhood)의 "기여와 인격" 칸(222,99)을 확대한 그림이다.
 * 주인공 "주장 한 줄"(왼쪽 위, accent)은 장 그림과 같고, 둘째 줄만 절마다 지금 따질 주장으로 바뀐다.
 * 왼쪽 아래 칸은 앞 장면의 결과를 흐리게 남긴 것이다. 시간 숫자는 글의 가정이며 실제 관습 통계가 아니다.
 */
const ZOOM = { path: ["2권 주제와 전통", "결과와 판단", "기여와 인격"], origin: { x: 222, y: 99 } } as const;
type Cell = readonly [label: string, role: string, tone?: ShortNode["tone"]];

function path(claim: string, a: Cell, b: Cell, kept?: Cell) {
  const nodes: ShortNode[] = [
    { id: "req", label: "주장 한 줄", role: claim, x: C[0], y: R[0], tone: "accent" },
    { id: "a", label: a[0], role: a[1], x: C[1], y: R[0], tone: a[2] ?? "base" },
    { id: "b", label: b[0], role: b[1], x: C[1], y: R[1], tone: b[2] ?? "accent" },
  ];
  if (kept) nodes.push({ id: "k", label: kept[0], role: kept[1], x: C[0], y: R[1], tone: "muted" });
  return {
    nodes,
    edges: [{ from: "req", to: "a" }, { from: "a", to: "b" }],
    pulses: [{ from: "a", to: "b", kind: "request" as const }],
    zoom: ZOOM,
    highlight: ["a", "b"],
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "ph-akan",
  tag: "기여와 인격",
  question: "일 못 하면 권리도 잃나?",
  scenes: [
    {
      label: "첫 물음",
      title: "현장에 못 온 두 가구를 같게 볼까",
      subtitle: "1절 · (가정) 열 가구의 다리 복구",
      diagram: path("권리도 잃나?", ["현장 0시간", "두 가구"], ["이유", "돌봄과 거부"]),
      takeaway: "**현장 0시간**인 두 가구는 **이유**가 다르다",
      narration: "한 가구는 환자를 돌봤고 다른 가구는 배분 방식이 부당하다며 참여하지 않았다. 둘 다 현장 0시간이지만 이유가 다르니 평가를 같게 둘 수 있는지부터 묻는다.",
      mentions: ["현장 0시간", "이유"],
    },
    {
      label: "네 층",
      title: "‘사람’이라는 말에 겹친 것을 떼어 놓는다",
      subtitle: "2절 · 지위·인격·의무·행위자성",
      diagram: path("사람이란?", ["지위와 인격", "대우와 성품"], ["의무와 행위", "돌봄과 판단"], ["이유", "돌봄과 거부"]),
      takeaway: "**지위와 인격**, **의무와 행위**는 다른 질문이다",
      narration: "살아 있는 인간이 받을 대우와 성품을 보고 내리는 평가가 지위와 인격의 문제다. 서로 돌보라는 기대와 그 기대를 판단하는 힘은 의무와 행위의 문제다.",
      mentions: ["지위와 인격", "의무와 행위"],
    },
    {
      label: "100시간",
      title: "직접 수리만 적으면 30시간이 사라진다",
      subtitle: "3절 · (가정) 100시간",
      diagram: path("0시간=무기여?", ["직접 수리", "70시간"], ["돌봄·기록", "20+10시간"], ["의무와 행위", "돌봄과 판단"]),
      takeaway: "**직접 수리** 70 밖에 **돌봄·기록** 30이 있다",
      narration: "100시간은 직접 수리 70, 식사·돌봄 20, 기록·안전 10이다. 직접 수리만 세면 돌봄·기록이 장부에서 빠진다. 거부한 가구의 비판은 시간 칸에 담기지도 않는다.",
      mentions: ["직접 수리", "돌봄·기록"],
    },
    {
      label: "두 방향",
      title: "길러 주는 힘과 비판하는 힘을 함께 둔다",
      subtitle: "4절 · 관계 속의 행위자",
      diagram: path("관습은 늘 옳다?", ["길러 주기", "언어·돌봄"], ["거슬러 말함", "부당함 지적"], ["돌봄·기록", "20+10시간"]),
      takeaway: "**길러 주기**를 받은 사람도 **거슬러 말함**이 가능하다",
      narration: "가족과 이웃이 약속과 책임을 가르치는 것이 길러 주기다. 그렇게 자란 사람이 위험한 공사를 지적하는 거슬러 말함은 공동선에 대한 기여일 수 있다.",
      mentions: ["길러 주기", "거슬러 말함"],
    },
    {
      label: "한쪽만",
      title: "권리만 보거나 의무만 보면 빠지는 것이 있다",
      subtitle: "5절 · 두 질문을 함께",
      diagram: path("의무만 따진다?", ["권리만", "의존이 흐림", "warn"], ["의무만", "밀려남", "warn"], ["거슬러 말함", "부당함 지적"]),
      takeaway: "**권리만**도 **의무만**도 관계의 한쪽만 본다",
      narration: "권리만 말하면 돌봄에서 능력을 얻은 사실이 흐려질 수 있다. 의무만 말하면 아픈 사람과 반대자가 기여 점수로 밀려나기 쉽다.",
      mentions: ["권리만", "의무만"],
    },
    {
      label: "이름",
      title: "지위와 성품 평가에 다른 이름을 붙인다",
      subtitle: "6절 · 세 가지 이름",
      diagram: path("덜 된 사람?", ["생물학적 인간", "기본 대우"], ["도덕적 인격", "길러 이룸"], ["의무만", "밀려남"]),
      takeaway: "**도덕적 인격**이 부족해도 **생물학적 인간**이다",
      narration: "생물학적 인간은 태어남과 생명을 근거로 한 지위이고, 도덕적 인격은 길러 이루는 평가다. 세 번째 이름인 관계적 행위자성은 관계를 다시 바꾸는 힘을 가리킨다.",
      mentions: ["생물학적 인간", "도덕적 인격"],
    },
    {
      label: "장부",
      title: "시간 합계 다음에 이유를 묻는다",
      subtitle: "7절 · 면제와 반박",
      diagram: path("시간만 센다?", ["이유 심사", "돌봄·면제"], ["반박 기회", "당사자"], ["도덕적 인격", "길러 이룸"]),
      takeaway: "**이유 심사**에 **반박 기회**를 붙인다",
      narration: "돌봄과 건강 문제는 이유 심사에서 갈라진다. 거부한 가구는 이유를 공개하고 다른 사람은 답하며, 당사자에게는 반박 기회를 준다.",
      mentions: ["이유 심사", "반박 기회"],
    },
    {
      label: "해석",
      title: "아칸 철학자들의 답은 하나가 아니다",
      subtitle: "8절 · 위레두와 기에케",
      diagram: path("답은 하나?", ["위레두", "정도로 성취"], ["기에케", "처음부터 사람"], ["반박 기회", "당사자"]),
      takeaway: "**위레두**와 **기에케**는 사람됨을 다르게 읽는다",
      narration: "위레두는 사람됨을 성취를 통해 정도에 따라 이루어 간다고 본다. 기에케는 처음부터 사람이며 사람됨은 공동체 속에서 실현될 수 있을 뿐 새로 얻는 것은 아니라고 본다.",
      mentions: ["위레두", "기에케"],
    },
    {
      label: "범위",
      title: "아칸의 논의는 대륙 전체의 답이 아니다",
      subtitle: "9절 · 넓은 비교",
      diagram: path("대륙의 한목소리?", ["아칸", "한 전통"], ["다른 전통", "요루바·우분투"], ["기에케", "처음부터 사람"]),
      takeaway: "**아칸**과 **다른 전통**은 같은 체계가 아니다",
      narration: "여러 전통이 공동선과 서로 돕기를 강조하지만 아칸과 다른 전통은 하나의 체계가 아니다. 공통점은 비교해 볼 질문으로 둔다.",
      mentions: ["아칸", "다른 전통"],
    },
    {
      label: "경계",
      title: "도덕 점수를 권리의 조건으로 만들지 않는다",
      subtitle: "10절 · 제도에 옮길 때",
      diagram: path("권리도 점수로?", ["권리·법", "점수와 분리"], ["이의 제기", "권력 견제"], ["다른 전통", "요루바·우분투"]),
      takeaway: "**권리·법**은 점수와 떼고 **이의 제기**를 연다",
      narration: "인격 평가가 권리의 조건이 되면 반대자가 배제될 수 있다. 그래서 권리·법은 도덕적 칭찬과 나누고, 평가에는 이의 제기와 권력 견제를 둔다.",
      mentions: ["권리·법", "이의 제기"],
    },
  ],
};
