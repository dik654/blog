import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
// 격자 상수는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: loss(손으로 따라가는 가중 BCE). 숫자는 본문 손 계산(가정)과 같다.
 * 정답 로짓 1.0, 음성 로짓 −2, −1, 0.5, 0, −3, 정답 가중 5: 정답 1.566 + 음성 2.156 = 3.722, 0.974 ÷ 3.722 ≈ 26%, 기울기 0.622 ÷ 0.047 ≈ 13배.
 */
const POS: ShortNode = { id: "pos", label: "정답 쌍", role: "로짓 1.0", x: C[0], y: R[0], tone: "accent" };
const NEG: ShortNode = { id: "neg", label: "음성 다섯", role: "−2 −1 0.5 0 −3", x: C[1], y: R[0], tone: "warn" };
const POSLOSS: ShortNode = { id: "posloss", label: "정답 손실", role: "5 × 0.313", x: C[0], y: R[1], tone: "accent" };
const NEGLOSS: ShortNode = { id: "negloss", label: "음성 손실", role: "합 2.156", x: C[1], y: R[1], tone: "warn" };
const TOTAL: ShortNode = { id: "total", label: "전체", role: "합 3.722", x: C[0], y: R[2], tone: "base" };
const HARD: ShortNode = { id: "hard", label: "센 음성", role: "0.974, 26%", x: C[1], y: R[2], tone: "warn" };
const GRAD: ShortNode = { id: "grad", label: "기울기", role: "0.5가 −3의 13배", x: C[0], y: R[3], tone: "store" };

export const BCE_SHORT: ShortExplainerSpec = {
  id: "reranker-bce",
  tag: "가중 BCE 한 묶음",
  question: "음성 다섯과 정답 하나의 손실은 어디서 나올까?",
  scenes: [
    {
      label: "한 묶음",
      title: "정답 쌍 하나와 음성 다섯이 한 묶음입니다",
      subtitle: "모델이 쌍마다 점수(로짓)를 냅니다",
      diagram: { nodes: [POS, NEG], edges: [{ from: "pos", to: "neg", dir: "none" }], highlight: ["pos", "neg"], marks: [{ x: 144, y: 110, text: "정답 쌍 1 대 음성 5", tone: "muted", anchor: "middle" }, { x: 144, y: 140, text: "쌍마다 점수(로짓) 하나", tone: "muted", anchor: "middle" }, { x: 144, y: 170, text: "정답 가중은 5(가정)", tone: "base", anchor: "middle" }] },
      takeaway: "정답 로짓은 **1.0**, 음성은 다섯 개입니다",
      narration: "한 질의에 정답 쌍은 로짓 1.0이고 음성 다섯은 −2, −1, 0.5, 0, −3입니다.",
      mentions: ["정답 쌍", "음성 다섯"],
    },
    {
      label: "손실",
      title: "정답에는 가중 5를 곱합니다",
      subtitle: "음성 수만큼 곱해 균형을 맞춥니다",
      diagram: {
        nodes: [POS, NEG, POSLOSS, NEGLOSS],
        edges: [{ from: "pos", to: "posloss" }, { from: "neg", to: "negloss" }, { from: "posloss", to: "negloss", dir: "none" }],
        highlight: ["posloss", "negloss"],
      },
      takeaway: "정답 손실은 **1.566**, 음성 손실은 합 **2.156**입니다",
      narration: "정답 손실은 0.313에 가중 5를 곱해 1.566이고, 음성 다섯의 손실을 모두 더하면 2.156입니다.",
      mentions: ["정답 손실", "음성 손실"],
    },
    {
      label: "전체",
      title: "둘을 더하면 이 묶음의 손실입니다",
      subtitle: "1.566 + 2.156",
      diagram: {
        nodes: [POS, NEG, POSLOSS, NEGLOSS, TOTAL],
        edges: [{ from: "pos", to: "posloss" }, { from: "neg", to: "negloss" }, { from: "posloss", to: "negloss", dir: "none" }, { from: "posloss", to: "total" }],
        highlight: ["total"],
      },
      takeaway: "묶음 손실은 **3.722**입니다",
      narration: "두 손실을 더한 전체는 3.722입니다.",
      mentions: ["전체", "3.722"],
    },
    {
      label: "센 음성",
      title: "로짓 0.5인 음성 하나가 4분의 1을 차지합니다",
      subtitle: "0.974 ÷ 3.722",
      diagram: {
        nodes: [POS, NEG, POSLOSS, NEGLOSS, TOTAL, HARD],
        edges: [{ from: "pos", to: "posloss" }, { from: "neg", to: "negloss" }, { from: "posloss", to: "negloss", dir: "none" }, { from: "posloss", to: "total" }, { from: "negloss", to: "hard", dir: "none", dashed: true }],
        highlight: ["hard"],
      },
      takeaway: "점수가 높은 **센 음성** 하나가 전체의 26%입니다",
      narration: "음성 다섯 중 로짓이 0.5인 센 음성 하나의 손실이 0.974로 전체의 26%입니다.",
      mentions: ["센 음성", "26%"],
    },
    {
      label: "기울기",
      title: "높게 받은 오답이 더 세게 끌려 내려갑니다",
      subtitle: "0.622 대 0.047",
      diagram: {
        nodes: [POS, NEG, POSLOSS, NEGLOSS, TOTAL, HARD, GRAD],
        edges: [{ from: "pos", to: "posloss" }, { from: "neg", to: "negloss" }, { from: "posloss", to: "negloss", dir: "none" }, { from: "posloss", to: "total" }, { from: "negloss", to: "hard", dir: "none", dashed: true }, { from: "total", to: "grad" }],
        highlight: ["grad"],
      },
      takeaway: "로짓 0.5인 음성의 **기울기**는 −3인 음성의 약 13배입니다",
      narration: "기울기는 로짓 0.5인 음성이 0.622이고 로짓 −3인 음성이 0.047이라 약 13배 큽니다.",
      mentions: ["기울기", "13배"],
    },
  ],
};
