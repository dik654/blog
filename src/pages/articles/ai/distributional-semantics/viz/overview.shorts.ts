import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: #overview — 원핫 벡터는 번호표라서 내적이 0이고, 문맥 빈도 행은 고양이·강아지가 겹친다.
 * 숫자는 본문 장부 그대로: 고양이 [4,3,0], 강아지 [3,4,0], 행성 [0,0,5].
 */
const cat = (role: string, tone: ShortNode["tone"] = "base"): ShortNode => ({ id: "cat", label: "고양이", role, x: C[0], y: R[0], tone });
const dog = (role: string, tone: ShortNode["tone"] = "base"): ShortNode => ({ id: "dog", label: "강아지", role, x: C[1], y: R[0], tone });
const planet = (role: string, tone: ShortNode["tone"] = "base"): ShortNode => ({ id: "planet", label: "행성", role, x: C[0], y: R[1], tone });

export const DISTRIBUTIONAL_OVERVIEW_SHORT: ShortExplainerSpec = {
  id: "dist-overview-head",
  tag: "분포 의미론 · 한눈에",
  question: "원핫 벡터로는 왜 고양이와 강아지의 가까움을 알 수 없을까?",
  scenes: [
    {
      label: "번호표",
      title: "단어마다 자기 자리에만 1을 둔다",
      subtitle: "원핫은 단어를 구분하는 번호표다",
      diagram: {
        nodes: [cat("(1,0,0)", "accent"), dog("(0,1,0)", "accent"), planet("(0,0,1)", "accent")],
        edges: [],
        highlight: ["cat", "dog", "planet"],
      },
      takeaway: "원핫은 단어마다 **1의 자리**만 다르다",
      narration: "어휘가 고양이, 강아지, 행성 셋이면 고양이는 (1,0,0), 강아지는 (0,1,0), 행성은 (0,0,1)이다. 1이 서로 다른 자리에 있다.",
      mentions: ["고양이", "강아지", "행성", "(1,0,0)", "(0,1,0)", "(0,0,1)"],
    },
    {
      label: "내적",
      title: "서로 다른 단어끼리는 내적이 모두 0이다",
      subtitle: "가까움이 들어갈 자리가 없다",
      diagram: {
        nodes: [cat("(1,0,0)"), dog("(0,1,0)"), planet("(0,0,1)")],
        edges: [{ from: "cat", to: "dog", dir: "none" }, { from: "cat", to: "planet", label: "내적 0", dir: "none" }],
        marks: [{ x: C[1] + 64, y: R[1] + 23, text: "강아지도 내적 0", tone: "accent", anchor: "middle" }],
        highlight: [],
      },
      takeaway: "고양이와 강아지도, 고양이와 행성도 **똑같이 0**이다",
      narration: "고양이와 행성은 내적 0이고, 고양이와 강아지도 내적 0이다. 원핫으로는 강아지와 행성 가운데 어느 쪽이 더 가까운지 가를 수 없다.",
      mentions: ["고양이", "강아지", "행성", "내적 0"],
    },
    {
      label: "주변 세기",
      title: "곁에 나온 말을 세어 표를 채운다",
      subtitle: "열 이름은 반려·먹이·공전",
      diagram: {
        nodes: [cat("[4, 3, 0]"), dog("[3, 4, 0]"), planet("[0, 0, 5]"), { id: "cols", label: "열 이름", role: "반려·먹이·공전", x: C[1], y: R[1], tone: "store" }],
        edges: [],
        highlight: ["cols"],
      },
      takeaway: "고양이와 강아지의 **빈도 행**은 서로 닮았다",
      narration: "열 이름이 반려·먹이·공전이면 곁에 나온 횟수로 고양이는 [4, 3, 0], 강아지는 [3, 4, 0], 행성은 [0, 0, 5]를 얻는다.",
      mentions: ["열 이름", "반려·먹이·공전", "고양이", "강아지", "행성", "[4, 3, 0]", "[3, 4, 0]", "[0, 0, 5]"],
    },
    {
      label: "겹침",
      title: "문맥을 나눠 가진 정도가 가까움이 된다",
      subtitle: "고양이와 강아지는 겹치고 행성은 다른 쪽이다",
      diagram: {
        nodes: [cat("[4, 3, 0]"), dog("[3, 4, 0]"), planet("[0, 0, 5]", "muted"), { id: "ctx", label: "문맥 공유", role: "반려·먹이", x: C[1], y: R[1], tone: "accent" }],
        edges: [{ from: "dog", to: "ctx", dir: "none" }, { from: "cat", to: "planet", label: "공유 없음", dir: "none", dashed: true }],
        highlight: ["ctx"],
      },
      takeaway: "**문맥 공유**가 가까움을 만든다",
      narration: "고양이와 강아지는 반려와 먹이를 함께 쓰는 문맥 공유가 크다. 행성은 공전 쪽에만 있어서 고양이와는 공유 없음이다.",
      mentions: ["고양이", "강아지", "행성", "문맥 공유", "공유 없음"],
    },
    {
      label: "한계",
      title: "문맥이 겹쳐도 뜻이 같은 것은 아니다",
      subtitle: "반대말도 문맥을 공유한다",
      diagram: {
        nodes: [cat("[4, 3, 0]", "muted"), dog("[3, 4, 0]", "muted"), { id: "opp", label: "높다·낮다", role: "뜻은 반대", x: C[0], y: R[1], tone: "warn" }, { id: "ctx", label: "문맥 공유", role: "같은 문맥", x: C[1], y: R[1], tone: "muted" }],
        edges: [{ from: "ctx", to: "opp", dir: "none" }],
        highlight: ["opp"],
      },
      takeaway: "**높다·낮다**는 문맥을 나눠도 뜻이 반대다",
      narration: "온도가 높다와 온도가 낮다는 많은 문맥 공유를 보이지만 뜻은 반대이다. 가까움은 문맥이 비슷하다는 말까지만 한다.",
      mentions: ["높다·낮다", "뜻은 반대", "문맥 공유"],
    },
  ],
};
