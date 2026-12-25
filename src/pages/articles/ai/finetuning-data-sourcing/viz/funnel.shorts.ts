import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
// 격자 상수는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: funnel(3절). 숫자는 ../../finetuning-data-sourcing.tsx 머리 주석의 공유 숫자표(모두 설명용 가정):
 * 12만 → 4.1만 → 3.3만 → 1.9만, 평가셋 200을 먼저 떼고, 3,000건 층화 추출, 사람 검수 합격 2,200.
 */
const LOG = (wide = false): ShortNode => ({ id: "log", label: "기록 12만", role: "허락받은 질문", x: C[0], y: R[0], w: wide ? 284 : undefined, tone: "store" });
const SOLVED: ShortNode = { id: "solved", label: "해결 표시", role: "4.1만", x: C[1], y: R[0] };
const PII: ShortNode = { id: "pii", label: "개인정보", role: "3.3만", x: C[1], y: R[1] };
const DEDUP: ShortNode = { id: "dedup", label: "중복 제거", role: "1.9만", x: C[0], y: R[1] };
const EVAL: ShortNode = { id: "eval", label: "평가셋", role: "200건", x: C[0], y: R[2], tone: "store" };
const STRAT: ShortNode = { id: "strat", label: "층화 추출", role: "3,000건", x: C[1], y: R[2] };
const REVIEW: ShortNode = { id: "review", label: "사람 검수", role: "합격 2,200", x: C[1], y: R[3], tone: "accent" };

export const FINETUNING_FUNNEL_SHORT: ShortExplainerSpec = {
  id: "finetuning-data-funnel",
  tag: "자료 모으기 · 건수",
  question: "기록이 12만 건이면 학습에 쓸 수 있는 건 몇 건일까?",
  scenes: [
    {
      label: "기록",
      title: "기록 12만 건이 있습니다",
      subtitle: "동의한 범위 안의 질문과 답입니다(가정)",
      diagram: { nodes: [LOG(true)], marks: [{ x: 144, y: 110, text: "쓸 수 있는 건 몇 건일까?", anchor: "middle" }], highlight: ["log"] },
      takeaway: "가진 건수는 **12만**입니다",
      narration: "서비스에 쌓인 기록 12만 건이 있다고 합시다. 이용자가 학습 이용에 동의한 범위의 질문과 답이라는 가정입니다.",
      mentions: ["기록 12만"],
    },
    {
      label: "해결",
      title: "답이 좋았다는 표시가 있는 것만 남깁니다",
      subtitle: "표시가 없는 답은 정답인지 알 수 없습니다",
      diagram: {
        nodes: [LOG(), SOLVED],
        edges: [{ from: "log", to: "solved", label: "거름" }],
        pulses: [{ from: "log", to: "solved", kind: "payload" }],
        marks: [{ x: 144, y: 120, text: "12만 중 34%만 남음", anchor: "middle" }],
        highlight: ["solved"],
      },
      takeaway: "해결 표시가 있는 **4.1만**만 남습니다",
      narration: "상담이 해결로 끝났다고 표시된 기록만 남기면 4.1만 건입니다. 표시가 없는 답은 학습 정답으로 쓸 근거가 없습니다.",
      mentions: ["해결 표시", "4.1만"],
    },
    {
      label: "개인정보",
      title: "개인정보가 남은 채널은 통째로 뺍니다",
      subtitle: "검수 표본에서 잔존이 많았던 채널입니다",
      diagram: {
        nodes: [LOG(), SOLVED, PII],
        edges: [{ from: "log", to: "solved", dir: "none" }, { from: "solved", to: "pii", label: "제외", labelSide: "flip" }],
        pulses: [{ from: "solved", to: "pii", kind: "payload" }],
        highlight: ["pii"],
      },
      takeaway: "한 채널을 빼 **3.3만**이 됩니다",
      narration: "사람이 표본을 읽어 보니 한 채널에서 개인정보가 지워지지 않은 채 남았습니다. 그 채널을 빼면 3.3만 건입니다.",
      mentions: ["개인정보", "3.3만"],
    },
    {
      label: "중복",
      title: "거의 같은 질문을 하나로 줄입니다",
      subtitle: "같은 안내 질문이 수천 번 반복됩니다",
      diagram: {
        nodes: [LOG(), SOLVED, PII, DEDUP],
        edges: [
          { from: "log", to: "solved", dir: "none" },
          { from: "solved", to: "pii", dir: "none" },
          { from: "pii", to: "dedup", label: "겹침" },
        ],
        pulses: [{ from: "pii", to: "dedup", kind: "payload" }],
        highlight: ["dedup"],
      },
      takeaway: "중복을 지우면 **1.9만**입니다",
      narration: "거의 같은 질문을 하나로 묶는 중복 제거를 하면 1.9만 건이 남습니다. 자주 묻는 질문일수록 많이 줄어듭니다.",
      mentions: ["중복 제거", "1.9만"],
    },
    {
      label: "평가셋",
      title: "평가용 200건을 먼저 떼어 둡니다",
      subtitle: "이 건들은 어떤 학습에도 들어가지 않습니다",
      diagram: {
        nodes: [LOG(), SOLVED, PII, DEDUP, EVAL],
        edges: [
          { from: "log", to: "solved", dir: "none" },
          { from: "solved", to: "pii", dir: "none" },
          { from: "pii", to: "dedup", dir: "none" },
          { from: "dedup", to: "eval", label: "먼저 떼기" },
        ],
        pulses: [{ from: "dedup", to: "eval", kind: "payload" }],
        highlight: ["eval"],
      },
      takeaway: "평가용 **200건**은 학습보다 먼저 정합니다",
      narration: "중복을 지운 1.9만 건에서 평가셋 200건을 먼저 따로 둡니다. 학습 자료를 고른 뒤에 떼면 같은 질문이 양쪽에 들어갑니다.",
      mentions: ["평가셋", "200건"],
    },
    {
      label: "층화",
      title: "남은 것에서 의도별로 3,000건을 뽑습니다",
      subtitle: "의도 6종이 고르게 들어가게 뽑습니다",
      diagram: {
        nodes: [LOG(), SOLVED, PII, DEDUP, EVAL, STRAT],
        edges: [
          { from: "log", to: "solved", dir: "none" },
          { from: "solved", to: "pii", dir: "none" },
          { from: "pii", to: "dedup", dir: "none" },
          { from: "dedup", to: "eval", dir: "none" },
          { from: "eval", to: "strat" },
        ],
        pulses: [{ from: "eval", to: "strat", kind: "payload" }],
        highlight: ["strat"],
      },
      takeaway: "층화로 뽑은 **3,000건**을 사람이 읽습니다",
      narration: "평가셋을 뗀 나머지에서 의도 6종이 고르게 들어가도록 층화 추출로 3,000건을 뽑습니다. 사람이 읽을 수 있는 크기입니다.",
      mentions: ["층화 추출", "3,000건"],
    },
    {
      label: "검수",
      title: "사람이 읽어 합격한 2,200건이 자료입니다",
      subtitle: "12만 건 중 약 1.8%입니다",
      diagram: {
        nodes: [LOG(), SOLVED, PII, DEDUP, EVAL, STRAT, REVIEW],
        edges: [
          { from: "log", to: "solved", dir: "none" },
          { from: "solved", to: "pii", dir: "none" },
          { from: "pii", to: "dedup", dir: "none" },
          { from: "dedup", to: "eval", dir: "none" },
          { from: "eval", to: "strat", dir: "none" },
          { from: "strat", to: "review", label: "합격", labelSide: "flip" },
        ],
        pulses: [{ from: "strat", to: "review", kind: "payload" }],
        highlight: ["review"],
      },
      takeaway: "쓸 수 있는 건수는 **2,200**입니다",
      narration: "사람 검수로 3,000건을 읽어 합격 2,200건이 남았습니다. 가진 12만 건이 아니라 합격한 2,200건이 이 자료의 크기입니다.",
      mentions: ["사람 검수", "합격 2,200"],
    },
  ],
};
