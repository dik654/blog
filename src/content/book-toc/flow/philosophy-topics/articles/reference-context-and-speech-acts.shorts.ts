// 장면 1 overview, 2 black-box, 3 case, 4 picture, 5 need, 6 names, 7 mechanism, 8 source, 9 comparison, 10 limits
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: philosophy-topics/reference-context-and-speech-acts(2권 1부 2장 2.1절).
 * 장 층(chapter:ph-language)의 "말의 효력" 칸(222,25)을 확대한 그림이다. 앞뒤 칸에는 "갚겠다는 한마디 → 약속이 되는 조건"이 오간다.
 * 장 그림의 "말 한마디"(왼쪽 위, accent)를 유지하고, 둘째 줄에는 절마다 살펴볼 말을 적는다.
 * 100명의 60:40은 글의 가정이다. 8번 장면의 분석은 러셀의 기술 이론을 글이 요약한 것이다.
 */
const ZOOM = { path: ["2권 주제와 전통", "말과 경험", "말의 효력"], origin: { x: 222, y: 25 } } as const;
type Cell = [label: string, role: string, tone?: ShortNode["tone"]];

/** 말 한마디에서 시작해 오른쪽 → 아래 → 왼쪽으로 한 칸씩 따라가는 배치. */
function path(utterance: string, a: Cell, b: Cell, c?: Cell) {
  const node = (id: string, [label, role, tone]: Cell, x: number, y: number): ShortNode => ({ id, label, role, x, y, tone: tone ?? "base" });
  const nodes = [node("req", ["말 한마디", utterance, "accent"], C[0], R[0]), node("a", a, C[1], R[0]), node("b", b, C[1], R[1])];
  if (c) nodes.push(node("c", c, C[0], R[1]));
  return {
    nodes,
    edges: [{ from: "req", to: "a" }, { from: "a", to: "b" }, ...(c ? [{ from: "b", to: "c" }] : [])],
    pulses: [{ from: c ? "b" : "a", to: c ? "c" : "b", kind: "request" as const }],
    zoom: ZOOM,
    highlight: c ? ["b", "c"] : ["a", "b"],
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "ph-reference",
  tag: "말의 효력",
  question: "한마디는 무엇을 할까?",
  scenes: [
    {
      label: "한 문장",
      title: "‘은행 앞’은 어디를 가리키나",
      subtitle: "1절 · 앞 대화에 따라",
      diagram: path("은행 앞 6시", ["대출 이야기", "금융기관"], ["단풍 이야기", "은행나무"]),
      takeaway: "**대출 이야기**냐 **단풍 이야기**냐에 따라 갈 곳이 다르다",
      narration: "친구가 ‘은행 앞에서 여섯 시에 만나’라고 보냈다. 같은 말 한마디도 대출 이야기 뒤에는 금융기관을, 단풍 이야기 뒤에는 은행나무를 떠올리게 한다.",
      mentions: ["말 한마디", "대출 이야기", "단풍 이야기"],
    },
    {
      label: "네 층",
      title: "낱말, 맥락, 대상, 하는 일",
      subtitle: "2절 · 층마다 어긋난다",
      diagram: path("은행 앞 6시", ["익힌 쓰임", "후보 내놓기"], ["맥락 단서", "후보 좁히기"], ["가리킴과 일", "대상·행위"]),
      takeaway: "**익힌 쓰임**이 낸 후보를 **맥락 단서**가 좁힌다",
      narration: "낱말에는 익힌 쓰임이 있고 맥락 단서가 그 후보를 좁힌다. 그다음에야 가리킴과 일, 곧 어느 대상이며 무슨 행위인지가 정해진다.",
      mentions: ["익힌 쓰임", "맥락 단서", "가리킴과 일"],
    },
    {
      label: "두 사례",
      title: "100명의 해석과 10만원 약속",
      subtitle: "3절 · (가정) 설명용 수치",
      diagram: path("10만원 갚겠다", ["맥락 없음", "60 : 40"], ["진지한 말", "약속과 기대"], ["무대 대사", "조건이 다름", "warn"]),
      takeaway: "**맥락 없음**의 60:40과 약속의 성립은 다른 물음이다",
      narration: "맥락 없음 조건에서 100명은 60 대 40으로 갈렸다고 가정한다. 갚겠다는 진지한 말은 약속을 만들지만 무대 대사는 조건이 다르다.",
      mentions: ["맥락 없음", "진지한 말", "무대 대사"],
    },
    {
      label: "내용과 행위",
      title: "담긴 내용과 말로 한 일",
      subtitle: "4절 · 같은 내용, 다른 일",
      diagram: path("10만원 갚는다", ["전달 내용", "내일의 지급"], ["발화의 힘", "예상? 약속?"], ["창문 질문", "실은 부탁"]),
      takeaway: "**전달 내용**이 같아도 **발화의 힘**은 다를 수 있다",
      narration: "내일의 지급이라는 전달 내용은 예상으로도 약속으로도 말할 수 있어 발화의 힘이 갈린다. 거꾸로 창문 질문은 부탁이 되기도 한다.",
      mentions: ["전달 내용", "발화의 힘", "창문 질문"],
    },
    {
      label: "필요",
      title: "문장 밖의 자료가 필요하다",
      subtitle: "5절 · 뜻과 제도",
      diagram: path("영업일에 갚음", ["어느 달력?", "지역과 관습"], ["말한 자리", "누가 누구에게"], ["제도 상태", "선고·임명"]),
      takeaway: "**말한 자리**를 알아야 **제도 상태**의 변화를 따진다",
      narration: "영업일은 어느 달력인지 문장만으로 알 수 없다. 누가 누구에게 말했는지, 곧 말한 자리에 따라 선고나 임명은 제도 상태를 바꾼다.",
      mentions: ["영업일", "말한 자리", "제도 상태"],
    },
    {
      label: "이름",
      title: "세 기능에 붙는 이름",
      subtitle: "6절 · 용어 정리",
      diagram: path("비가 온다", ["지시와 기술", "대상 좁히기"], ["맥락 의미", "때·곳·대화"], ["발화수반력", "보고·경고"]),
      takeaway: "**지시와 기술**, **맥락 의미**, **발화수반력**을 가른다",
      narration: "대상을 가리키고 좁히는 지시와 기술, 상황이 보태는 맥락 의미, 말로 일을 하는 발화수반력이다. 비가 온다는 말은 보고도 경고도 된다.",
      mentions: ["지시와 기술", "맥락 의미", "발화수반력", "비가 온다"],
    },
    {
      label: "경로",
      title: "단서가 한 지점을 남긴다",
      subtitle: "7절 · 해석과 의무",
      diagram: path("지점 A에서 6시", ["지도·통장", "금융기관 남김"], ["링크 충돌", "확인 질문", "warn"], ["상환 약속", "평가할 이유"]),
      takeaway: "**링크 충돌**이면 묻고, **상환 약속**은 평가할 이유를 만든다",
      narration: "지도·통장 단서는 금융기관을 남긴다. 링크가 다른 지점을 가리키는 링크 충돌에는 확인 질문이 필요하고, 상환 약속은 뒤의 행동을 평가할 이유를 만든다.",
      mentions: ["지도·통장", "링크 충돌", "상환 약속"],
    },
    {
      label: "러셀",
      title: "가리킬 왕이 없는 문장",
      subtitle: "8절 · 러셀의 기술 이론",
      diagram: path("프랑스 왕은…", ["기술구", "현재 프랑스 왕"], ["문장 전체", "존재·유일성"], ["왕이 없으면", "거짓을 설명"]),
      takeaway: "**기술구**를 이름이 아니라 **문장 전체**의 조건으로 푼다",
      narration: "러셀은 현재 프랑스 왕 같은 기술구를 낯선 이름처럼 보지 않았다. 문장 전체를 존재와 유일성 조건으로 풀면 왕이 없으면 왜 거짓인지 설명된다.",
      mentions: ["기술구", "문장 전체", "왕이 없으면"],
    },
    {
      label: "성공 조건",
      title: "약속이 실패하는 두 가지 길",
      subtitle: "9절 · 오스틴의 구분",
      diagram: path("10만원 갚겠다", ["불발", "성립 안 함", "warn"], ["남용", "진지성 위반", "warn"], ["지켰는가", "뒤에 묻기"]),
      takeaway: "**불발**은 성립하지 않고 **남용**은 성립하되 어긋난다",
      narration: "오스틴은 권한 없는 선언 같은 불발과 지킬 뜻 없는 약속 같은 남용을 갈랐다. 지켰는가는 그 뒤에 따로 묻는다.",
      mentions: ["불발", "남용", "지켰는가"],
    },
    {
      label: "한계",
      title: "속마음도 사전도 혼자서는 모자란다",
      subtitle: "10절 · 함께 필요한 것",
      diagram: path("은행에서 보자", ["나만 아는 뜻", "알 근거 없음", "warn"], ["사전의 두 뜻", "장소 미정", "warn"], ["함께 필요", "쓰임·관계"]),
      takeaway: "**나만 아는 뜻**도 **사전의 두 뜻**도 장소를 못 정한다",
      narration: "나만 아는 뜻은 듣는 이가 알 근거가 없고, 사전의 두 뜻만으로는 어느 곳인지 정해지지 않는다. 함께 필요한 것은 공동 쓰임, 문장 구조, 공개 맥락과 관계다.",
      mentions: ["나만 아는 뜻", "사전의 두 뜻", "함께 필요"],
    },
  ],
};
