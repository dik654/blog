import type { ShortDiagram, ShortExplainerSpec, ShortNode, ShortPulseKind } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: agent-run-contract의 절 머리 흐름 그림. 7절(context-capability)은 RunTraceViz가 그 자리를 맡는다.
 * 주인공 "요청 하나"(분홍 원)와 상자 이름은 글 머리 큰 그림과 같다. 폭·버전·횟수는 본문의 학습용 가정 값이다.
 */
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: Tone = "base"): ShortNode => ({ id, label, role, x: C[col], y: R[row], tone });
type Link = readonly [string, string, ShortPulseKind?];
function D(nodes: ShortNode[], links: Link[], highlight: string[]): ShortDiagram {
  return {
    nodes,
    edges: links.map(([from, to]) => ({ from, to })),
    pulses: links.filter(([, , kind]) => kind).map(([from, to, kind]) => ({ from, to, kind: kind! })),
    highlight,
  };
}

const req = (role: string, tone: Tone = "base") => N("req", "요청 하나", role, 0, 0, tone);

export const ARC_OVERVIEW: ShortExplainerSpec = {
  id: "arc-overview",
  tag: "1절 끝의 기준",
  question: "어디서 멈춰야 하나?",
  scenes: [
    {
      label: "요청",
      title: "색과 간격을 바꾸고 잘 됐다고 말할 수는 있다",
      subtitle: "그래도 끝은 알 수 없다",
      diagram: D([req("화면 고쳐 줘", "accent"), N("chg", "바꾼 것", "색·간격", 1, 0), N("say", "잘 됐다", "확인 기준 없음", 1, 1, "warn")], [["req", "chg", "request"], ["chg", "say"]], ["say"]),
      takeaway: "**확인 기준 없음**: 처음 문제가 풀렸는지 모른다",
      narration: "요청 하나를 받고 색이나 간격을 바꾼 뒤 잘 됐다고 말할 수는 있다. 하지만 확인 기준 없음 상태라 처음 문제가 풀렸는지는 알 수 없다.",
      mentions: ["요청 하나", "잘 됐다", "확인 기준 없음"],
    },
    {
      label: "두 가지",
      title: "원하는 변화와 확인 방법을 작업 전에 적는다",
      subtitle: "둘을 함께 적는다",
      diagram: D([req("화면 고쳐 줘"), N("goal", "원하는 변화", "작업 전에", 1, 0, "accent"), N("how", "확인 방법", "함께 적기", 1, 1, "accent")], [["req", "goal", "request"], ["goal", "how"]], ["goal", "how"]),
      takeaway: "**원하는 변화**와 **확인 방법**이 한 쌍이다",
      narration: "작업 전에 원하는 변화를 적고, 그 변화를 확인 방법과 함께 둔다.",
      mentions: ["원하는 변화", "확인 방법"],
    },
    {
      label: "이어받기",
      title: "자료·범위·결과·이어갈 위치까지 있으면",
      subtitle: "다른 실행도 같은 끝으로",
      diagram: D([req("화면 고쳐 줘"), N("goal", "원하는 변화", "작업 전에", 1, 0, "muted"), N("how", "확인 방법", "함께 적기", 1, 1, "muted"), N("more", "자료·범위", "결과·위치", 1, 2, "store"), N("next", "다른 실행", "같은 끝으로", 0, 2, "accent")], [["goal", "how"], ["how", "more"], ["more", "next", "payload"]], ["more", "next"]),
      takeaway: "**다른 실행**이 이어받아도 같은 끝을 향한다",
      narration: "읽을 자료·범위, 남길 결과·위치(실패했을 때 이어갈 곳)까지 있으면 다른 실행이 이어받아도 같은 끝을 향해 갈 수 있다.",
      mentions: ["자료·범위", "결과·위치", "다른 실행"],
    },
  ],
};

export const ARC_BLACK_BOX: ShortExplainerSpec = {
  id: "arc-black-box",
  tag: "2절 세 자리",
  question: "요청은 어디로 가나?",
  scenes: [
    {
      label: "정하기",
      title: "요청을 받은 자리는 목표와 완료 조건을 정한다",
      subtitle: "첫째 자리",
      diagram: D([req("받은 요청"), N("set", "정하는 자리", "목표·완료", 1, 0, "accent"), N("work", "일하는 자리", "아직 전", 1, 1, "muted")], [["req", "set", "request"]], ["set"]),
      takeaway: "**정하는 자리**에서 목표와 끝이 생긴다",
      narration: "요청 하나를 받으면 정하는 자리에서 목표·완료 조건을 먼저 정한다.",
      mentions: ["요청 하나", "정하는 자리", "목표·완료"],
    },
    {
      label: "진행",
      title: "자료와 변경 범위를 확인하고 일한다",
      subtitle: "둘째 자리",
      diagram: D([req("받은 요청"), N("set", "정하는 자리", "목표·완료", 1, 0, "muted"), N("work", "일하는 자리", "자료·범위", 1, 1, "accent")], [["req", "set"], ["set", "work", "request"]], ["work"]),
      takeaway: "**일하는 자리**는 **자료·범위**를 먼저 확인한다",
      narration: "일하는 자리는 읽을 자료·범위를 확인한 다음에 일을 진행한다.",
      mentions: ["일하는 자리", "자료·범위"],
    },
    {
      label: "검사",
      title: "결과를 검사해 완료나 미완료를 기록한다",
      subtitle: "셋째 자리",
      diagram: D([req("받은 요청"), N("set", "정하는 자리", "목표·완료", 1, 0, "muted"), N("work", "일하는 자리", "자료·범위", 1, 1, "muted"), N("check", "검사하는 자리", "완료·미완료", 1, 2, "accent")], [["req", "set"], ["set", "work"], ["work", "check", "payload"]], ["check"]),
      takeaway: "**검사하는 자리**가 **완료·미완료**를 적는다",
      narration: "검사하는 자리는 결과를 확인해 완료·미완료 가운데 하나를 남긴다.",
      mentions: ["검사하는 자리", "완료·미완료"],
    },
    {
      label: "남기기",
      title: "대화가 끝나도 남아야 다음 실행이 맞춰 본다",
      subtitle: "실제 변경과 검사 결과",
      diagram: D([req("받은 요청"), N("set", "정하는 자리", "목표·완료", 1, 0, "muted"), N("work", "일하는 자리", "자료·범위", 1, 1, "muted"), N("check", "검사하는 자리", "완료·미완료", 1, 2, "muted"), N("rec", "남는 기록", "변경·검사", 1, 3, "store"), N("next", "다음 실행", "맞춰 본다", 0, 3, "accent")], [["work", "check"], ["check", "rec", "payload"], ["rec", "next", "payload"]], ["rec", "next"]),
      takeaway: "**다음 실행**은 **남는 기록**을 실제와 맞춰 본다",
      narration: "남는 기록은 대화가 끝나도 있어야 한다. 다음 실행은 설명만 읽지 않고 실제 변경·검사 결과를 맞춰 본다.",
      mentions: ["남는 기록", "다음 실행", "변경·검사"],
    },
  ],
};

export const ARC_SMALL_CASE: ShortExplainerSpec = {
  id: "arc-case",
  tag: "3절 작은 사례",
  question: "무엇이면 끝인가?",
  scenes: [
    {
      label: "넘침",
      title: "390px 화면에서 문서가 430px이다",
      subtitle: "40px 넘침 (가정)",
      diagram: D([req("화면 고쳐 줘"), N("view", "화면 390px", "끝 선", 1, 0), N("doc", "문서 430px", "40px 넘침", 1, 1, "warn")], [["req", "view", "request"], ["view", "doc"]], ["doc"]),
      takeaway: "**40px 넘침**이 고칠 문제다",
      narration: "폭 390px에서 문서 430px이라 40px 넘침이 생긴다(가정). 요청 하나가 가리키는 문제가 이것이다.",
      mentions: ["문서 430px", "40px 넘침", "요청 하나"],
    },
    {
      label: "범위",
      title: "파일 1개만 고치고 재시도는 최대 2회",
      subtitle: "범위와 한도 (가정)",
      diagram: D([req("화면 고쳐 줘"), N("view", "화면 390px", "끝 선", 1, 0, "muted"), N("doc", "문서 430px", "40px 넘침", 1, 1, "muted"), N("file", "page.css", "파일 1개만", 0, 1, "accent"), N("retry", "재시도", "최대 2회", 0, 2, "accent")], [["req", "file", "request"], ["file", "retry"]], ["file", "retry"]),
      takeaway: "**page.css** 하나, **재시도**는 2회까지",
      narration: "수정은 /repo/page.css 파일 1개만 허용하고, 검사 재시도는 최대 2회다(가정).",
      mentions: ["page.css", "파일 1개", "재시도", "최대 2회"],
    },
    {
      label: "끝",
      title: "두 폭에서 넘치지 않고 버튼도 동작해야 끝",
      subtitle: "1440px도 함께 (가정)",
      diagram: D([req("화면 고쳐 줘"), N("file", "page.css", "파일 1개만", 0, 1, "muted"), N("retry", "재시도", "최대 2회", 0, 2, "muted"), N("done", "완료 조건", "390·1440px", 1, 1, "accent"), N("out", "남길 결과", "파일·측정값", 1, 2, "store")], [["file", "done", "payload"], ["done", "out", "payload"]], ["done", "out"]),
      takeaway: "**완료 조건**이 모호한 요청을 확인할 수 있게 바꾼다",
      narration: "완료 조건은 390·1440px에서 문서가 화면을 넘지 않고 기존 버튼도 동작하는 것이다. 남길 결과는 변경 파일·측정값이다(가정).",
      mentions: ["완료 조건", "390·1440px", "남길 결과", "파일·측정값"],
    },
  ],
};

export const ARC_INSIDE: ShortExplainerSpec = {
  id: "arc-inside",
  tag: "4절 같은 대상",
  question: "같은 것을 검사했나?",
  scenes: [
    {
      label: "네 항목",
      title: "원하는 변화와 확인할 것을 나눠 적는다",
      subtitle: "범위는 파일 1개 (가정)",
      diagram: D([N("goal", "원하는 변화", "넘침 제거", 0, 0, "accent"), N("done", "완료 조건", "두 폭·버튼", 1, 0, "accent"), N("read", "읽을 자료", "규칙·경로", 0, 1), N("write", "쓸 범위", "파일 1개", 1, 1)], [], ["goal", "done"]),
      takeaway: "**원하는 변화**와 **완료 조건**, 자료와 **쓸 범위**",
      narration: "원하는 변화는 가로 넘침 제거, 완료 조건은 두 폭·버튼이다. 읽을 자료에는 화면 규칙·경로를, 쓸 범위에는 파일 1개를 적는다(가정).",
      mentions: ["원하는 변화", "완료 조건", "읽을 자료", "쓸 범위"],
    },
    {
      label: "버전",
      title: "결과 기록은 검사한 파일 버전을 잇는다",
      subtitle: "v2를 검사했다",
      diagram: D([N("goal", "원하는 변화", "넘침 제거", 0, 0, "muted"), N("done", "완료 조건", "두 폭·버튼", 1, 0, "muted"), N("file", "파일 v2", "검사 대상", 0, 2, "store"), N("rec", "결과 기록", "v2 통과", 1, 2, "accent")], [["file", "rec", "payload"]], ["file", "rec"]),
      takeaway: "**결과 기록**은 **파일 v2**를 가리킨다",
      narration: "결과 기록은 어느 버전을 검사했는지 잇는다. 여기서는 파일 v2다.",
      mentions: ["결과 기록", "파일 v2"],
    },
    {
      label: "바뀜",
      title: "검사 뒤 파일이 바뀌면 기록을 붙일 수 없다",
      subtitle: "v3는 검사하지 않았다",
      diagram: D([N("new", "파일 v3", "검사 안 함", 0, 1, "warn"), N("file", "파일 v2", "검사 대상", 0, 2, "muted"), N("rec", "결과 기록", "v2 통과", 1, 2, "store")], [["file", "new"], ["file", "rec"]], ["new"]),
      takeaway: "**파일 v3**에 v2의 통과를 붙이지 않는다",
      narration: "파일 v3로 바뀌면 이전 결과 기록의 v2 통과는 새 결과에 붙일 수 없다.",
      mentions: ["파일 v3", "결과 기록", "v2 통과"],
    },
  ],
};

export const ARC_WHY: ShortExplainerSpec = {
  id: "arc-why",
  tag: "5절 빈 기록",
  question: "비면 무슨 일이?",
  scenes: [
    {
      label: "파일만",
      title: "파일만 남으면 끝났는지 검사했는지 모른다",
      subtitle: "다음 실행의 처지",
      diagram: D([N("file", "파일만", "남아 있음", 0, 0, "store"), N("next", "다음 실행", "이어받음", 1, 0), N("q", "알 수 없음", "끝? 검사?", 1, 1, "warn")], [["file", "next", "payload"], ["next", "q"]], ["q"]),
      takeaway: "**파일만** 남으면 **다음 실행**은 추측한다",
      narration: "작업이 끊기고 파일만 있으면 다음 실행은 수정과 두 화면 검사가 끝났는지 알 수 없다.",
      mentions: ["파일만", "다음 실행", "알 수 없"],
    },
    {
      label: "문장만",
      title: "통과라는 문장만 남아도 어느 파일인지 모른다",
      subtitle: "반대쪽 빈칸",
      diagram: D([N("file", "파일만", "남아 있음", 0, 0, "muted"), N("say", "통과 문장만", "어느 파일?", 0, 1, "warn"), N("next", "다음 실행", "끝? 검사?", 1, 0, "muted")], [["file", "next"]], ["say"]),
      takeaway: "**통과 문장만**으로는 확인한 파일을 모른다",
      narration: "거꾸로 통과 문장만 남으면 어떤 파일을 확인했는지 알 수 없다.",
      mentions: ["통과 문장만"],
    },
    {
      label: "묶기",
      title: "변경과 검사를 한 실행에 묶는다",
      subtitle: "실패 이유와 다음 행동까지",
      diagram: D([N("file", "파일만", "남아 있음", 0, 0, "muted"), N("say", "통과 문장만", "어느 파일?", 0, 1, "muted"), N("next", "다음 실행", "이어서 함", 1, 0), N("run", "한 실행", "변경·검사", 1, 1, "accent"), N("why", "실패 이유", "다음 행동", 1, 2, "accent")], [["say", "run"], ["run", "next", "payload"], ["run", "why"]], ["run", "why"]),
      takeaway: "**한 실행**이 **변경·검사**와 다음 행동을 함께 든다",
      narration: "변경·검사를 한 실행에 묶고 실패 이유와 다음 행동도 남긴다. 파일 1개라는 범위가 있어야 다른 곳을 임의로 바꾸는 일도 막을 수 있다(가정).",
      mentions: ["변경·검사", "한 실행", "실패 이유", "다음 행동"],
    },
  ],
};

const fields = (count: number) =>
  (
    [
      ["obj", "목표", "Objective", 0, 0],
      ["acc", "완료 조건", "Acceptance", 1, 0],
      ["ctx", "읽을 경로", "Context path", 0, 1],
      ["cap", "허용 작업", "Capability", 1, 1],
      ["art", "산출물", "Artifact", 0, 2],
      ["ver", "판정 방법", "Verifier", 1, 2],
      ["rcv", "복구", "Recovery", 0, 3],
      ["hand", "인계", "Handoff", 1, 3],
    ] as const
  )
    .slice(0, Math.max(count, 4))
    .map(([id, label, role, col, row], i) => N(id, label, role, col, row, i >= count ? "muted" : i >= count - 2 ? "accent" : "base"));

export const ARC_CONTRACT: ShortExplainerSpec = {
  id: "arc-contract",
  tag: "6절 여덟 항목",
  question: "무엇을 적어 두나?",
  scenes: [
    {
      label: "뜻",
      title: "달성할 변화와 확인 조건을 적는다",
      subtitle: "Objective·Acceptance",
      diagram: D(fields(2), [["obj", "acc"]], ["obj", "acc"]),
      takeaway: "**목표**는 방향이고 **완료 조건**은 확인이다",
      narration: "목표는 달성하려는 변화이고, 완료 조건은 그 변화가 이루어졌는지 확인하는 조건이다.",
      mentions: ["목표", "완료 조건"],
    },
    {
      label: "접근",
      title: "읽는 위치와 허용된 작업은 따로다",
      subtitle: "Context path·Capability",
      diagram: D(fields(4), [["ctx", "cap"]], ["ctx", "cap"]),
      takeaway: "**읽을 경로**를 알아도 **허용 작업**은 따로다",
      narration: "읽을 경로는 정본 자료의 위치이고, 허용 작업은 실행 주체에게 실제로 허용된 자원과 작업이다.",
      mentions: ["읽을 경로", "허용 작업"],
    },
    {
      label: "증거",
      title: "남는 결과와 판정 방법을 잇는다",
      subtitle: "Artifact·Verifier",
      diagram: D(fields(6), [["art", "ver", "payload"]], ["art", "ver"]),
      takeaway: "**산출물**을 **판정 방법**에 건넨다",
      narration: "산출물은 실행 밖에도 보존되는 파일과 결과이고, 판정 방법은 완료를 가르는 검사다. 완료 문장은 검사 결과가 아니다.",
      mentions: ["산출물", "판정 방법"],
    },
    {
      label: "실패",
      title: "실패 뒤의 길과 넘기는 방법을 둔다",
      subtitle: "Recovery·Handoff",
      diagram: D(fields(8), [["rcv", "hand"]], ["rcv", "hand"]),
      takeaway: "**복구**와 **인계**까지가 한 계약이다",
      narration: "복구는 실패한 뒤의 재시도·복구 방법이고, 인계는 다음 실행에 넘기는 방법이다. 넘겨받은 쪽은 결과를 다시 확인한다.",
      mentions: ["복구", "인계"],
    },
  ],
};

export const ARC_OUTCOME: ShortExplainerSpec = {
  id: "arc-outcome",
  tag: "8절 문장과 상태",
  question: "완료라면 끝일까?",
  scenes: [
    {
      label: "빈칸",
      title: "필수 항목 하나가 비면 시작하지 않는다",
      subtitle: "1∧1∧1∧1∧0=0",
      diagram: D([N("four", "네 항목", "1∧1∧1∧1", 0, 0), N("plan", "기록 계획", "비면 0", 1, 0, "warn"), N("c", "준비 판정", "C = 0", 1, 1, "accent")], [["plan", "c", "payload"]], ["plan", "c"]),
      takeaway: "**기록 계획**이 비면 **C = 0**이다",
      narration: "네 항목인 목표·완료 조건·자료·권한이 있어도 검사·복구 기록 계획이 비면 준비 판정은 C = 0이다.",
      mentions: ["네 항목", "기록 계획", "준비 판정", "C = 0"],
    },
    {
      label: "한계",
      title: "전부 1이어도 검사가 틀리면 믿을 수 없다",
      subtitle: "존재와 타당성은 다르다",
      diagram: D([N("four", "네 항목", "전부 적힘", 0, 0, "muted"), N("plan", "기록 계획", "있음", 1, 0, "muted"), N("c", "준비 판정", "C = 1", 1, 1), N("bad", "틀린 검사", "결과 못 믿음", 0, 1, "warn")], [["plan", "c"], ["bad", "c"]], ["bad"]),
      takeaway: "**틀린 검사**는 C = 1로도 걸러지지 않는다",
      narration: "항목이 모두 적혀 C = 1이어도 화면 검사가 틀린 검사라면 결과를 믿을 수 없다.",
      mentions: ["틀린 검사", "C = 1"],
    },
    {
      label: "실제",
      title: "outcome은 마지막 문장이 아니라 환경의 상태다",
      subtitle: "두 폭과 버튼 동작",
      diagram: D([N("bad", "완료 문장", "outcome 아님", 0, 1, "warn"), N("c", "v2 페이지", "두 폭·버튼", 1, 1, "accent"), N("next", "다음 실행", "다시 확인", 1, 2)], [["c", "next", "payload"]], ["bad", "c"]),
      takeaway: "**v2 페이지**의 실제 상태가 결과다",
      narration: "완료 문장이 아니라 v2 페이지의 두 폭·버튼 동작이 outcome이다. 다음 실행은 파일 버전과 결과를 다시 확인한다(가정).",
      mentions: ["완료 문장", "v2 페이지", "다음 실행"],
    },
  ],
};

export const ARC_RECOVERY: ShortExplainerSpec = {
  id: "arc-recovery",
  tag: "9절 시간 초과",
  question: "바로 다시 할까?",
  scenes: [
    {
      label: "초과",
      title: "시간 초과는 결과를 못 받았다는 사실일 뿐",
      subtitle: "저장 실패인지는 모른다",
      diagram: D([N("late", "시간 초과", "결과 미수신", 0, 0, "warn"), N("save", "파일 저장", "됐나?", 1, 0), N("look", "먼저 조회", "아직 전", 1, 1, "muted")], [["late", "save", "request"]], ["late", "save"]),
      takeaway: "**시간 초과**만으로 실패라 할 수 없다",
      narration: "시간 초과가 나도 파일 저장이 실제로 실패했는지는 따로 확인해야 한다.",
      mentions: ["시간 초과", "파일 저장"],
    },
    {
      label: "조회",
      title: "현재 버전과 기록을 먼저 조회한다",
      subtitle: "그다음에 정한다",
      diagram: D([N("late", "시간 초과", "결과 미수신", 0, 0, "muted"), N("save", "파일 저장", "됐나?", 1, 0, "muted"), N("look", "먼저 조회", "버전·기록", 1, 1, "accent")], [["save", "look", "request"]], ["look"]),
      takeaway: "**먼저 조회**: **버전·기록**부터 본다",
      narration: "다시 실행하기 전에 먼저 조회한다. 확인할 것은 현재 버전·기록이다.",
      mentions: ["먼저 조회", "버전·기록"],
    },
    {
      label: "갈림",
      title: "재시도, 되돌리기, 담당자 판단 가운데 고른다",
      subtitle: "세 갈래",
      diagram: D([N("late", "시간 초과", "결과 미수신", 0, 0, "muted"), N("look", "먼저 조회", "버전·기록", 1, 1), N("again", "다시 하기", "안전할 때", 1, 2, "accent"), N("back", "다른 길", "복원·담당자", 0, 2, "accent")], [["look", "again", "request"], ["again", "back"]], ["again", "back"]),
      takeaway: "**다시 하기**는 안전할 때만 고른다",
      narration: "조회 결과를 보고 다시 하기가 안전한지 따진다. 아니면 다른 길, 곧 이전 상태 복원·담당자 판단이 필요한지 정한다.",
      mentions: ["다시 하기", "다른 길", "복원·담당자"],
    },
    {
      label: "조건",
      title: "완료 조건을 바꾸면 버전도 바꾼다",
      subtitle: "몰래 바꾸지 않는다",
      diagram: D([N("look", "먼저 조회", "버전·기록", 1, 1, "muted"), N("again", "다시 하기", "안전할 때", 1, 2, "muted"), N("ver", "조건 버전", "새 요구 반영", 0, 1, "accent"), N("old", "기존 검사", "다시 판단", 0, 2, "accent")], [["ver", "old", "payload"]], ["ver", "old"]),
      takeaway: "**조건 버전**을 바꾸고 **기존 검사**를 다시 본다",
      narration: "새 요구가 생기면 조건 버전을 바꾸고 기존 검사가 무엇을 보장하는지 다시 판단한다. 조건을 몰래 바꿔 실패를 통과로 만들지 않는다.",
      mentions: ["새 요구", "조건 버전", "기존 검사"],
    },
  ],
};
