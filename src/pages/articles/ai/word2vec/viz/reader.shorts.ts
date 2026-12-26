import type { ShortExplainerSpec } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: #source-sentence — ReadWord가 red saw cat saw dog </s> 순서로 읽고, 번호 0에서 문장을 끊고, 단어 제거가 있으면 거리가 줄어든다.
 * 숫자: sen=[1,3,2,3,4], cat만 제거되면 [1,3,3,4]이고 두 saw의 거리는 2에서 1. 저자 저장소 commit 20c129af.
 */
export const W2V_READER_SHORT: ShortExplainerSpec = {
  id: "w2v-reader",
  tag: "Word2Vec · 저자 C 코드",
  question: "원본 C 코드는 문장을 어떻게 읽어 배열에 담나?",
  scenes: [
    {
      label: "ReadWord",
      title: "공백·탭·줄바꿈에서 단어를 끊는다",
      subtitle: "red, saw, cat, saw, dog, </s>",
      diagram: {
        nodes: [
          { id: "file", label: "문장 파일", role: "다섯 단어", x: C[0], y: R[0], tone: "base" },
          { id: "read", label: "ReadWord", role: "경계에서 끊음", x: C[1], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "file", to: "read" }],
        pulses: [{ from: "file", to: "read", kind: "payload" }],
        highlight: ["read"],
      },
      takeaway: "**ReadWord**는 공백·탭·줄바꿈을 경계로 읽는다",
      narration: "ReadWord에 가정한 문장 파일을 넣으면 red, saw, cat, saw, dog, </s> 순서로 나온다. 한국어 형태소나 모든 문장 부호를 처리한다는 뜻은 아니다.",
      mentions: ["문장 파일", "ReadWord"],
    },
    {
      label: "문장 배열",
      title: "번호가 문장 배열에 담긴다",
      subtitle: "관찰 실험은 번호표를 직접 넣었다",
      diagram: {
        nodes: [
          { id: "file", label: "문장 파일", role: "다섯 단어", x: C[0], y: R[0], tone: "muted" },
          { id: "read", label: "ReadWord", role: "경계에서 끊음", x: C[1], y: R[1], tone: "muted" },
          { id: "vocab", label: "번호표", role: "직접 넣은 값", x: C[1], y: R[2], tone: "base" },
          { id: "sen", label: "문장 배열", role: "[1, 3, 2, 3, 4]", x: C[0], y: R[2], tone: "accent" },
        ],
        edges: [{ from: "read", to: "vocab" }, { from: "vocab", to: "sen" }],
        pulses: [{ from: "vocab", to: "sen", kind: "payload" }],
        highlight: ["vocab", "sen"],
      },
      takeaway: "문장 배열에는 **[1, 3, 2, 3, 4]**가 들어간다",
      narration: "번호표로 바꾼 번호가 TrainModelThread의 문장 배열에 들어간다. 이 실험에서는 빈도에 따른 단어 제거를 껐다.",
      mentions: ["번호표", "문장 배열"],
    },
    {
      label: "문장 끝",
      title: "번호 0을 만나면 배열 채우기를 멈춘다",
      subtitle: "</s>는 번호 0",
      diagram: {
        nodes: [
          { id: "vocab", label: "번호표", role: "직접 넣은 값", x: C[1], y: R[0], tone: "muted" },
          { id: "sen", label: "문장 배열", role: "[1, 3, 2, 3, 4]", x: C[0], y: R[0], tone: "muted" },
          { id: "end", label: "번호 0", role: "문장 끝 표시", x: C[0], y: R[1], tone: "accent" },
          { id: "stop", label: "채우기 멈춤", role: "배열이 닫힘", x: C[1], y: R[1], tone: "base" },
        ],
        edges: [{ from: "end", to: "stop" }, { from: "sen", to: "end", dir: "none" }],
        highlight: ["end", "stop"],
      },
      takeaway: "**번호 0**이 문장의 끝이다",
      narration: "단어 번호 0인 문장 끝을 만나면 채우기 멈춤이다. 원본의 min_count=5 같은 기본값으로 이 작은 문장을 학습하면 단어가 제거될 수 있다.",
      mentions: ["번호 0", "채우기 멈춤"],
    },
    {
      label: "단어 제거",
      title: "제거 뒤의 배열에서 거리를 센다",
      subtitle: "cat만 빠지면 두 saw가 붙는다",
      diagram: {
        nodes: [
          { id: "sen", label: "문장 배열", role: "[1, 3, 2, 3, 4]", x: C[0], y: R[0], tone: "muted" },
          { id: "drop", label: "cat 제거", role: "[1, 3, 3, 4]", x: C[1], y: R[0], tone: "warn" },
          { id: "gap", label: "saw 거리", role: "2에서 1로 줄어듦", x: C[0], y: R[1], w: 284, tone: "accent" },
        ],
        edges: [{ from: "sen", to: "drop" }, { from: "drop", to: "gap" }],
        highlight: ["drop", "gap"],
      },
      takeaway: "제거하면 saw 거리가 **줄어** 쌍이 달라진다",
      narration: "원문은 남은 단어를 배열에 붙인 뒤 그 배열에서 거리를 센다. cat 제거만으로 두 saw 거리가 2에서 1로 줄어, 제거 전 거리를 쓰는 구현과 다른 쌍이 나올 수 있다.",
      mentions: ["cat 제거", "saw 거리"],
    },
  ],
};
