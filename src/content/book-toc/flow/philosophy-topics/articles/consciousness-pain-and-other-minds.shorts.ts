// 장면 1 overview, 장면 2 black-box, 장면 3 case, 장면 4 picture, 장면 5 need, 장면 6 names, 장면 7 mechanism, 장면 8 source, 장면 9 comparison, 장면 10 limits
/**
 * 글 머리 큰 그림: philosophy-topics/consciousness-pain-and-other-minds.
 * 2장 "말과 경험"의 "타인의 통증" 칸(222,99)에서 확대한다. 주인공 "주장 한 줄"(C0·R0)에 지금 따질 주장을 쓴다.
 * 통증 점수·맥박·걷기 수치는 본문의 설명용 가정이다. 선은 관계를 살핀다는 표시일 뿐 결론이 아니다.
 */
import type { ShortExplainerSpec, ShortNode, ShortTone } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const N = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: ShortTone = "base"): ShortNode => ({ id, label, role, x: C[col], y: R[row], tone });
const claim = (role: string) => N("claim", "주장 한 줄", role, 0, 0, "accent");
const look = (to: string) => ({ edges: [{ from: "claim", to, dashed: true, dir: "none" as const }], pulses: [{ from: "claim", to, kind: "request" as const }] });

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "ph-pain",
  tag: "타인의 통증",
  question: "남의 통증을 어떻게 알까?",
  scenes: [
    {
      label: "첫 물음",
      title: "8점이라는 말을 들으면 아는 걸까",
      subtitle: "1절 · 호소와 검사 (가정)",
      diagram: {
        nodes: [claim("8점이면 아픈가"), N("report", "환자 보고", "8 / 10", 1, 0, "accent"), N("obs", "관찰 자료", "맥박·영상", 1, 1)],
        ...look("report"),
        highlight: ["report"],
        zoom: { path: ["2권 주제와 전통", "말과 경험", "타인의 통증"], origin: { x: 222, y: 99 }, sourceView: { x: 0, y: -37, w: 288, h: 272 } },
      },
      takeaway: "**환자 보고**와 **관찰 자료**는 다가가는 길이 다르다.",
      narration: "환자가 통증을 10점 만점에 8점이라고 말한다(가정). 의료진은 표정과 맥박, 영상 같은 것을 살핀다. 환자 보고도 관찰 자료도 혼자서는 통증의 전체를 담지 못한다.",
      mentions: ["환자 보고", "관찰 자료"],
    },
    {
      label: "네 창",
      title: "느낌·보고·행동·측정을 나눈다",
      subtitle: "2절 · 네 창",
      diagram: {
        nodes: [claim("말이 곧 느낌?"), N("report", "환자 보고", "말·점수", 1, 0), N("self", "아픈 느낌", "당사자에게", 0, 1, "accent"), N("obs", "몸의 측정", "맥박·손상", 1, 1), N("act", "행동", "피함·찡그림", 0, 2)],
        ...look("self"),
        highlight: ["self", "act"],
      },
      takeaway: "**아픈 느낌**은 **환자 보고**와도 **행동**과도 같지 않다.",
      narration: "아픈 느낌, 환자 보고, 행동, 몸의 측정은 서로 다른 창이다. 말하기 어려운 사람도 느낄 수 있고, 숨기는 사람은 평온해 보일 수 있다.",
      mentions: ["아픈 느낌", "환자 보고", "행동", "몸의 측정"],
    },
    {
      label: "진료표",
      title: "네 자료는 단위가 서로 다르다",
      subtitle: "3절 · 한 진료표 (가정)",
      diagram: {
        nodes: [claim("8점은 맥박 20?"), N("report", "환자 보고", "8 / 10", 1, 0, "accent"), N("obs", "맥박", "+20회/분", 1, 1), N("act", "걷기", "평소의 50%", 0, 2), N("image", "영상", "작은 손상", 1, 2)],
        ...look("report"),
        highlight: ["image"],
      },
      takeaway: "**8 / 10**은 **맥박**이나 손상 크기로 환산되지 않는다.",
      narration: "환자 보고 8 / 10, 맥박 분당 20회 증가, 걷기 평소의 50%, 영상의 작은 손상은 통증 판단을 지지한다. 그래도 서로 바꾸어 계산할 수는 없다.",
      mentions: ["8 / 10", "맥박", "걷기", "영상"],
    },
    {
      label: "두 접근",
      title: "바로 아는 것과 잴 수 있는 것",
      subtitle: "4절 · 권한과 한계",
      diagram: {
        nodes: [claim("누가 더 잘 아나"), N("report", "환자 보고", "8 / 10", 1, 0), N("self", "당사자", "원인 경로는 모름", 0, 1, "accent"), N("obs", "관찰자", "질감은 못 겪음", 1, 1, "accent"), N("both", "시간 변화", "둘을 함께 본다", 0, 2)],
        ...look("self"),
        highlight: ["self", "obs"],
      },
      takeaway: "**당사자**와 **관찰자**는 서로를 지우지 않는다.",
      narration: "당사자는 질감과 세기를 바로 알지만 원인 경로까지 알지는 못한다. 관찰자는 원인과 위험을 재지만 질감을 대신 겪지는 못한다.",
      mentions: ["당사자", "관찰자", "원인 경로"],
    },
    {
      label: "한쪽만",
      title: "한 가지 자료만 인정하면 생기는 구멍",
      subtitle: "5절 · 두 극단",
      diagram: {
        nodes: [claim("하나면 충분한가"), N("self", "느낌만 보면", "연구가 어렵다", 0, 1, "warn"), N("obs", "행동만 보면", "감춘 통증 놓침", 1, 1, "warn")],
        ...look("obs"),
        highlight: ["self", "obs"],
      },
      takeaway: "**행동만 보면**도 **느낌만 보면**도 빠지는 것이 있다.",
      narration: "행동만 보면 마비된 사람의 경험이나 감춘 통증을 놓칠 수 있다. 느낌만 보면 증언·치료 효과·뇌 손상 사이의 관계를 연구하기 어렵다.",
      mentions: ["행동만 보면", "느낌만 보면"],
      textOnly: ["증언"], // 보통 말로 쓴 증언. 세 방법의 상자는 9장면에만 둔다
    },
    {
      label: "세 이름",
      title: "두 접근과 추론에 이름을 붙인다",
      subtitle: "6절 · 성격·증거·추론",
      diagram: {
        nodes: [claim("무엇을 뭐라 부르나"), N("self", "현상적 성격", "욱신거림", 0, 1, "accent"), N("report", "1인칭 증거", "자기 보고", 1, 0), N("obs", "3인칭 증거", "행동·몸·뇌", 1, 1), N("infer", "다른 마음 추론", "가장 잘 설명", 0, 2, "accent")],
        ...look("self"),
        highlight: ["self", "infer"],
      },
      takeaway: "**다른 마음 추론**은 두 **증거**를 견줘 판단한다.",
      narration: "현상적 성격은 경험이 나타나는 방식이다. 1인칭 증거와 3인칭 증거를 견줘, 말과 행동을 가장 잘 설명하는 경험을 판단하는 것이 다른 마음 추론이다.",
      mentions: ["현상적 성격", "1인칭 증거", "3인칭 증거", "다른 마음 추론", "증거"],
    },
    {
      label: "모이는 길",
      title: "진통 뒤 함께 나아지면 증거가 는다",
      subtitle: "7절 · 진료 순서 (가정)",
      diagram: {
        nodes: [claim("같은 설명일까"), N("report", "환자 보고", "8 → 5", 1, 0, "accent"), N("obs", "걸음·맥박", "함께 나아짐", 1, 1, "accent"), N("cause", "다른 원인", "불안·약물", 0, 2, "warn")],
        ...look("report"),
        highlight: ["obs", "cause"],
      },
      takeaway: "**8 → 5**와 **걸음·맥박**이 같이 가면 지지가 늘어난다.",
      narration: "진통 뒤 환자 보고가 8 → 5로 내려가고 걸음·맥박도 나아지면 같은 설명의 증거가 늘어난다. 다만 불안이나 약물 같은 다른 원인도 적어 둔다.",
      mentions: ["8 → 5", "걸음·맥박", "다른 원인"],
    },
    {
      label: "두 의식",
      title: "느끼는 것과 쓸 수 있는 것",
      subtitle: "8절 · 1995년의 구분",
      diagram: {
        nodes: [claim("말 못 하면 없나"), N("self", "현상적 의식", "경험의 질감", 0, 1, "accent"), N("obs", "접근 의식", "추론·행동에 씀", 1, 1, "accent"), N("gap", "남는 설명", "왜 그 느낌인가", 1, 2, "warn")],
        ...look("self"),
        highlight: ["self", "obs"],
      },
      takeaway: "**현상적 의식**과 **접근 의식**은 다른 것을 가리킨다.",
      narration: "의식 연구는 현상적 의식과 접근 의식을 구분한다. 통증을 느끼면서도 말로 보고하지 못할 가능성이 이 구분이 필요한 사례다. 남는 설명도 있다.",
      mentions: ["현상적 의식", "접근 의식", "남는 설명"],
    },
    {
      label: "세 방법",
      title: "남의 통증에 다가가는 세 근거",
      subtitle: "9절 · 함께 쓴다",
      diagram: {
        nodes: [claim("남도 아플까"), N("report", "증언", "당사자의 말", 1, 0), N("self", "유추", "내 경험에서", 0, 1, "accent"), N("obs", "최선의 설명", "경쟁 설명 비교", 1, 1)],
        ...look("self"),
        highlight: ["report", "self", "obs"],
      },
      takeaway: "**유추**·**최선의 설명**·**증언**은 빈틈을 메운다.",
      narration: "유추만 쓰면 나와 다른 표현을 놓치고, 최선의 설명만 따지면 당사자의 말을 낮게 볼 수 있으며, 증언만으로는 원인과 위험을 찾기 어렵다.",
      mentions: ["유추", "최선의 설명", "증언"],
    },
    {
      label: "선 긋기",
      title: "함께 변한다고 다 설명된 건 아니다",
      subtitle: "10절 · 남는 물음",
      diagram: {
        nodes: [claim("뇌 신호=통증?"), N("obs", "뇌 상관관계", "함께 변한다", 1, 1, "store"), N("self", "완전한 설명", "아직 남음", 0, 1, "warn"), N("care", "돌봄 대응", "말·행동 존중", 0, 2, "accent")],
        ...look("obs"),
        highlight: ["self", "care"],
      },
      takeaway: "**완전한 설명**이 남아도 **돌봄 대응**은 미루지 않는다.",
      narration: "뇌 상관관계는 진단에 중요하지만 완전한 설명은 아니다. 설명이 남았다고 증언을 의심할 수는 없고, 놓칠 비용이 크면 돌봄 대응을 해야 한다.",
      mentions: ["뇌 상관관계", "완전한 설명", "돌봄 대응"],
      textOnly: ["증언"], // 보통 말로 쓴 증언. 세 방법의 상자는 9장면에만 둔다
    },
  ],
};
