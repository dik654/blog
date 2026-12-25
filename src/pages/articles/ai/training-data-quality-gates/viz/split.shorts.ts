import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: split 절. 문서 두 개에서 나온 문답 쌍(가정)을 학습 쪽과 평가 쪽으로 나누는 다섯 규칙 가운데
 * 무작위 분할의 누출, 문서 단위 분할, 분할 뒤 불리기, 사이 겹침 검사, 평가셋 잠금을 한 장면씩 보인다.
 * 숫자는 ../../training-data-quality-gates.tsx 머리 주석의 공유 숫자(가정).
 */
const DOC_A = (tone?: ShortNode["tone"]): ShortNode => ({ id: "docA", label: "문서 A", role: "문답 4쌍", x: C[0], y: R[0], tone });
const DOC_B = (tone?: ShortNode["tone"]): ShortNode => ({ id: "docB", label: "문서 B", role: "문답 4쌍", x: C[1], y: R[0], tone });
const SPLIT = (role: string, tone: ShortNode["tone"] = "base"): ShortNode => ({ id: "split", label: "분할", role, x: C[0], y: R[1], tone });
const TRAIN = (role: string, tone: ShortNode["tone"] = "base"): ShortNode => ({ id: "train", label: "학습 쪽", role, x: C[0], y: R[2], tone });
const EVAL = (role: string, tone: ShortNode["tone"] = "base"): ShortNode => ({ id: "eval", label: "평가 쪽", role, x: C[1], y: R[2], tone });
const AUG: ShortNode = { id: "aug", label: "불리기", role: "바꿔 쓰기", x: C[0], y: R[3], tone: "accent" };
const GATE: ShortNode = { id: "gate", label: "겹침 검사", role: "근접 중복 비교", x: C[1], y: R[3], tone: "accent" };

export const SPLIT_SHORT: ShortExplainerSpec = {
  id: "data-quality-split",
  tag: "분할과 누출",
  question: "평가 점수가 94인데 운영에서 71이 나온 이유는?",
  scenes: [
    {
      label: "문서",
      title: "문서 하나에서 문답이 여러 쌍 나온다",
      subtitle: "같은 문서의 쌍은 서로 닮았습니다",
      diagram: {
        nodes: [DOC_A(), DOC_B(), TRAIN("아직 비어 있음", "muted"), EVAL("아직 비어 있음", "muted")],
        highlight: ["docA", "docB"],
      },
      takeaway: "**문서 A**의 4쌍은 같은 사실을 묻습니다",
      narration: "문서 A와 문서 B에서 문답이 네 쌍씩 나왔다고 합시다. 한 문서에서 나온 쌍은 같은 사실을 다른 말로 묻는 것이라 서로 닮았습니다.",
      mentions: ["문서 A", "문서 B"],
    },
    {
      label: "무작위",
      title: "쌍마다 무작위로 나누면 한 문서가 양쪽으로 갈라진다",
      subtitle: "평가 점수가 부풀려집니다",
      diagram: {
        nodes: [DOC_A(), DOC_B(), SPLIT("쌍마다 무작위", "warn"), TRAIN("A의 3쌍, B의 3쌍"), EVAL("A의 1쌍, B의 1쌍", "warn")],
        edges: [
          { from: "docA", to: "split" },
          { from: "docB", to: "split", dir: "none" },
          { from: "split", to: "train" },
          { from: "split", to: "eval", dashed: true },
        ],
        pulses: [{ from: "split", to: "eval", kind: "payload" }],
        highlight: ["split", "eval"],
      },
      takeaway: "**평가 쪽**이 학습 때 본 문서를 다시 만납니다",
      narration: "쌍마다 무작위로 분할하면 문서 A의 쌍이 학습 쪽에도 평가 쪽에도 들어가고, 모델은 문서를 외워서 평가 문제를 맞히니 점수가 실제 실력보다 높게 나옵니다.",
      mentions: ["평가 쪽", "분할", "학습 쪽"],
    },
    {
      label: "문서 단위",
      title: "문서 단위로 나누면 한 문서는 한쪽으로만",
      subtitle: "문서 A는 학습, 문서 B는 평가",
      diagram: {
        nodes: [DOC_A(), DOC_B(), SPLIT("문서 단위", "accent"), TRAIN("문서 A의 4쌍"), EVAL("문서 B의 4쌍")],
        edges: [
          { from: "docA", to: "split", dir: "none" },
          { from: "docB", to: "split", dir: "none" },
          { from: "split", to: "train", label: "A 통째로" },
          { from: "split", to: "eval", dashed: true },
        ],
        pulses: [
          { from: "split", to: "train", kind: "payload" },
          { from: "split", to: "eval", kind: "payload", delay: 0.6 },
        ],
        highlight: ["split"],
      },
      takeaway: "**문서 단위**로 나누면 평가가 처음 보는 문서가 됩니다",
      narration: "한 문서에서 나온 쌍은 전부 같은 쪽으로 보냅니다. 문서 A는 학습 쪽으로, 문서 B는 평가 쪽으로 가면 평가 쪽이 학습 때 한 번도 보지 못한 문서가 되어 운영에서 만날 상황과 가까워집니다.",
      mentions: ["문서 단위", "평가 쪽", "학습 쪽"],
    },
    {
      label: "불리기",
      title: "바꿔 쓰기와 합성은 나눈 뒤 학습 쪽에서만",
      subtitle: "순서가 바뀌면 평가 문장이 학습에 들어옵니다",
      diagram: {
        nodes: [DOC_A("muted"), DOC_B("muted"), SPLIT("문서 단위", "muted"), TRAIN("문서 A의 4쌍"), EVAL("문서 B의 4쌍"), AUG],
        edges: [
          { from: "split", to: "train", dir: "none" },
          { from: "split", to: "eval", dir: "none" },
          { from: "train", to: "aug", label: "분할 뒤" },
        ],
        pulses: [{ from: "train", to: "aug", kind: "payload" }],
        highlight: ["aug"],
      },
      takeaway: "**불리기**는 나눈 뒤 학습 쪽에서만 합니다",
      narration: "바꿔 쓰기나 합성으로 쌍을 불리기는 분할 뒤에 학습 쪽에서만 합니다. 먼저 불리고 나누면 평가 문장을 바꿔 쓴 것이 학습에 들어가 버립니다.",
      mentions: ["불리기", "학습 쪽", "분할"],
    },
    {
      label: "검사",
      title: "나눈 뒤에도 두 쪽 사이의 근접 중복을 한 번 더",
      subtitle: "걸린 쌍은 학습 쪽에서 지웁니다",
      diagram: {
        nodes: [DOC_A("muted"), DOC_B("muted"), SPLIT("문서 단위", "muted"), TRAIN("문서 A의 4쌍", "muted"), EVAL("문서 B의 4쌍"), AUG, GATE],
        edges: [
          { from: "train", to: "aug", dir: "none" },
          { from: "aug", to: "gate", label: "비교" },
          { from: "eval", to: "gate", dashed: true },
        ],
        pulses: [
          { from: "aug", to: "gate", kind: "request" },
          { from: "eval", to: "gate", kind: "request", delay: 0.6 },
        ],
        highlight: ["gate"],
      },
      takeaway: "문서가 달라도 같은 글이 있으면 **겹침 검사**가 잡습니다",
      narration: "서로 다른 문서에도 같은 안내문이 복사되어 있을 수 있어서, 분할 뒤 학습 쪽과 평가 쪽을 비교해 겹치는 쌍은 불리기를 마친 학습 쪽에서 지웁니다.",
      mentions: ["겹침 검사", "평가 쪽", "불리기"],
    },
    {
      label: "잠금",
      title: "평가 쪽은 한 번 정하면 잠근다",
      subtitle: "다음 실험도 같은 평가셋으로 잽니다",
      diagram: {
        nodes: [DOC_A("muted"), DOC_B("muted"), SPLIT("문서 단위", "muted"), TRAIN("문서 A의 4쌍", "muted"), EVAL("해시 고정", "store"), AUG, GATE],
        edges: [
          { from: "aug", to: "gate", dir: "none" },
          { from: "eval", to: "gate", dashed: true, dir: "none" },
        ],
        highlight: ["eval"],
      },
      takeaway: "결론: 쪽을 나누는 단위는 **문서**, 평가셋은 잠급니다",
      narration: "평가 쪽은 해시 고정을 하고 이후에는 바꾸지 않습니다. 실험마다 평가셋이 달라지면 점수가 오른 건지 평가셋이 쉬워진 건지 알 수가 없기 때문입니다.",
      mentions: ["평가 쪽", "해시 고정"],
    },
  ],
};
