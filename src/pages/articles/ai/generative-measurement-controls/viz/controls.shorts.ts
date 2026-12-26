import type { ShortExplainerSpec } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: overview(점수 차이가 계측기 흔들림보다 큰가) → identity-metric(남남 쌍) → roundtrip-floor(무편집 왕복).
 * 사례: 편집 방법 A·B의 얼굴 유사도 0.71·0.66은 설명용 가정이다. 대조군 값은 그리지 않고 읽는 방법만 보인다.
 */
export const MEASUREMENT_CONTROLS_SHORT: ShortExplainerSpec = {
  id: "measurement-controls",
  tag: "계측기 검증",
  question: "두 방법의 점수 차이를 믿어도 될까?",
  scenes: [
    {
      label: "질문",
      title: "방법 A가 0.05 높게 나왔다",
      subtitle: "점수는 설명용 가정이다",
      diagram: {
        nodes: [
          { id: "a", label: "방법 A", role: "0.71 (가정)", x: C[0], y: R[0], tone: "base" },
          { id: "b", label: "방법 B", role: "0.66 (가정)", x: C[1], y: R[0], tone: "base" },
          { id: "meter", label: "계측기", role: "얼굴 유사도", x: C[0], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "a", to: "meter", label: "측정" }, { from: "b", to: "meter", dir: "forward" }],
        pulses: [{ from: "a", to: "meter", kind: "payload" }],
        highlight: ["meter"],
      },
      takeaway: "차이 0.05가 **계측기 흔들림**보다 큰지부터 묻는다",
      narration: "방법 A와 B의 결과를 같은 계측기로 재니 0.05 차이가 난다. 이 차이에 뜻이 있으려면 계측기가 같은 입력에서 내는 흔들림보다 커야 한다.",
      mentions: ["방법 A", "계측기"],
    },
    {
      label: "남남",
      title: "서로 다른 사람 쌍을 넣어 본다",
      subtitle: "답이 낮음인 입력",
      diagram: {
        nodes: [
          { id: "a", label: "방법 A", role: "0.71 (가정)", x: C[0], y: R[0], tone: "muted" },
          { id: "meter", label: "계측기", role: "얼굴 유사도", x: C[0], y: R[1], tone: "base" },
          { id: "other", label: "남남 쌍", role: "답: 다른 사람", x: C[1], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "a", to: "meter" }, { from: "other", to: "meter", label: "점수" }],
        pulses: [{ from: "other", to: "meter", kind: "payload" }],
        highlight: ["other"],
      },
      takeaway: "**남남 쌍**의 점수 분포가 임계값을 정한다",
      narration: "서로 다른 사람 쌍을 계측기에 넣어 점수 분포를 얻는다. 이 분포의 윗부분이 우연히 나오는 높은 점수의 한계이므로 임계값은 여기서 정한다.",
      mentions: ["남남 쌍", "계측기"],
    },
    {
      label: "자기",
      title: "같은 사진을 두 번 넣어 본다",
      subtitle: "답이 최대인 입력",
      diagram: {
        nodes: [
          { id: "meter", label: "계측기", role: "얼굴 유사도", x: C[0], y: R[1], tone: "base" },
          { id: "other", label: "남남 쌍", role: "답: 다른 사람", x: C[1], y: R[1], tone: "muted" },
          { id: "self", label: "자기 자신", role: "답: 같은 사진", x: C[0], y: R[2], tone: "accent" },
        ],
        edges: [{ from: "other", to: "meter" }, { from: "self", to: "meter", label: "점수", labelSide: "flip" }],
        pulses: [{ from: "self", to: "meter", kind: "payload" }],
        highlight: ["self"],
      },
      takeaway: "**자기 자신**이 최대값을 못 내면 계측기가 고장이다",
      narration: "같은 사진을 두 번 넣으면 점수가 최대 근처여야 한다. 얼굴을 못 찾아 값이 비거나 낮다면 계측기의 앞단이 조용히 실패한 것이다.",
      mentions: ["자기 자신", "계측기"],
    },
    {
      label: "바닥",
      title: "편집 없이 인코더와 디코더만 통과시킨다",
      subtitle: "무편집 왕복",
      diagram: {
        nodes: [
          { id: "meter", label: "계측기", role: "마스크 밖 변화량", x: C[0], y: R[1], tone: "base" },
          { id: "self", label: "자기 자신", role: "답: 같은 사진", x: C[1], y: R[1], tone: "muted" },
          { id: "round", label: "무편집 왕복", role: "편집 0, 압축만", x: C[0], y: R[2], tone: "accent" },
        ],
        edges: [{ from: "self", to: "meter" }, { from: "round", to: "meter", label: "바닥값", labelSide: "flip" }],
        pulses: [{ from: "round", to: "meter", kind: "payload" }],
        highlight: ["round"],
      },
      takeaway: "**무편집 왕복**의 변화량이 측정의 바닥이다",
      narration: "편집 없이 오토인코더만 통과해도 픽셀은 조금 바뀐다. 이 무편집 왕복 값이 마스크 밖 변화량이 더 내려갈 수 없는 바닥이다.",
      mentions: ["무편집 왕복"],
    },
    {
      label: "판정",
      title: "차이를 대조군의 흔들림과 견준다",
      subtitle: "그래야 숫자에 뜻이 생긴다",
      diagram: {
        nodes: [
          { id: "meter", label: "계측기", role: "점수 비교", x: C[0], y: R[1], tone: "base" },
          { id: "other", label: "남남 쌍", role: "답: 다른 사람", x: C[1], y: R[1], tone: "muted" },
          { id: "round", label: "무편집 왕복", role: "편집 0, 압축만", x: C[0], y: R[2], tone: "muted" },
          { id: "verdict", label: "판정", role: "차이 > 흔들림?", x: C[1], y: R[2], tone: "accent" },
        ],
        edges: [{ from: "meter", to: "verdict" }, { from: "round", to: "verdict", dir: "forward" }],
        pulses: [{ from: "meter", to: "verdict", kind: "request" }],
        highlight: ["verdict"],
      },
      takeaway: "차이가 흔들림보다 작으면 **판정**을 보류한다",
      narration: "방법 사이의 차이가 남남 쌍과 무편집 왕복에서 본 흔들림보다 크면 판정한다. 작으면 방법의 우열이 아니라 계측기의 한계를 본 것이므로 보류한다.",
      mentions: ["판정", "남남 쌍", "무편집 왕복"],
    },
  ],
};
