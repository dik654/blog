import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: training(5절 점수기를 어떻게 가르칠까). 숫자는 DeepSeek-V3.2 기술 보고서(저자 보고)와 본문의 곱셈이다.
 *   준비 구간: 학습률 10⁻³, 1,000스텝 × 시퀀스 16개 × 131,072토큰 = 약 21억 토큰, 인덱서만 학습(KL 손실).
 *   선택 구간: 학습률 7.3×10⁻⁶, 15,000스텝 × 시퀀스 480개 × 131,072토큰 = 약 9,437억 토큰(준비 구간의 약 450배), 쿼리마다 2,048칸.
 *   선택 구간에서 인덱서 입력은 계산 그래프에서 끊는다(detach).
 */

const DENSE = (tone: ShortNode["tone"] = "store"): ShortNode => ({ id: "dense", label: "밀집 어텐션", role: "이미 분포를 만듦", x: C[0], y: R[0], tone });
const INDEXER = (tone: ShortNode["tone"] = "base"): ShortNode => ({ id: "idx", label: "인덱서", role: "점수 분포", x: C[1], y: R[0], tone });

export const LEARNED_SPARSE_TRAIN_SHORT: ShortExplainerSpec = {
  id: "learned-sparse-train",
  tag: "긴 문맥 · 점수기 학습",
  question: "정답표가 없는 점수기는 어떤 순서로 가르칠까?",
  scenes: [
    {
      label: "정답",
      title: "밀집 어텐션의 분포가 정답이다",
      subtitle: "고를 칸을 알려 주는 정답표는 없다",
      diagram: {
        nodes: [DENSE(), INDEXER()],
        edges: [{ from: "dense", to: "idx", label: "닮게" }],
        marks: [{ x: 144, y: R[1] + 24, text: "두 분포의 거리 = KL 손실", tone: "accent", anchor: "middle" }],
        highlight: ["dense", "idx"],
      },
      takeaway: "인덱서가 **밀집 어텐션**을 닮도록 가르친다",
      narration: "정답표가 없으니 밀집 어텐션이 이미 만드는 분포를 정답으로 삼아, 인덱서의 점수 분포와의 거리(KL 손실)를 줄인다.",
      mentions: ["밀집 어텐션", "인덱서"],
    },
    {
      label: "준비",
      title: "먼저 인덱서만 학습한다",
      subtitle: "준비 구간",
      diagram: {
        nodes: [DENSE("muted"), INDEXER("muted"), { id: "warm", label: "준비 구간", role: "인덱서만 학습", x: C[0], y: R[1], tone: "accent" }, { id: "warmtok", label: "약 21억 토큰", role: "학습률 10⁻³", x: C[1], y: R[1], tone: "accent" }],
        edges: [{ from: "warm", to: "warmtok", dir: "none" }],
        marks: [{ x: 144, y: R[2] + 24, text: "1,000스텝 × 16개 × 128K", tone: "muted", anchor: "middle" }],
        highlight: ["warm", "warmtok"],
      },
      takeaway: "**준비 구간**은 약 21억 토큰이다",
      narration: "밀집 어텐션은 그대로 두고 인덱서만 학습한다. 1,000스텝에 스텝마다 128K 시퀀스 16개를 먹여 약 21억 토큰이다.",
      mentions: ["준비 구간", "약 21억 토큰"],
    },
    {
      label: "선택",
      title: "이어서 고르기를 켜고 전부 학습한다",
      subtitle: "선택 구간",
      diagram: {
        nodes: [{ id: "warm", label: "준비 구간", role: "약 21억 토큰", x: C[0], y: R[0], tone: "muted" }, { id: "pick", label: "선택 구간", role: "쿼리마다 2,048칸", x: C[1], y: R[0], tone: "accent" }, { id: "picktok", label: "약 9,437억 토큰", role: "학습률 7.3×10⁻⁶", x: C[1], y: R[1], tone: "accent" }],
        edges: [{ from: "warm", to: "pick" }, { from: "pick", to: "picktok", dir: "none" }],
        marks: [{ x: 144, y: R[2] + 24, text: "15,000스텝 × 480개 × 128K", tone: "muted", anchor: "middle" }, { x: 144, y: R[3] + 24, text: "준비 구간의 약 450배", tone: "warn", anchor: "middle" }],
        highlight: ["pick", "picktok"],
      },
      takeaway: "**선택 구간**은 준비 구간의 약 450배다",
      narration: "학습률을 7.3×10⁻⁶으로 낮추고 쿼리마다 2,048칸만 고르게 하면서 모든 파라미터를 학습한다. 15,000스텝에 스텝마다 시퀀스 480개라 약 9,437억 토큰이다.",
      mentions: ["선택 구간", "약 9,437억 토큰"],
    },
    {
      label: "끊기",
      title: "선택 구간에서는 학습 신호가 갈린다",
      subtitle: "인덱서 입력은 detach",
      diagram: {
        nodes: [{ id: "idx", label: "인덱서", role: "KL 손실만 받음", x: C[0], y: R[0], tone: "accent" }, { id: "body", label: "모델 본체", role: "언어 모델링 손실만", x: C[1], y: R[0], tone: "store" }],
        edges: [{ from: "idx", to: "body", dashed: true, dir: "none" }],
        marks: [{ x: 144, y: R[1] + 24, text: "사이를 끊음(detach)", tone: "warn", anchor: "middle" }, { x: 144, y: R[2] + 24, text: "본체는 고른 칸을 읽고 배움", tone: "muted", anchor: "middle" }],
        highlight: ["body"],
      },
      takeaway: "인덱서와 **모델 본체**는 서로의 손실을 받지 않는다",
      narration: "인덱서의 입력을 계산 그래프에서 끊어 두니, 인덱서는 본 어텐션을 흉내 내는 손실로만 배우고 모델 본체는 인덱서가 고른 칸으로 언어 모델링 손실만 받는다.",
      mentions: ["인덱서", "모델 본체"],
    },
  ],
};
