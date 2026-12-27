import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 절 머리 그림(overview·black-box·picture·need·names·source·comparison·limits). 주인공은 큰 그림과 같은 "주장 한 줄"이다.
 * 100가구의 수치는 본문의 가정 사례이고, 로크·밀의 내용은 본문이 옮긴 범위를 넘지 않는다.
 * case와 mechanism 절은 기존 HouseholdVoteViz·FiveChecksViz가 머리에 있다.
 */
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, x: number, y: number, tone: Tone = "base"): ShortNode => ({ id, label, role, x, y, tone });
const CL = (role: string) => N("claim", "주장 한 줄", role, C[0], R[0], "accent");
const ask = (from: string, to: string) => ({ from, to, kind: "request" as const });

export const TOP_SPEC: ShortExplainerSpec = {
  id: "ph-consent-top",
  tag: "출발 물음",
  question: "조용해지면 옳은가?",
  scenes: [
    {
      label: "효과",
      title: "소음이 줄 수 있다는 근거",
      subtitle: "상가 야간 영업 (가정)",
      diagram: {
        nodes: [CL("금지는 옳다"), N("good", "좋은 결과", "소음 감소", C[1], R[0], "accent"), N("noise", "야간 영업", "상가 소음", C[0], R[1], "accent")],
        edges: [{ from: "claim", to: "good" }, { from: "claim", to: "noise" }],
        pulses: [ask("claim", "good")],
        highlight: ["good", "noise"],
      },
      takeaway: "**좋은 결과**는 규칙을 지지하는 이유 하나다",
      narration: "아파트 상가의 야간 영업을 제한하면 소음이 줄 수 있다. 이 좋은 결과가 금지를 지지하는 첫 이유다.",
      mentions: ["좋은 결과", "야간 영업"],
    },
    {
      label: "세 물음",
      title: "효과만으로는 답이 닫히지 않는다",
      subtitle: "누가·누구에게·어떻게",
      diagram: {
        nodes: [CL("금지는 옳다"), N("good", "좋은 결과", "소음 감소", C[1], R[0]), N("noise", "야간 영업", "상가 소음", C[0], R[1]), N("who", "결정한 사람", "누가 정했나", C[0], R[2], "accent"), N("burden", "지는 부담", "반대한 사람", C[1], R[2], "accent")],
        edges: [{ from: "claim", to: "good" }, { from: "claim", to: "noise" }, { from: "noise", to: "who" }, { from: "noise", to: "burden" }],
        pulses: [ask("noise", "who")],
        highlight: ["who", "burden"],
      },
      takeaway: "**결정한 사람**과 **지는 부담**도 함께 묻는다",
      narration: "좋은 결과만으로는 부족하다. 결정한 사람이 누구인지, 반대한 사람이 지는 부담이 무엇인지 함께 묻는다.",
      mentions: ["좋은 결과", "결정한 사람", "지는 부담"],
    },
    {
      label: "다툴 길",
      title: "부담을 다시 따질 수 있는가?",
      subtitle: "세 번째 물음",
      diagram: {
        nodes: [CL("금지는 옳다"), N("good", "좋은 결과", "소음 감소", C[1], R[0]), N("noise", "야간 영업", "상가 소음", C[0], R[1]), N("who", "결정한 사람", "누가 정했나", C[0], R[2]), N("burden", "지는 부담", "반대한 사람", C[1], R[2]), N("way", "다툴 길", "이의 제기", C[1], R[3], "accent")],
        edges: [{ from: "claim", to: "good" }, { from: "claim", to: "noise" }, { from: "noise", to: "who" }, { from: "noise", to: "burden" }, { from: "burden", to: "way" }],
        pulses: [ask("burden", "way")],
        highlight: ["way"],
      },
      takeaway: "**지는 부담**을 다툴 **다툴 길**이 있어야 한다",
      narration: "마지막으로 지는 부담을 다시 따질 다툴 길이 있는지 본다. 이 세 물음이 정당성 검사의 출발이다.",
      mentions: ["지는 부담", "다툴 길"],
    },
  ],
};

export const FOUR_SPEC: ShortExplainerSpec = {
  id: "ph-consent-four",
  tag: "네 자리",
  question: "표결이 끝이면 충분한가?",
  scenes: [
    {
      label: "결정",
      title: "제안을 알고 모두 참여해야 한다",
      subtitle: "첫 자리",
      diagram: {
        nodes: [CL("10시 금지 안"), N("decide", "결정", "알고 투표했나", C[0], R[1], "accent")],
        edges: [{ from: "claim", to: "decide" }],
        pulses: [ask("claim", "decide")],
        highlight: ["decide"],
      },
      takeaway: "표가 많아도 **결정** 절차의 흠은 남는다",
      narration: "제안 내용을 미리 알 수 없었거나 특정 가구만 투표하지 못했다면, 결정의 찬성표가 많아도 흠이 남는다.",
      mentions: ["결정"],
    },
    {
      label: "적용",
      title: "같은 규칙이 가게마다 같은 이유로?",
      subtitle: "둘째 자리",
      diagram: {
        nodes: [CL("10시 금지 안"), N("decide", "결정", "알고 투표했나", C[0], R[1]), N("apply", "적용", "약국·술집", C[0], R[2], "accent")],
        edges: [{ from: "claim", to: "decide" }, { from: "decide", to: "apply" }],
        pulses: [ask("decide", "apply")],
        highlight: ["apply"],
      },
      takeaway: "**적용** 방식이 실제 자유의 범위를 바꾼다",
      narration: "적용에서는 같은 규칙이 편의점, 약국, 술집에 같은 이유로 필요한지와 위반을 누가 어떤 증거로 다루는지를 본다.",
      mentions: ["적용", "약국", "술집"],
    },
    {
      label: "고치기",
      title: "이의를 받아 다시 고치는 자리",
      subtitle: "셋째·넷째 자리",
      diagram: {
        nodes: [CL("10시 금지 안"), N("decide", "결정", "알고 투표했나", C[0], R[1]), N("apply", "적용", "약국·술집", C[0], R[2]), N("appeal", "이의 제기", "오류·부담", C[1], R[2], "accent"), N("edit", "수정", "규칙·적용", C[1], R[3], "accent")],
        edges: [{ from: "claim", to: "decide" }, { from: "decide", to: "apply" }, { from: "apply", to: "appeal" }, { from: "appeal", to: "edit" }],
        pulses: [ask("apply", "appeal")],
        highlight: ["appeal", "edit"],
      },
      takeaway: "**이의 제기**가 확인되면 **수정**으로 이어진다",
      narration: "잘못이나 차별, 과도한 부담은 이의 제기로 다시 심사하고, 확인되면 수정으로 이어져야 한다.",
      mentions: ["이의 제기", "수정"],
    },
  ],
};

export const TWO_SPEC: ShortExplainerSpec = {
  id: "ph-consent-two",
  tag: "표와 권리",
  question: "표 수로 권리를 없앨까?",
  scenes: [
    {
      label: "다수결",
      title: "한 가지 결정을 내리는 방법",
      subtitle: "의견이 다른 100가구",
      diagram: {
        nodes: [CL("많은 표가 옳다"), N("vote", "다수결", "60 대 40", C[0], R[1], "accent")],
        edges: [{ from: "claim", to: "vote" }],
        pulses: [ask("claim", "vote")],
        highlight: ["vote"],
      },
      takeaway: "**다수결**은 결정을 내리는 방법이다",
      narration: "의견이 갈린 100가구는 다수결로 한 가지를 정한다. 표결 결과는 60 대 40이다.",
      mentions: ["다수결", "60 대 40"],
    },
    {
      label: "뒤집힘",
      title: "오늘의 60이 다음에는 40이 된다",
      subtitle: "권리가 표에 달리면",
      diagram: {
        nodes: [CL("많은 표가 옳다"), N("vote", "다수결", "60 대 40", C[0], R[1]), N("turn", "다른 사안", "보호 못 받음", C[1], R[1], "warn")],
        edges: [{ from: "claim", to: "vote" }, { from: "vote", to: "turn" }],
        pulses: [ask("vote", "turn")],
        highlight: ["turn"],
      },
      takeaway: "**다른 사안**에서는 지금의 다수도 소수가 된다",
      narration: "어떤 권리든 표 수에 따라 없앨 수 있다면, 다른 사안에서는 지금의 60가구도 보호받지 못하는 40가구가 된다.",
      mentions: ["다른 사안"],
    },
    {
      label: "함께",
      title: "표결과 권리를 함께 정한다",
      subtitle: "자유도 비용을 진다",
      diagram: {
        nodes: [CL("많은 표가 옳다"), N("vote", "다수결", "60 대 40", C[0], R[1]), N("turn", "다른 사안", "보호 못 받음", C[1], R[1]), N("power", "결정 권한", "공동 비용", C[0], R[2], "accent"), N("line", "넘지 않을 선", "개인 자유", C[1], R[2], "accent")],
        edges: [{ from: "claim", to: "vote" }, { from: "vote", to: "turn" }, { from: "vote", to: "power" }, { from: "turn", to: "line" }],
        pulses: [ask("turn", "line")],
        highlight: ["power", "line"],
      },
      takeaway: "**결정 권한**과 **넘지 않을 선**을 함께 둔다",
      narration: "개인 자유만 말하며 공동 비용을 남에게 넘길 수도 없다. 결정 권한과 넘지 않을 선을 함께 정해야 한다.",
      mentions: ["결정 권한", "넘지 않을 선"],
    },
  ],
};

export const STAY_SPEC: ShortExplainerSpec = {
  id: "ph-consent-stay",
  tag: "진 사람",
  question: "표에서 지면 끝인가?",
  scenes: [
    {
      label: "만장일치",
      title: "모두의 찬성을 기다릴 수 없다",
      subtitle: "그래서 다수결과 대표",
      diagram: {
        nodes: [CL("진 쪽은 따른다"), N("all", "만장일치", "못 정할 수", C[0], R[1], "warn"), N("vote", "다수결·대표", "결정을 낸다", C[1], R[1], "accent")],
        edges: [{ from: "claim", to: "all" }, { from: "all", to: "vote" }],
        pulses: [ask("all", "vote")],
        highlight: ["all", "vote"],
      },
      takeaway: "**만장일치**를 기다리지 않고 **다수결·대표**를 둔다",
      narration: "만장일치를 기다리면 소음 규칙을 못 정할 수 있다. 그래서 다수결·대표가 필요하다.",
      mentions: ["만장일치", "다수결·대표"],
    },
    {
      label: "다시",
      title: "진 쪽이 이유를 계속 묻는다",
      subtitle: "다음 선거·소송·재심",
      diagram: {
        nodes: [CL("진 쪽은 따른다"), N("all", "만장일치", "못 정할 수", C[0], R[1]), N("vote", "다수결·대표", "결정을 낸다", C[1], R[1]), N("lose", "진 40가구", "이유를 요구", C[1], R[2], "accent"), N("again", "다시 다툼", "선거·재심", C[0], R[2], "accent")],
        edges: [{ from: "claim", to: "all" }, { from: "all", to: "vote" }, { from: "vote", to: "lose" }, { from: "lose", to: "again" }],
        pulses: [ask("lose", "again")],
        highlight: ["lose", "again"],
      },
      takeaway: "**진 40가구**에게 **다시 다툼**의 길이 남는다",
      narration: "진 40가구가 이유를 요구하고 다음 선거나 재심에서 다시 다툼을 걸 수 있어야 강제와 복종만 남지 않는다.",
      mentions: ["진 40가구", "다시 다툼"],
    },
    {
      label: "제도",
      title: "만족이 아니라 다툴 수 있는 상태",
      subtitle: "정당한 제도의 조건",
      diagram: {
        nodes: [CL("내 규칙인가"), N("lose", "진 40가구", "구성원", C[1], R[1]), N("cond", "제도의 조건", "권한·이유·적용", C[0], R[1], "accent"), N("fix", "수정 통로", "고칠 수 있다", C[1], R[2], "accent")],
        edges: [{ from: "claim", to: "cond" }, { from: "cond", to: "lose" }, { from: "lose", to: "fix" }],
        pulses: [ask("lose", "fix")],
        highlight: ["cond", "fix"],
      },
      takeaway: "**수정 통로**가 있어야 진 사람도 규칙을 다툰다",
      narration: "제도의 조건은 결정 권한의 출처, 공개된 이유, 공평한 적용, 기본 권리다. 수정 통로까지 갖추면 진 40가구도 규칙을 다툴 수 있다.",
      mentions: ["제도의 조건", "수정 통로", "진 40가구"],
    },
  ],
};

export const NAME_SPEC: ShortExplainerSpec = {
  id: "ph-consent-name",
  tag: "네 이름",
  question: "무엇을 어떻게 부를까?",
  scenes: [
    {
      label: "동의",
      title: "권한은 어디에서 오는가",
      subtitle: "통치받는 사람의 동의",
      diagram: {
        nodes: [CL("금지는 정당"), N("con", "동의", "수락·참여", C[0], R[1], "accent")],
        edges: [{ from: "claim", to: "con" }],
        pulses: [ask("claim", "con")],
        highlight: ["con"],
      },
      takeaway: "**동의**는 권한의 출처를 설명하는 이름이다",
      narration: "동의는 권력이 구성원의 수락이나 참여에서 권한을 얻는다는 생각이다. 거주만으로 모든 조치에 동의했다고 보지는 않는다.",
      mentions: ["동의"],
    },
    {
      label: "정당성",
      title: "기관에게 집행할 권리가 있는가",
      subtitle: "효과와 다른 물음",
      diagram: {
        nodes: [CL("금지는 정당"), N("con", "동의", "수락·참여", C[0], R[1]), N("leg", "정당성", "만들고 집행", C[1], R[1], "accent")],
        edges: [{ from: "claim", to: "con" }, { from: "con", to: "leg" }],
        pulses: [ask("con", "leg")],
        highlight: ["leg"],
      },
      takeaway: "**정당성**은 효과가 좋다는 말과 다르다",
      narration: "정치적 정당성은 어떤 기관이 공동 규칙을 만들고 집행할 권리가 있는 상태다. 정책이 효과적이라는 말과는 다르다.",
      mentions: ["정당성"],
    },
    {
      label: "자유·해악",
      title: "간섭을 어디서 멈출까?",
      subtitle: "선택의 범위와 피해",
      diagram: {
        nodes: [CL("금지는 정당"), N("con", "동의", "수락·참여", C[0], R[1]), N("leg", "정당성", "만들고 집행", C[1], R[1]), N("free", "자유", "부당 간섭 없음", C[0], R[2], "accent"), N("harm", "해악 원칙", "타인 피해", C[1], R[2], "accent")],
        edges: [{ from: "claim", to: "con" }, { from: "con", to: "leg" }, { from: "con", to: "free" }, { from: "leg", to: "harm" }],
        pulses: [ask("leg", "harm")],
        highlight: ["free", "harm"],
      },
      takeaway: "**자유**와 **해악 원칙**은 간섭의 한계를 본다",
      narration: "자유는 자의적 지배나 부당한 간섭 없이 고르는 범위이고, 해악 원칙은 타인 피해를 막는 일이 강제의 핵심 근거라는 기준이다.",
      mentions: ["자유", "해악 원칙", "타인 피해"],
    },
  ],
};

export const LOCKE_SPEC: ShortExplainerSpec = {
  id: "ph-consent-locke",
  tag: "로크",
  question: "동의한 뒤엔 무엇이든?",
  scenes: [
    {
      label: "만들기",
      title: "자유롭고 평등한 사람이 공동체를",
      subtitle: "『통치론』 둘째 논고",
      diagram: {
        nodes: [CL("동의하면 끝"), N("free", "자유·평등", "처음의 상태", C[0], R[1]), N("join", "공동체", "다수가 움직임", C[1], R[1], "accent")],
        edges: [{ from: "claim", to: "free" }, { from: "free", to: "join" }],
        pulses: [ask("free", "join")],
        highlight: ["free", "join"],
      },
      takeaway: "**공동체**를 만든 뒤에는 다수가 움직인다",
      narration: "로크는 자유·평등한 상태의 사람들이 공동체를 만들고, 다수가 그 공동체를 움직인다고 설명한다.",
      mentions: ["자유·평등", "공동체"],
    },
    {
      label: "범위",
      title: "입법 권력에는 울타리가 있다",
      subtitle: "알려진 법과 재판",
      diagram: {
        nodes: [CL("동의하면 끝"), N("free", "자유·평등", "처음의 상태", C[0], R[1]), N("join", "공동체", "다수가 움직임", C[1], R[1]), N("law", "알려진 법", "공정한 재판", C[0], R[2], "accent"), N("good", "공공선", "넘지 못한다", C[1], R[2], "accent")],
        edges: [{ from: "claim", to: "free" }, { from: "free", to: "join" }, { from: "join", to: "good" }, { from: "law", to: "good" }],
        pulses: [ask("join", "good")],
        highlight: ["law", "good"],
      },
      takeaway: "**알려진 법**으로 **공공선**의 범위 안에서 다스린다",
      narration: "입법 권력은 알려진 법과 공정한 재판으로 생명·자유·재산을 지키는 공공선의 범위를 넘을 수 없다.",
      mentions: ["알려진 법", "공공선"],
    },
    {
      label: "대입",
      title: "60가구의 원함이 백지 위임인가?",
      subtitle: "100가구에 옮기면",
      diagram: {
        nodes: [CL("60이 원하면"), N("blank", "백지 위임", "아니다", C[0], R[1], "warn"), N("bind", "묶는 조건", "목적·권한·법", C[1], R[1], "accent")],
        edges: [{ from: "claim", to: "blank" }, { from: "claim", to: "bind" }],
        pulses: [ask("claim", "bind")],
        highlight: ["blank", "bind"],
      },
      takeaway: "**백지 위임**이 아니라 **묶는 조건**이 따라온다",
      narration: "처음의 동의는 60가구가 원하면 무엇이든 한다는 백지 위임이 아니다. 목적과 권한, 공개된 법, 재산·자유 보호가 묶는 조건이다.",
      mentions: ["백지 위임", "묶는 조건"],
    },
  ],
};

export const MILL_SPEC: ShortExplainerSpec = {
  id: "ph-consent-mill",
  tag: "밀",
  question: "싫으면 막아도 되나?",
  scenes: [
    {
      label: "근거",
      title: "강제의 중심 근거는 타인 피해",
      subtitle: "『자유론』",
      diagram: {
        nodes: [CL("영업을 막자"), N("harm", "타인 피해", "막는 일이 중심", C[0], R[1], "accent")],
        edges: [{ from: "claim", to: "harm" }],
        pulses: [ask("claim", "harm")],
        highlight: ["harm"],
      },
      takeaway: "밀은 **타인 피해** 막기를 중심 근거로 둔다",
      narration: "밀은 본인의 삶이 마음에 들지 않는다는 이유보다 타인 피해를 막는 일을 강제의 중심 근거로 둔다.",
      mentions: ["타인 피해"],
    },
    {
      label: "구분",
      title: "싫다는 말과 잠 못 잔다는 말",
      subtitle: "두 가지 이유 (가정)",
      diagram: {
        nodes: [CL("영업을 막자"), N("dis", "보기 싫다", "생활 방식", C[0], R[1]), N("harm", "잠을 못 잔다", "측정한 소음", C[1], R[1], "accent")],
        edges: [{ from: "claim", to: "dis" }, { from: "claim", to: "harm" }],
        pulses: [ask("claim", "harm")],
        highlight: ["dis", "harm"],
      },
      takeaway: "**보기 싫다**와 **잠을 못 잔다**는 다른 이유다",
      narration: "보기 싫다는 생활 방식에 대한 감정이고, 잠을 못 잔다는 측정 가능한 소음에서 오는 피해다.",
      mentions: ["보기 싫다", "잠을 못 잔다", "소음"],
    },
    {
      label: "남는 일",
      title: "해악 원칙도 자동 판정기는 아니다",
      subtitle: "간접 피해·위험",
      diagram: {
        nodes: [CL("영업을 막자"), N("dis", "보기 싫다", "생활 방식", C[0], R[1]), N("harm", "잠을 못 잔다", "측정한 소음", C[1], R[1]), N("risk", "간접·위험", "어디까지 셀까", C[1], R[2], "warn"), N("need", "15가구 필요", "함께 견준다", C[0], R[2], "accent")],
        edges: [{ from: "claim", to: "dis" }, { from: "claim", to: "harm" }, { from: "harm", to: "risk" }, { from: "need", to: "risk", dir: "both" }],
        pulses: [ask("harm", "risk")],
        highlight: ["risk", "need"],
      },
      takeaway: "**간접·위험**과 **15가구 필요**는 더 판단해야 한다",
      narration: "간접·위험을 어디까지 셀지는 더 판단해야 하고, 15가구 필요도 타인의 수면권과 함께 견줘야 한다.",
      mentions: ["간접·위험", "15가구 필요"],
    },
  ],
};

export const TACIT_SPEC: ShortExplainerSpec = {
  id: "ph-consent-tacit",
  tag: "남는 문제",
  question: "투표만 하면 충분할까?",
  scenes: [
    {
      label: "서명",
      title: "태어날 때 계약서를 쓰지 않는다",
      subtitle: "실제 동의의 빈틈",
      diagram: {
        nodes: [CL("살면 동의"), N("sign", "실제 계약서", "서명한 적 없음", C[0], R[1], "warn"), N("move", "이사할 자유", "비용·국적·가족", C[1], R[1], "accent")],
        edges: [{ from: "claim", to: "sign" }, { from: "claim", to: "move" }],
        pulses: [ask("claim", "move")],
        highlight: ["sign", "move"],
      },
      takeaway: "**이사할 자유**만으로는 동의가 채워지지 않을 수 있다",
      narration: "현대 국가는 실제 계약서에 서명한 사람들만으로 생기지 않는다. 이사할 자유도 비용·국적·가족 때문에 충분한 동의가 아닐 수 있다.",
      mentions: ["실제 계약서", "이사할 자유"],
    },
    {
      label: "넓히기",
      title: "묵시적 동의가 어디까지 닿나",
      subtitle: "로크 §119",
      diagram: {
        nodes: [CL("살면 동의"), N("own", "소유·누림", "묵시적 동의", C[0], R[1], "accent"), N("visit", "큰길 통행", "지나가도 포함", C[1], R[1], "warn")],
        edges: [{ from: "claim", to: "own" }, { from: "own", to: "visit" }],
        pulses: [ask("own", "visit")],
        highlight: ["own", "visit"],
      },
      takeaway: "**큰길 통행**까지 동의면 제한이 사라진다는 비판",
      narration: "로크는 그 정부 영토의 소유·누림이면 묵시적 동의라 답하고, 일주일 묵는 숙소와 큰길 통행까지 넣는다.",
      mentions: ["소유·누림", "큰길 통행", "묵시적 동의"],
    },
    {
      label: "자원",
      title: "한 표여도 참여는 같지 않다",
      subtitle: "돈과 시간",
      diagram: {
        nodes: [CL("한 표면 공평"), N("gap", "접근 능력", "변호사·자료", C[0], R[1], "warn"), N("check", "반복 확인", "권리·심사", C[1], R[1], "accent")],
        edges: [{ from: "claim", to: "gap" }, { from: "gap", to: "check" }],
        pulses: [ask("gap", "check")],
        highlight: ["gap", "check"],
      },
      takeaway: "**접근 능력**이 달라 **반복 확인**이 필요하다",
      narration: "변호사, 언론, 자료에 닿는 접근 능력은 저마다 다르다. 그래서 선거 밖의 기본권, 독립 심사, 이의 절차로 반복 확인한다.",
      mentions: ["접근 능력", "반복 확인"],
    },
  ],
};
