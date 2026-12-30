import type { ShortExplainerSpec } from "@/components/viz/short-explainer-types";
// 격자 상수는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: transition(격자에서 3스텝 상상) → 숨은 벽(transition 끝) → compounding(오차 0.100·0.487·2.291)
 *   → latent-why(12,288개 대 수십 개) → two-paths(기억 h와 주사위 z) → short-imagine(5.39).
 * 숫자는 ../../model-based-rl-imagination.tsx 머리 주석의 공유 숫자표와 같다(모두 설명용 가정).
 */

export const IMAGINATION_SHORT: ShortExplainerSpec = {
  id: "model-based-rl-imagination",
  tag: "상상 속에서 배우기",
  question: "실제로 해 보지 않고 모델 안에서 연습하면 무엇을 얻고 무엇이 깨질까?",
  scenes: [
    {
      label: "후보",
      title: "행동하기 전에 모델 안에서 먼저 굴려 본다",
      subtitle: "3×3 격자, 후보 4개",
      diagram: {
        nodes: [
          { id: "real", label: "진짜 말", role: "시작 (0,0)", x: C[0], y: R[0], tone: "base" },
          { id: "model", label: "전이 모델", role: "상상용", x: C[1], y: R[0], tone: "accent" },
          { id: "cand", label: "후보 4개를 굴림", role: "수익 −11 +7 −11 −3", x: C[0], y: R[1], w: 284, tone: "store" },
          { id: "best", label: "가장 좋은 것", role: "↑ → → : +7", x: C[0], y: R[2], w: 284, tone: "accent" },
        ],
        edges: [{ from: "real", to: "model" }, { from: "model", to: "cand" }, { from: "cand", to: "best" }],
        pulses: [
          { from: "model", to: "cand", kind: "payload" },
          { from: "cand", to: "best", kind: "payload", delay: 0.8 },
        ],
        highlight: ["best"],
      },
      takeaway: "함정 둘은 **−11**, 목표로 가는 길은 **+7**이다",
      narration: "전이 모델 안에서 후보 4개를 굴리면 함정에 닿는 둘은 −11, 목표로 가는 하나는 +7이다. 그동안 진짜 말은 한 칸도 움직이지 않았다.",
      mentions: ["전이 모델", "후보 4개", "진짜 말"],
    },
    {
      label: "숨은 벽",
      title: "계획기는 모델이 모르는 벽을 찾아간다",
      subtitle: "낙관적으로 틀린 곳",
      diagram: {
        nodes: [
          { id: "real", label: "진짜 말", role: "벽에 막힘", x: C[0], y: R[0], tone: "base" },
          { id: "model", label: "전이 모델", role: "벽을 모름", x: C[1], y: R[0], tone: "muted" },
          { id: "ghost", label: "상상 속 말", role: "벽을 통과함", x: C[1], y: R[1], tone: "store" },
          { id: "wall", label: "모델이 모르는 벽", role: "(0,1)과 (1,1) 사이", x: C[0], y: R[2], w: 284, tone: "warn" },
        ],
        edges: [{ from: "model", to: "ghost" }, { from: "real", to: "wall" }, { from: "ghost", to: "wall", dir: "none" }],
        pulses: [{ from: "real", to: "wall", kind: "request" }],
        marks: [{ x: 144, y: 236, text: "모델이 낙관적: +7이라 믿음", tone: "warn", anchor: "middle" }],
        highlight: ["wall"],
      },
      takeaway: "최댓값을 고르면 **틀린 곳**부터 고른다",
      narration: "상상 속 말은 벽을 통과하지만 진짜 말은 막힌다. 점수가 가장 높은 후보를 고르는 계획기는 모델이 모르는 벽, 곧 낙관적으로 틀린 곳을 일부러 찾아가는 셈이다.",
      mentions: ["상상 속 말", "진짜 말", "모델이 모르는 벽"],
    },
    {
      label: "오차",
      title: "한 스텝 오차 0.1이 열 스텝에는 2.291이 된다",
      subtitle: "틀린 상태가 다음 입력이 되기 때문이다",
      diagram: {
        nodes: [
          { id: "m", label: "모델 위치", role: "속도비 0.9", x: C[0], y: R[0], tone: "base" },
          { id: "r", label: "실제 위치", role: "속도비 0.8", x: C[1], y: R[0], tone: "base" },
          { id: "gap", label: "위치 간격", role: "스텝마다 벌어짐", x: C[0], y: R[1], w: 284, tone: "warn" },
        ],
        edges: [{ from: "m", to: "gap" }, { from: "r", to: "gap" }],
        pulses: [{ from: "m", to: "gap", kind: "payload" }, { from: "r", to: "gap", kind: "payload", delay: 0.6 }],
        marks: [
          { x: 144, y: 160, text: "1스텝 0.100", tone: "base", anchor: "middle" },
          { x: 144, y: 188, text: "3스텝 0.487", tone: "base", anchor: "middle" },
          { x: 144, y: 216, text: "10스텝 2.291", tone: "warn", anchor: "middle" },
        ],
        highlight: ["gap"],
        zoom: { path: ["상상 계획", "오차가 불어남"], origin: { x: 144, y: 99 } },
      },
      takeaway: "**위치 간격**은 매번 0.100씩 더한 값보다 빠르게 커진다",
      narration: "그림에서 모델 위치와 실제 위치의 차이가 1스텝에 0.100, 3스텝에 0.487, 10스텝에 2.291로 벌어진다.",
      mentions: ["모델 위치", "실제 위치", "위치 간격"],
    },
    {
      label: "잠재",
      title: "화면이 아니라 작은 숫자 묶음에서 굴린다",
      subtitle: "12,288개를 수십 개로",
      diagram: {
        nodes: [
          { id: "screen", label: "화면", role: "64×64×3=12,288", x: C[0], y: R[0], tone: "base" },
          { id: "enc", label: "압축", role: "화면 → z", x: C[1], y: R[0], tone: "accent" },
          { id: "z", label: "잠재 z", role: "수십 개 숫자", x: C[1], y: R[1], tone: "store" },
          { id: "imag", label: "상상은 z만", role: "z → z → z", x: C[0], y: R[1], tone: "accent" },
          { id: "dec", label: "복원은 학습 때만", role: "상상할 때는 안 함", x: C[0], y: R[2], w: 284, tone: "muted" },
        ],
        edges: [{ from: "screen", to: "enc" }, { from: "enc", to: "z" }, { from: "z", to: "imag" }, { from: "imag", to: "dec", dashed: true }],
        pulses: [{ from: "screen", to: "enc", kind: "payload" }, { from: "enc", to: "z", kind: "payload", delay: 0.6 }],
        highlight: ["z", "imag"],
      },
      takeaway: "상상 속에서는 **화면을 그리지 않는다**",
      narration: "화면의 12,288개 숫자를 압축해 잠재 z 수십 개로 줄이고, 상상은 z만 이어 붙인다. 화면 복원은 학습 때만 한다.",
      mentions: ["화면", "잠재 z", "압축"],
    },
    {
      label: "두 줄",
      title: "끊기지 않는 기억 줄과 매번 뽑는 주사위 줄",
      subtitle: "화면 없이 짐작한 것을 본 것과 맞춘다",
      diagram: {
        nodes: [
          { id: "h", label: "기억 h", role: "끊기지 않는 줄", x: C[0], y: R[0], tone: "store" },
          { id: "z", label: "주사위 z", role: "매 칸 새로 뽑음", x: C[1], y: R[0], tone: "accent" },
          { id: "prior", label: "사전", role: "화면 없이 짐작", x: C[0], y: R[1], tone: "base" },
          { id: "post", label: "사후", role: "화면 보고 정함", x: C[1], y: R[1], tone: "base" },
          { id: "match", label: "둘을 가깝게", role: "학습 손실 한 항", x: C[0], y: R[2], w: 284, tone: "accent" },
        ],
        edges: [{ from: "h", to: "z" }, { from: "prior", to: "match" }, { from: "post", to: "match" }],
        pulses: [{ from: "prior", to: "match", kind: "payload" }, { from: "post", to: "match", kind: "payload", delay: 0.6 }],
        highlight: ["match"],
        zoom: { path: ["잠재 z", "기억과 주사위"], origin: { x: 144, y: 99 } },
      },
      takeaway: "화면 없이 짐작한 **사전**을 본 것에 닮게 맞춘다",
      narration: "기억 h는 끊기지 않고 흐르고 주사위 z는 매 칸 새로 뽑힌다. 화면 없이 짐작한 사전과 화면을 보고 정한 사후를 가깝게 맞춘다.",
      mentions: ["기억 h", "주사위 z", "사전", "사후"],
    },
    {
      label: "가치",
      title: "짧게 상상하고 끝은 가치망에 맡긴다",
      subtitle: "할인율 0.9, 보상 −1 −1 +9",
      diagram: {
        nodes: [
          { id: "exp", label: "실제 경험", role: "상상의 출발점", x: C[0], y: R[0], tone: "base" },
          { id: "imag", label: "짧은 상상", role: "3스텝", x: C[1], y: R[0], tone: "accent" },
          { id: "val", label: "가치망", role: "끝값을 대신함", x: C[1], y: R[1], tone: "store" },
          { id: "ret", label: "수익 5.39", role: "−1 −0.9 +7.29", x: C[0], y: R[1], tone: "accent" },
          { id: "pol", label: "정책망", role: "상상으로 배움", x: C[0], y: R[2], tone: "base" },
        ],
        edges: [{ from: "exp", to: "imag" }, { from: "imag", to: "ret" }, { from: "val", to: "ret" }, { from: "ret", to: "pol" }],
        pulses: [{ from: "imag", to: "ret", kind: "payload" }, { from: "val", to: "ret", kind: "payload", delay: 0.6 }],
        highlight: ["ret"],
      },
      takeaway: "상상 궤적으로 **정책**을 배우면 쓸 때 한 번만 부른다",
      narration: "실제 경험에서 시작해 짧은 상상을 하고 끝값은 가치망에 맡기면 수익 5.39가 나온다. 이 수익으로 정책망을 배워 두면 쓸 때는 한 번만 부르면 된다.",
      mentions: ["실제 경험", "짧은 상상", "가치망", "수익 5.39", "정책망"],
    },
  ],
};
