import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * epistemology/knowledge-belief-and-luck의 절 머리 흐름 그림(1·5·6절). 다른 절은 기존 그림이 절 머리를 맡는다.
 * 주인공은 글 머리 그림과 같은 ‘주장 한 줄’이고, 값은 해당 절 본문의 것이다.
 */
const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });
const CLAIM = (role: string) => N("claim", "주장 한 줄", role, C[0], R[0], "accent");

/* 1절 overview */
export const KBL_OVERVIEW: ShortExplainerSpec = {
  id: "kbl-overview",
  tag: "1절 맞힌 답",
  question: "맞으면 안 것일까?",
  scenes: [
    {
      label: "본다",
      title: "시계를 보고 12시라고 생각한다",
      subtitle: "길을 나서며",
      diagram: { nodes: [CLAIM("지금 12시다"), N("hand", "시계 바늘", "12시", C[1], R[0]), N("fact", "실제 시각", "아직 안 견줌", C[1], R[1], "muted")], edges: [{ from: "hand", to: "claim" }], pulses: [{ from: "hand", to: "claim", kind: "request" }] },
      takeaway: "**시계 바늘**을 보고 주장 한 줄이 생긴다",
      narration: "길을 나서며 시계 바늘을 보고 지금 12시다라는 주장 한 줄을 받아들인다.",
      mentions: ["시계 바늘", "주장 한 줄"],
    },
    {
      label: "맞았다",
      title: "실제로도 12시였다",
      subtitle: "정답만 보면 통과",
      diagram: { nodes: [CLAIM("지금 12시다"), N("hand", "시계 바늘", "12시", C[1], R[0]), N("fact", "실제 시각", "12시", C[1], R[1], "store")], edges: [{ from: "hand", to: "claim" }, { from: "claim", to: "fact" }], pulses: [{ from: "claim", to: "fact", kind: "request" }], highlight: ["fact"] },
      takeaway: "**실제 시각**과 맞으니 정답이다",
      narration: "실제 시각도 12시였다. 적어 놓은 답만 채점한다면 흠잡을 데가 없다.",
      mentions: ["실제 시각"],
    },
    {
      label: "멈췄다",
      title: "그 시계는 어제 12시에 멈춰 있었다",
      subtitle: "경로까지 보면",
      diagram: { nodes: [CLAIM("알았을까?"), N("hand", "시계 바늘", "어제 멈춤", C[1], R[0], "warn"), N("fact", "실제 시각", "12시", C[1], R[1], "store")], edges: [{ from: "hand", to: "claim" }], pulses: [{ from: "hand", to: "claim", kind: "request" }], highlight: ["hand"] },
      takeaway: "**어제 멈춤**이면 시간을 알았다고 하기 어렵다",
      narration: "바늘이 12시를 가리킨 까닭이 어제 멈춤에 있다면, 정답을 맞혔어도 시간을 알았다고 말해 주기는 어렵다.",
      mentions: ["어제 멈춤"],
    },
  ],
};

/* 5절 need */
export const KBL_NEED: ShortExplainerSpec = {
  id: "kbl-need",
  tag: "5절 남는 행운",
  question: "근거면 충분할까?",
  scenes: [
    {
      label: "좋은 방법",
      title: "시계를 보는 것은 보통 좋은 방법이다",
      subtitle: "근거 없는 찍기보다 낫다",
      diagram: { nodes: [CLAIM("지금 4시다"), N("way", "시계 보기", "보통 좋음", C[1], R[0]), N("guess", "찍기", "근거 없음", C[1], R[1], "muted")], edges: [{ from: "way", to: "claim" }], pulses: [{ from: "way", to: "claim", kind: "request" }] },
      takeaway: "**시계 보기**는 보통 좋은 근거다",
      narration: "민아의 믿음은 시계 보기라는 보통 좋은 방법에서 나왔으니 아무렇게나 찍은 것과는 다르다.",
      mentions: ["시계 보기"],
    },
    {
      label: "이번 고장",
      title: "좋은 방법이 이번 고장은 잡지 못했다",
      subtitle: "평소와 지금은 다르다",
      diagram: { nodes: [CLAIM("지금 4시다"), N("way", "시계 보기", "보통 좋음", C[1], R[0]), N("broke", "이번 고장", "못 잡음", C[1], R[1], "warn")], edges: [{ from: "way", to: "claim" }, { from: "broke", to: "way" }], pulses: [{ from: "way", to: "claim", kind: "request" }], highlight: ["broke"] },
      takeaway: "평소 좋다는 것만으로는 **이번 고장**을 못 잡는다",
      narration: "방법이 대체로 좋다는 사실만으로는 이번 고장을 알아채지 못한다. 근거가 있는데도 우연이 남는 자리다.",
      mentions: ["이번 고장"],
    },
    {
      label: "기준",
      title: "기준은 약해도 강해도 탈이 난다",
      subtitle: "무엇을 놓치는지 견준다",
      diagram: { nodes: [CLAIM("지식일까?"), N("weak", "약한 기준", "운도 통과", C[1], R[0], "warn"), N("strong", "강한 기준", "관찰도 탈락", C[1], R[1], "warn")], edges: [{ from: "claim", to: "weak" }, { from: "claim", to: "strong" }], pulses: [{ from: "claim", to: "strong", kind: "request" }], highlight: ["weak", "strong"] },
      takeaway: "**약한 기준**과 **강한 기준**은 서로 다른 것을 놓친다",
      narration: "약한 기준은 운 좋은 추측까지 통과시키고 강한 기준은 평범한 관찰마저 떨어뜨린다. 그래서 반례와 정상 사례를 함께 견준다.",
      mentions: ["약한 기준", "강한 기준"],
    },
  ],
};

/* 6절 names */
export const KBL_NAMES: ShortExplainerSpec = {
  id: "kbl-names",
  tag: "6절 네 이름",
  question: "무엇이라 부를까?",
  scenes: [
    {
      label: "믿음과 참",
      title: "받아들인 문장과 바깥 사실을 견준다",
      subtitle: "민아의 4시 판단",
      diagram: { nodes: [CLAIM("믿음: 4시다"), N("true", "참", "실제도 4시", C[1], R[0], "store"), N("fact", "바깥 사실", "4시", C[1], R[1], "muted")], edges: [{ from: "claim", to: "true" }, { from: "fact", to: "true" }], pulses: [{ from: "claim", to: "true", kind: "request" }] },
      takeaway: "**믿음**이 사실과 맞으면 **참**이다",
      narration: "민아가 4시라고 받아들인 상태가 믿음이고, 그 문장이 실제와 맞는 것이 참이다.",
      mentions: ["믿음", "참"],
    },
    {
      label: "정당화",
      title: "믿을 만한 이유나 절차가 있는가",
      subtitle: "시계를 눈으로 확인했다",
      diagram: { nodes: [CLAIM("믿음: 4시다"), N("true", "참", "실제도 4시", C[1], R[0], "store"), N("just", "정당화", "시계를 확인", C[0], R[1], "accent")], edges: [{ from: "claim", to: "true" }, { from: "just", to: "claim" }], pulses: [{ from: "just", to: "claim", kind: "request" }], highlight: ["just"] },
      takeaway: "**정당화**는 믿을 만한 이유다",
      narration: "평소 정확한 시계를 눈으로 확인한 것이 정당화다. 다만 숨은 고장이 있으면 근거가 있어도 사실과 어긋날 수 있다.",
      mentions: ["정당화"],
    },
    {
      label: "행운",
      title: "끊긴 연결을 우연이 메운다",
      subtitle: "세 조건을 지나고도 남는 것",
      diagram: { nodes: [CLAIM("믿음: 4시다"), N("true", "참", "실제도 4시", C[1], R[0], "store"), N("just", "정당화", "시계를 확인", C[0], R[1]), N("luck", "인식적 행운", "겹친 순간", C[1], R[1], "warn")], edges: [{ from: "claim", to: "true" }, { from: "just", to: "claim" }, { from: "luck", to: "true" }], pulses: [{ from: "luck", to: "true", kind: "request" }], highlight: ["luck"] },
      takeaway: "**인식적 행운**이 결론을 참으로 만들었다",
      narration: "근거와 사실의 연결이 끊겼는데 겹친 순간이 결론을 참으로 만들었다. 이것이 인식적 행운이며, 모든 우연이 지식을 없애는 것은 아니다.",
      mentions: ["인식적 행운"],
    },
  ],
};
