// 장면 1 overview, 2 outside, 3 case, 4 picture, 5 why, 6 wafer,
// 장면 7 mask, 8 protect, 9 source, 10 alternatives, 11 limits
import type { ShortEdge, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: semiconductors/wafer-and-planar-process(2장 "웨이퍼에서 칩까지"의 첫 글, 장 흐름의 "막과 창" 칸).
 * 주인공은 실리콘 조각(C0·R0)이고, 막·창·p형 영역·남는 거리를 절 순서대로 더한다. 치수는 모두 글의 가정이다.
 */
const ZOOM = { path: ["반도체", "웨이퍼에서 칩까지", "막과 창"], origin: { x: 222, y: 25 } } as const;
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: Tone = "base"): ShortNode => ({ id, label, role, x: C[col], y: R[row], tone });
const SI = (role: string, tone: Tone = "base") => N("si", "실리콘 조각", role, 0, 0, tone);
const OX = (role: string, tone: Tone = "store") => N("ox", "산화막", role, 1, 0, tone);
const W1 = (role: string, tone: Tone = "base") => N("w1", "첫 창", role, 0, 1, tone);
const PR = (role: string, tone: Tone = "base") => N("p", "p형 영역", role, 1, 1, tone);
const W2 = (role: string, tone: Tone = "base") => N("w2", "전극 창", role, 0, 2, tone);
const KEEP = (role: string, tone: Tone = "store") => N("keep", "접합 위 막", role, 1, 2, tone);
const GAP = (role: string, tone: Tone = "base") => N("gap", "남는 거리", role, 0, 3, tone);
const PAT = (role: string, tone: Tone = "base") => N("pat", "원문 특허", role, 1, 3, tone);

const COVER: ShortEdge = { from: "ox", to: "si" };
const DOPE: ShortEdge = { from: "w1", to: "p" };
const GUARD: ShortEdge = { from: "p", to: "keep" };
const LEFT: ShortEdge = { from: "w2", to: "gap" };
const QUOTE: ShortEdge = { from: "pat", to: "keep" };

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "el-wafer",
  tag: "2장 막과 창",
  question: "어디를 열고 덮어 둘까?",
  scenes: [
    {
      label: "문제",
      title: "전부 바꾸면 서로 다른 영역이 없다",
      subtitle: "1절 · 열 곳과 덮을 곳",
      diagram: { nodes: [SI("필요한 곳만", "accent"), OX("덮어 두기")], edges: [COVER], marks: [{ x: 144, y: 108, text: "같은 단면에서 고른다" }], zoom: ZOOM, highlight: ["si", "ox"] },
      takeaway: "**실리콘 조각**은 열 곳과 덮을 곳을 따로 정해야 한다",
      narration: "실리콘 조각 전체를 같은 종류로 바꾸면 서로 다른 영역을 만들 수 없다. 그래서 산화막으로 덮고 필요한 곳만 연다.",
      mentions: ["실리콘 조각", "산화막", "필요한 곳만"],
    },
    {
      label: "두 창",
      title: "창 두 번으로 접합과 접촉을 만든다",
      subtitle: "2절 · 두 창의 위치",
      diagram: { nodes: [SI("n형 바탕"), OX("윗면 덮기"), W1("원자 입구", "accent"), W2("전극 자리", "accent")], edges: [COVER], zoom: ZOOM, highlight: ["w1", "w2"] },
      takeaway: "**첫 창**은 재료를 바꾸고 **전극 창**은 연결한다",
      narration: "첫 창은 재료를 바꿀 자리를, 전극 창은 전극이 닿을 자리를 정한다. 결과에서는 보호와 전기 연결이 함께 서야 한다.",
      mentions: ["첫 창", "전극 창"],
    },
    {
      label: "사례",
      title: "100 µm 창, 2 µm 퍼짐, 80 µm 전극 창",
      subtitle: "3절 · 가상 치수",
      diagram: { nodes: [SI("n형 바탕"), OX("윗면 덮기"), W1("100 µm"), PR("104 µm", "accent"), W2("80 µm")], edges: [COVER, DOPE], zoom: ZOOM, highlight: ["p"] },
      takeaway: "(가정) **첫 창** 100 µm에서 **p형 영역**은 104 µm가 된다",
      narration: "n형 바탕의 첫 창 100 µm로 원자를 넣고 양쪽 2 µm씩 퍼진다고 두면 p형 영역은 104 µm다. 그 가운데 80 µm에 전극 창을 낸다.",
      mentions: ["n형 바탕", "첫 창", "100 µm", "p형 영역", "104 µm", "전극 창"],
    },
    {
      label: "순서",
      title: "먼저 원자를 넣고 나중에 전극을 댄다",
      subtitle: "4절 · 같은 단면의 순서",
      diagram: { nodes: [SI("다른 쪽 전극"), OX("윗면 덮기"), W1("① 원자 입구", "accent"), PR("열로 퍼짐"), W2("② 전극 자리", "accent")], edges: [COVER, DOPE], pulses: [{ from: "w1", to: "p", kind: "payload" }], zoom: ZOOM, highlight: ["w1", "w2"] },
      takeaway: "두 창은 **원자 입구**와 **전극 자리**로 목적이 다르다",
      narration: "먼저 원자 입구를 열어 p형 영역을 만들고, 다음에 전극 자리를 연다. 다른 쪽 전극은 아래쪽 실리콘 조각에 연결한다.",
      mentions: ["원자 입구", "전극 자리", "p형 영역", "다른 쪽 전극"],
    },
    {
      label: "이유",
      title: "옆으로 퍼진 경계는 막 아래에 남는다",
      subtitle: "5절 · 다시 덮는 이유",
      diagram: { nodes: [SI("n형 바탕"), OX("처음엔 입구"), W1("원자 입구"), PR("옆으로도", "accent"), W2("전극 자리"), KEEP("경계 보호", "accent")], edges: [COVER, DOPE, GUARD], zoom: ZOOM, highlight: ["keep"] },
      takeaway: "**접합 위 막**은 가공이 끝나도 벗기지 않는다",
      narration: "원자는 옆으로도 퍼져 경계가 막 아래에 닿는다. 처음에 입구를 좁히던 산화막이 나중에는 접합 위 막이 되어 경계를 지킨다.",
      mentions: ["옆으로도", "접합 위 막", "산화막"],
    },
    {
      label: "이름",
      title: "웨이퍼, 마스크, 접촉 창",
      subtitle: "6절 · 이름과 역할",
      diagram: { nodes: [SI("웨이퍼", "accent"), OX("마스크", "accent"), W1("원자 입구"), PR("p-n 접합"), W2("접촉 창", "accent"), KEEP("경계 보호")], edges: [COVER, DOPE, GUARD], zoom: ZOOM, highlight: ["si", "ox", "w2"] },
      takeaway: "**웨이퍼** 위에 **마스크**를 두고 같은 공정을 반복한다",
      narration: "넓고 얇은 조각이 웨이퍼, 원자를 막는 산화막이 마스크, 전극이 닿도록 연 자리가 접촉 창이다. 절단선과 p-n 접합은 다른 경계다.",
      mentions: ["웨이퍼", "마스크", "접촉 창", "p-n 접합"],
    },
    {
      label: "확산",
      title: "100+2+2 = 104 µm",
      subtitle: "7절 · 창에서 표면 영역",
      diagram: { nodes: [SI("n형 바탕"), OX("마스크"), W1("100 µm", "accent"), PR("100+2+2", "accent"), W2("접촉 창"), KEEP("경계 보호")], edges: [COVER, DOPE, GUARD], pulses: [{ from: "w1", to: "p", kind: "payload" }], zoom: ZOOM, highlight: ["p"] },
      takeaway: "(가정) 표면의 **p형 영역**은 **100+2+2** µm다",
      narration: "열을 주면 p형 불순물이 아래와 옆으로 확산한다. 양쪽 2 µm씩을 가정하면 p형 영역의 표면 폭은 100+2+2 µm다.",
      mentions: ["p형 영역", "100+2+2"],
    },
    {
      label: "여유",
      title: "(104−80)/2 = 12 µm",
      subtitle: "8절 · 접촉 창과 남는 거리",
      diagram: { nodes: [SI("n형 바탕"), OX("마스크"), W1("100 µm"), PR("104 µm"), W2("80 µm", "accent"), KEEP("남겨 둠"), GAP("12 µm씩", "accent")], edges: [COVER, DOPE, GUARD, LEFT], zoom: ZOOM, highlight: ["gap"] },
      takeaway: "가운데 정렬이면 **남는 거리**는 **12 µm씩**이다",
      narration: "p형 영역 104 µm의 가운데에 80 µm 전극 창을 열면 남는 거리는 12 µm씩이다. 정렬이 치우치면 실제 최솟값은 줄어든다.",
      mentions: ["p형 영역", "104 µm", "80 µm", "전극 창", "남는 거리", "12 µm씩"],
    },
    {
      label: "원문",
      title: "청구항은 덮개를 영구히 남기라 한다",
      subtitle: "9절 · 원문에서 찾기",
      diagram: { nodes: [SI("n형 바탕"), OX("마스크"), W1("100 µm"), PR("좌우 52 µm"), W2("좌우 40 µm"), KEEP("남겨 둠", "accent"), GAP("52−40=12"), PAT("청구항 1(e)", "accent")], edges: [COVER, DOPE, GUARD, LEFT, QUOTE], zoom: ZOOM, highlight: ["pat"] },
      takeaway: "**원문 특허**가 남기라는 곳은 **접합 위 막**이다",
      narration: "원문 특허의 청구항 1(e)는 새 창을 열면서 접합 위 막을 영구히 남기라고 적는다. 가상 단면에서는 52−40=12 µm 구간이다.",
      mentions: ["원문 특허", "청구항 1(e)", "접합 위 막", "52−40=12"],
    },
    {
      label: "검산",
      title: "창을 넓히고 치우치면 −1 µm가 된다",
      subtitle: "10절 · 폭과 정렬 바꾸기",
      diagram: { nodes: [SI("n형 바탕"), OX("마스크"), W1("100 µm"), PR("104 µm"), W2("100 µm로", "warn"), KEEP("경계 노출", "warn"), GAP("2−3=−1", "warn"), PAT("청구항 1(e)")], edges: [COVER, DOPE, GUARD, LEFT, QUOTE], zoom: ZOOM, highlight: ["w2", "gap"] },
      takeaway: "평균 폭이 맞아도 **남는 거리**는 음수가 될 수 있다",
      narration: "(가정) 전극 창을 100 µm로 넓히고 오른쪽으로 3 µm 치우치면 오른쪽 남는 거리는 2−3=−1 µm다. 창이 경계를 넘는다.",
      mentions: ["전극 창", "100 µm", "남는 거리", "2−3=−1"],
    },
    {
      label: "한계",
      title: "한 특허가 현대 공정 전부는 아니다",
      subtitle: "11절 · 적용 범위",
      diagram: { nodes: [SI("조합 확인"), OX("갈륨엔 한계", "warn"), W1("100 µm"), PR("104 µm"), W2("80 µm"), KEEP("경계 보호"), GAP("보증 아님", "warn"), PAT("확산 소자", "accent")], edges: [COVER, DOPE, GUARD, LEFT, QUOTE], zoom: ZOOM, highlight: ["pat"] },
      takeaway: "**원문 특허**는 **확산 소자**의 보호와 접촉을 다룬다",
      narration: "원문 특허는 확산 소자를 다뤄 MOSFET 게이트나 이온 주입까지 말해 주지 않는다. 산화막은 갈륨엔 한계가 있고 12 µm는 보증 아님.",
      mentions: ["원문 특허", "확산 소자", "갈륨엔 한계", "보증 아님"],
    },
  ],
};
