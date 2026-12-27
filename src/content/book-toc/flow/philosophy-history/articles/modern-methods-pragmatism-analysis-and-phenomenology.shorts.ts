// 장면 1 overview, 2 black-box, 3 case, 4 picture, 5 need, 6 names,
// 장면 7 mechanism, 8 source, 9 comparison, 10 limits
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: philosophy-history/modern-methods-pragmatism-analysis-and-phenomenology.
 * 장 그림 ph-perspective의 "가로등 고장" 칸(C1·R1, 중심 222,99)을 확대한다. 주인공은 "주장 한 줄"(C0·R0)이고
 * 둘째 줄이 지금 따질 주장이다. 가로등 민원 10건과 세 번의 개입은 본문의 설명용 가정이다.
 */
const ZOOM = {
  path: ["3권 철학사", "경험과 관점", "가로등 고장"],
  origin: { x: 222, y: 99 },
  sourceView: { x: 0, y: -37, w: 288, h: 272 },
} as const;

type Box = readonly [label: string, role: string, tone?: ShortNode["tone"]];

/** 주장 한 줄(왼쪽 위)에서 두 상자로 읽는다. link는 두 상자 사이에 관계가 있는지를 정한다. */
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
  id: "ph-mm-art",
  tag: "가로등 고장",
  question: "7일 켜지면 안전할까?",
  scenes: [
    {
      label: "민원",
      title: "고장 하나를 세 가지로 묻는다",
      subtitle: "1절 · (가정) 민원 10건",
      diagram: { ...diagram("불이 꺼진다", ["민원 10건", "밤마다 꺼짐"], ["세 물음", "개입·뜻·경험"], "chain"), zoom: ZOOM },
      takeaway: "**민원 10건**에서 **세 물음**이 나온다",
      narration: "(가정) 불이 꺼진다는 민원 10건이 들어왔다. 세 물음, 곧 개입·뜻·경험이 저마다 다른 사실을 찾는다.",
      mentions: ["불이 꺼진다", "민원 10건", "세 물음"],
    },
    {
      label: "네 층",
      title: "고치는 일과 이해하는 일",
      subtitle: "2절 · 결과·개념·경험·역사",
      diagram: diagram("고치면 끝?", ["결과·개념", "켜짐·정상"], ["경험·역사", "몸·정책"], "fork"),
      takeaway: "**결과·개념**에 **경험·역사**를 더해 본다",
      narration: "고치면 끝이냐는 주장에 결과·개념은 켜짐·정상을, 경험·역사는 몸·정책을 묻는다.",
      mentions: ["고치면 끝", "결과·개념", "경험·역사"],
    },
    {
      label: "개입",
      title: "배선을 고치니 7일 켜졌다",
      subtitle: "3절 · (가정) 세 번의 개입",
      diagram: diagram("원인은 무엇?", ["배선 수리", "7일 점등"], ["남은 기록", "그림자·기준"], "chain"),
      takeaway: "**배선 수리** 뒤에도 **남은 기록**이 있다",
      narration: "(가정) 원인은 무엇인지 시험해 배선 수리 뒤 7일 점등을 얻었다. 그래도 그림자·기준은 남은 기록으로 둔다.",
      mentions: ["원인은 무엇", "배선 수리", "남은 기록"],
    },
    {
      label: "갈래",
      title: "1870년대부터 길이 갈린다",
      subtitle: "4절 · 세 전통의 이동",
      diagram: diagram("뜻은 어디에?", ["프래그머티즘", "탐구와 행동"], ["분석·현상학", "여러 갈래"], "fork"),
      takeaway: "**프래그머티즘**과 **분석·현상학**은 저마다 갈라졌다",
      narration: "뜻은 어디에 있는가를 두고 프래그머티즘은 탐구와 행동을, 분석·현상학은 여러 갈래를 키웠다.",
      mentions: ["뜻은 어디에", "프래그머티즘", "분석·현상학"],
    },
    {
      label: "분류",
      title: "두 상자로는 거칠다",
      subtitle: "5절 · 분석 대 대륙",
      diagram: diagram("둘 중 하나?", ["두 상자", "분석 대 대륙"], ["실제 한 일", "질문과 증거"], "chain"),
      takeaway: "**두 상자**보다 **실제 한 일**을 적는다",
      narration: "둘 중 하나라는 두 상자, 분석 대 대륙보다 실제 한 일, 곧 질문과 증거를 적는다.",
      mentions: ["둘 중 하나", "두 상자", "실제 한 일"],
    },
    {
      label: "세 이름",
      title: "도구에 이름을 붙인다",
      subtitle: "6절 · 격률·분석·기술",
      diagram: diagram("정상이란?", ["격률", "결과의 차이"], ["분석·기술", "구조·모습"], "fork"),
      takeaway: "**격률**과 **분석·기술**은 보는 곳이 다르다",
      narration: "정상이란 무엇인지, 격률은 결과의 차이를, 분석·기술은 구조·모습을 본다.",
      mentions: ["정상이란", "격률", "분석·기술"],
    },
    {
      label: "순환",
      title: "경험 기록이 기준을 바꾸면",
      subtitle: "7절 · 시험·기준·경험",
      diagram: diagram("7일이면 정상?", ["새 기준", "시간·밝기"], ["경험 기록", "몸과 시야"], "chain"),
      takeaway: "**새 기준**에 **경험 기록**을 더한다",
      narration: "7일이면 정상이냐는 주장에 새 기준은 시간·밝기와 신고 가능성까지 담고, 경험 기록은 몸과 시야를 관찰한다.",
      mentions: ["7일이면 정상", "새 기준", "경험 기록"],
    },
    {
      label: "행위",
      title: "켜졌다고 다 옳지는 않다",
      subtitle: "8절 · 프래그머티즘",
      diagram: diagram("쓸모면 참?", ["켜진 결과", "중요한 증거"], ["더 볼 것", "피해·재시험", "warn"], "chain"),
      takeaway: "**켜진 결과**에 **더 볼 것**이 붙는다",
      narration: "쓸모면 참이냐는 오해에 답한다. 켜진 결과는 중요한 증거지만 더 볼 것, 곧 피해·재시험이 있다.",
      mentions: ["쓸모면 참", "켜진 결과", "더 볼 것"],
    },
    {
      label: "두 분석",
      title: "같은 ‘분석’, 다른 대상",
      subtitle: "9절 · 러셀과 후설",
      diagram: diagram("분석은 같다?", ["러셀", "명제의 구조"], ["후설", "의미의 구조"], "fork"),
      takeaway: "**러셀**과 **후설**이 밝힌 구조는 다르다",
      narration: "분석은 같다고 할 수 있을까? 러셀은 명제의 구조를, 후설은 경험이 얻는 의미의 구조를 밝혔다.",
      mentions: ["분석은 같다", "러셀", "후설"],
    },
    {
      label: "경계",
      title: "세 방법이 전부는 아니다",
      subtitle: "10절 · 보이는 범위",
      diagram: diagram("세 가지면 전부?", ["설명용 장면", "세 물음"], ["밖의 철학", "주변으로 밀림", "warn"], "fork"),
      takeaway: "**설명용 장면** 바깥의 **밖의 철학**을 남긴다",
      narration: "세 가지면 전부인가. 설명용 장면은 세 물음만 잇고, 밖의 철학에는 주변으로 밀림이 있었다.",
      mentions: ["세 가지면 전부", "설명용 장면", "밖의 철학"],
    },
  ],
};
