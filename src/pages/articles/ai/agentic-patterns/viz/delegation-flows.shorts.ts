import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * ai/agent-delegation-contracts의 절 머리 흐름 그림. 절 안의 기존 그림이 없는 절에만 둔다.
 * 구체물은 글 머리 그림과 같은 요청 하나(자료 두 개 조사)다. 3건·2건·4건·x·y·z·w는 본문의 가정이다.
 */
const N = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: ShortNode["tone"] = "base"): ShortNode =>
  ({ id, label, role, x: C[col], y: R[row], tone });
const P = (role: string, tone: ShortNode["tone"] = "accent"): ShortNode => N("req", "요청 하나", role, 0, 0, tone);

/* 1절 overview */
export const DG_OVERVIEW: ShortExplainerSpec = {
  id: "dg-overview",
  tag: "1절 믿고 합치기",
  question: "나누면 왜 위험할까?",
  scenes: [
    {
      label: "읽기",
      title: "서로 다른 자료는 나눠 읽을 수 있다",
      subtitle: "빨라질 수 있는 일",
      diagram: { nodes: [P("자료 두 개"), N("a", "자료 1", "작업자 A", 0, 1), N("b", "자료 2", "작업자 B", 1, 1)], edges: [{ from: "req", to: "a" }, { from: "req", to: "b" }] },
      takeaway: "**자료 1**과 **자료 2**는 나눠 읽을 수 있다",
      narration: "요청 하나를 자료 1과 자료 2로 나눠 두 작업자가 읽으면 시간이 줄 수 있다. 다만 나눈 결과를 합치는 조건은 따로 따져야 한다.",
      mentions: ["요청 하나", "자료 1", "자료 2"],
    },
    {
      label: "충돌",
      title: "같은 파일을 함께 고치면 충돌이 생긴다",
      subtitle: "한 사람일 때는 없던 문제",
      diagram: { nodes: [P("자료 두 개"), N("a", "자료 1", "작업자 A", 0, 1), N("b", "자료 2", "작업자 B", 1, 1), N("clash", "충돌", "파일·판본", 0, 2, "warn")], edges: [{ from: "req", to: "a" }, { from: "req", to: "b" }, { from: "a", to: "clash" }], highlight: ["clash"] },
      takeaway: "**충돌**은 나눌 때 새로 생긴다",
      narration: "같은 파일을 두 사람이 동시에 고치거나 서로 다른 자료 버전을 읽은 결과를 합치면, 한 사람이 할 때 없던 충돌이 생긴다.",
      mentions: ["충돌"],
    },
    {
      label: "경계",
      title: "입력, 쓰는 곳, 결과, 합치는 책임을 정한다",
      subtitle: "작업자 수보다 경계",
      diagram: { nodes: [P("자료 두 개"), N("a", "자료 1", "자기 입력", 0, 1), N("b", "자료 2", "자기 입력", 1, 1), N("rule", "네 가지 경계", "정하고 나누기", 0, 2, "accent")], edges: [{ from: "req", to: "a" }, { from: "req", to: "b" }, { from: "a", to: "rule" }], highlight: ["rule"] },
      takeaway: "**네 가지 경계**를 먼저 정하고 나눈다",
      narration: "나누기 전에 입력, 쓸 수 있는 위치, 제출할 결과, 합치는 책임이라는 네 가지 경계를 정한다. 작업자 수보다 이 경계가 결과를 좌우한다.",
      mentions: ["네 가지 경계"],
    },
  ],
};

/* 2절 black-box */
export const DG_BOX: ShortExplainerSpec = {
  id: "dg-box",
  tag: "2절 네 동작",
  question: "무엇이 오가나?",
  scenes: [
    {
      label: "고정",
      title: "나누는 쪽이 기준 시점과 목표를 건넨다",
      subtitle: "입력과 목표 고정",
      diagram: { nodes: [P("목표"), N("base", "기준 시점", "같이 쓰는 입력", 1, 1, "accent")], edges: [{ from: "req", to: "base" }] },
      takeaway: "**기준 시점**은 모두에게 같다",
      narration: "요청 하나에서 목표를 뽑아, 모든 작업자에게 같은 기준 시점을 함께 건넨다.",
      mentions: ["요청 하나", "기준 시점"],
    },
    {
      label: "수행",
      title: "각 작업자는 자기 자료만 읽는다",
      subtitle: "독립된 일",
      diagram: { nodes: [P("목표"), N("base", "기준 시점", "같이 쓰는 입력", 1, 1), N("work", "작업자들", "자기 자료만", 1, 2, "accent")], edges: [{ from: "req", to: "base" }, { from: "base", to: "work" }], pulses: [{ from: "base", to: "work", kind: "request" }], highlight: ["work"] },
      takeaway: "**작업자들**은 서로의 자료를 건드리지 않는다",
      narration: "작업자들은 자기 자료만 읽고, 결과를 정해진 위치에 쓴다. 서로의 자리를 건드리지 않아야 뒤에 합치기가 쉽다.",
      mentions: ["작업자들"],
    },
    {
      label: "제출",
      title: "근거가 붙은 결과가 정한 위치에 모인다",
      subtitle: "합계만으로는 부족하다",
      diagram: { nodes: [P("목표"), N("base", "기준 시점", "같이 쓰는 입력", 1, 1), N("work", "작업자들", "자기 자료만", 1, 2), N("sub", "제출물", "근거 포함", 1, 3, "store")], edges: [{ from: "req", to: "base" }, { from: "base", to: "work" }, { from: "work", to: "sub" }], pulses: [{ from: "work", to: "sub", kind: "payload" }], highlight: ["sub"] },
      takeaway: "**제출물**에는 근거가 붙는다",
      narration: "결과는 말이 아니라 근거가 붙은 제출물로 온다. 합치는 쪽은 여기서 자료 버전과 근거를 읽는다.",
      mentions: ["제출물"],
    },
    {
      label: "확인",
      title: "검사한 뒤에야 최종 결과를 만든다",
      subtitle: "답할 책임도 정한다",
      diagram: { nodes: [P("목표"), N("base", "기준 시점", "같이 쓰는 입력", 1, 1), N("work", "작업자들", "자기 자료만", 1, 2), N("sub", "제출물", "근거 포함", 1, 3, "store"), N("fin", "최종 결과", "책임자 확인", 0, 3, "accent")], edges: [{ from: "req", to: "base" }, { from: "base", to: "work" }, { from: "work", to: "sub" }, { from: "sub", to: "fin" }], highlight: ["fin"] },
      takeaway: "**최종 결과**를 누가 답할지도 정해 둔다",
      narration: "합치는 쪽이 확인하고 최종 결과를 만든다. 일부 조사만 맡기는 것과 대화 전체를 넘기는 것은 남은 일의 주인이 다르다.",
      mentions: ["최종 결과"],
    },
  ],
};

/* 3절 small-case */
export const DG_CASE: ShortExplainerSpec = {
  id: "dg-case",
  tag: "3절 3과 2",
  question: "3+2는 왜 4인가?",
  scenes: [
    {
      label: "A와 B",
      title: "A는 3건, B는 2건을 찾는다",
      subtitle: "두 문서는 같은 날짜의 판본",
      diagram: { nodes: [P("문서 두 개"), N("a", "작업자 A", "3건", 0, 1), N("b", "작업자 B", "2건", 1, 1)], edges: [{ from: "req", to: "a" }, { from: "req", to: "b" }] },
      takeaway: "**작업자 A** 3건, **작업자 B** 2건이다",
      narration: "요청 하나를 받아 작업자 A는 문서 1에서 3건, 작업자 B는 문서 2에서 2건을 찾는다(가정). 결과는 각자 다른 파일에 쓴다.",
      mentions: ["요청 하나", "작업자 A", "작업자 B"],
    },
    {
      label: "겹침",
      title: "1건이 겹쳐 3+2−1=4건이 남는다",
      subtitle: "원문 위치가 있어야 안다",
      diagram: { nodes: [P("문서 두 개"), N("a", "작업자 A", "3건", 0, 1), N("b", "작업자 B", "2건", 1, 1), N("u", "고유 문제", "4건", 0, 2, "store"), N("loc", "원문 위치", "중복 판정", 1, 2, "accent")], edges: [{ from: "req", to: "a" }, { from: "req", to: "b" }, { from: "a", to: "u" }, { from: "b", to: "loc" }, { from: "loc", to: "u" }], highlight: ["u", "loc"] },
      takeaway: "**원문 위치** 없이는 **고유 문제** 수를 못 정한다",
      narration: "겹친 1건을 빼면 고유 문제는 4건이다(가정). 합계 3과 2만 받고 원문 위치를 모르면 중복인지 다른 문제인지 판정할 수 없다.",
      mentions: ["원문 위치", "고유 문제"],
    },
    {
      label: "재도착",
      title: "A의 제출물을 또 더하면 7건이 된다",
      subtitle: "이렇게 늘면 안 된다",
      diagram: { nodes: [P("문서 두 개"), N("a", "작업자 A", "3건 다시 옴", 0, 1, "warn"), N("b", "작업자 B", "2건", 1, 1), N("u", "고유 문제", "4건", 0, 2, "store"), N("loc", "원문 위치", "중복 판정", 1, 2), N("bad", "4+3=7건", "잘못 더함", 0, 3, "warn")], edges: [{ from: "req", to: "a" }, { from: "req", to: "b" }, { from: "a", to: "u" }, { from: "b", to: "loc" }, { from: "loc", to: "u" }, { from: "u", to: "bad", dashed: true }], highlight: ["bad"] },
      takeaway: "**4+3=7건**은 두 번 받은 것을 또 센 값이다",
      narration: "A의 제출물을 두 번 받아 3건을 다시 더하면 4+3=7건이 된다(가정). 같은 결과가 두 번 와도 고유 문제 수는 4건 그대로여야 한다.",
      mentions: ["4+3=7건", "고유 문제"],
    },
  ],
};

/* 4절 inside-delegation */
export const DG_OWNERS: ShortExplainerSpec = {
  id: "dg-owners",
  tag: "4절 책임 나누기",
  question: "누가 무엇을 맡나?",
  scenes: [
    {
      label: "판본",
      title: "읽을 판본은 일을 나누는 쪽이 고정한다",
      subtitle: "입력의 책임",
      diagram: { nodes: [P("자료 조사"), N("pin", "나누는 쪽", "판본 고정", 1, 0, "accent"), N("work", "A와 B", "같은 판본", 1, 1)], edges: [{ from: "pin", to: "work" }], highlight: ["pin"] },
      takeaway: "**나누는 쪽**이 입력을 고정한다",
      narration: "요청 하나를 받은 나누는 쪽이 A와 B가 읽을 문서 판본을 고정한다. 두 작업자는 같은 기준에서 출발한다.",
      mentions: ["요청 하나", "나누는 쪽", "A와 B"],
    },
    {
      label: "쓰기",
      title: "A와 B는 따로 쓰고 보고서는 한 사람이 쓴다",
      subtitle: "쓰기와 합치기의 책임",
      diagram: { nodes: [P("자료 조사"), N("pin", "나누는 쪽", "판본 고정", 1, 0), N("work", "A와 B", "각자 파일", 1, 1), N("one", "보고서 담당", "한 사람", 1, 2, "accent")], edges: [{ from: "pin", to: "work" }, { from: "work", to: "one", label: "제출" }], pulses: [{ from: "work", to: "one", kind: "payload" }], highlight: ["one"] },
      takeaway: "**보고서 담당**은 한 사람이다",
      narration: "A와 B는 각자 다른 파일에 쓰고, 제출물에는 문제·근거 위치·읽은 판본·제출 식별자를 넣는다. 최종 보고서 담당은 한 사람이다.",
      mentions: ["보고서 담당", "A와 B"],
    },
    {
      label: "대화",
      title: "대화를 넘길지는 따로 정한다",
      subtitle: "요청과 미완료 항목의 책임",
      diagram: { nodes: [P("원 담당이 판단"), N("pin", "나누는 쪽", "판본 고정", 1, 0), N("work", "A와 B", "각자 파일", 1, 1), N("one", "보고서 담당", "한 사람", 1, 2), N("talk", "대화 담당", "남은 일 관리", 0, 2, "accent")], edges: [{ from: "pin", to: "work" }, { from: "work", to: "one" }, { from: "req", to: "talk" }], highlight: ["talk"] },
      takeaway: "조사만 맡기면 **대화 담당**은 그대로다",
      narration: "조사만 요청했다면 원래 대화 담당이 최종 판단을 계속 맡는다. 대화 자체를 넘길 때는 실행한 일과 아직 확인 못 한 결과를 함께 건넨다.",
      mentions: ["대화 담당"],
    },
  ],
};

/* 5절 why-delegation */
export const DG_FAIL: ShortExplainerSpec = {
  id: "dg-fail",
  tag: "5절 어긋남",
  question: "무엇이 어긋나나?",
  scenes: [
    {
      label: "두 번",
      title: "늦은 응답을 다시 청하면 둘 다 올 수 있다",
      subtitle: "제출 식별자로 거른다",
      diagram: { nodes: [P("재요청"), N("dup", "제출물 둘", "같은 A의 결과", 0, 1, "warn"), N("id", "제출 식별자", "같으면 생략", 1, 1, "accent")], edges: [{ from: "req", to: "dup" }, { from: "dup", to: "id" }], highlight: ["id"] },
      takeaway: "**제출 식별자**가 두 번 합치기를 막는다",
      narration: "요청 하나의 A 응답이 늦어 다시 요청했는데 제출물 둘이 모두 돌아올 수 있다. 제출 식별자를 확인하면 같은 결과를 두 번 합치지 않는다.",
      mentions: ["요청 하나", "제출물 둘", "제출 식별자"],
    },
    {
      label: "판본",
      title: "B가 최신 문서를 읽으면 기준이 달라진다",
      subtitle: "그대로 합치지 않는다",
      diagram: { nodes: [P("재요청"), N("dup", "제출물 둘", "같은 A의 결과", 0, 1), N("id", "제출 식별자", "같으면 생략", 1, 1), N("ver", "다른 판본", "합치지 않음", 0, 2, "warn")], edges: [{ from: "req", to: "dup" }, { from: "dup", to: "id" }, { from: "dup", to: "ver", dashed: true }], highlight: ["ver"] },
      takeaway: "**다른 판본**은 비교 기준이 다르다",
      narration: "B가 최신 문서를 임의로 읽었다면 두 결과의 비교 기준이 이미 달라진 것이다. 이런 다른 판본의 결과는 그대로 합치지 않는다.",
      mentions: ["다른 판본"],
    },
    {
      label: "동시",
      title: "같은 파일에 함께 쓰면 어느 것을 택할까",
      subtitle: "따로 쓰고 한곳에서 합친다",
      diagram: { nodes: [P("재요청"), N("dup", "제출물 둘", "같은 A의 결과", 0, 1), N("id", "제출 식별자", "같으면 생략", 1, 1), N("ver", "다른 판본", "합치지 않음", 0, 2), N("own", "각자 출력", "한곳에서 검사", 1, 2, "accent")], edges: [{ from: "req", to: "dup" }, { from: "dup", to: "id" }, { from: "dup", to: "ver", dashed: true }, { from: "id", to: "own" }], highlight: ["own"] },
      takeaway: "**각자 출력**에 쓰면 충돌이 줄어든다",
      narration: "두 작업자가 같은 파일에 동시에 쓰면 어느 내용을 채택할지 정해야 한다. 각자 출력에 쓰고 한곳에서 검사해 합치면 이 충돌이 줄어든다.",
      mentions: ["각자 출력"],
    },
  ],
};

/* 8절 parallel-merge */
export const DG_MERGE: ShortExplainerSpec = {
  id: "dg-merge",
  tag: "8절 합치기 검사",
  question: "합치기 전에 뭘 보나?",
  scenes: [
    {
      label: "구조",
      title: "관리자 구조는 전문가를 도구처럼 부른다",
      subtitle: "담당을 넘기는 구조도 있다",
      diagram: { nodes: [P("manager가 답함"), N("sub", "A1·B1", "전문가 제출물", 1, 1)], edges: [{ from: "sub", to: "req" }] },
      takeaway: "**manager**가 A1·B1을 받아 답한다",
      narration: "OpenAI 가이드는 manager 구조와 담당을 넘기는 decentralized 구조를 구분한다. 이 사례에서 요청 하나에 답하는 manager는 A1·B1을 받아 정리한다.",
      mentions: ["요청 하나", "manager", "A1·B1"],
    },
    {
      label: "판본",
      title: "형식과 입력 판본부터 확인한다",
      subtitle: "틀리면 여기서 멈춘다",
      diagram: { nodes: [P("manager가 답함"), N("sub", "A1·B1", "전문가 제출물", 1, 1), N("c1", "① 형식·판본", "먼저 확인", 1, 2, "accent")], edges: [{ from: "sub", to: "req" }, { from: "sub", to: "c1" }], pulses: [{ from: "sub", to: "c1", kind: "payload" }], highlight: ["c1"] },
      takeaway: "**① 형식·판본**이 첫 검사다",
      narration: "합치기 의사코드는 가장 먼저 제출물의 형식과 입력 판본을 검사한다. ① 형식·판본 검사가 통과해야 다음으로 간다.",
      mentions: ["① 형식·판본"],
    },
    {
      label: "식별자",
      title: "이미 적용한 제출이면 다시 더하지 않는다",
      subtitle: "내용이 다르면 충돌을 알린다",
      diagram: { nodes: [P("manager가 답함"), N("sub", "A1·B1", "전문가 제출물", 1, 1), N("c1", "① 형식·판본", "먼저 확인", 1, 2), N("c2", "② 식별자", "같으면 생략", 1, 3, "accent")], edges: [{ from: "sub", to: "req" }, { from: "sub", to: "c1" }, { from: "c1", to: "c2" }], highlight: ["c2"] },
      takeaway: "**② 식별자**는 중복 제출을 거른다",
      narration: "② 식별자 검사에서 이미 적용한 제출은 생략하고, 식별자는 같은데 내용이 다르면 충돌을 알린다.",
      mentions: ["② 식별자"],
    },
    {
      label: "근거",
      title: "원문 근거를 검증하고 고유 4건을 남긴다",
      subtitle: "그 뒤 식별자를 기록",
      diagram: { nodes: [P("manager가 답함"), N("sub", "A1·B1", "전문가 제출물", 1, 1), N("c1", "① 형식·판본", "먼저 확인", 1, 2), N("c2", "② 식별자", "같으면 생략", 1, 3), N("c3", "③ 원문 근거", "주장 확인", 0, 3, "accent"), N("out", "고유 4건", "적용 목록 기록", 0, 2, "store")], edges: [{ from: "sub", to: "req" }, { from: "sub", to: "c1" }, { from: "c1", to: "c2" }, { from: "c2", to: "c3" }, { from: "c3", to: "out" }], pulses: [{ from: "c3", to: "out", kind: "payload" }], highlight: ["c3", "out"] },
      takeaway: "**③ 원문 근거**를 통과해야 **고유 4건**이 남는다",
      narration: "③ 원문 근거가 주장을 뒷받침하는지 보고, 의미와 근거가 같은 항목만 중복 처리한 뒤 적용한 식별자를 기록한다. 결과는 고유 4건이다(가정).",
      mentions: ["③ 원문 근거", "고유 4건"],
    },
  ],
};

/* 9절 delegation-boundaries */
export const DG_LIMITS: ShortExplainerSpec = {
  id: "dg-limits",
  tag: "9절 남는 것",
  question: "언제 손해가 될까?",
  scenes: [
    {
      label: "비용",
      title: "독립 자료는 병렬이 유리해도 합치는 값이 든다",
      subtitle: "합치는 비용이 더 클 수 있다",
      diagram: { nodes: [P("병렬 읽기"), N("cost", "합치는 비용", "이득보다 클 수", 0, 1, "warn")], edges: [{ from: "req", to: "cost" }] },
      takeaway: "**합치는 비용**이 이득을 넘을 수 있다",
      narration: "요청 하나를 병렬로 읽으면 자료가 독립일 때 유리하지만, 합치는 비용이 더 클 수도 있다.",
      mentions: ["요청 하나", "합치는 비용"],
    },
    {
      label: "같은 오류",
      title: "같은 가정을 나누면 같은 오류가 반복된다",
      subtitle: "역할 분리는 검증이 아니다",
      diagram: { nodes: [P("병렬 읽기"), N("cost", "합치는 비용", "이득보다 클 수", 0, 1), N("same", "같은 가정", "표만 늘어남", 1, 1, "warn")], edges: [{ from: "req", to: "cost" }, { from: "req", to: "same" }], highlight: ["same"] },
      takeaway: "**같은 가정**은 투표 수만 늘린다",
      narration: "여러 작업자가 같은 가정을 공유하면 같은 오류를 되풀이한다. 역할을 나눴다고 독립적인 검증이 생기지는 않는다.",
      mentions: ["같은 가정"],
    },
    {
      label: "한 파일",
      title: "한 구간을 함께 고치면 순서나 검출이 필요하다",
      subtitle: "입출력 경계를 먼저 만든다",
      diagram: { nodes: [P("병렬 읽기"), N("cost", "합치는 비용", "이득보다 클 수", 0, 1), N("same", "같은 가정", "표만 늘어남", 1, 1), N("edit", "같은 구간", "순서·충돌 검출", 0, 2, "accent")], edges: [{ from: "req", to: "cost" }, { from: "req", to: "same" }, { from: "cost", to: "edit" }], highlight: ["edit"] },
      takeaway: "**같은 구간**은 순서대로 고치거나 충돌을 잡는다",
      narration: "한 파일의 같은 구간을 고쳐야 하면 변경을 순서대로 적용하거나 충돌을 검출한다. 작업자를 늘리기 전에 독립된 입출력 경계부터 확인한다.",
      mentions: ["같은 구간"],
    },
  ],
};
