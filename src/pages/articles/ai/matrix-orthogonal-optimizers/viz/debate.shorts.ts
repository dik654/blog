import type { ShortExplainerSpec } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: debate(5절). 수치는 모두 저자 보고이며 조건은 5절에 적었다.
 * 1.52배→1.03배는 Muon 안에서 비례 감쇠 대 상수 감쇠의 비교(활성 190만~1,500만, T4 한 장)이고 AdamW 비교가 아니다.
 */
export const MUON_DEBATE_SHORT: ShortExplainerSpec = {
  id: "muon-gain-debate",
  tag: "옵티마이저 이득 논쟁 · 무엇이 어디까지 확인됐나",
  question: "이득이 크다는 말은 어디까지 맞았나?",
  scenes: [
    {
      label: "대규모 보고",
      title: "AdamW 대비 약 52퍼센트 연산이라는 보고",
      subtitle: "399M~1.5B 밀집, 연산 최적 조건",
      diagram: {
        nodes: [
          { id: "m", label: "Muon", role: "약 52% 연산", x: C[0], y: R[0], tone: "accent" },
          { id: "a", label: "AdamW", role: "격자 탐색", x: C[1], y: R[0], tone: "base" },
          { id: "same", label: "같은 성능", role: "손실 기준", x: C[0], y: R[1], tone: "muted" },
        ],
        edges: [{ from: "m", to: "same" }, { from: "a", to: "same", dir: "none" }],
        highlight: ["m"],
      },
      takeaway: "저자는 **약 2배** 효율이라고 보고했습니다",
      narration: "AdamW를 격자 탐색한 기준선과 견줘 Muon이 약 52퍼센트 연산으로 같은 손실에 닿았다는 저자 평가입니다.",
      mentions: ["Muon", "AdamW"],
    },
    {
      label: "감쇠 비교",
      title: "한 설정을 함께 쓰면 1.52배 차이가 났습니다",
      subtitle: "Muon 안에서 감쇠 방식만 다릅니다",
      diagram: {
        nodes: [
          { id: "m", label: "Muon", role: "약 52% 연산", x: C[0], y: R[0], tone: "muted" },
          { id: "sw", label: "비례 감쇠", role: "1.52배 절감", x: C[1], y: R[0], tone: "accent" },
          { id: "cw", label: "상수 감쇠", role: "0.035 BPB 뒤", x: C[1], y: R[1], tone: "base" },
        ],
        edges: [{ from: "m", to: "sw" }, { from: "sw", to: "cw", dir: "none" }],
        highlight: ["sw", "cw"],
      },
      takeaway: "같은 학습률·감쇠로 재면 **1.52배**입니다",
      narration: "한 설정을 두 방식이 함께 썼을 때 비례 감쇠가 상수 감쇠보다 0.035 BPB 앞섰고, 이는 연산 1.52배 절감에 해당합니다.",
      mentions: ["비례 감쇠", "상수 감쇠"],
    },
    {
      label: "튜닝 뒤",
      title: "각각 맞춰 튜닝하면 1.03배",
      subtitle: "차이의 약 90퍼센트가 사라집니다",
      diagram: {
        nodes: [
          { id: "sw", label: "비례 감쇠", role: "1.52배 절감", x: C[0], y: R[0], tone: "muted" },
          { id: "tuned", label: "맞춰 튜닝", role: "1.03배", x: C[1], y: R[0], tone: "accent" },
          { id: "tiny", label: "실험 크기", role: "초소형 규모", x: C[1], y: R[1], tone: "warn" },
        ],
        edges: [{ from: "sw", to: "tuned" }, { from: "tuned", to: "tiny", dir: "none", dashed: true }],
        highlight: ["tuned", "tiny"],
      },
      takeaway: "맞춰 튜닝하면 **1.03배**로 줄었습니다",
      narration: "학습률과 감쇠를 각각 튜닝하자 차이가 0.0026 BPB로 줄었습니다. 다만 실험 크기가 활성 190만~1,500만 파라미터로 아주 작습니다.",
      mentions: ["맞춰 튜닝", "실험 크기"],
    },
    {
      label: "미세조정",
      title: "데이터가 크면 미세조정에서 뒤집힙니다",
      subtitle: "초록 수준, 수치 없음",
      diagram: {
        nodes: [
          { id: "tuned", label: "맞춰 튜닝", role: "1.03배", x: C[0], y: R[0], tone: "muted" },
          { id: "pre", label: "사전학습", role: "Muon이 빠름", x: C[1], y: R[0], tone: "accent" },
          { id: "ft", label: "미세조정 뒤", role: "AdamW가 앞섬", x: C[0], y: R[1], tone: "warn" },
        ],
        edges: [{ from: "tuned", to: "pre", dir: "none" }, { from: "pre", to: "ft" }],
        marks: [{ x: 216, y: R[1] + 23, text: "데이터가 클수록", tone: "muted", anchor: "middle" }],
        highlight: ["pre", "ft"],
      },
      takeaway: "사전학습 손실이 **미세조정 결과**를 보장하지 않습니다",
      narration: "사전학습 데이터 예산이 충분히 크면 미세조정 뒤에는 AdamW가 앞선다는 보고이고, 큰 모델일수록 더 작은 비에서 뒤집힙니다.",
      mentions: ["사전학습", "미세조정 뒤"],
    },
    {
      label: "스파이크",
      title: "희소 MoE에서는 손실 스파이크가 문제로 보고됐습니다",
      subtitle: "4B MoE, 저자 평가",
      diagram: {
        nodes: [
          { id: "ft", label: "미세조정 뒤", role: "AdamW가 앞섬", x: C[0], y: R[0], tone: "muted" },
          { id: "moe", label: "희소 MoE", role: "4B", x: C[1], y: R[0], tone: "base" },
          { id: "sp", label: "손실 스파이크", role: "Muon 계열", x: C[1], y: R[1], tone: "warn" },
        ],
        edges: [{ from: "ft", to: "moe", dir: "none" }, { from: "moe", to: "sp" }],
        highlight: ["moe", "sp"],
      },
      takeaway: "희소 MoE는 **손실 스파이크**가 문제였습니다",
      narration: "한 연구는 4B 희소 MoE에서 Muon 계열의 큰 손실 스파이크를 보고했습니다. 이 모델에서는 미세조정 이전에 학습이 안정적인지부터 따로 봐야 합니다.",
      mentions: ["희소 MoE", "손실 스파이크"],
    },
    {
      label: "완화",
      title: "전문가 갱신을 줄이자 스파이크가 95퍼센트 넘게 줄었습니다",
      subtitle: "4B MoE, 저자 평가",
      diagram: {
        nodes: [
          { id: "moe", label: "희소 MoE", role: "4B", x: C[0], y: R[0], tone: "muted" },
          { id: "sp", label: "손실 스파이크", role: "Muon 계열", x: C[1], y: R[0], tone: "warn" },
          { id: "fix", label: "완화 규칙", role: "전문가 갱신 축소", x: C[0], y: R[1], tone: "accent" },
          { id: "cut", label: "스파이크 부담", role: "95.98% 감소", x: C[1], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "moe", to: "sp" }, { from: "fix", to: "cut" }],
        highlight: ["fix", "cut"],
      },
      takeaway: "안정성은 **따로 확인**해야 합니다",
      narration: "완화 규칙으로 전문가 갱신을 줄이자 스파이크 부담이 95.98퍼센트 줄었다고 저자는 밝혔습니다.",
      mentions: ["완화 규칙", "스파이크 부담"],
    },
  ],
};
