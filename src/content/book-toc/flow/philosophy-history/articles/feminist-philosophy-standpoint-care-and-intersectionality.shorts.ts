// 장면 1 overview, 장면 2 black-box, 장면 3 case, 장면 4 picture, 장면 5 need, 장면 6 names, 장면 7 mechanism, 장면 8 source, 장면 9 comparison, 장면 10 limits
/**
 * 글 머리 큰 그림: philosophy-history/feminist-philosophy-standpoint-care-and-intersectionality.
 * 장 "경험과 관점"의 "승진과 돌봄" 칸(222,25)에서 확대한다. 주인공 "주장 한 줄"(C0·R0)에 지금 따질 주장을 쓴다.
 * 승진 숫자는 본문의 설명용 가정이다. 선은 따져 본다는 표시일 뿐 결론이 아니다.
 */
import type { ShortExplainerSpec, ShortNode, ShortTone } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const N = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: ShortTone = "base"): ShortNode => ({ id, label, role, x: C[col], y: R[row], tone });
const claim = (role: string) => N("claim", "주장 한 줄", role, 0, 0, "accent");
const ledger = (role: string) => N("ledger", "승진 100명", role, 1, 0, "store");
const look = (to: string) => ({ edges: [{ from: "claim", to, dashed: true, dir: "none" as const }], pulses: [{ from: "claim", to, kind: "request" as const }] });

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "ph-feminism",
  tag: "승진과 돌봄",
  question: "누구의 경험이 빠졌나?",
  scenes: [
    {
      label: "두 수",
      title: "승진율 둘로는 알 수 없다",
      subtitle: "1절 · (가정) 심사 100명",
      diagram: {
        nodes: [claim("두 수면 충분?"), ledger("심사 대상"), N("a", "여성 20%", "40명 중 8명", 0, 1, "accent"), N("b", "남성 30%", "60명 중 18명", 1, 1)],
        ...look("a"),
        highlight: ["a", "b"],
        zoom: { path: ["3권 철학사", "경험과 관점", "승진과 돌봄"], origin: { x: 222, y: 25 }, sourceView: { x: 0, y: -37, w: 288, h: 272 } },
      },
      takeaway: "**여성 20%**와 **남성 30%** 뒤의 경험은 안 보인다.",
      narration: "심사 대상 100명에서 여성 20%, 남성 30%가 승진했다(가정). 두 수만 보고 충분하다고 할 수 있을까?",
      mentions: ["심사 대상", "여성 20%", "남성 30%"],
    },
    {
      label: "네 조건",
      title: "결과 뒤의 경로를 본다",
      subtitle: "2절 · 규칙·위치·노동·권력",
      diagram: {
        nodes: [claim("무엇이 만드나"), ledger("결과의 뒤"), N("a", "돌봄 노동", "성과표 밖", 0, 1, "accent"), N("b", "규칙", "평가·결정권", 1, 1), N("c", "사회적 위치", "위험·정보", 0, 2), N("d", "교차 권력", "단순 합 아님", 1, 2, "accent")],
        ...look("a"),
        highlight: ["a", "b"],
      },
      takeaway: "**돌봄 노동**과 **교차 권력**까지 연다.",
      narration: "규칙과 사회적 위치에 더해 성과표 밖의 돌봄 노동과 여러 분류가 만나는 교차 권력을 살핀다.",
      mentions: ["규칙", "사회적 위치", "돌봄 노동", "교차 권력"],
    },
    {
      label: "평균 아래",
      title: "10%포인트는 신호일 뿐",
      subtitle: "3절 · (가정) 다시 나누기",
      diagram: {
        nodes: [claim("10%p=원인?"), ledger("다시 나누기"), N("a", "심사 전 이탈", "후보 되기 전", 0, 1, "accent"), N("b", "부서 배치", "어디로 갔나", 1, 1), N("c", "안의 평가", "같은 부서", 0, 2), N("d", "정성 기록", "함께 본다", 1, 2)],
        ...look("a"),
        highlight: ["a", "b", "c"],
      },
      takeaway: "**부서 배치**·**안의 평가**·**심사 전 이탈**을 가른다.",
      narration: "차이가 부서 배치, 안의 평가, 심사 전 이탈 가운데 어디서 생겼는지 단계별로 본다. 표본이 너무 작아지지 않게 정성 기록도 읽는다.",
      mentions: ["부서 배치", "안의 평가", "심사 전 이탈", "정성 기록"],
    },
    {
      label: "넓어짐",
      title: "물음은 한 줄로 늘지 않았다",
      subtitle: "4절 · 서로 다른 조건",
      diagram: {
        nodes: [claim("한 번의 물결?"), ledger("여러 갈래"), N("a", "흑인·유색인", "분리를 비판", 0, 1, "accent"), N("b", "권리 비판", "참정권", 1, 1), N("c", "보부아르", "사회적 형성", 0, 2), N("d", "해방 운동", "몸·노동·가족", 1, 2)],
        ...look("a"),
        highlight: ["a"],
      },
      takeaway: "**흑인·유색인** 여성은 분리 분석을 비판해 왔다.",
      narration: "권리 비판, 보부아르, 해방 운동은 다른 조건에서 나왔고 흑인·유색인 여성의 사상과 활동은 인종과 성별을 떼는 분석을 비판했다.",
      mentions: ["권리 비판", "보부아르", "해방 운동", "흑인·유색인"],
    },
    {
      label: "검증",
      title: "당사자라고 다 맞지는 않다",
      subtitle: "5절 · 관점과 책임",
      diagram: {
        nodes: [claim("당사자면 참?"), ledger("검토 절차"), N("a", "공개 비판", "자료로 검토", 0, 1, "accent"), N("b", "당사자 경험", "먼저 알아챔", 1, 1), N("c", "자동 진리", "아니다", 0, 2)],
        ...look("a"),
        highlight: ["a", "b"],
      },
      takeaway: "**당사자 경험**은 출발점이고 **공개 비판**이 뒤따른다.",
      narration: "당사자 경험은 사각지대를 먼저 잡아낼 수 있지만 자동 진리는 아니므로 공개 비판과 자료로 검토한다.",
      mentions: ["당사자 경험", "자동 진리", "공개 비판"],
    },
    {
      label: "세 이름",
      title: "세 가지를 나눠 묻는다",
      subtitle: "6절 · 분석 도구",
      diagram: {
        nodes: [claim("무엇을 묻나"), ledger("세 도구"), N("a", "입장 인식론", "누가 아는가", 0, 1, "accent"), N("b", "돌봄 윤리", "무엇이 유지", 1, 1), N("c", "교차성", "어떻게 겹치나", 0, 2)],
        ...look("a"),
        highlight: ["a", "b", "c"],
      },
      takeaway: "**입장 인식론**·**돌봄 윤리**·**교차성**을 가른다.",
      narration: "입장 인식론은 누가 아는지를, 돌봄 윤리는 무엇이 삶을 유지하는지를, 교차성은 권력이 어떻게 겹치는지를 묻는다.",
      mentions: ["입장 인식론", "돌봄 윤리", "교차성"],
    },
    {
      label: "다시 쓰기",
      title: "장부에 빠진 것을 넣는다",
      subtitle: "7절 · 조사 설계",
      diagram: {
        nodes: [claim("무엇이 빠졌나"), ledger("조사 설계"), N("a", "결정 권한", "기준·이의", 0, 1, "accent"), N("b", "후보 전 흐름", "채용·휴가", 1, 1), N("c", "교차 집단", "결과·면담", 0, 2), N("d", "안 보인 노동", "누가 맡았나", 1, 2)],
        ...look("a"),
        highlight: ["a", "b", "c", "d"],
      },
      takeaway: "**결정 권한**까지 고친 뒤 결과를 다시 잰다.",
      narration: "후보 전 흐름과 교차 집단, 안 보인 노동을 확인하고 기준을 정한 결정 권한을 본다. 구조를 바꾼 뒤 다시 측정한다.",
      mentions: ["후보 전 흐름", "교차 집단", "안 보인 노동", "결정 권한"],
    },
    {
      label: "개관",
      title: "여성을 더하는 데서 안 멈춘다",
      subtitle: "8절 · Stanford 개관",
      diagram: {
        nodes: [claim("더하면 끝?"), ledger("SEP 개관"), N("a", "기존 분야", "전제를 검사", 0, 1, "accent"), N("b", "고유 주제", "함께 다룸", 1, 1), N("c", "내부 이견", "한 교리 아님", 0, 2)],
        ...look("a"),
        highlight: ["a", "b", "c"],
      },
      takeaway: "**기존 분야**의 전제까지 검사한다.",
      narration: "SEP 개관은 기존 분야에 대한 개입과 고유 주제를 함께 다루며 페미니즘 안에는 내부 이견이 있다.",
      mentions: ["SEP 개관", "기존 분야", "고유 주제", "내부 이견"],
    },
    {
      label: "단일 축",
      title: "두 비교 밖에 남는 사람",
      subtitle: "9절 · 법의 문제",
      diagram: {
        nodes: [claim("한 축이면 됐나"), ledger("법의 비교"), N("a", "흑인 여성", "둘 다 안 맞음", 0, 1, "warn"), N("b", "인종 주장", "흑인 남성 비교", 1, 1), N("c", "성차별 주장", "백인 여성 비교", 0, 2), N("d", "남는 논쟁", "범위·연결", 1, 2)],
        ...look("a"),
        highlight: ["a", "d"],
      },
      takeaway: "**흑인 여성**의 차별이 두 비교 밖에서 사라졌다.",
      narration: "인종 주장과 성차별 주장을 따로 비교하면 흑인 여성의 고유한 차별이 빠진다. 이 분석의 범위에는 남는 논쟁이 있다.",
      mentions: ["인종 주장", "성차별 주장", "흑인 여성", "남는 논쟁"],
    },
    {
      label: "경계",
      title: "만능 틀로 만들지 않는다",
      subtitle: "10절 · 지역과 자료",
      diagram: {
        nodes: [claim("어디까지 말해?"), ledger("자료의 경계"), N("a", "서구 연표", "참정권·대학", 0, 1), N("b", "다른 운동", "뒤로 밀릴 위험", 1, 1, "warn"), N("c", "100명 사례", "입구일 뿐", 0, 2), N("d", "실제 판정", "표본·서술", 1, 2)],
        ...look("b"),
        highlight: ["b", "d"],
      },
      takeaway: "**100명 사례**만으로 **실제 판정**을 하지 않는다.",
      narration: "서구 연표가 다른 운동을 밀어낼 수 있다. 100명 사례는 입구이며 실제 판정에는 표본과 서술, 업무 기록, 이의 절차가 필요하다.",
      mentions: ["서구 연표", "다른 운동", "100명 사례", "실제 판정"],
    },
  ],
};
