// 장면 1 overview, 2 black-box, 3 case, 4 picture, 5 need, 6 names,
// 장면 7 mechanism, 8 source, 9 comparison, 10 limits
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: philosophy-history/ordinary-language-use-context-and-speech-acts.
 * 장 그림 ph-critique의 "말로 하는 일" 칸(C0·R1, 중심 66,99)을 확대한다. 주인공은 "주장 한 줄"(C0·R0)이고
 * 둘째 줄이 지금 따질 주장이다. ‘내일 할게’ 상황과 약속 건수는 본문의 설명용 가정이다.
 */
const ZOOM = {
  path: ["3권 철학사", "확인과 비판", "말로 하는 일"],
  origin: { x: 66, y: 99 },
  sourceView: { x: 0, y: -37, w: 288, h: 272 },
} as const;

type Box = readonly [label: string, role: string, tone?: ShortNode["tone"]];

/** 주장 한 줄(왼쪽 위)에서 두 상자로 읽는다. link는 두 상자 사이에 순서가 있는지를 정한다. */
function diagram(claim: string, a: Box, b: Box, link: "fork" | "chain") {
  return {
    nodes: [
      { id: "claim", label: "주장 한 줄", role: claim, x: C[0], y: R[0], tone: "accent" },
      { id: "a", label: a[0], role: a[1], x: C[1], y: R[1], tone: a[2] ?? "base" },
      { id: "b", label: b[0], role: b[1], x: C[0], y: R[2], tone: b[2] ?? "accent" },
    ] satisfies ShortNode[],
    edges: link === "chain" ? [{ from: "claim", to: "a" }, { from: "a", to: "b" }] : [{ from: "claim", to: "a" }, { from: "claim", to: "b" }],
    pulses: [{ from: "claim", to: "a", kind: "request" as const }],
    highlight: ["a", "b"],
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "ph-olu-art",
  tag: "내일 할게",
  question: "그 말로 무엇을 했을까?",
  scenes: [
    {
      label: "같은 말",
      title: "‘내일 할게’ 한 마디",
      subtitle: "1절 · 상황이 가른다",
      diagram: { ...diagram("내일 할게", ["요청의 답", "약속에 가깝다"], ["남의 일정", "예측"], "fork"), zoom: ZOOM },
      takeaway: "**요청의 답**과 **남의 일정** 이야기는 다른 일이다",
      narration: "‘내일 할게’는 요청의 답이면 약속에 가깝다. 남의 일정을 내다본 말이면 예측이다. 오늘은 안 하겠다는 뜻을 강조하면 거절로도 들릴 수 있다.",
      mentions: ["내일 할게", "요청의 답", "남의 일정"],
    },
    {
      label: "네 구분",
      title: "내용과 힘은 다르다",
      subtitle: "2절 · 조건과 효과까지",
      diagram: diagram("약속일까?", ["내용과 힘", "한 일을 구분"], ["조건과 효과", "따로 확인"], "fork"),
      takeaway: "**내용과 힘**, **조건과 효과**를 나눠 본다",
      narration: "약속일까? 내용과 힘을 나눠 그 말로 한 일을 보고, 조건과 효과도 따로 확인한다.",
      mentions: ["약속일까?", "내용과 힘", "조건과 효과"],
    },
    {
      label: "세 상황",
      title: "약속은 몇 건인가",
      subtitle: "3절 · (가정) 상황",
      diagram: diagram("의무가 생겼나", ["담당자의 답", "약속 1건"], ["관리자 인용", "새 약속 0건"], "fork"),
      takeaway: "**담당자의 답**은 1건, **관리자 인용**은 0건",
      narration: "의무가 생겼나를 세 보면 담당자의 답은 약속 1건, 관리자 인용은 새 약속 0건이다. 권한 없는 계약 승인은 성립하지 않을 수 있다.",
      mentions: ["의무가 생겼나", "담당자의 답", "관리자 인용"],
    },
    {
      label: "갈래",
      title: "한 학파가 아니다",
      subtitle: "4절 · Cambridge·Oxford",
      diagram: diagram("하나의 운동?", ["Wittgenstein", "활동과 규칙"], ["Austin", "세밀한 구분"], "fork"),
      takeaway: "**Wittgenstein**과 **Austin**의 문제는 달랐다",
      narration: "하나의 운동? 그렇게 묶기 어렵다. Wittgenstein은 활동과 규칙을 봤고, Austin은 말의 세밀한 구분에서 행위 이론으로 나아갔다.",
      mentions: ["하나의 운동?", "Wittgenstein", "Austin"],
    },
    {
      label: "사전 너머",
      title: "뜻은 같고 의무는 다르다",
      subtitle: "5절 · 성공 조건",
      diagram: diagram("뜻이면 충분?", ["사전 뜻", "세 상황 공통"], ["생긴 의무", "상황마다 다름"], "chain"),
      takeaway: "**사전 뜻**만으로 **생긴 의무**를 못 가른다",
      narration: "뜻이면 충분? 사전 뜻은 세 상황 공통이지만 생긴 의무는 상황마다 다름이 드러난다.",
      mentions: ["뜻이면 충분?", "사전 뜻", "생긴 의무"],
    },
    {
      label: "이름",
      title: "한 일과 성립 조건",
      subtitle: "6절 · 용어",
      diagram: diagram("약속했다", ["발화행위", "말로 한 일"], ["적정 조건", "성립의 요건"], "chain"),
      takeaway: "**발화행위**에는 **적정 조건**이 따른다",
      narration: "약속했다고 하려면 말로 한 일인 발화행위와, 그 성립의 요건인 적정 조건을 본다. 쓰임과 문맥이 그 자료다.",
      mentions: ["약속했다", "발화행위", "적정 조건"],
    },
    {
      label: "추적",
      title: "네 줄로 확인한다",
      subtitle: "7절 · 확인 순서",
      diagram: diagram("약속이 있었다", ["1~3줄", "내용·힘·조건"], ["넷째 줄", "효과와 이행"], "chain"),
      takeaway: "**넷째 줄**의 불이행이 약속을 지우진 않는다",
      narration: "약속이 있었다는 주장은 1~3줄에서 내용·힘·조건으로 본다. 넷째 줄의 효과와 이행은 따로다. 지키지 않았다고 약속이 없었던 것은 아니다.",
      mentions: ["약속이 있었다", "1~3줄", "넷째 줄"],
    },
    {
      label: "원전",
      title: "첫 자료이지 판결은 아니다",
      subtitle: "8절 · SEP Austin",
      diagram: diagram("일상어가 옳다", ["첫 자료", "세밀한 차이"], ["최종 거부권", "아니다", "warn"], "chain"),
      takeaway: "**첫 자료**는 되지만 **최종 거부권**은 아니다",
      narration: "일상어가 옳다고 끝낼 수 없다. 세밀한 차이는 첫 자료지만 실제 쓰임이 철학의 최종 거부권은 아니다.",
      mentions: ["일상어가 옳다", "첫 자료", "최종 거부권"],
    },
    {
      label: "힘",
      title: "문장 꼴이 다 정하진 않는다",
      subtitle: "9절 · SEP 발화행위",
      diagram: diagram("문을 닫는다", ["세 가지 힘", "진술·질문·명령"], ["함께 작동", "권한·흐름 등"], "fork"),
      takeaway: "**세 가지 힘**은 여러 요소가 **함께 작동**해 정한다",
      narration: "문을 닫는다는 내용은 진술·질문·명령이라는 세 가지 힘을 가질 수 있다. 관습과 상대의 이해, 권한·흐름 등이 함께 작동한다.",
      mentions: ["문을 닫는다", "세 가지 힘", "함께 작동"],
    },
    {
      label: "권력",
      title: "믿어 주는 정도가 다르다",
      subtitle: "10절 · 말할 권리",
      diagram: diagram("위험하다", ["같은 경고", "믿음의 차이"], ["받아들임", "막힐 수 있다", "warn"], "chain"),
      takeaway: "**같은 경고**도 **받아들임**이 막힐 수 있다",
      narration: "위험하다는 같은 경고도 직급·성별·인종화·장애에 따라 믿음의 차이가 생기고, 받아들임이 막힐 수 있다.",
      mentions: ["위험하다", "같은 경고", "받아들임"],
    },
  ],
};
