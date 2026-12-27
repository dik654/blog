// 장면 1 overview, 2 four-names, 3 what-the-name-adds, 4 imposed-structure,
// 장면 5 translated-words, 6 handoff
import type { ShortEdge, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: inference-from-sources/naming-the-past. 장 흐름의 "붙인 이름" 칸(C0·R1)을 확대한 그림이다.
 * 주인공은 기록 한 줄(C0·R0), 곧 비문 끝에서 글이 스스로를 부르는 문장이다. 절마다 뒤에 붙은 것을 더해 간다.
 */
const ZOOM = { path: ["1권 사료 읽기", "추론의 한계", "붙인 이름"], origin: { x: 66, y: 99 } } as const;
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: Tone = "base"): ShortNode => ({ id, label, role, x: C[col], y: R[row], tone });
const RECORD = (role: string) => N("record", "기록 한 줄", role, 0, 0, "accent");
const SELF = (tone: Tone = "base") => N("self", "올바름의 판결들", "돌의 자기 이름", 1, 0, tone);
const OTHER = (tone: Tone = "base") => N("other", "다른 두 이름", "학교·아시리아", 0, 1, tone);
const OURS = (tone: Tone = "base") => N("ours", "법전", "뒷사람의 표제", 1, 1, tone);
const NUMBER = (tone: Tone = "base") => N("number", "장·조 번호", "뒤에 붙은 틀", 0, 2, tone);
const EXPECT = (tone: Tone = "base") => N("expect", "네 기대", "왕 확정만 적힘", 1, 2, tone);
const TRANS = (tone: Tone = "base") => N("trans", "번역어", "두 번 옮긴 말", 0, 3, tone);
const SOURCE = (tone: Tone = "store") => N("source", "출처 적기", "어느 문장에서", 1, 3, tone);

const NAMED: ShortEdge = { from: "record", to: "self" };
const ALSO: ShortEdge = { from: "record", to: "other" };
const LATER: ShortEdge = { from: "self", to: "ours", dir: "none", dashed: true };
const ADDS: ShortEdge = { from: "ours", to: "expect" };
const SHAPED: ShortEdge = { from: "other", to: "number" };
const WORDS: ShortEdge = { from: "number", to: "trans", dir: "none" };
const CHECK: ShortEdge = { from: "expect", to: "source" };
const JOIN: ShortEdge = { from: "trans", to: "source" };

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "hi-naming-past",
  tag: "3장 붙인 이름",
  question: "붙인 이름은 무엇을 더할까?",
  scenes: [
    {
      label: "자기 이름",
      title: "돌은 자기를 법전이라 부르지 않는다",
      subtitle: "1절 · 두 이름",
      diagram: {
        nodes: [RECORD("함무라비 비문"), SELF("accent"), OURS()],
        edges: [NAMED, LATER],
        pulses: [{ from: "record", to: "self", kind: "request" }],
        zoom: ZOOM,
        highlight: ["record", "self"],
      },
      takeaway: "같은 돌이 **올바름의 판결들**이자 **법전**으로 불린다",
      narration: "함무라비 비문의 기록 한 줄은 자기를 올바름의 판결들이라 부른다. 법전은 뒷사람이 붙인 이름이다.",
      mentions: ["함무라비 비문", "기록 한 줄", "올바름의 판결들", "법전"],
    },
    {
      label: "네 이름",
      title: "한 대상에 이름이 넷 붙었다",
      subtitle: "2절 · 네 이름",
      diagram: {
        nodes: [RECORD("끝 문장"), SELF(), OTHER("accent"), OURS()],
        edges: [NAMED, ALSO, LATER],
        pulses: [{ from: "record", to: "other", kind: "request" }],
        zoom: ZOOM,
        highlight: ["other"],
      },
      takeaway: "학교와 아시리아의 **다른 두 이름**까지 모두 넷이다",
      narration: "머리말은 훗날 학교와 아시리아에서 부른 다른 두 이름을 전한다. 돌의 올바름의 판결들과 오늘의 법전까지 넷이다.",
      mentions: ["다른 두 이름", "학교", "아시리아", "올바름의 판결들", "법전"],
    },
    {
      label: "기대",
      title: "법전이라는 말이 네 기대를 부른다",
      subtitle: "3절 · 네 기대",
      diagram: {
        nodes: [RECORD("끝 문장"), SELF(), OTHER(), OURS("accent"), EXPECT("accent")],
        edges: [NAMED, ALSO, LATER, ADDS],
        pulses: [{ from: "ours", to: "expect", kind: "request" }],
        zoom: ZOOM,
        highlight: ["expect"],
      },
      takeaway: "**네 기대** 가운데 돌이 직접 받치는 것은 왕의 확정뿐이다",
      narration: "법전이라는 이름에서 완전성, 원래의 번호, 왕의 확정, 실제 집행이라는 네 기대가 생길 수 있다. 글에 직접 적힌 것은 왕의 확정이다.",
      mentions: ["법전", "네 기대", "왕"],
    },
    {
      label: "번호",
      title: "장과 조항 번호도 뒷사람의 것",
      subtitle: "4절 · 붙은 틀",
      diagram: {
        nodes: [RECORD("끝 문장"), SELF(), OTHER(), OURS(), NUMBER("accent"), EXPECT()],
        edges: [NAMED, ALSO, LATER, ADDS, SHAPED],
        zoom: ZOOM,
        highlight: ["number"],
      },
      takeaway: "**장·조 번호**는 돌에 새겨진 것이 아니다",
      narration: "열두 장쯤의 구분은 학교에서, 1조부터 282조까지의 번호는 근대의 판에서 붙었다. 장·조 번호는 복원과 편집을 거친 틀이다.",
      mentions: ["장·조 번호", "학교"],
    },
    {
      label: "번역어",
      title: "본문의 낱말도 누군가 고른 것",
      subtitle: "5절 · 번역어",
      diagram: {
        nodes: [RECORD("끝 문장"), SELF(), OTHER(), OURS(), NUMBER(), EXPECT(), TRANS("accent")],
        edges: [NAMED, ALSO, LATER, ADDS, SHAPED, WORDS],
        zoom: ZOOM,
        highlight: ["trans"],
      },
      takeaway: "신분을 가리키는 **번역어**는 두 번 옮겨진 말이다",
      narration: "신사, 가난한 사람, 종은 영역자가 고른 낱말을 다시 한국어로 옮긴 것이다. 번역어는 표제보다 눈에 덜 띈다.",
      mentions: ["번역어"],
    },
    {
      label: "판정",
      title: "이름은 쓰되 출처는 따로 적는다",
      subtitle: "6절 · 세 분류",
      diagram: {
        nodes: [RECORD("주장 앞에"), SELF(), OTHER(), OURS(), NUMBER(), EXPECT(), TRANS(), SOURCE("store")],
        edges: [NAMED, ALSO, LATER, ADDS, SHAPED, WORDS, CHECK, JOIN],
        pulses: [{ from: "expect", to: "source", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["source", "record"],
      },
      takeaway: "**출처 적기**가 판결과 법전의 차이를 지켜 준다",
      narration: "주장을 하기 전에 떠받치는 문장이 어느 사료의 어느 자리인지, 오는 동안 무엇이 붙고 빠졌는지 출처 적기로 남긴다. 그래야 판결과 법전의 차이가 섞이지 않는다.",
      mentions: ["출처 적기", "법전"],
    },
  ],
};
