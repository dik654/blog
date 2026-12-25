import type { ShortExplainerSpec } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: hrm(5절). 숫자는 ARC Prize 운영 측 분석 글(본문 확인)과 논문 보고값이다. 모두 저자 평가이며 조건은 5절.
 */
export const HRM_AUDIT_SHORT: ShortExplainerSpec = {
  id: "hrm-audit",
  tag: "계층적 추론 모델 · 무엇이 점수를 만들었나",
  question: "뇌를 닮은 계층이 퍼즐 점수의 원천일까?",
  scenes: [
    {
      label: "보고",
      title: "논문은 41퍼센트를 보고했습니다",
      subtitle: "2,700만 파라미터, 공개 평가 세트",
      diagram: {
        nodes: [
          { id: "m", label: "계층 모델", role: "2,700만", x: C[0], y: R[0], tone: "base" },
          { id: "s", label: "공개 평가", role: "논문 보고 41%", x: C[1], y: R[0], tone: "accent" },
          { id: "b", label: "추상 퍼즐", role: "벤치마크", x: C[0], y: R[1], tone: "muted" },
          { id: "w", label: "설명", role: "뇌를 닮은 계층", x: C[1], y: R[1], tone: "store" },
        ],
        edges: [{ from: "m", to: "s" }, { from: "b", to: "s", dir: "none" }, { from: "w", to: "m", dir: "none" }],
        pulses: [{ from: "m", to: "s", kind: "payload" }],
        highlight: ["s"],
      },
      takeaway: "출발점은 논문의 **41퍼센트**입니다",
      narration: "빠른 모듈과 느린 모듈이 협력한다는 설명과 함께 공개 평가 세트에서 41퍼센트가 보고됐습니다.",
      mentions: ["공개 평가"],
    },
    {
      label: "직접 측정",
      title: "운영 측이 돌리자 32퍼센트와 2퍼센트",
      subtitle: "준비공개 100문항, 다음 판 120문항",
      diagram: {
        nodes: [
          { id: "m", label: "계층 모델", role: "2,700만", x: C[0], y: R[0], tone: "muted" },
          { id: "s", label: "공개 평가", role: "논문 보고 41%", x: C[1], y: R[0], tone: "muted" },
          { id: "a", label: "준비공개 세트", role: "운영 측 32%", x: C[0], y: R[1], tone: "accent" },
          { id: "b", label: "다음 판", role: "운영 측 2%", x: C[1], y: R[1], tone: "warn" },
        ],
        edges: [{ from: "m", to: "s" }, { from: "m", to: "a" }, { from: "s", to: "b", dir: "none", dashed: true }],
        highlight: ["a", "b"],
      },
      takeaway: "세트가 바뀌면 점수가 **9점** 움직입니다",
      narration: "운영 측은 32퍼센트를 정상 변동 범위로 보았습니다. 더 어려운 다음 판에서는 2퍼센트였습니다.",
      mentions: ["다음 판"],
    },
    {
      label: "구조 빼기",
      title: "같은 크기의 평범한 망도 5점 안쪽",
      subtitle: "튜닝 없이 돌린 결과",
      diagram: {
        nodes: [
          { id: "m", label: "계층 모델", role: "구조 기여 작음", x: C[0], y: R[0], tone: "warn" },
          { id: "t", label: "표준 트랜스포머", role: "같은 크기", x: C[1], y: R[0], tone: "base" },
          { id: "gap", label: "점수 차", role: "약 5점 이내", x: C[1], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "m", to: "gap", dir: "none" }, { from: "t", to: "gap" }],
        highlight: ["t", "gap"],
      },
      takeaway: "계층 구조의 몫은 **작았습니다**",
      narration: "파라미터 수를 맞춘 표준 트랜스포머가 튜닝 없이 계층 모델과 약 5점 이내로 따라왔습니다.",
      mentions: ["계층 모델", "표준 트랜스포머"],
    },
    {
      label: "반복 효과",
      title: "점수를 움직인 것은 바깥 반복",
      subtitle: "출력을 다시 넣어 고치는 횟수",
      diagram: {
        nodes: [
          { id: "m", label: "계층 모델", role: "구조 기여 작음", x: C[0], y: R[0], tone: "muted" },
          { id: "l1", label: "1바퀴", role: "정제 없음", x: C[1], y: R[0], tone: "muted" },
          { id: "l2", label: "2바퀴", role: "약 +13점", x: C[1], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "m", to: "l1" }, { from: "l1", to: "l2" }],
        highlight: ["l1", "l2"],
      },
      takeaway: "**바깥 반복**이 점수를 만들었습니다",
      narration: "출력을 다시 넣어 고치는 바깥 반복이 1바퀴에서 2바퀴로 가면 약 13점이 오릅니다.",
      mentions: ["1바퀴", "2바퀴"],
    },
    {
      label: "더 많이",
      title: "바퀴를 늘리면 점수가 대략 두 배가 됩니다",
      subtitle: "훈련과 추론의 바퀴 수가 달라도 이득이 남습니다",
      diagram: {
        nodes: [
          { id: "l1", label: "1바퀴", role: "정제 없음", x: C[0], y: R[0], tone: "muted" },
          { id: "l2", label: "2바퀴", role: "약 +13점", x: C[1], y: R[0], tone: "muted" },
          { id: "l8", label: "8바퀴", role: "약 2배", x: C[0], y: R[1], tone: "accent" },
          { id: "tr", label: "훈련 16·추론 1", role: "15점 넘게 높음", x: C[1], y: R[1], tone: "store" },
        ],
        edges: [{ from: "l1", to: "l2" }, { from: "l2", to: "l8", dir: "none" }],
        highlight: ["l8", "tr"],
      },
      takeaway: "바퀴를 늘리면 **약 두 배**입니다",
      narration: "8바퀴에서는 점수가 대략 두 배가 됩니다. 16바퀴로 훈련하고 1바퀴로 추론해도 이득이 남습니다.",
      mentions: ["8바퀴"],
    },
    {
      label: "남는 것",
      title: "남는 것은 같은 망의 반복",
      subtitle: "효과가 확인된 부분",
      diagram: {
        nodes: [
          { id: "l8", label: "8바퀴", role: "약 2배", x: C[0], y: R[0], tone: "muted" },
          { id: "ok", label: "같은 망 반복", role: "효과 확인", x: C[1], y: R[0], tone: "accent" },
          { id: "aug", label: "증강", role: "300개면 거의 최대", x: C[1], y: R[1], tone: "base" },
        ],
        edges: [{ from: "l8", to: "ok" }],
        highlight: ["ok", "aug"],
      },
      takeaway: "반복은 **확인**됐습니다",
      narration: "같은 망 반복의 효과는 확인됐고 증강도 큰 몫을 했습니다. 증강은 300개만으로 거의 최대치에 닿았습니다.",
      mentions: ["같은 망 반복", "증강"],
    },
    {
      label: "약한 해석",
      title: "계층이라는 해석은 근거가 약합니다",
      subtitle: "언어 모델로의 이전은 검증 전",
      diagram: {
        nodes: [
          { id: "ok", label: "같은 망 반복", role: "효과 확인", x: C[0], y: R[0], tone: "muted" },
          { id: "aug", label: "증강", role: "300개면 거의 최대", x: C[1], y: R[0], tone: "muted" },
          { id: "bad", label: "뇌 닮은 계층", role: "근거 약함", x: C[0], y: R[1], tone: "warn" },
          { id: "lm", label: "언어 모델로", role: "독립 검증 전", x: C[1], y: R[1], tone: "muted" },
        ],
        edges: [{ from: "ok", to: "lm", dashed: true }],
        highlight: ["bad", "lm"],
      },
      takeaway: "계층 해석은 **약함**",
      narration: "뇌 닮은 계층이라는 해석은 근거가 약합니다. 언어 모델로의 이전도 독립 검증을 찾지 못했습니다.",
      mentions: ["뇌 닮은 계층", "언어 모델로"],
    },
  ],
};
