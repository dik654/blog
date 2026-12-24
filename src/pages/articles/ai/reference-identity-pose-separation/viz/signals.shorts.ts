import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: overview(자세가 따라온다) → reference-coupling(제거 실험) → attention-injection(정체성 경로)
 *   → skeleton-ambiguity(관절 좌표와 앞뒤) → three-signals(역할 분담).
 * 사례: 같은 인물을 정면·측면·후면에서 그리려는 요청. 숫자 없이 신호의 방향만 그린다.
 * 요청·제어(분홍 원)와 실제로 옮겨지는 값(하늘색 네모)을 나눠 그린다.
 */

const N = (id: string, label: string, role: string, col: number, row: number, tone?: ShortNode["tone"]): ShortNode => ({ id, label, role, x: C[col], y: R[row], tone });

export const SIGNALS_SHORT: ShortExplainerSpec = {
  id: "reference-identity-pose-signals",
  tag: "생성 모델 · 정체성과 포즈",
  question: "참조 얼굴을 붙였더니 측면을 시켜도 몸이 안 돌아요. 무엇이 자세를 붙잡을까?",
  scenes: [
    {
      label: "결합",
      title: "참조 조건에는 인물과 자세가 같이 들어 있습니다",
      subtitle: "인물을 지키려는 신호가 자세도 붙잡습니다",
      diagram: {
        nodes: [N("ref", "참조 조건", "인물과 자세", 0, 0, "store"), N("model", "생성 모델", "측면을 요청", 1, 0), N("out", "결과", "머리만 돎", 1, 1, "warn")],
        edges: [{ from: "ref", to: "model", label: "조건" }, { from: "model", to: "out", label: "생성" }],
        pulses: [{ from: "ref", to: "model", kind: "payload" }, { from: "model", to: "out", kind: "payload", delay: 0.8 }],
        highlight: ["out"],
      },
      takeaway: "**참조 조건**이 자세까지 붙잡습니다",
      narration: "참조 이미지를 잠재로 만들어 조건에 붙이면 인물이 유지되지만 그 인물의 자세도 함께 들어갑니다. 측면을 요청해도 결과는 머리만 도는 결과가 되기 쉽습니다.",
      mentions: ["참조 조건", "결과"],
    },
    {
      label: "제거",
      title: "의심되는 신호를 하나 꺼서 원인을 가립니다",
      subtitle: "문구를 다듬기 전에 해 보는 실험",
      diagram: {
        nodes: [N("ref", "참조 조건", "끄고 실행", 0, 0, "muted"), N("model", "생성 모델", "측면을 요청", 1, 0), N("out", "결과", "자세는 따름", 1, 1, "accent")],
        edges: [{ from: "ref", to: "model", label: "끔", dashed: true }, { from: "model", to: "out", label: "생성" }],
        pulses: [{ from: "model", to: "out", kind: "payload" }],
        highlight: ["out"],
      },
      takeaway: "**참조 조건**을 끄면 원인이 갈립니다",
      narration: "같은 요청에서 참조 조건만 끄고 자세가 바뀌는지 봅니다. 결과의 자세가 풀리면 원인은 문구가 아니라 참조 조건이고, 그대로면 다른 신호를 의심합니다.",
      mentions: ["참조 조건", "결과"],
    },
    {
      label: "정체성",
      title: "정체성은 어텐션 경로로 따로 넣습니다",
      subtitle: "얼굴 특징만 모델 안으로 들어갑니다",
      diagram: {
        nodes: [N("ref", "참조 얼굴", "특징 벡터만", 0, 0, "store"), N("attn", "어텐션 주입", "얼굴 특징", 1, 0, "accent"), N("model", "생성 모델", "측면을 요청", 1, 1)],
        edges: [{ from: "ref", to: "attn", label: "벡터" }, { from: "attn", to: "model", label: "주입" }],
        pulses: [{ from: "ref", to: "attn", kind: "payload" }, { from: "attn", to: "model", kind: "payload", delay: 0.8 }],
        highlight: ["attn"],
      },
      takeaway: "**어텐션 주입**이 정체성만 전달합니다",
      narration: "참조 얼굴에서 특징 벡터만 뽑아 어텐션 계산에 넣으면 참조 픽셀이 생성에 들어가지 않습니다. IP-Adapter가 이미지 프롬프트를 이렇게 별도 어텐션으로 넣습니다.",
      mentions: ["어텐션 주입", "참조 얼굴"],
    },
    {
      label: "자세",
      title: "자세는 관절 좌표 같은 공간 조건으로 줍니다",
      subtitle: "몸의 배치만 맡깁니다",
      diagram: {
        nodes: [N("ref", "참조 얼굴", "특징 벡터만", 0, 0, "muted"), N("attn", "어텐션 주입", "얼굴 특징", 1, 0, "muted"), N("model", "생성 모델", "측면을 요청", 1, 1), N("pose", "관절 좌표", "사지의 배치", 0, 1, "accent")],
        edges: [{ from: "ref", to: "attn", dir: "none" }, { from: "attn", to: "model", dir: "none" }, { from: "pose", to: "model", label: "공간" }],
        pulses: [{ from: "pose", to: "model", kind: "payload" }],
        highlight: ["pose"],
      },
      takeaway: "**관절 좌표**가 몸의 배치를 맡습니다",
      narration: "ControlNet 같은 방식은 관절 좌표를 공간 조건으로 매 단계에 걸어 몸의 배치를 정합니다. 정체성을 건드리지 않으므로 참조 얼굴과 겹치지 않습니다.",
      mentions: ["관절 좌표", "참조 얼굴"],
    },
    {
      label: "방향",
      title: "앞인지 뒤인지는 시점 문구가 맡습니다",
      subtitle: "관절 좌표는 방향을 말하지 못할 수 있습니다",
      diagram: {
        nodes: [N("pose", "관절 좌표", "앞뒤가 같음", 0, 0, "warn"), N("model", "생성 모델", "후면을 요청", 1, 0), N("text", "시점 문구", "뒤에서 본 모습", 1, 1, "accent")],
        edges: [{ from: "pose", to: "model", label: "공간" }, { from: "text", to: "model", label: "방향" }],
        pulses: [{ from: "text", to: "model", kind: "payload" }],
        highlight: ["text"],
      },
      takeaway: "**시점 문구**가 앞뒤를 정합니다",
      narration: "정면과 후면의 관절 좌표가 거의 같아 보일 수 있어 좌표만으로는 앞뒤를 표현하지 못할 수 있습니다. 이 구분은 시점 문구가 맡도록 두고 관절 좌표와 겹치지 않게 합니다.",
      mentions: ["관절 좌표", "시점 문구"],
    },
    {
      label: "역할",
      title: "신호마다 맡은 일이 하나여야 합니다",
      subtitle: "하나가 두 역할을 겸하면 서로 덮어씁니다",
      diagram: {
        nodes: [N("attn", "어텐션 주입", "누구인가", 0, 0, "accent"), N("pose", "관절 좌표", "몸의 배치", 0, 1, "accent"), N("model", "생성 모델", "세 신호를 받음", 1, 0), N("text", "시점 문구", "향하는 방향", 1, 1, "accent")],
        edges: [{ from: "attn", to: "model", label: "정체" }, { from: "text", to: "model", label: "방향" }],
        pulses: [{ from: "attn", to: "model", kind: "payload" }, { from: "text", to: "model", kind: "payload", delay: 0.6 }],
        highlight: ["model"],
      },
      takeaway: "**세 신호**가 서로 다른 일을 맡습니다",
      narration: "어텐션 주입이 누구인지, 관절 좌표가 몸의 배치, 시점 문구가 방향을 맡으면 신호가 겹치지 않습니다. 하나를 빼면 무엇이 무너지는지로 이 분업이 맞는지 가립니다.",
      mentions: ["어텐션 주입", "관절 좌표", "시점 문구"],
    },
  ],
};
