import type { ShortExplainerSpec } from "@/components/viz/short-explainer-types";
// 격자 상수는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: three-parts(압축기·순환망·조종기, 꿈속의 꼼수) → actor-critic(Dreamer의 상상 궤적, 배우와 평가자).
 * 이 그림에는 숫자가 없다. 저자 주장으로 읽을 부분(Atari 55개 등)은 본문에만 둔다.
 */
export const LINEAGE_SHORT: ShortExplainerSpec = {
  id: "model-based-rl-lineage",
  tag: "상상 속에서 배우기 · 계보",
  question: "꿈속에서 배운 조종기는 어떻게 현실로 가고, 어디서 깨질까?",
  scenes: [
    {
      label: "세 부품",
      title: "화면을 압축하고, 다음을 예측하고, 조종합니다",
      subtitle: "2018년 World Models",
      diagram: {
        nodes: [
          { id: "v", label: "압축기", role: "화면을 작은 z로", x: C[0], y: R[0], tone: "base" },
          { id: "m", label: "순환망", role: "다음 z의 분포", x: C[1], y: R[0], tone: "base" },
          { id: "c", label: "조종기", role: "아주 작은 정책", x: C[0], y: R[1], w: 284, tone: "accent" },
        ],
        edges: [{ from: "v", to: "m", label: "z" }, { from: "m", to: "c" }],
        pulses: [{ from: "v", to: "m", kind: "payload" }, { from: "m", to: "c", kind: "payload", delay: 0.6 }],
        highlight: ["c"],
      },
      takeaway: "정책은 **작게**, 모델은 따로 익힙니다",
      narration: "화면을 작은 숫자 묶음 z로 줄이는 압축기와 다음 z를 예측하는 순환망은 보상 없이 먼저 익히고, 조종기만 따로 익힙니다.",
      mentions: ["압축기", "순환망", "조종기"],
    },
    {
      label: "꿈 훈련",
      title: "조종기를 모델이 만든 꿈 안에서만 훈련합니다",
      subtitle: "실제 환경은 옮길 때만 씁니다",
      diagram: {
        nodes: [
          { id: "c", label: "조종기", role: "꿈에서 연습", x: C[0], y: R[0], tone: "accent" },
          { id: "dream", label: "모델의 꿈", role: "상상 속 환경", x: C[1], y: R[0], tone: "store" },
          { id: "real", label: "실제 환경", role: "다 익힌 뒤 옮김", x: C[0], y: R[1], w: 284, tone: "base" },
        ],
        edges: [{ from: "c", to: "dream", dir: "both" }, { from: "c", to: "real" }],
        pulses: [{ from: "c", to: "real", kind: "payload" }],
        highlight: ["dream", "real"],
      },
      takeaway: "실제 환경에 **접속하지 않고** 익힙니다",
      narration: "조종기는 모델의 꿈과 주고받으며 연습하고, 다 익힌 뒤에야 실제 환경에 옮깁니다.",
      mentions: ["조종기", "모델의 꿈", "실제 환경"],
    },
    {
      label: "꼼수",
      title: "모델이 틀리는 구석을 조종기가 파고듭니다",
      subtitle: "꿈에서는 잘하고 현실에서는 실패",
      diagram: {
        nodes: [
          { id: "c", label: "조종기", role: "허점을 파고듦", x: C[0], y: R[0], tone: "accent" },
          { id: "hole", label: "모델의 허점", role: "틀리는 구석", x: C[1], y: R[0], tone: "warn" },
          { id: "fail", label: "현실에서 실패", role: "꿈의 점수는 높음", x: C[0], y: R[1], w: 284, tone: "warn" },
        ],
        edges: [{ from: "c", to: "hole" }, { from: "hole", to: "fail" }],
        pulses: [{ from: "c", to: "hole", kind: "request" }],
        highlight: ["hole", "fail"],
      },
      takeaway: "점수를 올리는 길이 **허점**을 지납니다",
      narration: "조종기가 모델의 허점에서만 통하는 꼼수를 익히면 꿈에서는 점수가 높고 현실에서 실패합니다.",
      mentions: ["조종기", "모델의 허점", "현실에서 실패"],
    },
    {
      label: "상상 궤적",
      title: "실제 경험의 한 점에서 모델 안으로 짧게 굴립니다",
      subtitle: "Dreamer",
      diagram: {
        nodes: [
          { id: "real", label: "실제 경험", role: "잠재 상태 하나", x: C[0], y: R[0], tone: "base" },
          { id: "roll", label: "상상 궤적", role: "사전만으로 짧게", x: C[1], y: R[0], tone: "store" },
          { id: "fail", label: "상태 · 행동 · 보상", role: "궤적 위에 쌓임", x: C[0], y: R[1], w: 284, tone: "store" },
        ],
        edges: [{ from: "real", to: "roll" }, { from: "roll", to: "fail" }],
        pulses: [{ from: "real", to: "roll", kind: "payload" }, { from: "roll", to: "fail", kind: "payload", delay: 0.6 }],
        highlight: ["real", "roll"],
      },
      takeaway: "출발은 **진짜**, 이후는 상상입니다",
      narration: "실제 경험의 잠재 상태에서 출발해 사전만으로 짧게 굴린 상상 궤적에 상태 · 행동 · 보상이 쌓입니다.",
      mentions: ["실제 경험", "상상 궤적", "상태 · 행동 · 보상"],
    },
    {
      label: "배우·평가자",
      title: "궤적 위에서 배우와 평가자를 배웁니다",
      subtitle: "계획 대신 정책",
      diagram: {
        nodes: [
          { id: "roll", label: "상상 궤적", role: "상태 · 행동 · 보상", x: C[0], y: R[0], tone: "muted" },
          { id: "critic", label: "평가자", role: "가치를 잼", x: C[1], y: R[0], tone: "accent" },
          { id: "fail", label: "기울기", role: "모델을 거슬러", x: C[0], y: R[1], tone: "store" },
          { id: "actor", label: "배우", role: "행동을 냄", x: C[1], y: R[1], tone: "accent" },
        ],
        edges: [
          { from: "roll", to: "critic" },
          { from: "critic", to: "fail" },
          { from: "fail", to: "actor" },
        ],
        pulses: [{ from: "critic", to: "fail", kind: "payload" }, { from: "fail", to: "actor", kind: "payload", delay: 0.6 }],
        highlight: ["critic", "actor"],
      },
      takeaway: "매번 계획하지 않고 **정책**이 남습니다",
      narration: "평가자가 상상 궤적의 가치를 재면 그 기울기가 모델을 거슬러 배우에게 전해집니다. 결과는 매 순간 계획하지 않아도 되는 정책입니다.",
      mentions: ["상상 궤적", "평가자", "기울기", "배우"],
    },
  ],
};
