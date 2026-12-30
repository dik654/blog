// 장면 1 overview, 2 outside, 3 case, 4 picture, 5 why, 6 names,
// 장면 7 area, 8 poisson, 9 source, 10 sensitivity, 11 package, 12 limits
import type { ShortEdge, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: semiconductors/yield-defect-and-packaging. 2권 1부 2장 "웨이퍼에서 칩까지"의 "양품 수" 칸(222,173)을 확대한 그림이다.
 * 구체물은 후보 다이 1000개 묶음 하나다. 왼쪽 열은 묶음이 지나는 순서, 오른쪽 열은 그 순서에 값을 대는 것이다.
 * 숫자(1000, 1 cm², 4 cm², 0.1, 0.2, 0.4, 90.48%, 67.03%, 81.87%, 90.91%, 98%, 904.8, 904.837, 886.7)는 모두 글에 있는 값이다.
 */
const ZOOM = { path: ["반도체", "웨이퍼→칩", "양품 수"], origin: { x: 222, y: 173 } } as const;
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, x: number, y: number, tone: Tone = "base"): ShortNode => ({ id, label, role, x, y, tone });
const DIE = (role: string, tone: Tone = "accent") => N("die", "후보 다이", role, C[0], R[0], tone);
const PASS = (role: string, tone: Tone = "base") => N("pass", "결함 통과", role, C[0], R[1], tone);
const TEST = (role: string, tone: Tone = "base") => N("test", "조립·시험", role, C[0], R[2], tone);
const OUT = (role: string, tone: Tone = "base") => N("out", "출하 칩", role, C[0], R[3], tone);
const S = (id: string, label: string, role: string, row: 0 | 1 | 2 | 3, tone: Tone = "base") => N(id, label, role, C[1], R[row], tone);

const go = (from: string, to: string, extra: Partial<ShortEdge> = {}): ShortEdge => ({ from, to, ...extra });
const FLOW = [go("die", "pass"), go("pass", "test"), go("test", "out")];
const flow = (from: string, to: string) => ({ from, to, kind: "payload" as const });

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "el-yield",
  tag: "양품 수",
  question: "1000개 중 몇 개가 나갈까?",
  scenes: [
    {
      label: "묶음",
      title: "후보 1000개가 모두 출하되지는 않는다",
      subtitle: "1절 · 남은 수 세기",
      diagram: {
        nodes: [DIE("1000개"), OUT("몇 개일까?")],
        edges: [go("die", "out", { dashed: true })],
        zoom: ZOOM,
        highlight: ["die"],
      },
      takeaway: "**후보 다이** 1000개를 첫 분모로 잡는다",
      narration: "후보 다이 1000개가 한 묶음이다. 결함과 뒤 단계에서 탈락이 생기므로 출하 칩이 몇 개인지는 단계마다 세어야 한다.",
      mentions: ["후보 다이", "출하 칩"],
    },
    {
      label: "두 판정",
      title: "결함 판정을 지나야 조립·시험에 들어간다",
      subtitle: "2절 · 지나는 순서",
      diagram: {
        nodes: [DIE("1000개", "base"), PASS("첫 판정", "accent"), TEST("다음 판정", "accent"), OUT("마지막 수")],
        edges: FLOW,
        pulses: [flow("die", "pass")],
        zoom: ZOOM,
        highlight: ["pass", "test"],
      },
      takeaway: "**결함 통과**분만 **조립·시험**의 분모가 된다",
      narration: "치명적 결함을 피한 결함 통과분만 조립·시험에 들어간다. 그 뒤에 남은 것이 출하 칩이다.",
      mentions: ["결함 통과", "조립·시험", "출하 칩"],
    },
    {
      label: "숫자",
      title: "약 904.8개, 다시 약 886.7개",
      subtitle: "3절 · 작은 사례(가정)",
      diagram: {
        nodes: [DIE("1000개", "base"), PASS("약 904.8개", "accent"), TEST("98% 통과"), OUT("약 886.7개", "accent")],
        edges: FLOW,
        pulses: [flow("pass", "test")],
        zoom: ZOOM,
        highlight: ["pass", "out"],
      },
      takeaway: "(가정) 기대 개수는 **904.8개**, 이어서 **886.7개**다",
      narration: "결함 통과는 약 904.8개이고, 그중 98% 통과를 가정하면 출하 칩은 약 886.7개다. 모두 평균으로 기대하는 수다.",
      mentions: ["결함 통과", "904.8개", "98% 통과", "886.7개"],
    },
    {
      label: "두 기록",
      title: "자리는 지도에, 개수는 장부에 적는다",
      subtitle: "4절 · 지도와 장부",
      diagram: {
        nodes: [DIE("1000개", "base"), PASS("약 904.8개"), TEST("98% 통과"), OUT("약 886.7개"), S("map", "위치 지도", "고장 자리", 0, "store"), S("book", "통과 장부", "단계별 개수", 1, "store")],
        edges: [...FLOW, go("map", "die"), go("book", "pass")],
        zoom: ZOOM,
        highlight: ["map", "book"],
      },
      takeaway: "**위치 지도**와 **통과 장부**는 다른 것을 적는다",
      narration: "위치 지도는 결함이 고장을 만드는 자리를 가리키고, 통과 장부는 단계마다 남은 개수를 적는다.",
      mentions: ["위치 지도", "통과 장부"],
    },
    {
      label: "면적·분모",
      title: "바깥 면적과 처음 1000개를 그대로 쓰지 않는다",
      subtitle: "5절 · 나누는 이유",
      diagram: {
        nodes: [DIE("1000개", "base"), PASS("약 904.8개", "accent"), TEST("분모 904.8"), OUT("약 886.7개"), S("map", "위험 자리", "바깥과 다름", 0, "accent"), S("book", "틀린 곱", "980개 ✕", 2, "warn")],
        edges: [...FLOW, go("map", "die"), go("book", "test")],
        zoom: ZOOM,
        highlight: ["map", "book"],
      },
      takeaway: "98%는 **분모 904.8**에 곱한다",
      narration: "위험 자리는 다이의 바깥과 다르다. 98%는 분모 904.8에 곱해야 하고, 1000에 곱한 980개는 틀린 곱이다.",
      mentions: ["위험 자리", "분모 904.8", "980개", "틀린 곱"],
    },
    {
      label: "이름",
      title: "면적·평균·비율에 이름이 붙는다",
      subtitle: "6절 · 용어",
      diagram: {
        nodes: [DIE("1000개", "base"), PASS("비율=수율", "accent"), TEST("단계 수율"), OUT("약 886.7개"), S("map", "임계 면적", "A_c", 0, "accent"), S("lam", "평균 결함 λ", "밀도×A_c", 1, "accent")],
        edges: [...FLOW, go("map", "lam"), go("lam", "pass")],
        zoom: ZOOM,
        highlight: ["map", "lam", "pass"],
      },
      takeaway: "**임계 면적**×밀도가 **평균 결함 λ**다",
      narration: "고장을 만드는 자리의 넓이가 임계 면적이고, 밀도를 곱한 값이 평균 결함 λ다. 단계를 통과한 비율은 수율이다.",
      mentions: ["임계 면적", "평균 결함 λ", "수율"],
    },
    {
      label: "1 cm²",
      title: "위험 자리를 모아 가상 1 cm²로 둔다",
      subtitle: "7절 · 임계 면적(가정)",
      diagram: {
        nodes: [DIE("1000개", "base"), PASS("비율=수율"), TEST("단계 수율"), OUT("약 886.7개"), S("map", "임계 면적", "1 cm² 가정", 0, "accent"), S("lam", "평균 결함 λ", "밀도×A_c", 1)],
        edges: [...FLOW, go("map", "lam"), go("lam", "pass")],
        zoom: ZOOM,
        highlight: ["map"],
      },
      takeaway: "**임계 면적** 1 cm²는 다이의 바깥 치수가 아니다",
      narration: "선을 잇거나 끊을 수 있는 자리를 모은 것이 임계 면적이다. 여기서는 1 cm²를 가정하며 다이의 바깥 치수를 뜻하지 않는다.",
      mentions: ["임계 면적", "1 cm²"],
    },
    {
      label: "0개 확률",
      title: "평균 0.1개면 0개일 확률은 90.48%다",
      subtitle: "8절 · 포아송",
      diagram: {
        nodes: [DIE("1000개", "base"), PASS("0개 90.48%", "accent"), TEST("98% 통과"), OUT("약 886.7개"), S("map", "임계 면적", "1 cm²", 0), S("lam", "평균 결함 λ", "0.1개", 1, "accent")],
        edges: [...FLOW, go("map", "lam"), go("lam", "pass")],
        pulses: [flow("lam", "pass")],
        zoom: ZOOM,
        highlight: ["lam", "pass"],
      },
      takeaway: "**평균 결함 λ** 0.1개에서 **90.48%**가 나온다",
      narration: "평균 결함 λ가 0.1개면 다이에 결함이 0개일 확률은 90.48%다. 1000개의 결함 통과 기댓값은 약 904.8개다.",
      mentions: ["평균 결함 λ", "0.1개", "90.48%", "결함 통과"],
    },
    {
      label: "원문",
      title: "강의안의 식에서 k=0을 넣는다",
      subtitle: "9절 · MIT 2.830J",
      diagram: {
        nodes: [DIE("1000개", "base"), PASS("904.837개", "accent"), TEST("98% 통과"), OUT("약 886.7개"), S("lam", "평균 결함 λ", "0.1개", 1), S("src", "MIT 강의안", "exp(−λ)", 2, "store")],
        edges: [...FLOW, go("lam", "pass"), go("src", "lam")],
        zoom: ZOOM,
        highlight: ["src", "pass"],
      },
      takeaway: "**MIT 강의안**의 0개 확률은 **exp(−λ)**다",
      narration: "MIT 강의안의 포아송 분포에 k=0을 넣으면 exp(−λ)만 남는다. λ가 0.1이면 1000개 중 약 904.837개다.",
      mentions: ["MIT 강의안", "exp(−λ)", "904.837개"],
    },
    {
      label: "민감도",
      title: "면적 4배와 밀도 2배를 따로 바꿔 본다",
      subtitle: "10절 · 값 바꾸기(가정)",
      diagram: {
        nodes: [DIE("개수는 별도", "base"), PASS("67.03%", "warn"), TEST("비교에서 제외", "muted"), OUT("개수 미정", "muted"), S("map", "임계 면적", "1→4 cm²", 0, "accent"), S("lam", "평균 결함 λ", "0.1→0.4", 1, "accent"), S("dense", "밀도만 2배", "81.87%", 2)],
        edges: [go("die", "pass"), go("map", "lam"), go("lam", "pass")],
        zoom: ZOOM,
        highlight: ["map", "lam", "dense"],
      },
      takeaway: "면적 4배면 **67.03%**, 밀도 2배면 **81.87%**다",
      narration: "임계 면적을 4 cm²로 바꾸면 67.03%이고, 1 cm²에서 밀도만 2배로 하면 81.87%다. 웨이퍼의 후보 수는 따로 정해진다.",
      mentions: ["임계 면적", "67.03%", "밀도만 2배", "81.87%"],
    },
    {
      label: "조립·시험",
      title: "통과분에만 조건부 98%를 곱한다",
      subtitle: "11절 · 다음 분모(가정)",
      diagram: {
        nodes: [DIE("1000개", "base"), PASS("약 904.8개"), TEST("98% 가정", "accent"), OUT("약 886.7개", "accent"), S("intel", "Intel 설명", "시험 순서", 2, "store")],
        edges: [...FLOW, go("intel", "test")],
        pulses: [flow("pass", "test")],
        zoom: ZOOM,
        highlight: ["test", "out", "intel"],
      },
      takeaway: "904.8×0.98로 **약 886.7개**가 남는다",
      narration: "Intel 설명에서는 시험 순서만 가져온다. 98% 가정은 인텔의 수율이 아니며, 결함 통과분에 곱해 약 886.7개를 얻는다.",
      mentions: ["Intel 설명", "시험 순서", "98% 가정", "886.7개", "결함 통과"],
    },
    {
      label: "한계",
      title: "뭉침과 사양 탈락은 이 식 밖에 있다",
      subtitle: "12절 · 모형의 한계",
      diagram: {
        nodes: [DIE("1000개", "base"), PASS("90.48%"), TEST("98% 가정"), OUT("약 886.7개"), S("clu", "결함 뭉침", "α=1 90.91%", 1, "warn"), S("spec", "사양 탈락", "속도·전력", 2, "warn")],
        edges: [...FLOW, go("clu", "pass", { dashed: true }), go("spec", "test", { dashed: true })],
        zoom: ZOOM,
        highlight: ["clu", "spec"],
      },
      takeaway: "**결함 뭉침**과 **사양 탈락**은 따로 재야 한다",
      narration: "결함 뭉침이 있으면 α=1에서 0개 확률이 90.91%로 달라진다. 속도·전력 같은 사양 탈락은 포아송의 0개 확률로 설명되지 않는다.",
      mentions: ["결함 뭉침", "α=1", "90.91%", "사양 탈락", "속도·전력"],
    },
  ],
};
