import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
// 격자 상수는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: overview(질의와 정답) → easy(무작위는 이미 멀다) → mine(헷갈리는 조각) → mine(문턱) → train → index.
 * 숫자: 정답 0.84, 문턱 0.84 × 0.95 = 0.798, 남는 음성 0.78·0.74·0.70은 본문 Negatives 절의 손 계산(가정).
 */
const QUERY: ShortNode = { id: "query", label: "질의", role: "사람이 쓴 말", x: C[0], y: R[0] };
const POS: ShortNode = { id: "pos", label: "정답 조각", role: "위키 문단", x: C[1], y: R[0], tone: "store" };
const RAND: ShortNode = { id: "rand", label: "무작위 조각", role: "이미 멀다", x: C[0], y: R[1], tone: "muted" };
const HARD: ShortNode = { id: "hard", label: "헷갈리는 조각", role: "점수 0.78", x: C[1], y: R[1], tone: "warn" };
const LINE: ShortNode = { id: "line", label: "문턱", role: "정답의 95%", x: C[1], y: R[2], tone: "accent" };
const TRAIN: ShortNode = { id: "train", label: "학습", role: "정답을 당김", x: C[0], y: R[2], tone: "accent" };
const INDEX: ShortNode = { id: "index", label: "문서 색인", role: "통째로 새로", x: C[0], y: R[3], tone: "warn" };

export const NEGATIVE_PATH_SHORT: ShortExplainerSpec = {
  id: "embedding-hard-negative-path",
  tag: "검색 임베딩 한 건",
  question: "어떤 조각을 음성 예로 골라야 검색 임베딩이 배울까?",
  scenes: [
    {
      label: "정답",
      title: "질의에는 당겨 올 정답 조각이 있습니다",
      subtitle: "질의와 정답 조각이 한 쌍입니다",
      diagram: {
        nodes: [QUERY, POS],
        edges: [{ from: "query", to: "pos" }],
        pulses: [{ from: "query", to: "pos", kind: "request" }],
        marks: [{ x: 144, y: 66, text: "가깝게 만들 쌍", tone: "muted", anchor: "middle" }, { x: 144, y: 100, text: "점수 0.84(가정)", tone: "base", anchor: "middle" }],
        highlight: ["pos"],
      },
      takeaway: "정답 쌍의 점수를 **0.84**에서 더 올립니다",
      narration: "질의와 정답 조각은 가깝게 만들 쌍이고 지금 점수는 가정으로 0.84입니다.",
      mentions: ["질의", "정답 조각", "0.84"],
    },
    {
      label: "쉬운 음성",
      title: "무작위로 고른 조각은 이미 멀리 있습니다",
      subtitle: "밀어낼 것이 없습니다",
      diagram: {
        nodes: [QUERY, POS, RAND],
        edges: [{ from: "query", to: "pos" }, { from: "query", to: "rand", dashed: true, label: "멂" }],
        highlight: ["rand"],
      },
      takeaway: "무작위 조각은 이미 멀어 **배울 것이 없습니다**",
      narration: "무작위 조각은 질의와 이미 멀어서 이 조각으로는 모델이 고칠 것이 거의 없습니다.",
      mentions: ["무작위 조각"],
    },
    {
      label: "헷갈림",
      title: "정답과 비슷한 조각이 진짜 연습 상대입니다",
      subtitle: "기존 모델이 상위로 올리는 조각",
      diagram: {
        nodes: [QUERY, POS, RAND, HARD],
        edges: [{ from: "query", to: "pos" }, { from: "query", to: "rand", dashed: true }, { from: "query", to: "hard" }],
        pulses: [{ from: "query", to: "hard", kind: "request" }],
        highlight: ["hard"],
      },
      takeaway: "**헷갈리는 조각**만 배울 거리를 줍니다",
      narration: "기존 모델이 상위로 올린 헷갈리는 조각은 정답에 가까워서 밀어낼 때 배우는 것이 있습니다.",
      mentions: ["헷갈리는 조각"],
    },
    {
      label: "문턱",
      title: "너무 가까운 조각은 정답일 수 있어 뺍니다",
      subtitle: "정답 점수의 95% 선 안쪽은 제외",
      diagram: {
        nodes: [QUERY, POS, RAND, HARD, LINE],
        edges: [{ from: "query", to: "pos" }, { from: "query", to: "rand", dashed: true }, { from: "query", to: "hard" }, { from: "hard", to: "line", label: "거름" }],
        pulses: [{ from: "hard", to: "line", kind: "payload" }],
        highlight: ["line"],
      },
      takeaway: "정답의 **95%** 위는 음성 예에서 뺍니다",
      narration: "정답 점수의 95%보다 높은 조각은 사실 정답일 수 있으니 문턱 안쪽은 음성 예에서 뺍니다.",
      mentions: ["문턱", "정답의 95%"],
    },
    {
      label: "학습",
      title: "남은 음성 예를 밀고 정답을 당깁니다",
      subtitle: "한 배치에 질의마다 음성 셋",
      diagram: {
        nodes: [QUERY, POS, RAND, HARD, LINE, TRAIN],
        edges: [{ from: "query", to: "pos" }, { from: "query", to: "rand", dashed: true }, { from: "query", to: "hard" }, { from: "hard", to: "line" }, { from: "line", to: "train" }],
        pulses: [{ from: "line", to: "train", kind: "payload" }],
        highlight: ["train"],
      },
      takeaway: "걸러진 음성 예로 **학습**하면 정답이 가까워집니다",
      narration: "문턱을 통과한 음성 예가 학습으로 들어가 정답을 당기고 헷갈린 조각을 밉니다.",
      mentions: ["학습"],
    },
    {
      label: "색인",
      title: "모델이 바뀌면 문서 색인도 새로 만듭니다",
      subtitle: "벡터가 전부 달라집니다",
      diagram: {
        nodes: [QUERY, POS, RAND, HARD, LINE, TRAIN, INDEX],
        edges: [{ from: "query", to: "pos" }, { from: "query", to: "rand", dashed: true }, { from: "query", to: "hard" }, { from: "hard", to: "line" }, { from: "line", to: "train" }, { from: "train", to: "index", label: "모델 교체" }],
        pulses: [{ from: "train", to: "index", kind: "payload" }],
        highlight: ["index"],
      },
      takeaway: "학습이 끝나면 **문서 색인**을 통째로 다시 만듭니다",
      narration: "모델 교체가 끝나면 문서 벡터가 전부 달라지므로 문서 색인을 통째로 새로 만들어야 합니다.",
      mentions: ["문서 색인", "모델 교체"],
    },
  ],
};
