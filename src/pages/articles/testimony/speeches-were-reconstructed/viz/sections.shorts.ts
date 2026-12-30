import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 절 머리 그림(two-kinds·speeches·events·handoff). 주인공은 큰 그림과 같은 "기록 한 줄"이다.
 * 근거는 투키디데스 1권 22절(Crawley 영역)이며 handoff의 두 의무는 본문 handoff 절의 것이다.
 */
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, x: number, y: number, tone: Tone = "base"): ShortNode => ({ id, label, role, x, y, tone });
const REC = (role: string) => N("rec", "기록 한 줄", role, C[0], R[0], "accent");
const ask = (from: string, to: string) => ({ from, to, kind: "request" as const });

export const TWO_KINDS_SPEC: ShortExplainerSpec = {
  id: "hi-speech-two",
  tag: "두 가지",
  question: "어느 칸에서 온 말일까?",
  scenes: [
    {
      label: "겉모습",
      title: "활자로는 둘이 똑같아 보인다",
      subtitle: "연설과 사건",
      diagram: {
        nodes: [REC("적힌 문장"), N("say", "연설", "사람의 말", C[0], R[1]), N("evt", "사건", "일어난 일", C[1], R[1])],
        edges: [{ from: "rec", to: "say" }, { from: "rec", to: "evt" }],
        pulses: [ask("rec", "say")],
        highlight: ["say", "evt"],
      },
      takeaway: "**연설**도 **사건**도 책에서는 그냥 적힌 것이다",
      narration: "책을 펼치면 연설과 사건이 번갈아 나온다. 활자로는 구분이 없어 인용할 때도 흔히 가리지 않는다.",
      mentions: ["연설", "사건"],
    },
    {
      label: "진술",
      title: "저자는 만든 방법을 따로 적었다",
      subtitle: "책에 든 세 번째",
      diagram: {
        nodes: [REC("적힌 문장"), N("note", "저자의 진술", "만든 방법", C[1], R[0], "store"), N("say", "연설", "사람의 말", C[0], R[1]), N("evt", "사건", "일어난 일", C[1], R[1])],
        edges: [{ from: "rec", to: "say" }, { from: "rec", to: "evt" }, { from: "note", to: "evt" }],
        pulses: [ask("note", "evt")],
        highlight: ["note"],
      },
      takeaway: "**저자의 진술**이 있어 이 책이 다른 사료와 갈린다",
      narration: "책에는 연설과 사건 말고도 그 둘을 어떻게 만들었는지 말하는 저자의 진술이 들어 있다.",
      mentions: ["연설", "사건", "저자의 진술"],
    },
    {
      label: "묻기",
      title: "문장마다 어느 칸인지 묻는다",
      subtitle: "읽는 순서",
      diagram: {
        nodes: [REC("어느 칸?"), N("note", "저자의 진술", "만든 방법", C[1], R[0], "store"), N("say", "연설", "다시 쓴 말", C[0], R[1], "accent"), N("evt", "사건", "시험한 보고", C[1], R[1], "accent")],
        edges: [{ from: "rec", to: "say" }, { from: "rec", to: "evt" }, { from: "note", to: "evt" }],
        pulses: [ask("rec", "evt")],
        highlight: ["say", "evt"],
      },
      takeaway: "**다시 쓴 말**과 **시험한 보고**를 가려 읽는다",
      narration: "진술이 남아 있으면 독자는 문장마다 다시 쓴 말인지 시험한 보고인지 물을 수 있다. 진술이 없으면 물을 수 없다.",
      mentions: ["다시 쓴 말", "시험한 보고"],
    },
  ],
};

export const SPEECH_SPEC: ShortExplainerSpec = {
  id: "hi-speech-say",
  tag: "연설",
  question: "들은 말을 어떻게 적었나?",
  scenes: [
    {
      label: "출처",
      title: "직접 들은 말과 얻어 들은 말",
      subtitle: "전쟁 전과 전쟁 중",
      diagram: {
        nodes: [REC("연설 문장"), N("own", "직접 들음", "저자가 들음", C[0], R[1]), N("oth", "여러 곳", "남에게 얻음", C[1], R[1])],
        edges: [{ from: "own", to: "rec" }, { from: "oth", to: "rec" }],
        pulses: [ask("oth", "rec")],
        highlight: ["own", "oth"],
      },
      takeaway: "**직접 들음**도 **여러 곳**의 말도 사람의 머리를 거친다",
      narration: "어떤 연설은 직접 들음이고 어떤 것은 여러 곳에서 얻었다. 녹음도 속기도 없어 둘 다 사람의 머리를 거친다.",
      mentions: ["직접 들음", "여러 곳"],
    },
    {
      label: "기억",
      title: "한 마디씩 담아 두기는 어려웠다",
      subtitle: "글자 그대로는 불가",
      diagram: {
        nodes: [REC("연설 문장"), N("own", "직접 들음", "저자가 들음", C[0], R[1]), N("oth", "여러 곳", "남에게 얻음", C[1], R[1]), N("mem", "기억", "한 마디는 무리", C[0], R[2], "warn")],
        edges: [{ from: "own", to: "rec" }, { from: "oth", to: "rec" }, { from: "mem", to: "own" }],
        pulses: [ask("mem", "own")],
        highlight: ["mem"],
      },
      takeaway: "**기억**은 말을 한 마디씩 담지 못한다",
      narration: "어느 쪽에서 왔든 말을 한 마디씩 기억에 담아 두기는 어려웠다.",
      mentions: ["기억"],
    },
    {
      label: "두 제약",
      title: "두 제약을 걸고 다시 썼다",
      subtitle: "저자의 버릇",
      diagram: {
        nodes: [REC("다시 쓴 말"), N("need", "자리의 요구", "저자의 판단", C[0], R[1], "accent"), N("sense", "실제 뜻", "가깝게 맞춤", C[1], R[1], "accent")],
        edges: [{ from: "need", to: "rec" }, { from: "sense", to: "rec" }],
        pulses: [ask("need", "rec")],
        highlight: ["need", "sense"],
      },
      takeaway: "**자리의 요구**와 **실제 뜻**, 둘 다 저자의 판단을 거친다",
      narration: "그 자리가 말하는 이에게 요구했을 말을 쓰되 실제 뜻에 되도록 가깝게 붙였다. 독자는 그 판단을 검증할 수 없다.",
      mentions: ["자리의 요구", "실제 뜻"],
    },
  ],
};

export const EVENT_SPEC: ShortExplainerSpec = {
  id: "hi-speech-event",
  tag: "사건",
  question: "사건을 어떻게 확인했나?",
  scenes: [
    {
      label: "첫 출처",
      title: "처음 들은 이야기를 그대로 옮기지 않았다",
      subtitle: "첫 증언을 다룬 방법",
      diagram: {
        nodes: [REC("사건 문장"), N("first", "떠도는 말", "그대로 안 씀", C[0], R[1], "warn")],
        edges: [{ from: "first", to: "rec", dashed: true }],
        pulses: [ask("first", "rec")],
        highlight: ["first"],
      },
      takeaway: "투키디데스는 **떠도는 말**을 그대로 옮기지 않았다",
      narration: "처음 접한 증언 하나로 사건을 단정하지 않았다. 떠도는 말이라면 더욱 확인이 필요했다.",
      mentions: ["떠도는 말"],
    },
    {
      label: "내 인상",
      title: "자기 인상도 하나의 보고일 뿐이다",
      subtitle: "본 것도 시험한다",
      diagram: {
        nodes: [REC("사건 문장"), N("own", "자기가 본 것", "인상도 보고", C[0], R[1], "accent"), N("oth", "남이 본 것", "저자를 위해", C[1], R[1])],
        edges: [{ from: "own", to: "rec" }, { from: "oth", to: "rec" }],
        pulses: [ask("own", "rec")],
        highlight: ["own"],
      },
      takeaway: "**자기가 본 것**도 **남이 본 것**과 같은 자리에 둔다",
      narration: "저자는 자기 인상조차 믿지 않았다고 적는다. 자기가 본 것과 남이 본 것 모두에 기대되 정확함을 따진다.",
      mentions: ["자기가 본 것", "남이 본 것"],
    },
    {
      label: "대조",
      title: "어긋나는 곳에서 품이 든다",
      subtitle: "엄하고 자세하게",
      diagram: {
        nodes: [REC("남은 서술"), N("own", "자기가 본 것", "인상도 보고", C[0], R[1]), N("oth", "남이 본 것", "저자를 위해", C[1], R[1]), N("test", "시험", "정확한가", C[0], R[2], "accent"), N("gap", "어긋남", "결론이 더딤", C[1], R[2], "warn")],
        edges: [{ from: "own", to: "rec" }, { from: "oth", to: "rec" }, { from: "test", to: "own" }, { from: "test", to: "gap" }],
        pulses: [ask("test", "gap")],
        highlight: ["test", "gap"],
      },
      takeaway: "**시험**을 거쳐도 **어긋남**의 원인은 남는다",
      narration: "보고의 정확함을 엄하게 시험했다. 그래도 같은 일을 두고 말이 어긋나 결론을 내는 데 품이 들었다고 적는다.",
      mentions: ["시험", "어긋"],
    },
  ],
};

export const HANDOFF_SPEC: ShortExplainerSpec = {
  id: "hi-speech-next",
  tag: "다음 글",
  question: "기록은 곧 믿음일까?",
  scenes: [
    {
      label: "이 글",
      title: "투키디데스가 기록한 연설과 사건",
      subtitle: "두 기록을 남긴 방법",
      diagram: {
        nodes: [REC("연설과 사건"), N("note", "저자의 진술", "방법을 밝힘", C[0], R[1], "store")],
        edges: [{ from: "note", to: "rec" }],
        pulses: [ask("note", "rec")],
        highlight: ["note"],
      },
      takeaway: "**저자의 진술**을 읽으면 두 기록의 차이가 보인다",
      narration: "저자의 진술에 따르면 투키디데스는 연설을 원래 뜻에 가깝게 다시 쓰고 사건을 전한 증언은 대조했다.",
      mentions: ["저자의 진술"],
    },
    {
      label: "다른 저자",
      title: "전할 의무가 있어도 다 믿을 의무는 없다",
      subtitle: "같은 시대의 역사가",
      diagram: {
        nodes: [REC("들은 이야기"), N("note", "저자의 진술", "방법을 밝힘", C[1], R[0], "store"), N("oth", "헤로도토스", "두 의무 구별", C[0], R[1], "accent")],
        edges: [{ from: "note", to: "rec" }, { from: "oth", to: "rec" }],
        pulses: [ask("oth", "rec")],
        highlight: ["oth"],
      },
      takeaway: "**헤로도토스**는 전할 의무와 믿을 의무를 구별했다",
      narration: "헤로도토스는 들은 이야기를 전할 의무는 있어도 모두 믿을 의무는 없다고 썼다. 이 원칙은 책 전체에 적용된다고 덧붙였다.",
      mentions: ["헤로도토스"],
    },
    {
      label: "질문",
      title: "아르고스의 불참을 두고 왜 세 이야기를 남겼을까?",
      subtitle: "누구의 말인지 찾기",
      diagram: {
        nodes: [REC("아르고스 불참"), N("note", "저자의 진술", "방법을 밝힘", C[1], R[0], "store"), N("oth", "헤로도토스", "두 의무 구별", C[0], R[1]), N("next", "세 설명", "각각의 출처", C[1], R[1], "accent")],
        edges: [{ from: "note", to: "rec" }, { from: "oth", to: "rec" }, { from: "oth", to: "next" }],
        pulses: [ask("oth", "next")],
        highlight: ["next"],
      },
      takeaway: "**세 설명**을 각각 누가 전했는지 살핀다",
      narration: "헤로도토스가 아르고스 불참을 두고 전한 세 설명을 보자. 그가 직접 내린 판단과 다른 이에게서 들은 이야기를 어떻게 구별할까?",
      mentions: ["아르고스 불참", "세 설명"],
    },
  ],
};
