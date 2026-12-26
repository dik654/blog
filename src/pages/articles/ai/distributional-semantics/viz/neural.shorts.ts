import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: #neural-approach — 같은 관측쌍을 행렬로 압축하면 PPMI+SVD, 예측으로 압축하면 SGNS.
 * 숫자는 본문 그대로: 고양이·반려 PMI≈0.439, 잡음 표본 k=5, 0.439−ln 5≈−1.171.
 * 마지막 장면은 같은 절의 후반부(static vs contextual, bank 두 문장).
 */
const n = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });

export const DISTRIBUTIONAL_SGNS_SHORT: ShortExplainerSpec = {
  id: "dist-sgns-head",
  tag: "예측으로 압축 · SGNS",
  question: "같은 관측쌍을 예측 문제로 풀면 어떤 점수가 학습될까?",
  scenes: [
    {
      label: "같은 쌍",
      title: "행렬 경로는 쌍을 먼저 표로 만든다",
      subtitle: "PPMI에 SVD를 붙이는 방법",
      diagram: {
        nodes: [n("pair", "고양이·반려", "19쌍 중 4쌍", C[0], R[0], "store"), n("mat", "행렬 경로", "PPMI+SVD", C[1], R[0], "accent"), n("vec", "단어 벡터", "짧은 좌표", C[1], R[1], "store")],
        edges: [{ from: "pair", to: "mat" }, { from: "mat", to: "vec" }],
        pulses: [{ from: "pair", to: "mat", kind: "payload" }],
        highlight: ["mat"],
      },
      takeaway: "**행렬 경로**는 표를 먼저 만들고 나눈다",
      narration: "고양이·반려는 19쌍 중 4쌍이다. 행렬 경로는 이런 쌍을 PPMI+SVD, 곧 표로 모은 뒤 압축해서 짧은 좌표의 단어 벡터를 얻는다.",
      mentions: ["고양이·반려", "19쌍 중 4쌍", "행렬 경로", "PPMI+SVD", "단어 벡터"],
    },
    {
      label: "예측 경로",
      title: "SGNS는 쌍을 뽑으며 곧바로 학습한다",
      subtitle: "표를 만들지 않는다",
      diagram: {
        nodes: [n("pair", "고양이·반려", "19쌍 중 4쌍", C[0], R[0], "store"), n("mat", "행렬 경로", "PPMI+SVD", C[1], R[0], "muted"), n("sgns", "예측 경로", "SGNS", C[0], R[1], "accent"), n("vec", "단어 벡터", "짧은 좌표", C[1], R[1], "store")],
        edges: [{ from: "pair", to: "mat", dir: "none" }, { from: "pair", to: "sgns" }, { from: "sgns", to: "vec" }],
        pulses: [{ from: "pair", to: "sgns", kind: "payload" }],
        highlight: ["sgns"],
      },
      takeaway: "**예측 경로**는 표 없이 쌍만 뽑아 학습한다",
      narration: "예측 경로의 SGNS는 전역 행렬을 먼저 만들지 않는다. 관측쌍을 표본으로 뽑아 진짜 쌍인지 맞히며 행렬 경로와 같은 단어 벡터를 학습한다.",
      mentions: ["예측 경로", "SGNS", "행렬 경로", "단어 벡터"],
    },
    {
      label: "잡음 표본",
      title: "가짜 쌍을 다섯 개 섞어 구별시킨다",
      subtitle: "positive 하나에 negative k=5",
      diagram: {
        nodes: [n("pair", "고양이·반려", "19쌍 중 4쌍", C[0], R[0], "muted"), n("sgns", "예측 경로", "SGNS", C[0], R[1]), n("noise", "잡음 표본", "한 쌍당 5개", C[1], R[1], "accent")],
        edges: [{ from: "pair", to: "sgns" }, { from: "noise", to: "sgns" }],
        pulses: [{ from: "noise", to: "sgns", kind: "payload" }],
        highlight: ["noise"],
      },
      takeaway: "**잡음 표본**은 한 쌍당 다섯 개를 뽑는다",
      narration: "SGNS는 주변 단어의 관측 비율대로 잡음 표본을 한 쌍당 5개 뽑아 진짜 쌍과 이진 분류를 시킨다.",
      mentions: ["잡음 표본", "한 쌍당 5개", "SGNS"],
    },
    {
      label: "최적 점수",
      title: "최적 점수는 연관도에서 ln 5만큼 내려간다",
      subtitle: "0.439 − ln 5 ≈ −1.171",
      diagram: {
        nodes: [n("pmi", "연관도", "PMI ≈ 0.439", C[0], R[0], "store"), n("score", "최적 점수", "≈ −1.171", C[0], R[1], "accent"), n("noise", "잡음 표본", "한 쌍당 5개", C[1], R[1])],
        edges: [{ from: "pmi", to: "score", label: "−ln 5" }, { from: "noise", to: "score" }],
        pulses: [{ from: "noise", to: "score", kind: "payload" }],
        highlight: ["pmi", "score"],
      },
      takeaway: "양의 연관도도 **−1.171**까지 내려갈 수 있다",
      narration: "각 쌍의 점수를 독립적으로 최적화한다고 가정하면 최적 점수는 연관도 0.439에서 −ln 5를 더한 −1.171이다. 양의 연관도도 음수가 될 수 있다.",
      mentions: ["연관도", "0.439", "최적 점수", "−1.171", "−ln 5"],
    },
    {
      label: "정확한 등식?",
      title: "이 값은 해석의 기준이지 칸마다의 보증은 아니다",
      subtitle: "독립 칸 최적값 근사",
      diagram: {
        nodes: [n("score", "최적 점수", "≈ −1.171", C[0], R[0], "muted"), n("limit", "실제 학습", "유한 차원·SGD", C[1], R[1], "warn"), n("shared", "공유 파라미터", "칸끼리 충돌", C[0], R[1], "warn")],
        edges: [{ from: "score", to: "limit", dashed: true }, { from: "score", to: "shared", dashed: true }],
        highlight: ["limit", "shared"],
      },
      takeaway: "칸마다 **−1.171**에 정확히 맞는다는 보증은 없다",
      narration: "최적 점수 −1.171은 칸을 독립으로 본 값이다. 실제로는 유한 차원·SGD에서 모든 쌍이 공유 파라미터를 쓰므로 한 칸을 맞추는 갱신이 다른 칸과 충돌한다.",
      mentions: ["최적 점수", "−1.171", "공유 파라미터", "유한 차원·SGD"],
    },
    {
      label: "문맥 모델",
      title: "정적 표는 bank에 벡터 하나, 문맥 모델은 문장마다 다시 계산한다",
      subtitle: "은행 대출 문장과 강둑 문장",
      diagram: {
        nodes: [{ ...n("static", "정적 표", "bank 하나", C[0], R[0]), w: 284 }, { ...n("ctx", "문맥 모델", "bank 둘", C[0], R[1], "accent"), w: 284 }],
        edges: [{ from: "static", to: "ctx", dir: "none" }],
        highlight: ["static", "ctx"],
      },
      takeaway: "**문맥 모델**은 같은 bank를 문장마다 다시 계산한다",
      narration: "정적 표는 은행 문장이든 강둑 문장이든 bank 하나의 벡터를 조회한다. 문맥 모델은 문장 안의 다른 말을 읽고 bank 둘을 따로 계산한다.",
      mentions: ["정적 표", "문맥 모델", "bank 하나", "bank 둘"],
    },
    {
      label: "가정은 그대로",
      title: "문맥 모델도 사용 패턴에서 배운다",
      subtitle: "더 넓은 문맥과 더 복잡한 목적함수",
      diagram: {
        nodes: [{ ...n("static", "정적 표", "bank 하나", C[0], R[0], "muted"), w: 284 }, { ...n("ctx", "문맥 모델", "bank 둘", C[0], R[1]), w: 284 }, { ...n("assume", "분포 가정", "사용 패턴을 학습", C[0], R[2], "store"), w: 284 }],
        edges: [{ from: "static", to: "ctx", dir: "none" }, { from: "ctx", to: "assume" }],
        highlight: ["assume"],
      },
      takeaway: "달라진 것은 **문맥의 범위**이지 분포 가정이 아니다",
      narration: "문맥 모델이 쓰는 방법은 다르지만 분포 가정이 사라지는 것은 아니다. 더 넓은 문맥과 더 복잡한 목적함수에서 사용 패턴을 학습한다.",
      mentions: ["분포 가정", "사용 패턴을 학습", "문맥 모델"],
    },
  ],
};
