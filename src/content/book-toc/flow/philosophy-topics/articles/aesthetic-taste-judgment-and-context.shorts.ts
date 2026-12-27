// 장면 1 overview, 장면 2 black-box, 장면 3 case, 장면 4 picture, 장면 5 need, 장면 6 names, 장면 7 mechanism, 장면 8 source, 장면 9 comparison, 장면 10 limits
/**
 * 글 머리 큰 그림: philosophy-topics/aesthetic-taste-judgment-and-context.
 * 3장 "취향과 가치"의 "공연의 가치" 칸(222,25)에서 확대한다. 주인공 "주장 한 줄"(C0·R0)에 지금 따질 주장을 쓴다.
 * 60·40·75명은 본문의 설명용 가정이다.
 */
import type { ShortExplainerSpec, ShortNode, ShortTone } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const N = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: ShortTone = "base"): ShortNode => ({ id, label, role, x: C[col], y: R[row], tone });
const ZOOM = { path: ["2권 주제와 전통", "취향과 가치", "공연의 가치"], origin: { x: 222, y: 25 } } as const;

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "ph-ae-head",
  tag: "공연의 가치",
  question: "좋아하면 좋은 공연일까?",
  scenes: [
    {
      label: "갈린 평가",
      title: "100명의 표는 60 대 40으로 갈렸다",
      subtitle: "1절 · 첫 감상 (가정)",
      diagram: {
        nodes: [N("claim", "주장 한 줄", "좋은 공연?", 0, 0, "accent"), N("like", "호감", "60명", 0, 1, "accent"), N("dislike", "비호감", "40명", 1, 1, "base")],
        edges: [{ from: "claim", to: "like", dashed: true, dir: "none" }],
        pulses: [{ from: "claim", to: "like", kind: "request" }],
        highlight: ["like"], zoom: ZOOM,
      },
      takeaway: "**호감** 60명은 인기를 보여 줄 뿐이다.",
      narration: "새 공연을 본 100명 가운데 호감은 60명, 비호감은 40명이라고 하자. 왜 좋거나 나쁜지는 이 표가 알려 주지 않는다.",
      mentions: ["호감", "비호감"],
    },
    {
      label: "네 요소",
      title: "좋다는 한마디 안에 네 가지가 있다",
      subtitle: "2절 · 반응에서 맥락까지",
      diagram: {
        nodes: [N("claim", "주장 한 줄", "무엇이 좋았나", 0, 0, "accent"), N("feel", "반응·특징", "지루함·속도", 0, 1, "accent"), N("ctx", "비교·맥락", "경험·장르", 1, 1, "base")],
        edges: [{ from: "claim", to: "feel", dashed: true, dir: "none" }],
        pulses: [{ from: "claim", to: "feel", kind: "request" }],
        highlight: ["feel"], zoom: ZOOM,
      },
      takeaway: "**반응·특징**에 **비교·맥락**이 함께 걸린다.",
      narration: "지루함 같은 반응은 속도 같은 작품의 특징을 향하고, 비교 경험과 장르의 역사가 주의를 바꾼다. 반응·특징과 비교·맥락을 함께 본다.",
      mentions: ["반응·특징", "비교·맥락"],
    },
    {
      label: "다시 듣기",
      title: "세 번 뒤에는 이유를 댈 수 있다",
      subtitle: "3절 · 표와 이유 (가정)",
      diagram: {
        nodes: [N("claim", "주장 한 줄", "왜 불안한가", 0, 0, "accent"), N("vote", "첫 호감", "60명", 1, 2, "muted"), N("why", "리듬 설명", "75명", 1, 1, "accent"), N("spot", "늦은 박자", "반복 2", 0, 1, "base")],
        edges: [{ from: "claim", to: "spot", dashed: true, dir: "none" }],
        pulses: [{ from: "claim", to: "spot", kind: "request" }],
        highlight: ["spot"], zoom: ZOOM,
      },
      takeaway: "**리듬 설명** 75명은 호감 수가 아니다.",
      narration: "세 번 듣고 75명이 리듬 변화를 짚는다고 가정한다. 첫 호감 60명과는 다른 것을 센 수다. 늦은 박자를 가리키면 다른 사람이 다시 듣고 반박할 수 있다.",
      mentions: ["리듬 설명", "첫 호감", "늦은 박자"],
    },
    {
      label: "세 문장",
      title: "좋아한다는 말과 좋다는 말은 다르다",
      subtitle: "4절 · 보고·분포·평가",
      diagram: {
        nodes: [N("claim", "주장 한 줄", "셋은 같은 말?", 0, 0, "accent"), N("mine", "내 반응", "나는 좋다", 0, 2, "base"), N("crowd", "다수의 표", "많이 좋다", 1, 1, "base"), N("judge", "작품 평가", "특징을 댄다", 0, 1, "accent")],
        edges: [{ from: "claim", to: "judge", dashed: true, dir: "none" }],
        pulses: [{ from: "claim", to: "judge", kind: "request" }],
        highlight: ["judge"], zoom: ZOOM,
      },
      takeaway: "**작품 평가**는 남이 확인할 특징을 댄다.",
      narration: "내 반응은 자기 보고이고 다수의 표는 집단의 분포다. 작품 평가는 주제를 분명히 변형한다는 식으로 확인할 특징을 내놓는다.",
      mentions: ["내 반응", "다수의 표", "작품 평가"],
    },
    {
      label: "두 위험",
      title: "기분만으로도 다수결만으로도 모자라다",
      subtitle: "5절 · 결정과 자원",
      diagram: {
        nodes: [N("claim", "주장 한 줄", "누가 정하나", 0, 0, "accent"), N("vote", "다수결만", "낯선 것 소멸", 0, 2, "warn"), N("exp", "권위만", "배제를 놓침", 1, 1, "warn"), N("proc", "이유 절차", "공개·점검", 0, 1, "accent")],
        edges: [{ from: "claim", to: "proc", dashed: true, dir: "none" }],
        pulses: [{ from: "claim", to: "proc", kind: "request" }],
        highlight: ["proc"], zoom: ZOOM,
      },
      takeaway: "**이유 절차**에는 권력과 이해관계도 넣는다.",
      narration: "다수결만 따르면 낯선 형식이 사라질 수 있고, 권위만 믿으면 누가 배제됐는지 놓친다. 이유 절차에는 판단자의 경험과 이해관계도 들어간다.",
      mentions: ["다수결만", "권위만", "이유 절차"],
    },
    {
      label: "세 이름",
      title: "판단과 취향과 맥락을 나눠 부른다",
      subtitle: "6절 · 이름 붙이기",
      diagram: {
        nodes: [N("claim", "주장 한 줄", "어느 말로 묻나", 0, 0, "accent"), N("j", "미적 판단", "성격 평가", 0, 1, "accent"), N("t", "훈련된 취향", "차이를 봄", 1, 1, "base"), N("x", "미적 맥락", "전통·조건", 0, 2, "base")],
        edges: [{ from: "claim", to: "j", dashed: true, dir: "none" }],
        pulses: [{ from: "claim", to: "j", kind: "request" }],
        highlight: ["j"], zoom: ZOOM,
      },
      takeaway: "**미적 판단**을 **훈련된 취향**과 **미적 맥락**이 돕는다.",
      narration: "미적 판단은 형식과 표현을 평가한다. 훈련된 취향은 미세한 차이를 보고 편견을 점검하며, 미적 맥락은 어느 특징이 왜 중요한지 알려 준다.",
      mentions: ["미적 판단", "훈련된 취향", "미적 맥락"],
    },
    {
      label: "세 번의 주의",
      title: "한 덩어리 반복이 차이로 나뉜다",
      subtitle: "7절 · 적고, 따라가고, 견주기",
      diagram: {
        nodes: [N("claim", "주장 한 줄", "반복은 같은가", 0, 0, "accent"), N("p1", "1회", "지루함 기록", 1, 2, "base"), N("p3", "2·3회", "리듬·비교", 1, 1, "accent"), N("diff", "속도·강약", "차이를 찾음", 0, 1, "store")],
        edges: [{ from: "claim", to: "diff", dashed: true, dir: "none" }],
        pulses: [{ from: "claim", to: "diff", kind: "request" }],
        highlight: ["diff"], zoom: ZOOM,
      },
      takeaway: "**속도·강약**의 차이를 들어도 좋아진다는 법은 없다.",
      narration: "1회에는 지루함을 적고 2·3회에는 리듬을 따라가며 다른 연주와 견준다. 속도·강약의 차이가 들려도 반드시 좋아지지는 않고 더 구체적인 비판이 생길 수 있다.",
      mentions: ["1회", "2·3회", "속도·강약"],
    },
    {
      label: "흄의 조건",
      title: "흄은 잘 준비된 판단자를 찾는다",
      subtitle: "8절 · 흄의 취미 기준",
      diagram: {
        nodes: [N("claim", "주장 한 줄", "누가 잘 듣나", 0, 0, "accent"), N("judge", "좋은 판단자", "감각·연습", 0, 1, "accent"), N("who", "남는 논쟁", "누가 뽑나", 1, 1, "warn")],
        edges: [{ from: "claim", to: "judge", dashed: true, dir: "none" }],
        pulses: [{ from: "claim", to: "judge", kind: "request" }],
        highlight: ["judge"], zoom: ZOOM,
      },
      takeaway: "**좋은 판단자**는 누구인가, 그것도 **남는 논쟁**이다.",
      narration: "흄은 섬세한 감각, 연습, 비교, 편견에서 벗어남, 건전한 이해를 좋은 판단자에게 요구했다. 불평등한 사회에서 누가 그 자리에 서는지는 남는 논쟁이다.",
      mentions: ["좋은 판단자", "남는 논쟁"],
    },
    {
      label: "성질의 조건",
      title: "비미적 조건만으로는 정해지지 않는다",
      subtitle: "9절 · 시블리 1959",
      diagram: {
        nodes: [N("claim", "주장 한 줄", "박자면 충분한가", 0, 0, "accent"), N("low", "색·소리", "비미적 조건", 0, 1, "base"), N("high", "긴장·우아", "미적 성질", 1, 1, "accent")],
        edges: [{ from: "claim", to: "high", dashed: true, dir: "none" }],
        pulses: [{ from: "claim", to: "high", kind: "request" }],
        highlight: ["high"], zoom: ZOOM,
      },
      takeaway: "**색·소리**를 확인해도 **긴장·우아**는 안 정해진다.",
      narration: "시블리는 긴장·우아 같은 성질이 색·소리와 이어지지만 그 조건의 확인만으로 개념의 적용이 정해지지는 않는다고 본다.",
      mentions: ["긴장·우아", "색·소리"],
    },
    {
      label: "선 긋기",
      title: "어느 쪽도 혼자서 가치를 못 정한다",
      subtitle: "10절 · 판단의 경계",
      diagram: {
        nodes: [N("claim", "주장 한 줄", "다 똑같은가", 0, 0, "accent"), N("exp", "전문가·대중", "혼자 못 정함", 0, 2, "base"), N("bad", "비판 가능", "안 보고 평가", 1, 1, "warn"), N("good", "좋은 논쟁", "특징·맥락", 0, 1, "accent")],
        edges: [{ from: "claim", to: "good", dashed: true, dir: "none" }],
        pulses: [{ from: "claim", to: "good", kind: "request" }],
        highlight: ["good"], zoom: ZOOM,
      },
      takeaway: "**좋은 논쟁**은 반응과 특징, 맥락을 함께 낸다.",
      narration: "전문가·대중 어느 쪽도 혼자서는 가치를 확정하지 못한다. 그래도 안 본 작품의 평가는 비판 가능하다. 좋은 논쟁은 반응과 특징, 비교 범위, 맥락을 함께 내놓는다.",
      mentions: ["전문가·대중", "비판 가능", "좋은 논쟁"],
    },
  ],
};
