import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: practice(8절 배포 관행이 바뀌었다). 모두 공급자·저자 보고이며 초록·요약 수준이다.
 *   직접 변환(2023, 마이크로스케일링 논문): LLaMA-7B wikitext 퍼플렉시티 9.488 → 27.201.
 *   후처리: DeepSeek-R1-0528을 FP8에서 NVFP4로, 주요 언어 과제 정확도 저하 1% 이하(NVIDIA 자기 보고, 한 모델).
 *   양자화 인지 학습: DeepSeek-V4 보고서, MoE 전문가 가중치와 인덱서 쿼리·키 경로. 품질 영향은 보고되지 않음.
 *   사전학습: 12B 모델 10조 토큰을 NVFP4로(초록 수준, 저자 평가).
 */

const DIRECT = (tone: ShortNode["tone"] = "warn"): ShortNode => ({ id: "direct", label: "직접 변환", role: "학습 없이 4비트", x: C[0], y: R[0], tone });
const POST = (tone: ShortNode["tone"] = "accent"): ShortNode => ({ id: "post", label: "후처리", role: "8비트 → 4비트", x: C[1], y: R[0], tone });
const AWARE = (tone: ShortNode["tone"] = "accent"): ShortNode => ({ id: "aware", label: "인지 학습", role: "오차를 학습에 노출", x: C[0], y: R[1], tone });

export const FP4_DEPLOY_PATHS_SHORT: ShortExplainerSpec = {
  id: "fp4-deploy-paths",
  tag: "4비트 · 배포 관행",
  question: "4비트 모델은 어떤 길로 만들어지게 됐나?",
  scenes: [
    {
      label: "직접",
      title: "학습 없이 바로 바꾸면 품질이 크게 떨어졌습니다",
      subtitle: "2023년 시점의 4비트 형식",
      diagram: {
        nodes: [DIRECT()],
        marks: [{ x: 144, y: R[1] + 24, text: "LLaMA-7B 퍼플렉시티", tone: "muted", anchor: "middle" }, { x: 144, y: R[2] + 24, text: "9.488 → 27.201", tone: "warn", anchor: "middle" }],
        highlight: ["direct"],
      },
      takeaway: "**직접 변환**은 퍼플렉시티를 3배 가까이 올렸습니다",
      narration: "2023년 논문은 4비트 블록 형식을 학습 없이 그대로 적용하면 LLaMA-7B의 퍼플렉시티가 9.488에서 27.201로 오른다고 보였습니다.",
      mentions: ["직접 변환", "27.201"],
    },
    {
      label: "후처리",
      title: "학습이 끝난 8비트 체크포인트를 4비트로 바꿉니다",
      subtitle: "첫째 길",
      diagram: {
        nodes: [DIRECT("muted"), POST()],
        marks: [{ x: 144, y: R[1] + 24, text: "정확도 저하 1% 이하", tone: "accent", anchor: "middle" }, { x: 144, y: R[2] + 24, text: "NVIDIA 자기 보고 · 한 모델", tone: "warn", anchor: "middle" }],
        highlight: ["post"],
      },
      takeaway: "**후처리**는 한 모델에서 1% 이하 저하를 보고합니다",
      narration: "NVIDIA는 DeepSeek-R1-0528을 FP8에서 NVFP4로 바꿔 주요 언어 과제의 정확도 저하가 1% 이하였다고 보고합니다. 공급자 자기 보고이고 한 모델의 결과입니다.",
      mentions: ["후처리", "1% 이하"],
    },
    {
      label: "인지",
      title: "양자화 오차를 학습에 노출합니다",
      subtitle: "둘째 길",
      diagram: {
        nodes: [DIRECT("muted"), POST("muted"), AWARE()],
        marks: [{ x: 144, y: R[2] + 24, text: "V4: 전문가 가중치·인덱서 경로", tone: "accent", anchor: "middle" }, { x: 144, y: R[3] + 24, text: "품질 영향은 보고되지 않음", tone: "warn", anchor: "middle" }],
        highlight: ["aware"],
      },
      takeaway: "**인지 학습**은 후속 학습에서 4비트를 미리 겪게 합니다",
      narration: "DeepSeek-V4 보고서는 후속 학습 구간에서 전문가 가중치와 인덱서의 쿼리·키 경로에 FP4 양자화 인지 학습을 넣었습니다. 품질 영향은 따로 보고하지 않았습니다.",
      mentions: ["인지 학습", "전문가"],
    },
    {
      label: "사전학습",
      title: "처음부터 4비트로 학습합니다",
      subtitle: "셋째 길",
      diagram: {
        nodes: [POST("muted"), AWARE("muted"), { id: "pre", label: "사전학습", role: "처음부터 4비트", x: C[1], y: R[1], tone: "accent" }],
        marks: [{ x: 144, y: R[2] + 24, text: "12B 모델 · 10조 토큰", tone: "accent", anchor: "middle" }, { x: 144, y: R[3] + 24, text: "초록 수준 · 저자 평가", tone: "warn", anchor: "middle" }],
        highlight: ["pre"],
      },
      takeaway: "무게가 **사전학습**으로 옮겨 가는 방향입니다",
      narration: "NVIDIA 연구진은 12B 모델을 10조 토큰까지 NVFP4로 사전학습했고, 손실과 하류 정확도가 FP8 기준선과 비슷하다고 보고합니다. 학습 후 양자화에서 처음부터 4비트로 무게가 옮겨 가는 셈입니다.",
      mentions: ["사전학습", "10조 토큰"],
    },
  ],
};
