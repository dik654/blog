// 장면 1 overview, 2 black-box, 3 case, 4 picture, 5 need,
// 장면 6 names, 7 mechanism, 8 source, 9 comparison, 10 limits
import type { ShortEdge, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: 5장 "자유와 해석"의 셋째 글(장 흐름의 "맥락 읽기" 칸).
 * 주인공은 첫 칸의 ‘주장 한 줄’이고 분홍 원이 절 순서대로 움직인다. 팀 대화방과 메시지 수는 본문의 가정 사례다.
 */
const ZOOM = { path: ["3권 철학사", "자유와 해석", "맥락 읽기"], origin: { x: 66, y: 99 } } as const;
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: Tone = "base"): ShortNode => ({ id, label, role, x: C[col], y: R[row], tone });
const CLAIM = (role: string) => N("claim", "주장 한 줄", role, 0, 0, "accent");
/** 칸을 놓은 순서대로 잇고, to로 들어가는 선에서 분홍 원이 움직인다. */
const D = (to: string, nodes: ShortNode[]): ShortExplainerSpec["scenes"][number]["diagram"] => {
  const edges: ShortEdge[] = nodes.slice(1).map((node, i) => ({ from: nodes[i].id, to: node.id }));
  const moving = edges.find((edge) => edge.to === to)!;
  return { nodes, edges, pulses: [{ from: moving.from, to: moving.to, kind: "request" }], highlight: [to], zoom: ZOOM };
};

const PREV = (role: string, tone: Tone = "base") => N("prev", "앞 메시지", role, 1, 0, tone);
const TALK = (role: string, tone: Tone = "base") => N("talk", "대화 전체", role, 1, 1, tone);
const GUESS = (role: string, tone: Tone = "base") => N("guess", "선이해", role, 0, 1, tone);
const AUTH = (label: string, role: string, tone: Tone = "base") => N("auth", label, role, 0, 2, tone);
const HIST = (label: string, role: string, tone: Tone = "base") => N("hist", label, role, 1, 2, tone);
const TEST = (role: string, tone: Tone = "base") => N("test", "근거 시험", role, 1, 3, tone);
const FUSE = (role: string, tone: Tone = "base") => N("fuse", "지평 융합", role, 0, 3, tone);

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "ph-hermen",
  tag: "5장 맥락 읽기",
  question: "‘그대로’는 무슨 뜻?",
  scenes: [
    { label: "세 단어", title: "앞말에 따라 뜻이 갈린다", subtitle: "1절 · 팀 대화방 (가정)",
      diagram: D("prev", [CLAIM("회의 그대로"), PREV("취소? 자료?", "accent"), TALK("아직 안 봄", "muted")]),
      takeaway: "**앞 메시지**를 모르면 뜻이 정해지지 않는다",
      narration: "주장 한 줄은 ‘내일 회의 그대로’다. 앞 메시지가 취소를 물었는지, 자료만 바꾸자고 했는지에 따라 읽는 뜻이 달라진다.",
      mentions: ["주장 한 줄", "앞 메시지"] },
    { label: "열기", title: "대화와 독자의 예상까지 본다", subtitle: "2절 · 네 가지 확인",
      diagram: D("guess", [CLAIM("회의 그대로"), PREV("취소? 자료?"), TALK("앞뒤 6개"), GUESS("미리 짐작", "accent")]),
      takeaway: "뜻을 찾을 때 **대화 전체**와 **선이해**가 함께 움직인다",
      narration: "대화 전체를 확인하는 동안 독자의 선이해도 끼어든다. 새 단서를 만나면 첫 예상을 고치고 다시 읽는다.",
      mentions: ["대화 전체", "선이해"] },
    { label: "두 번", title: "여섯 메시지를 보고 고쳐 읽는다", subtitle: "3절 · 가정한 기록",
      diagram: D("auth", [CLAIM("시간은 유지"), PREV("취소? 자료?", "muted"), TALK("자료4 외 2"), GUESS("모두 유지"), AUTH("확정 조건", "권한·말버릇", "accent")]),
      takeaway: "**시간은 유지**하되 자료와 참석자는 바뀔 수 있다",
      narration: "6개 가운데 자료 수정이 4개, 참석자와 시간이 1개씩이다. 시간은 유지로 읽되, 확정 조건은 따로 있어서 권한·말버릇도 확인해야 한다.",
      mentions: ["시간은 유지", "확정 조건", "권한·말버릇"] },
    { label: "역사", title: "저자 복원에서 역사적 대화로", subtitle: "4절 · 여러 해석학자",
      diagram: D("hist", [CLAIM("이해란?"), PREV("취소? 자료?", "muted"), TALK("자료4 외 2"), GUESS("모두 유지"), AUTH("확정 조건", "권한·말버릇"), HIST("해석학", "저자→대화", "accent")]),
      takeaway: "**해석학**의 대상과 조건이 달라진 논쟁이다",
      narration: "해석학은 슐라이어마허의 저자 이해에서 가다머의 대화까지 저자→대화로 물음이 넓어졌다. 한 방법이 다른 방법을 이긴 순서는 아니다.",
      mentions: ["해석학", "저자→대화"] },
    { label: "시험", title: "선이해는 근거 앞에서 시험한다", subtitle: "5절 · 아무 해석은 아니다",
      diagram: D("test", [CLAIM("시간은 유지"), PREV("취소? 자료?", "muted"), TALK("자료4 외 2"), GUESS("숨기지 않기"), AUTH("확정 조건", "권한·말버릇"), HIST("해석학", "저자→대화"), TEST("반례에 답", "accent")]),
      takeaway: "해석이 여럿이어도 **근거 시험**의 차이는 남는다",
      narration: "선이해를 인정해도 근거 시험은 남는다. 문법과 문헌 전체를 더 잘 설명하고 반례에 답하는 해석이 있다.",
      mentions: ["선이해", "근거 시험"] },
    { label: "이름", title: "순환·선이해·지평 융합", subtitle: "6절 · 세 이름",
      diagram: D("fuse", [CLAIM("시간은 유지"), PREV("취소? 자료?", "muted"), TALK("부분↔전체"), GUESS("읽기 전"), AUTH("확정 조건", "권한·말버릇"), HIST("해석학", "저자→대화"), TEST("반례에 답"), FUSE("새 문맥", "accent")]),
      takeaway: "**지평 융합**은 새 문맥을 만드는 대화다",
      narration: "부분↔전체의 왕복이 순환, 읽기 전의 기대가 선이해, 서로 다른 물음이 새 문맥을 만드는 것이 지평 융합이다.",
      mentions: ["부분↔전체", "선이해", "지평 융합"] },
    { label: "절차", title: "고친 해석을 묻고 규칙으로", subtitle: "7절 · 읽기 절차",
      diagram: D("auth", [CLAIM("자료는 변경?"), PREV("취소? 자료?", "muted"), TALK("6개와 달력"), GUESS("모두 유지"), AUTH("확인 질문", "결정권자", "accent"), HIST("해석학", "저자→대화", "muted"), TEST("반례에 답"), FUSE("새 문맥")]),
      takeaway: "추측에 멈추지 않고 **확인 질문**을 보낸다",
      narration: "메시지 6개와 달력에서 맞지 않는 단서를 찾고 결정권자에게 확인 질문을 보낸다. 답을 받으면 다시 읽고 쓰는 규칙을 만든다.",
      mentions: ["확인 질문", "결정권자"] },
    { label: "근거", title: "학술 개관이 말하는 범위", subtitle: "8절 · Stanford 개관",
      diagram: D("hist", [CLAIM("해석이란?"), PREV("취소? 자료?", "muted"), TALK("6개와 달력", "muted"), GUESS("모두 유지", "muted"), AUTH("분야 규칙", "법·역사 등", "store"), HIST("SEP 개관", "자기 해석", "accent"), TEST("분야 증거"), FUSE("새 문맥")]),
      takeaway: "**SEP 개관**은 자기 해석의 철학까지 다룬다",
      narration: "SEP 개관은 텍스트 해석 원리에서 자기 해석의 철학으로 전개됐다고 설명한다. 분야 규칙은 따로 필요하다.",
      mentions: ["SEP 개관", "자기 해석", "분야 규칙"] },
    { label: "양쪽", title: "융합해도 권력 차이는 남는다", subtitle: "9절 · 누구의 지평인가",
      diagram: D("fuse", [CLAIM("누구 기준?"), PREV("권력 차이", "warn"), TALK("6개와 달력", "muted"), GUESS("독자도 변화"), AUTH("분야 규칙", "법·역사 등", "muted"), HIST("SEP 개관", "자기 해석", "muted"), TEST("분야 증거", "muted"), FUSE("양쪽 변화", "accent")]),
      takeaway: "**양쪽 변화**가 있어도 누구 기준인지 묻는다",
      narration: "지평 융합에서는 익숙한 쪽과 낯선 쪽에 양쪽 변화가 생긴다. 그래도 발언과 번역의 권력 차이는 사라지지 않으니 누구 기준? 하고 묻는다.",
      mentions: ["양쪽 변화", "누구 기준?", "권력 차이"] },
    { label: "침묵", title: "남지 않은 목소리를 찾는다", subtitle: "10절 · 해석학의 한계",
      diagram: D("test", [CLAIM("모두 동의?"), PREV("권력 차이", "muted"), TALK("남은 문헌"), GUESS("독자도 변화", "muted"), AUTH("침묵", "동의 아님", "warn"), HIST("기록 조건", "생산·보존", "accent"), TEST("사실은 대조", "accent"), FUSE("양쪽 변화", "muted")]),
      takeaway: "**침묵**을 동의로 읽지 않는다",
      narration: "남은 문헌 밖의 침묵은 동의가 아니다. 기록 조건을 조사하고, 날짜와 수량 같은 사실은 대조해 의미 논쟁과 구분한다.",
      mentions: ["남은 문헌", "침묵", "기록 조건", "사실은 대조"] },
  ],
};
