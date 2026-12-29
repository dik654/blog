import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * semiconductors/yield-defect-and-packaging 절 머리 그림(overview, case, why, names, source, sensitivity, package, limits).
 * 구체물은 글 머리 그림과 같은 후보 다이 1000개 묶음이다. 숫자는 모두 본문에 있는 값이다.
 */
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: Tone = "base"): ShortNode => ({ id, label, role, x: C[col], y: R[row], tone });

export const YIELD_OVERVIEW_FLOW: ShortExplainerSpec = {
  id: "el-yld-over",
  tag: "남은 수",
  question: "어디서 몇 개가 빠질까?",
  scenes: [
    {
      label: "시작",
      title: "같은 회로의 후보 다이 1000개",
      subtitle: "웨이퍼 위의 한 묶음",
      diagram: { nodes: [N("die", "후보 다이", "1000개", 0, 0, "accent"), N("out", "남는 칩", "아직 모름", 0, 2)], edges: [{ from: "die", to: "out", dashed: true }] },
      takeaway: "만든 **후보 다이**가 모두 출하되지는 않는다",
      narration: "후보 다이를 1000개 만들어도 남는 칩이 1000개라고 볼 수는 없다.",
      mentions: ["후보 다이", "남는 칩"],
    },
    {
      label: "탈락",
      title: "결함, 부착, 기능 확인에서 빠진다",
      subtitle: "탈락이 생기는 곳",
      diagram: {
        nodes: [N("die", "후보 다이", "1000개", 0, 0), N("out", "남는 칩", "아직 모름", 0, 2), N("bad", "결함", "연결을 망침", 1, 0, "warn"), N("late", "부착·확인", "여기서도 탈락", 1, 2, "warn")],
        edges: [{ from: "die", to: "out", dashed: true }, { from: "bad", to: "die" }, { from: "late", to: "out" }],
        highlight: ["bad", "late"],
      },
      takeaway: "**결함**뿐 아니라 **부착·확인**에서도 탈락한다",
      narration: "작은 결함이 전기 연결을 망가뜨리고, 다이를 붙이거나 마지막 기능을 확인하는 부착·확인 과정에서도 탈락한다.",
      mentions: ["결함", "부착·확인"],
    },
    {
      label: "분모",
      title: "한 단계의 통과율은 전체 결과가 아니다",
      subtitle: "단계마다 분모가 다르다",
      diagram: {
        nodes: [N("die", "후보 다이", "1000개", 0, 0), N("mid", "결함 통과", "다음 분모", 0, 1, "accent"), N("out", "남는 칩", "그다음 수", 0, 2), N("bad", "결함", "첫 탈락", 1, 0, "muted"), N("late", "부착·확인", "다음 탈락", 1, 2, "muted")],
        edges: [{ from: "die", to: "mid" }, { from: "mid", to: "out" }, { from: "bad", to: "die" }, { from: "late", to: "out" }],
        highlight: ["mid"],
      },
      takeaway: "**결함 통과**분이 다음 단계의 분모가 된다",
      narration: "먼저 결함 통과 수를 세고, 그 수를 분모로 다음 탈락을 센다.",
      mentions: ["결함 통과", "다음 탈락"],
    },
  ],
};

export const YIELD_CASE_FLOW: ShortExplainerSpec = {
  id: "el-yld-case",
  tag: "작은 사례",
  question: "몇 개를 기대할까?",
  scenes: [
    {
      label: "가정",
      title: "1 cm²에 평균 결함 0.1개(가정)",
      subtitle: "첫 입력",
      diagram: { nodes: [N("area", "고장 면적", "1 cm²", 0, 0), N("dens", "결함 밀도", "0.1개/cm²", 1, 0), N("avg", "다이당 평균", "0.1개", 0, 1, "accent")], edges: [{ from: "area", to: "avg" }, { from: "dens", to: "avg" }] },
      takeaway: "한 다이가 만날 **평균**은 **0.1개**다",
      narration: "고장 면적 1 cm²와 결함 밀도 0.1개/cm²를 가정하면 다이당 평균은 0.1개다.",
      mentions: ["고장 면적", "결함 밀도", "다이당 평균", "0.1개"],
    },
    {
      label: "첫 판정",
      title: "결함이 없을 확률은 약 90.48%",
      subtitle: "1000개에 적용",
      diagram: {
        nodes: [N("area", "고장 면적", "1 cm²", 0, 0, "muted"), N("dens", "결함 밀도", "0.1개/cm²", 1, 0, "muted"), N("avg", "다이당 평균", "0.1개", 0, 1), N("pass", "통과 기대", "약 904.8개", 0, 2, "accent")],
        edges: [{ from: "area", to: "avg" }, { from: "dens", to: "avg" }, { from: "avg", to: "pass", label: "90.48%" }],
        highlight: ["pass"],
      },
      takeaway: "1000개 중 **약 904.8개**가 남을 것으로 기대한다",
      narration: "결함이 없는 확률 90.48%를 1000개에 적용하면 통과 기대는 약 904.8개다.",
      mentions: ["90.48%", "통과 기대", "904.8개"],
    },
    {
      label: "다음 판정",
      title: "통과분의 98%가 남으면 약 886.7개",
      subtitle: "평균으로 읽는 수(가정)",
      diagram: {
        nodes: [N("avg", "다이당 평균", "0.1개", 0, 1, "muted"), N("pass", "통과 기대", "약 904.8개", 0, 2), N("ship", "출하 기대", "약 886.7개", 0, 3, "accent"), N("note", "0.8개", "평균의 소수", 1, 2, "store")],
        edges: [{ from: "avg", to: "pass" }, { from: "pass", to: "ship", label: "98%" }, { from: "note", to: "pass", dashed: true }],
        highlight: ["ship", "note"],
      },
      takeaway: "**출하 기대**는 **약 886.7개**, 한 번의 실제 수는 정수다",
      narration: "통과 기대분의 98%인 출하 기대는 약 886.7개다. 0.8개는 칩 조각이 아니라 평균의 소수다.",
      mentions: ["통과 기대", "98%", "출하 기대", "886.7개", "0.8개"],
    },
  ],
};

export const YIELD_WHY_FLOW: ShortExplainerSpec = {
  id: "el-yld-why",
  tag: "면적과 분모",
  question: "왜 나누어 셀까?",
  scenes: [
    {
      label: "바깥 면적",
      title: "바깥 면적을 그대로 넣으면",
      subtitle: "빠지는 정보",
      diagram: { nodes: [N("die", "바깥 면적", "다이 치수", 0, 0, "warn"), N("lost", "빠지는 것", "크기·배선 간격", 1, 1)], edges: [{ from: "die", to: "lost" }] },
      takeaway: "**바깥 면적**만으로는 고장 자리를 알 수 없다",
      narration: "바깥 면적을 그대로 곱할 면적으로 넣으면 결함의 크기와 배선 간격이 빠지는 것이 문제다.",
      mentions: ["바깥 면적", "배선 간격", "빠지는 것"],
    },
    {
      label: "위험 면적",
      title: "고장을 내는 위치부터 정한다",
      subtitle: "밀도에 곱할 면적",
      diagram: { nodes: [N("die", "바깥 면적", "다이 치수", 0, 0, "muted"), N("lost", "빠지는 것", "크기·배선 간격", 1, 1, "muted"), N("risk", "위험 면적", "고장 위치", 0, 1, "accent"), N("pass", "통과분", "다음에 셀 수", 0, 2)], edges: [{ from: "die", to: "risk" }, { from: "lost", to: "risk" }, { from: "risk", to: "pass" }], highlight: ["risk"] },
      takeaway: "어떤 결함이 **어디서** 고장 내는지가 먼저다",
      narration: "어떤 결함이 어디서 고장을 내는지 정해야 밀도에 곱할 위험 면적이 골라진다.",
      mentions: ["위험 면적"],
    },
    {
      label: "분모",
      title: "98%는 통과한 다이에 곱한다",
      subtitle: "두 통과율 잇기",
      diagram: {
        nodes: [N("risk", "위험 면적", "고장 위치", 0, 1, "muted"), N("pass", "통과분", "약 904.8개", 0, 2), N("ship", "출하 기대", "약 886.7개", 0, 3, "accent"), N("bad", "1000×98%", "980개 ✕", 1, 2, "warn")],
        edges: [{ from: "risk", to: "pass" }, { from: "pass", to: "ship", label: "98%" }],
        highlight: ["pass", "ship"],
      },
      takeaway: "**1000×98%**는 탈락한 다이를 다시 센다",
      narration: "98%는 통과분에 곱한다. 1000×98%로 셈하면 앞에서 탈락한 다이가 다시 들어간다.",
      mentions: ["98%", "통과분", "1000×98%"],
    },
  ],
};

export const YIELD_NAMES_FLOW: ShortExplainerSpec = {
  id: "el-yld-name",
  tag: "이름 붙이기",
  question: "세 값을 뭐라 부를까?",
  scenes: [
    {
      label: "면적",
      title: "고장을 일으키는 위치의 넓이",
      subtitle: "임계 면적",
      diagram: { nodes: [N("spot", "고장 위치", "정한 결함", 0, 0), N("ac", "임계 면적", "A_c", 1, 1, "accent")], edges: [{ from: "spot", to: "ac" }] },
      takeaway: "**고장 위치**의 넓이가 **임계 면적**이다",
      narration: "정한 종류의 결함이 고장을 일으킬 수 있는 고장 위치의 넓이를 임계 면적이라 부른다.",
      mentions: ["고장 위치", "임계 면적"],
    },
    {
      label: "평균",
      title: "밀도를 곱하면 평균 결함 수 λ",
      subtitle: "확정 개수가 아님",
      diagram: { nodes: [N("spot", "고장 위치", "정한 결함", 0, 0, "muted"), N("ac", "임계 면적", "A_c", 1, 1), N("lam", "평균 결함 수", "λ=0.1", 1, 2, "accent")], edges: [{ from: "ac", to: "lam", label: "×밀도" }], highlight: ["lam"] },
      takeaway: "**λ=0.1**은 다이마다의 확정 개수가 아니다",
      narration: "임계 면적에 ×밀도, 곧 결함 밀도를 곱하면 평균 결함 수 λ가 된다. λ=0.1은 평균일 뿐이다.",
      mentions: ["임계 면적", "×밀도", "평균 결함 수", "λ=0.1"],
    },
    {
      label: "수율",
      title: "들어온 것 중 통과한 비율",
      subtitle: "검사와 분모를 함께",
      diagram: {
        nodes: [N("ac", "임계 면적", "A_c", 1, 1, "muted"), N("lam", "평균 결함 수", "λ=0.1", 1, 2), N("y", "수율", "통과 비율", 1, 3, "accent"), N("base", "분모와 검사", "함께 적는다", 0, 3, "store")],
        edges: [{ from: "ac", to: "lam" }, { from: "lam", to: "y" }, { from: "base", to: "y" }],
        highlight: ["y", "base"],
      },
      takeaway: "**수율**은 **분모와 검사**를 적어야 비교된다",
      narration: "어느 단계에 들어온 대상 중 통과한 비율이 수율이다. 분모와 검사를 함께 적어야 같은 뜻인지 견줄 수 있다.",
      mentions: ["수율", "분모와 검사"],
    },
  ],
};

export const YIELD_SOURCE_FLOW: ShortExplainerSpec = {
  id: "el-yld-src",
  tag: "원문 식",
  question: "원문 식에 넣으면?",
  scenes: [
    {
      label: "분포",
      title: "결함이 k개일 확률",
      subtitle: "강의안 17쪽의 조건",
      diagram: { nodes: [N("pmf", "포아송", "k개 확률", 0, 0, "store"), N("cond", "세 조건", "점·치명·비상관", 1, 1)], edges: [{ from: "cond", to: "pmf" }] },
      takeaway: "**포아송**은 **세 조건** 아래에서 쓴다",
      narration: "점 결함, 결함 하나로 고장, 공간적 비상관이라는 세 조건 아래에서 포아송 분포를 쓴다.",
      mentions: ["포아송", "세 조건", "비상관"],
    },
    {
      label: "k=0",
      title: "고장이 없는 경우만 남긴다",
      subtitle: "k에 0을 넣기",
      diagram: { nodes: [N("pmf", "포아송", "k개 확률", 0, 0, "muted"), N("cond", "세 조건", "점·치명·비상관", 1, 1, "muted"), N("zero", "k = 0", "exp(−λ)", 0, 1, "accent")], edges: [{ from: "cond", to: "pmf" }, { from: "pmf", to: "zero" }], highlight: ["zero"] },
      takeaway: "**k = 0**이면 **exp(−λ)**만 남는다",
      narration: "k = 0을 넣으면 exp(−λ)λᵏ/k! 가운데 exp(−λ)만 남는다.",
      mentions: ["k = 0", "exp(−λ)"],
    },
    {
      label: "대입",
      title: "λ=0.1을 넣으면 약 904.837개",
      subtitle: "1000개에 곱하기",
      diagram: {
        nodes: [N("zero", "k = 0", "0.904837", 0, 1), N("cnt", "904.837개", "1000개에 곱함", 0, 2, "accent"), N("no", "1−0.1", "900개와 다름", 1, 2, "warn")],
        edges: [{ from: "zero", to: "cnt" }],
        highlight: ["cnt", "no"],
      },
      takeaway: "**0.904837**은 **1−0.1**로 뺀 값과 다르다",
      narration: "exp(−0.1)≈0.904837이고 1000개에 곱하면 약 904.837개다. 1−0.1로 뺀 900개와는 다르다.",
      mentions: ["0.904837", "904.837개", "1−0.1", "900개"],
    },
  ],
};

export const YIELD_SENS_FLOW: ShortExplainerSpec = {
  id: "el-yld-sens",
  tag: "값 바꾸기",
  question: "무엇이 확률을 낮출까?",
  scenes: [
    {
      label: "기준",
      title: "면적 1 cm², 밀도 0.1에서 90.48%",
      subtitle: "출발점(가정)",
      diagram: { nodes: [N("base", "기준", "90.48%", 0, 0, "accent"), N("lam", "곱", "밀도×면적 0.1", 0, 1)], edges: [{ from: "base", to: "lam" }] },
      takeaway: "**기준**의 평균은 **밀도×면적** 0.1이다",
      narration: "기준은 밀도×면적이 0.1이고 결함 0개 확률이 90.48%다.",
      mentions: ["기준", "밀도×면적", "90.48%"],
    },
    {
      label: "두 변화",
      title: "면적 4배와 밀도 2배",
      subtitle: "곱으로 들어간다",
      diagram: {
        nodes: [N("base", "기준", "90.48%", 0, 0), N("lam", "곱", "밀도×면적 0.1", 0, 1, "muted"), N("area", "면적 4 cm²", "67.03%", 0, 2, "warn"), N("dens", "밀도 0.2", "81.87%", 1, 2, "warn")],
        edges: [{ from: "base", to: "lam" }, { from: "lam", to: "area" }, { from: "lam", to: "dens" }],
        highlight: ["area", "dens"],
      },
      takeaway: "면적 4배는 **67.03%**, 밀도 2배는 **81.87%**",
      narration: "면적 4 cm²로 바꾸면 67.03%, 밀도 0.2만 바꾸면 81.87%가 된다.",
      mentions: ["면적 4 cm²", "67.03%", "밀도 0.2", "81.87%"],
    },
    {
      label: "후보 수",
      title: "웨이퍼의 후보 수는 다른 값이다",
      subtitle: "확률과 개수는 따로",
      diagram: {
        nodes: [N("base", "기준", "90.48%", 0, 0, "muted"), N("area", "면적 4 cm²", "67.03%", 0, 2), N("prob", "한 다이", "통과 확률", 0, 3, "accent"), N("wafer", "웨이퍼", "후보 개수", 1, 3, "store")],
        edges: [{ from: "base", to: "area" }, { from: "area", to: "prob" }],
        highlight: ["prob", "wafer"],
      },
      takeaway: "**한 다이**의 확률과 **웨이퍼**의 후보 수는 따로다",
      narration: "다이 크기와 가장자리 손실이 바뀌면 웨이퍼의 후보 개수도 달라지므로 한 다이의 통과 확률만 비교한다.",
      mentions: ["한 다이", "웨이퍼", "후보 개수", "통과 확률"],
    },
  ],
};

export const YIELD_PACKAGE_FLOW: ShortExplainerSpec = {
  id: "el-yld-pack",
  tag: "다음 분모",
  question: "98%는 어디에 곱할까?",
  scenes: [
    {
      label: "통과분",
      title: "앞 단계에서 남은 약 904.8개",
      subtitle: "다음 분모(가정)",
      diagram: { nodes: [N("cand", "후보 다이", "1000개", 0, 0), N("pass", "결함 통과", "약 904.8개", 0, 1, "accent")], edges: [{ from: "cand", to: "pass", label: "90.48%" }] },
      takeaway: "다음 비율의 분모는 **결함 통과**분이다",
      narration: "후보 다이 1000개에서 90.48%인 결함 통과분 약 904.8개가 남는다.",
      mentions: ["후보 다이", "결함 통과", "90.48%", "904.8개"],
    },
    {
      label: "조립·시험",
      title: "붙이고 보호한 뒤 시험한다",
      subtitle: "패키지가 하는 일",
      diagram: {
        nodes: [N("cand", "후보 다이", "1000개", 0, 0, "muted"), N("pass", "결함 통과", "약 904.8개", 0, 1), N("pack", "조립", "연결·보호·방열", 0, 2, "accent"), N("test", "시험", "열·전기·기능", 1, 2, "accent")],
        edges: [{ from: "cand", to: "pass" }, { from: "pass", to: "pack" }, { from: "pack", to: "test" }],
        highlight: ["pack", "test"],
      },
      takeaway: "**조립** 뒤 **시험**에서 불량과 사양을 가린다",
      narration: "조립은 다이를 기판에 붙이고 연결·보호·방열 경로를 만든다. 뒤의 시험은 열·전기·기능으로 불량과 사양을 가린다.",
      mentions: ["조립", "시험", "열·전기·기능"],
    },
    {
      label: "곱",
      title: "0.904837×0.98≈0.886741",
      subtitle: "P(A)×P(B|A)",
      diagram: {
        nodes: [N("pass", "결함 통과", "A", 0, 1), N("pack", "조립", "연결·보호·방열", 0, 2, "muted"), N("test", "시험", "B|A = 98%", 1, 2, "accent"), N("ship", "출하 기대", "약 886.7개", 0, 3, "accent")],
        edges: [{ from: "pass", to: "pack" }, { from: "pack", to: "test" }, { from: "pack", to: "ship" }],
        highlight: ["ship", "test"],
      },
      takeaway: "**B|A**라서 두 단계의 독립 가정이 필요 없다",
      narration: "뒤 비율 B|A는 통과분에 대한 값이라 출하 기대 약 886.7개를 곱으로 얻는다. 98%는 인텔이 보고한 값이 아니다.",
      mentions: ["B|A", "출하 기대", "886.7개", "98%"],
    },
  ],
};

export const YIELD_LIMITS_FLOW: ShortExplainerSpec = {
  id: "el-yld-limit",
  tag: "모형의 한계",
  question: "식이 놓치는 것은?",
  scenes: [
    {
      label: "가정",
      title: "고르게 흩어지고 하나면 고장",
      subtitle: "거친 가정",
      diagram: { nodes: [N("poi", "포아송 식", "90.48%", 0, 0, "accent"), N("asm", "가정", "무관·치명", 1, 1)], edges: [{ from: "asm", to: "poi" }] },
      takeaway: "**포아송 식**은 거친 **가정** 위에 있다",
      narration: "점 결함이 무관하게 흩어지고 하나가 반드시 고장을 낸다는 가정에서 포아송 식의 90.48%가 나온다.",
      mentions: ["가정", "포아송 식", "90.48%"],
    },
    {
      label: "실제",
      title: "뭉침, 여분 회로, 연속 사양",
      subtitle: "확률이 달라지는 이유",
      diagram: {
        nodes: [N("poi", "포아송 식", "90.48%", 0, 0), N("asm", "가정", "무관·치명", 1, 1, "muted"), N("clu", "결함 뭉침", "몇 다이에 몰림", 0, 1, "warn"), N("spec", "연속 사양", "저항·속도", 0, 2, "warn")],
        edges: [{ from: "asm", to: "poi" }],
        marks: [{ x: 222, y: 173, text: "여분 회로" }],
        highlight: ["clu", "spec"],
      },
      takeaway: "**결함 뭉침**, **여분 회로**, **연속 사양**은 따로 본다",
      narration: "결함 뭉침이나 크기별 영향, 여분 회로가 있으면 확률이 달라지고, 선폭·저항·속도 같은 연속 사양은 0개 확률 하나로 설명하지 못한다.",
      mentions: ["결함 뭉침", "여분 회로", "연속 사양"],
    },
    {
      label: "확인",
      title: "지도와 두 시험으로 손실 위치를 찾는다",
      subtitle: "함께 보는 기록",
      diagram: {
        nodes: [N("clu", "결함 뭉침", "몇 다이에 몰림", 0, 1, "muted"), N("spec", "연속 사양", "저항·속도", 0, 2, "muted"), N("map", "결함 지도", "어디에 몰렸나", 1, 1, "store"), N("test", "두 시험", "웨이퍼·조립 뒤", 1, 2, "store")],
        edges: [{ from: "map", to: "clu" }, { from: "test", to: "spec" }],
        highlight: ["map", "test"],
      },
      takeaway: "**결함 지도**와 **두 시험**을 함께 본다",
      narration: "공정에서는 결함 지도와 함께 웨이퍼 시험·조립 뒤 시험이라는 두 시험을 보고 손실 위치를 찾는다.",
      mentions: ["결함 지도", "두 시험"],
    },
  ],
};
