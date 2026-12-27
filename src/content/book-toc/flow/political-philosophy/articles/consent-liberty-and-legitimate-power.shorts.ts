// 장면 1 overview, 2 black-box, 3 case, 4 picture, 5 need, 6 names, 7 mechanism, 8 source, 9 comparison, 10 limits
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: political-philosophy/consent-liberty-and-legitimate-power.
 * 장 흐름 "선택과 권력"의 "강제의 한계" 칸(222,99)을 확대한 그림이다.
 * 주인공은 장 그림과 같은 "주장 한 줄"(왼쪽 위)이고, 둘째 줄에는 100가구 사례에서 지금 따질 주장을 적는다.
 * 100가구의 수치는 본문이 세운 가정 사례이며, 로크·밀 장면은 본문이 옮긴 범위만 담는다.
 */
const ZOOM = {
  path: ["1권 기초", "선택과 권력", "강제의 한계"],
  origin: { x: 222, y: 99 },
  sourceView: { x: 0, y: -37, w: 288, h: 272 },
} as const;
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, x: number, y: number, tone: Tone = "base"): ShortNode => ({ id, label, role, x, y, tone });
const CL = (role: string) => N("claim", "주장 한 줄", role, C[0], R[0], "accent");
const ask = (to: string) => ({ from: "claim", to, kind: "request" as const });
const link = (to: string) => ({ from: "claim", to });

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "ph-consent",
  tag: "강제의 한계",
  question: "다수가 원하면 강제해도 될까?",
  scenes: [
    {
      label: "유익함",
      title: "좋은 규칙이면 강제해도 될까?",
      subtitle: "1절 · 야간 영업 제한 (가정)",
      diagram: {
        nodes: [CL("영업 금지는 옳다"), N("good", "좋은 결과", "소음 감소", C[1], R[0]), N("force", "강제할 자격", "따로 묻는다", C[1], R[1], "accent")],
        edges: [link("good"), link("force")],
        pulses: [ask("force")],
        highlight: ["good", "force"],
        zoom: ZOOM,
      },
      takeaway: "**좋은 결과**가 있어도 **강제할 자격**은 따로 묻는다",
      narration: "아파트 상가의 야간 영업을 막자는 주장 한 줄에서 시작한다. 소음이 주는 것은 좋은 결과지만, 그것만으로 강제할 자격이 생기지는 않는다.",
      mentions: ["주장 한 줄", "좋은 결과", "강제할 자격"],
    },
    {
      label: "네 자리",
      title: "표를 던진 뒤에도 규칙의 길은 이어진다",
      subtitle: "2절 · 결정에서 수정까지",
      diagram: {
        nodes: [CL("10시 금지 규칙"), N("decide", "결정·적용", "누가 어떻게", C[0], R[1], "accent"), N("fix", "이의·수정", "다시 심사", C[0], R[2], "accent")],
        edges: [link("decide"), { from: "decide", to: "fix" }],
        pulses: [ask("decide")],
        highlight: ["decide", "fix"],
        zoom: ZOOM,
      },
      takeaway: "**결정·적용** 뒤에 **이의·수정**의 길도 있어야 한다",
      narration: "밤 10시 금지 규칙은 결정·적용을 거친 다음 잘못됐을 때 이의·수정의 길을 탄다. 표결은 그 긴 경로의 한 자리다.",
      mentions: ["결정·적용", "이의·수정"],
    },
    {
      label: "표결",
      title: "100가구가 60 대 40으로 갈렸다",
      subtitle: "3절 · 가정 사례",
      diagram: {
        nodes: [CL("60가구가 원한다"), N("yes", "찬성 60", "수면 방해", C[0], R[1], "store"), N("no", "반대 40", "야간 근무 15", C[1], R[1], "accent")],
        edges: [link("yes"), link("no")],
        pulses: [ask("no")],
        highlight: ["yes", "no"],
        zoom: ZOOM,
      },
      takeaway: "**찬성 60**과 **반대 40** 안의 사정은 서로 다르다",
      narration: "100가구 중 찬성 60가구는 수면 방해를 줄이려 한다. 반대 40가구 가운데 15가구는 야간 근무 뒤 약과 식료품을 사야 한다.",
      mentions: ["찬성 60", "반대 40", "야간 근무"],
    },
    {
      label: "두 칸",
      title: "표의 수와 권리를 따로 놓는다",
      subtitle: "4절 · 결정 권한과 선",
      diagram: {
        nodes: [CL("표가 많으면 된다"), N("yes", "찬성 60", "수면 방해", C[0], R[1], "store"), N("no", "반대 40", "야간 근무 15", C[1], R[1]), N("power", "결정 권한", "함께 정한다", C[0], R[2], "accent"), N("line", "넘지 않을 선", "권리 보호", C[1], R[2], "accent")],
        edges: [link("yes"), link("no"), { from: "yes", to: "power" }, { from: "no", to: "line" }],
        pulses: [{ from: "no", to: "line", kind: "request" }],
        highlight: ["power", "line"],
        zoom: ZOOM,
      },
      takeaway: "**결정 권한**과 **넘지 않을 선**을 함께 정한다",
      narration: "표가 많으면 된다는 주장에는 빈칸이 있다. 공동으로 정할 결정 권한과 표 수로 넘지 않을 선을 나란히 두어야 한다.",
      mentions: ["결정 권한", "넘지 않을 선"],
    },
    {
      label: "진 사람",
      title: "진 40가구도 다음 결정을 함께한다",
      subtitle: "5절 · 패배한 구성원",
      diagram: {
        nodes: [CL("졌으면 따른다"), N("no", "반대 40", "여전히 구성원", C[1], R[1], "store"), N("again", "다시 다툼", "선거·소송·재심", C[1], R[2], "accent")],
        edges: [link("no"), { from: "no", to: "again" }],
        pulses: [ask("no")],
        highlight: ["again"],
        zoom: ZOOM,
      },
      takeaway: "**반대 40**에게도 **다시 다툼**의 길이 남아야 한다",
      narration: "만장일치를 기다릴 수 없으니 다수결이 필요하다. 그래도 반대 40가구는 구성원으로 남고, 다음 선거나 재심에서 다시 다툼을 걸 수 있어야 한다.",
      mentions: ["반대 40", "다시 다툼"],
    },
    {
      label: "이름",
      title: "강제를 검사하는 네 이름",
      subtitle: "6절 · 동의·정당성·자유·해악",
      diagram: {
        nodes: [CL("금지는 정당하다"), N("source", "동의·정당성", "권한의 근거", C[0], R[1], "accent"), N("limit", "자유·해악", "간섭의 한계", C[1], R[1], "accent")],
        edges: [link("source"), link("limit")],
        pulses: [ask("source")],
        highlight: ["source", "limit"],
        zoom: ZOOM,
      },
      takeaway: "**동의·정당성**은 권한을, **자유·해악**은 한계를 묻는다",
      narration: "금지는 정당하다는 주장을 네 이름으로 나눠 읽는다. 동의·정당성은 권한의 근거를 묻고, 자유·해악은 간섭의 한계를 묻는다.",
      mentions: ["동의·정당성", "자유·해악"],
    },
    {
      label: "다섯 조건",
      title: "60표가 규칙이 되기까지",
      subtitle: "7절 · 권한에서 재심까지",
      diagram: {
        nodes: [CL("60표로 금지"), N("five", "다섯 조건", "권한에서 재심", C[0], R[1], "accent"), N("alt", "덜 제한적", "방음·약국 예외", C[1], R[1], "accent")],
        edges: [link("five"), { from: "five", to: "alt" }],
        pulses: [ask("five")],
        highlight: ["five", "alt"],
        zoom: ZOOM,
      },
      takeaway: "**다섯 조건**이 강제력의 범위를 정한다",
      narration: "60표는 결정을 시작하게 한다. 그다음은 권한, 이유, 덜 제한적 수단, 같은 기준, 재심이라는 다섯 조건을 하나씩 묻는다.",
      mentions: ["다섯 조건", "덜 제한적"],
    },
    {
      label: "로크",
      title: "동의는 백지 위임인가?",
      subtitle: "8절 · 로크 『통치론』",
      diagram: {
        nodes: [CL("동의했으니 끝"), N("origin", "동의", "권력의 출처", C[0], R[1], "store"), N("good", "공공선", "알려진 법", C[1], R[1], "accent")],
        edges: [link("origin"), { from: "origin", to: "good" }],
        pulses: [{ from: "origin", to: "good", kind: "request" }],
        highlight: ["origin", "good"],
        zoom: ZOOM,
      },
      takeaway: "**동의**에서 난 권력도 **공공선**의 범위에 묶인다",
      narration: "로크는 동의에서 권력이 생긴다고 보면서도 입법 권력을 공공선과 알려진 법의 범위에 묶는다. 처음의 동의는 백지 위임이 아니다.",
      mentions: ["동의", "공공선", "알려진 법"],
    },
    {
      label: "밀",
      title: "싫다는 것과 피해를 입는 것",
      subtitle: "9절 · 밀 『자유론』",
      diagram: {
        nodes: [CL("보기 싫어 금지"), N("dis", "싫다는 마음", "다른 이유", C[0], R[1]), N("harm", "타인 피해", "잠을 못 잔다", C[1], R[1], "accent")],
        edges: [link("dis"), link("harm")],
        pulses: [ask("harm")],
        highlight: ["dis", "harm"],
        zoom: ZOOM,
      },
      takeaway: "밀은 **타인 피해** 막기를 중심 근거로 둔다",
      narration: "밤늦게 영업하는 모습이 싫다는 마음과, 측정 가능한 소음 때문에 잠을 못 자는 타인 피해는 다른 이유다. 밀은 뒤쪽을 중심에 둔다.",
      mentions: ["싫다는 마음", "타인 피해"],
    },
    {
      label: "한계",
      title: "살고 있으면 동의한 것일까?",
      subtitle: "10절 · 묵시적 동의와 불평등",
      diagram: {
        nodes: [CL("살면 동의한 것"), N("tacit", "넓은 동의", "한계를 잃는다", C[0], R[1], "warn"), N("gap", "자원 격차", "참여가 다르다", C[1], R[1], "warn")],
        edges: [link("tacit"), link("gap")],
        pulses: [ask("tacit")],
        highlight: ["tacit", "gap"],
        zoom: ZOOM,
      },
      takeaway: "**넓은 동의**와 **자원 격차**가 표결을 어렵게 한다",
      narration: "묵시적 동의를 너무 넓게 잡은 넓은 동의는 권력을 제한하지 못한다는 비판이 있다. 한 사람 한 표여도 자원 격차는 참여의 질을 바꾼다.",
      mentions: ["넓은 동의", "자원 격차"],
    },
  ],
};
