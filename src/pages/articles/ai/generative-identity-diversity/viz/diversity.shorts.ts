import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: overview(질문) → seed-null(시드) → blend-regression(섞기) → distillation-bottleneck(가중치) → bank-capacity(참조 뱅크) → diversity-gate(판정).
 * 사례: "서로 다른 인물 얼굴을 100명 만들어야 한다". 흔들 수 있는 입력 네 가지를 한 번에 하나씩 바꿔 본다.
 * 숫자는 쓰지 않는다. 요청·제어(분홍 원)와 실제 값(하늘색 네모)을 나눠 그린다.
 */

const PROMPT = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "prompt", label: "묘사 문장", role, x: C[0], y: R[0], tone });
const SEED = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "seed", label: "시드", role, x: C[1], y: R[0], tone });
const MODEL = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "model", label: "모델 가중치", role, x: C[0], y: R[1], tone });
const BANK = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "bank", label: "참조 뱅크", role, x: C[1], y: R[1], tone });
const OUT = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "out", label: "얼굴들", role, x: C[0], y: R[2], tone });
const JUDGE = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "judge", label: "판정", role, x: C[1], y: R[2], tone });

export const IDENTITY_DIVERSITY_SHORT: ShortExplainerSpec = {
  id: "generative-identity-diversity",
  tag: "생성 모델 · 다양성의 출처",
  question: "서로 다른 인물을 100명 만들려면 무엇을 바꿔야 할까?",
  scenes: [
    {
      label: "시드",
      title: "시드만 바꿔 100장을 뽑습니다",
      subtitle: "묘사와 모델은 그대로입니다",
      diagram: {
        nodes: [PROMPT("고정", "muted"), SEED("값만 바꿈", "accent"), MODEL("고정", "muted"), OUT("100장")],
        edges: [{ from: "prompt", to: "model" }, { from: "seed", to: "model" }, { from: "model", to: "out" }],
        pulses: [{ from: "seed", to: "model", kind: "payload" }],
        highlight: ["seed"],
      },
      takeaway: "**시드**는 같은 사람의 포즈·조명을 바꿀 뿐일 수 있습니다",
      narration: "묘사 문장과 가중치를 고정하고 시드만 바꾸면 노이즈 시작점이 달라집니다. 그 차이가 인물까지 바꾸는지는 따로 재 봐야 압니다.",
      mentions: ["시드", "묘사 문장"],
    },
    {
      label: "묘사",
      title: "묘사 문장의 축을 늘려 봅니다",
      subtitle: "나이·체형·눈매를 서로 다르게 적습니다",
      diagram: {
        nodes: [PROMPT("축마다 값을 바꿈", "accent"), SEED("고정", "muted"), MODEL("고정", "muted"), OUT("100장")],
        edges: [{ from: "prompt", to: "model" }, { from: "seed", to: "model" }, { from: "model", to: "out" }],
        pulses: [{ from: "prompt", to: "model", kind: "payload" }],
        highlight: ["prompt"],
      },
      takeaway: "**묘사 문장**은 모델이 반응하는 축에서만 얼굴을 바꿉니다",
      narration: "묘사의 축을 늘리면 얼굴이 달라지지만, 모델이 그 단어에 반응하도록 학습된 축에서만 그렇습니다. 축마다 반응하는지 따로 재야 합니다.",
      mentions: ["묘사 문장"],
    },
    {
      label: "섞기",
      title: "두 조건을 섞으면 가운데로 모입니다",
      subtitle: "섞은 조건은 평균에 가깝습니다",
      diagram: {
        nodes: [PROMPT("두 묘사를 보간", "warn"), SEED("고정", "muted"), MODEL("고정", "muted"), OUT("평균 얼굴 쪽", "warn")],
        edges: [{ from: "prompt", to: "model" }, { from: "seed", to: "model" }, { from: "model", to: "out" }],
        pulses: [{ from: "prompt", to: "model", kind: "payload" }],
        highlight: ["out"],
      },
      takeaway: "섞기는 **평균 얼굴** 쪽으로 끌립니다",
      narration: "두 조건을 보간하면 어느 쪽도 아닌 중간 조건이 모델에 들어갑니다. 중간은 학습 데이터에서 가장 흔한 쪽이라 개성이 줄어들 수 있습니다.",
      mentions: ["평균 얼굴"],
    },
    {
      label: "가중치",
      title: "가중치를 바꾸면 닿는 범위가 바뀝니다",
      subtitle: "프롬프트가 움직일 수 있는 영역을 정합니다",
      diagram: {
        nodes: [PROMPT("같은 문장"), SEED("같은 값", "muted"), MODEL("다른 모델·증류본", "accent"), OUT("범위가 달라짐")],
        edges: [{ from: "prompt", to: "model" }, { from: "seed", to: "model" }, { from: "model", to: "out" }],
        pulses: [{ from: "prompt", to: "model", kind: "payload" }],
        highlight: ["model"],
      },
      takeaway: "**모델 가중치**가 묘사의 도달 범위를 정합니다",
      narration: "같은 문장과 시드를 다른 가중치에 넣으면 얼굴들의 범위가 달라질 수 있습니다. 증류본은 단계 수를 줄이는 대신 범위가 좁아졌는지 따로 재야 합니다.",
      mentions: ["모델 가중치", "얼굴들"],
    },
    {
      label: "뱅크",
      title: "참조 뱅크가 정체성을 직접 공급합니다",
      subtitle: "문장 대신 이미지로 알려 줍니다",
      diagram: {
        nodes: [PROMPT("의도(포즈·장면)"), SEED("고정", "muted"), MODEL("이미지 조건을 받음"), BANK("서로 다른 얼굴 N장", "store"), OUT("뱅크 크기까지")],
        edges: [{ from: "bank", to: "model" }, { from: "prompt", to: "model" }, { from: "model", to: "out" }],
        pulses: [{ from: "bank", to: "model", kind: "payload" }],
        highlight: ["bank"],
      },
      takeaway: "**참조 뱅크**의 크기가 서로 다른 인물 수의 상한입니다",
      narration: "참조 이미지를 정체성 입력으로 넣으면 뱅크에 든 인물 수가 상한이 됩니다. 이미지 조건을 세게 줄수록 의도 문장은 덜 지켜지는 저울이 생깁니다.",
      mentions: ["참조 뱅크"],
    },
    {
      label: "판정",
      title: "표본이 작으면 같은 질문에 답이 흔들립니다",
      subtitle: "n명에서 나오는 쌍은 n(n-1)/2개입니다",
      diagram: {
        nodes: [OUT("n장"), MODEL("같은 설정", "muted"), JUDGE("같은 사람?", "accent"), BANK("쌍 n(n-1)/2", "store")],
        edges: [{ from: "model", to: "out" }, { from: "out", to: "judge" }, { from: "bank", to: "judge", dir: "none" }],
        pulses: [{ from: "out", to: "judge", kind: "request" }],
        highlight: ["judge"],
      },
      takeaway: "**판정**은 쌍 수와 오차 범위를 함께 적어야 합니다",
      narration: "n장에서 비교할 수 있는 쌍은 n(n-1)/2개이고, 충돌률의 오차 범위는 쌍이 많을수록 좁아집니다. 쌍이 적으면 어떤 결론도 뒤집힐 수 있습니다.",
      mentions: ["판정"],
    },
  ],
};
