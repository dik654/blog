import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: #distributional — 문맥을 정해 세고(X_wc), 독립 기대와 비교해(PMI) 0 아래를 자른다(PPMI).
 * 숫자는 본문 그대로: 창 W={−2,−1,+1,+2}, 반려 δ=−1·먹이 δ=+2, 고양이 행 [4,3,0], 전체 19건, 4/19, (7/19)², 76/49≈1.551, 0.439.
 */
const n = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });

export const DISTRIBUTIONAL_CONTEXT_SHORT: ShortExplainerSpec = {
  id: "dist-context-head",
  tag: "문맥 세기 · 연관도",
  question: "문맥을 어떻게 정하고 세어야 단어 사이의 연관이 숫자가 될까?",
  scenes: [
    {
      label: "창과 열",
      title: "셀 자리와 셀 말을 먼저 정한다",
      subtitle: "관측 창과 문맥 열은 연구자가 고른다",
      diagram: {
        nodes: [n("line", "예문 한 줄", "고양이 둘레", C[0], R[0]), n("win", "관측 창", "좌우 두 칸씩", C[1], R[0], "accent"), n("cols", "문맥 열", "반려·먹이·공전", C[1], R[1], "accent")],
        edges: [{ from: "line", to: "win" }, { from: "win", to: "cols" }],
        pulses: [{ from: "line", to: "win", kind: "payload" }],
        highlight: ["win", "cols"],
      },
      takeaway: "**관측 창**과 **문맥 열**이 같은 문맥의 정의다",
      narration: "예문 한 줄에서 고양이 둘레의 좌우 두 칸씩을 관측 창으로 삼고, 셀 말은 반려·먹이·공전으로 정한다. 창과 열을 어떻게 잡느냐에 따라 같은 말뭉치도 다른 표가 된다.",
      mentions: ["예문 한 줄", "관측 창", "좌우 두 칸씩", "문맥 열", "반려·먹이·공전"],
    },
    {
      label: "열에 있나",
      title: "창 안의 말이 문맥 열에 있는지 본다",
      subtitle: "반려는 한 칸 왼쪽, 먹이는 두 칸 오른쪽",
      diagram: {
        nodes: [n("line", "예문 한 줄", "고양이 둘레", C[0], R[0], "muted"), n("win", "관측 창", "좌우 두 칸씩", C[1], R[0]), n("cols", "문맥 열", "반려·먹이·공전", C[1], R[1]), n("hit", "일치 표시", "반려·먹이만 1", C[0], R[1], "accent")],
        edges: [{ from: "win", to: "cols" }, { from: "cols", to: "hit" }],
        pulses: [{ from: "cols", to: "hit", kind: "payload" }],
        highlight: ["hit"],
      },
      takeaway: "**반려**와 **먹이**만 열에 있어 1이 된다",
      narration: "관측 창 안에서 반려는 한 칸 왼쪽에, 먹이는 두 칸 오른쪽에 있고 둘 다 문맥 열에 속한다. 우리와 의는 열에 없으므로 일치 표시가 0이다.",
      mentions: ["관측 창", "문맥 열", "일치 표시", "반려", "먹이"],
    },
    {
      label: "칸 올리기",
      title: "해당하는 칸을 1씩 올린다",
      subtitle: "거리 가중 없이 세는 균일 count",
      diagram: {
        nodes: [n("win", "관측 창", "좌우 두 칸씩", C[1], R[0], "muted"), n("cols", "문맥 열", "반려·먹이·공전", C[1], R[1], "muted"), n("hit", "일치 표시", "반려·먹이만 1", C[0], R[1]), n("cell", "고양이 행", "반려+1·먹이+1", C[0], R[2], "store")],
        edges: [{ from: "hit", to: "cell", label: "올림" }],
        pulses: [{ from: "hit", to: "cell", kind: "payload" }],
        highlight: ["cell"],
      },
      takeaway: "이 한 자리가 **고양이 행**의 두 칸을 1씩 올린다",
      narration: "거리 가중 없이 세면 일치 표시가 1인 두 말이 고양이 행에 반려+1·먹이+1을 쌓는다. 창을 좌우 한 칸으로 좁히면 먹이는 창 밖이라 오르지 않는다.",
      mentions: ["고양이 행", "반려+1·먹이+1", "일치 표시"],
    },
    {
      label: "전체 합",
      title: "말뭉치 전체를 훑으면 행이 완성된다",
      subtitle: "고양이 행은 [4, 3, 0]",
      diagram: {
        nodes: [n("cell", "고양이 행", "[4, 3, 0]", C[0], R[0], "store"), n("total", "전체 관측", "19건", C[1], R[0], "accent"), n("pair", "고양이·반려", "그중 4건", C[0], R[1], "accent")],
        edges: [{ from: "cell", to: "total", dir: "none" }, { from: "cell", to: "pair", dir: "none" }],
        highlight: ["total", "pair"],
      },
      takeaway: "전체 **19건** 가운데 고양이·반려가 4건이다",
      narration: "말뭉치 전체를 훑으면 고양이 행은 [4, 3, 0]이 되고 세 행을 합친 전체 관측은 19건이다. 이 가운데 고양이·반려가 함께 나온 사건이 4건이다.",
      mentions: ["고양이 행", "[4, 3, 0]", "전체 관측", "19건", "고양이·반려"],
    },
    {
      label: "기대와 비교",
      title: "우연히 만날 횟수와 견준다",
      subtitle: "독립이면 (7/19)², 실제는 4/19",
      diagram: {
        nodes: [n("pair", "고양이·반려", "4/19", C[0], R[0], "store"), n("exp", "독립 기대", "(7/19)²", C[0], R[1]), n("ratio", "기대 대비", "76/49≈1.551", C[1], R[1], "accent")],
        edges: [{ from: "pair", to: "exp", dir: "none" }, { from: "exp", to: "ratio" }],
        pulses: [{ from: "exp", to: "ratio", kind: "payload" }],
        highlight: ["exp", "ratio"],
      },
      takeaway: "실제 결합은 독립 기대의 **1.551배**다",
      narration: "고양이·반려의 실제 비율은 4/19이다. 둘이 각각 7번씩 나오므로 독립이라면 기대는 (7/19)²이고, 실제를 기대로 나눈 기대 대비는 76/49≈1.551이다.",
      mentions: ["고양이·반려", "4/19", "독립 기대", "(7/19)²", "기대 대비", "76/49≈1.551"],
    },
    {
      label: "PPMI",
      title: "로그를 취하고 음수는 0으로 자른다",
      subtitle: "자연로그 PMI와 PPMI가 같은 0.439",
      diagram: {
        nodes: [n("exp", "독립 기대", "(7/19)²", C[0], R[0], "muted"), n("ratio", "기대 대비", "76/49≈1.551", C[1], R[0]), n("pmi", "PPMI", "≈ 0.439", C[1], R[1], "accent")],
        edges: [{ from: "exp", to: "ratio", dir: "none" }, { from: "ratio", to: "pmi", label: "로그" }],
        pulses: [{ from: "ratio", to: "pmi", kind: "payload" }],
        highlight: ["pmi"],
      },
      takeaway: "양수라서 **PPMI**도 0.439 그대로다",
      narration: "기대 대비 76/49에 로그를 취하면 약 0.439이다. 양수이므로 음수를 0으로 자르는 PPMI도 같은 값이다. 개수가 0인 칸은 로그를 쓸 수 없으니 정책을 따로 정해야 한다.",
      mentions: ["기대 대비", "76/49", "PPMI", "0.439", "로그"],
    },
  ],
};
