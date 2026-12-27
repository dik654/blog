// 장면 1 overview, 장면 2 black-box, 장면 3 case, 장면 4 picture, 장면 5 need, 장면 6 names, 장면 7 mechanism, 장면 8 source, 장면 9 comparison, 장면 10 limits
/**
 * 글 머리 큰 그림: mind-and-language/behavior-meaning-and-machine-understanding.
 * 3장 "설명과 이해"의 "뜻의 이해" 칸(222,99)에서 확대한다. 주인공 "주장 한 줄"(C0·R0)에 지금 따질 주장을 쓴다.
 * 점수와 문항 수는 본문의 설명용 가정이다.
 */
import type { ShortExplainerSpec, ShortNode, ShortTone } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const N = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: ShortTone = "base"): ShortNode => ({ id, label, role, x: C[col], y: R[row], tone });
const ZOOM = { path: ["1권 기초", "설명과 이해", "뜻의 이해"], origin: { x: 222, y: 99 } } as const;

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "ph-mu-head",
  tag: "뜻의 이해",
  question: "90점이면 이해한 걸까?",
  scenes: [
    {
      label: "첫 물음",
      title: "90점이면 중국어를 아는 걸까",
      subtitle: "1절 · 대화와 이해",
      diagram: {
        nodes: [N("claim", "주장 한 줄", "90점=이해?", 0, 0, "accent"), N("score", "중국어 90점", "100문항 중", 1, 0, "accent"), N("who", "방 안 사람", "뜻을 모른다", 0, 1, "muted")],
        edges: [{ from: "claim", to: "score", dashed: true, dir: "none" }],
        pulses: [{ from: "claim", to: "score", kind: "request" }],
        highlight: ["score"], zoom: ZOOM,
      },
      takeaway: "**중국어 90점**과 뜻의 이해는 따로 묻는다.",
      narration: "중국어를 모르는 사람도 규칙표를 따라 100문항 중 90개에 알맞게 답할 수 있다고 하자. 밖에서 보이는 것은 중국어 90점이다. 그런데 방 안 사람은 뜻을 모른다. 누가 무엇을 이해했는지가 첫 물음이다.",
      mentions: ["중국어 90점", "방 안 사람"],
    },
    {
      label: "다섯 자리",
      title: "시험은 상자 바깥의 문자열부터 본다",
      subtitle: "2절 · 입력에서 환경까지",
      diagram: {
        nodes: [N("claim", "주장 한 줄", "시험이 다 볼까", 0, 0, "accent"), N("score", "중국어 90점", "겉의 결과", 1, 0, "base"), N("io", "입력·출력", "시험이 잰다", 0, 1, "accent"), N("inner", "내부 상태", "안 보일 수도", 1, 1, "warn")],
        edges: [{ from: "claim", to: "io", dashed: true, dir: "none" }],
        pulses: [{ from: "claim", to: "io", kind: "request" }],
        highlight: ["io"], zoom: ZOOM,
      },
      takeaway: "**입력·출력**은 재도 **내부 상태**는 남을 수 있다.",
      narration: "시험은 입력·출력의 관계를 잘 잰다. 처리와 내부 상태, 곧 표현이 무엇을 가리키는지는 시험 설계에 따라 보이지 않을 수 있다.",
      mentions: ["입력·출력", "내부 상태"],
    },
    {
      label: "규칙표",
      title: "모양만 맞춰도 90개를 맞힌다",
      subtitle: "3절 · 80 + 20 (가정)",
      diagram: {
        nodes: [N("claim", "주장 한 줄", "전체도 모를까", 0, 0, "accent"), N("score", "중국어 90점", "78+12=90", 1, 0, "base"), N("old", "익숙한 80", "78개 정답", 0, 1, "accent"), N("new", "새 조합 20", "12개 정답", 1, 1, "accent")],
        edges: [{ from: "claim", to: "old", dashed: true, dir: "none" }],
        pulses: [{ from: "claim", to: "old", kind: "request" }],
        highlight: ["old"], zoom: ZOOM,
      },
      takeaway: "**익숙한 80**과 **새 조합 20**을 합쳐 90점이다.",
      narration: "익숙한 80 가운데 78개, 새 조합 20 가운데 12개를 맞힌다. 작업자가 뜻을 모른다고 해서 시스템 전체도 모른다는 결론은 따로 논증해야 한다.",
      mentions: ["익숙한 80", "새 조합 20"],
    },
    {
      label: "겉과 속",
      title: "점수는 증거지만 원인은 가리지 못한다",
      subtitle: "4절 · 겉의 성공과 속의 일",
      diagram: {
        nodes: [N("claim", "주장 한 줄", "무엇이 만든 점수", 0, 0, "accent"), N("score", "중국어 90점", "강한 증거", 1, 0, "store"), N("cause", "성공의 원인", "더 검사", 1, 1, "warn")],
        edges: [{ from: "claim", to: "cause", dashed: true, dir: "none" }],
        pulses: [{ from: "claim", to: "cause", kind: "request" }],
        highlight: ["cause"], zoom: ZOOM,
      },
      takeaway: "90점만으로는 **성공의 원인**이 갈리지 않는다.",
      narration: "중국어 90점은 정해진 조건에서 답을 잘 고른다는 강한 증거다. 외운 답, 일반화, 세계에 대한 표현, 의식적 이해 가운데 성공의 원인이 무엇인지는 더 검사해야 한다.",
      mentions: ["중국어 90점", "성공의 원인"],
    },
    {
      label: "두 물음",
      title: "제품을 고르는 일과 마음을 묻는 일",
      subtitle: "5절 · 판정과 설명의 범위",
      diagram: {
        nodes: [N("claim", "주장 한 줄", "무엇을 정하나", 0, 0, "accent"), N("product", "제품 판단", "오류율·안전", 0, 1, "accent"), N("mind", "마음 이론", "뜻과 경험", 1, 1, "base")],
        edges: [{ from: "claim", to: "product", dashed: true, dir: "none" }],
        pulses: [{ from: "claim", to: "product", kind: "request" }],
        highlight: ["product"], zoom: ZOOM,
      },
      takeaway: "**제품 판단**은 **마음 이론**의 답 없이도 한다.",
      narration: "제품 판단은 오류율과 안전성처럼 관찰되는 성능으로 할 수 있다. 마음 이론은 기호가 왜 세계를 뜻하는지, 경험이 계산과 어떤 관계인지를 묻는다.",
      mentions: ["제품 판단", "마음 이론"],
    },
    {
      label: "네 이름",
      title: "섞어 쓰던 네 말을 나눈다",
      subtitle: "6절 · 행동·구문·의미·의도성",
      diagram: {
        nodes: [N("claim", "주장 한 줄", "이해란 어느 말", 0, 0, "accent"), N("act", "행동·구문", "반응과 모양", 0, 1, "accent"), N("sense", "의미·의도성", "무엇에 관함", 1, 1, "base")],
        edges: [{ from: "claim", to: "act", dashed: true, dir: "none" }],
        pulses: [{ from: "claim", to: "act", kind: "request" }],
        highlight: ["act"], zoom: ZOOM,
      },
      takeaway: "**행동·구문**과 **의미·의도성**은 묻는 것이 다르다.",
      narration: "행동 기준은 드러난 반응을 보고 구문은 기호의 모양을 바꾼다. 의미는 대상·쓰임과의 관계이고 의도성은 믿음이 무언가를 향하는 성질이다. 행동·구문과 의미·의도성을 나눠 둔다.",
      mentions: ["행동·구문", "의미·의도성"],
    },
    {
      label: "세 시스템",
      title: "같은 90점도 능력의 모양이 다르다",
      subtitle: "7절 · 질문을 바꿔 시험",
      diagram: {
        nodes: [N("claim", "주장 한 줄", "같은 점수면 같나", 0, 0, "accent"), N("score", "중국어 90점", "셋 다 같다", 1, 0, "store"), N("room", "규칙실·학습", "새 12개 맞힘", 0, 1, "accent"), N("human", "사람 쪽", "설명·수정", 1, 1, "base")],
        edges: [{ from: "claim", to: "room", dashed: true, dir: "none" }],
        pulses: [{ from: "claim", to: "room", kind: "request" }],
        highlight: ["room"], zoom: ZOOM,
      },
      takeaway: "**규칙실·학습**과 **사람 쪽**은 추가 시험에서 갈린다.",
      narration: "중국어 90점이 같아도 가리키기와 자기 수정까지 시험하면 모양이 갈린다. 사람 쪽은 설명하고 규칙을 고친다. 규칙실·학습 시스템은 새 질문 20개 중 12개를 맞히지만 이유는 서로 다를 수 있다.",
      mentions: ["중국어 90점", "규칙실·학습", "사람 쪽"],
    },
    {
      label: "모방 게임",
      title: "튜링은 질문을 게임으로 바꾼다",
      subtitle: "8절 · 1950년 논문",
      diagram: {
        nodes: [N("claim", "주장 한 줄", "기계가 생각해?", 0, 0, "accent"), N("game", "모방 게임", "문자 대화", 0, 1, "accent"), N("judge", "판정자", "사람·기계 구별", 1, 1, "base")],
        edges: [{ from: "claim", to: "game", dashed: true, dir: "none" }],
        pulses: [{ from: "claim", to: "game", kind: "request" }],
        highlight: ["game"], zoom: ZOOM,
      },
      takeaway: "**모방 게임**은 시험할 수 있는 기준을 준다.",
      narration: "튜링은 생각을 곧장 정의하기보다 문자 대화를 하는 판정자가 사람과 기계를 구별하는 모방 게임을 제안한다. 통과가 모든 이해와 의식의 증명은 아니다.",
      mentions: ["모방 게임", "판정자"],
    },
    {
      label: "중국어 방",
      title: "설은 규칙 실행만으로 모자란다고 본다",
      subtitle: "9절 · 논증과 반론",
      diagram: {
        nodes: [N("claim", "주장 한 줄", "규칙이면 뜻?", 0, 0, "accent"), N("worker", "방 안 작업자", "구문만 실행", 0, 1, "accent"), N("system", "전체 이해", "대표 반론", 1, 1, "base")],
        edges: [{ from: "claim", to: "worker", dashed: true, dir: "none" }],
        pulses: [{ from: "claim", to: "worker", kind: "request" }],
        highlight: ["worker"], zoom: ZOOM,
      },
      takeaway: "**방 안 작업자**만 볼까, **전체 이해**를 볼까?",
      narration: "설은 구문 규칙을 실행하는 것만으로 의미 이해가 충분히 생기지 않는다고 주장한다. 대표 반론은 방 안 작업자 하나가 아니라 합친 전체 이해를 말한다.",
      mentions: ["방 안 작업자", "전체 이해"],
    },
    {
      label: "선 긋기",
      title: "증거마다 닿는 주장이 다르다",
      subtitle: "10절 · 남은 전제",
      diagram: {
        nodes: [N("claim", "주장 한 줄", "90점이면 의식?", 0, 0, "accent"), N("task", "과제 능력", "정답률이 닿음", 0, 1, "store"), N("aware", "의식 주장", "전제가 더 필요", 1, 1, "warn")],
        edges: [{ from: "claim", to: "aware", dashed: true, dir: "none" }],
        pulses: [{ from: "claim", to: "aware", kind: "request" }],
        highlight: ["aware"], zoom: ZOOM,
      },
      takeaway: "**과제 능력**에서 **의식 주장**까지는 전제가 더 든다.",
      narration: "정답률은 과제 능력을 말해 준다. 의식을 직접 잰 값은 아니어서 의식 주장에는 추가 가정이 필요하다. 거꾸로 통계적 구현이라는 설명만으로 이해가 없다고 끝낼 수도 없다.",
      mentions: ["과제 능력", "의식 주장"],
    },
  ],
};
