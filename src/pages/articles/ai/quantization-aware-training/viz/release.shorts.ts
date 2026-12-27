import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 본문 대응: #release. 학습 graph의 점수와 변환한 artifact의 검증을 나눈다. 값은 본문 서술 그대로다. */
const N = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x: C[col], y: R[row], tone });

export const QAT_RELEASE_SHORT: ShortExplainerSpec = {
  id: "qat-release",
  tag: "release",
  question: "무엇을 다시 잴까?",
  scenes: [
    {
      label: "학습",
      title: "fake-quant 점수만으로는 release하지 않는다",
      subtitle: "학습 graph의 결과",
      diagram: { nodes: [N("fq", "fake-quant", "학습 점수", 0, 0, "accent"), N("re", "다시 검증", "실제 kernel", 0, 1, "muted")], highlight: ["fq"] },
      takeaway: "**fake-quant** 점수는 학습 graph에서 잰 값이다",
      narration: "학습 중에 잰 fake-quant checkpoint의 점수는 실제 배포 파일을 확인한 값이 아니다.",
      mentions: ["fake-quant"],
    },
    {
      label: "변환",
      title: "실제 operator와 packing으로 바꾼다",
      subtitle: "fallback op와 kernel 기록",
      diagram: {
        nodes: [N("fq", "fake-quant", "학습 점수", 0, 0), N("cv", "변환 결과", "packing", 1, 0, "accent"), N("log", "기록", "fallback·kernel", 1, 1, "store")],
        edges: [{ from: "fq", to: "cv" }, { from: "cv", to: "log" }],
        pulses: [{ from: "fq", to: "cv", kind: "payload" }],
        highlight: ["cv", "log"],
      },
      takeaway: "**변환 결과**에는 fallback과 kernel revision이 붙는다",
      narration: "학습 graph를 배포 가능한 operator와 packing으로 바꾼 것이 변환 결과이고, fallback op와 kernel revision을 함께 기록한다.",
      mentions: ["변환 결과", "fallback", "kernel"],
    },
    {
      label: "재검증",
      title: "실제 kernel 경로에서 다시 잰다",
      subtitle: "배포 전 마지막 확인",
      diagram: {
        nodes: [N("fq", "fake-quant", "학습 점수", 0, 0), N("cv", "변환 결과", "packing", 1, 0), N("log", "기록", "fallback·kernel", 1, 1, "store"), N("re", "다시 검증", "실제 kernel", 0, 1, "accent")],
        edges: [{ from: "fq", to: "cv" }, { from: "cv", to: "log" }, { from: "log", to: "re" }],
        pulses: [{ from: "log", to: "re", kind: "request" }],
        highlight: ["re"],
      },
      takeaway: "**다시 검증**한 결과로 release를 판단한다",
      narration: "마지막에는 변환한 artifact를 실제 kernel 경로에서 다시 검증하고, 그 결과로 배포를 판단한다.",
      mentions: ["다시 검증", "kernel"],
    },
  ],
};
