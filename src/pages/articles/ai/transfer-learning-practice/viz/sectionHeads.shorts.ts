import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * ai/transfer-learning-practice의 절 머리 흐름 그림. 값은 모두 해당 절 본문의 설명용 가정이다.
 */
const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });

export const TL_FREEZE: ShortExplainerSpec = {
  id: "tl-freeze",
  tag: "2절 고정",
  question: "무엇이 멈춰야 하나?",
  scenes: [
    {
      label: "기울기",
      title: "gradient를 끄는 것이 첫 번째다",
      subtitle: "requires_grad=False",
      diagram: {
        nodes: [N("req", "자료 한 행", "backbone 통과", C[0], R[0], "accent"), N("grad", "gradient", "만들지 않음", C[1], R[0], "accent"), N("mask", "mask", "frozen은 0", C[1], R[1], "base")],
        edges: [{ from: "req", to: "grad" }, { from: "grad", to: "mask" }],
        pulses: [{ from: "grad", to: "mask", kind: "request" }],
        highlight: ["req", "grad"],
      },
      takeaway: "**gradient**를 꺼도 고정이 끝난 것은 아니다",
      narration: "자료 한 행이 backbone을 지날 때 requires_grad=False면 parameter gradient를 만들지 않는다. mask가 0인 layer는 update도 0이다.",
      mentions: ["자료 한 행", "gradient", "mask"],
    },
    {
      label: "등록",
      title: "optimizer 목록에서도 빠졌는지 본다",
      subtitle: "param group 점검",
      diagram: {
        nodes: [N("req", "자료 한 행", "backbone 통과", C[0], R[0], "accent"), N("grad", "gradient", "만들지 않음", C[1], R[0], "base"), N("mask", "mask", "frozen은 0", C[1], R[1], "base"), N("opt", "optimizer", "head만 등록", C[0], R[1], "accent")],
        edges: [{ from: "req", to: "grad" }, { from: "grad", to: "mask" }, { from: "mask", to: "opt" }],
        pulses: [{ from: "mask", to: "opt", kind: "request" }],
        highlight: ["req", "opt"],
      },
      takeaway: "**optimizer** 목록에는 update할 parameter만 둔다",
      narration: "frozen parameter가 optimizer param group에 남아 있으면 선언한 고정 범위와 실제 update가 달라질 수 있다. 그래서 optimizer 구성을 확인한다.",
      mentions: ["optimizer"],
    },
    {
      label: "통계",
      title: "buffer는 parameter가 아니라서 남는다",
      subtitle: "BatchNorm의 running mean",
      diagram: {
        nodes: [N("req", "자료 한 행", "평균 10, 20", C[0], R[0], "accent"), N("grad", "gradient", "만들지 않음", C[1], R[0], "base"), N("mask", "mask", "frozen은 0", C[1], R[1], "base"), N("opt", "optimizer", "head만 등록", C[0], R[1], "base"), N("buf", "buffer", "0 → 1 → 2.9", C[0], R[2], "accent")],
        edges: [{ from: "req", to: "grad" }, { from: "grad", to: "mask" }, { from: "mask", to: "opt" }, { from: "opt", to: "buf" }],
        pulses: [{ from: "opt", to: "buf", kind: "request" }],
        highlight: ["req", "buf"],
      },
      takeaway: "**buffer**는 train mode에서 batch를 볼 때마다 바뀐다",
      narration: "train mode의 BatchNorm은 현재 batch 평균을 섞는다. α=0.1이면 평균 10, 20을 본 뒤 buffer는 1, 2.9가 된다.",
      mentions: ["buffer"],
    },
    {
      label: "확인",
      title: "세 checksum을 함께 비교한다",
      subtitle: "unfreeze 경계의 resume",
      diagram: {
        nodes: [N("req", "자료 한 행", "같은 다음 batch", C[0], R[0], "accent"), N("grad", "gradient", "만들지 않음", C[1], R[0], "base"), N("mask", "mask", "frozen은 0", C[1], R[1], "base"), N("opt", "optimizer", "head만 등록", C[0], R[1], "base"), N("buf", "buffer", "0 → 1 → 2.9", C[0], R[2], "base"), N("sum", "checksum", "값·buffer·예측", C[1], R[2], "accent")],
        edges: [{ from: "req", to: "grad" }, { from: "grad", to: "mask" }, { from: "mask", to: "opt" }, { from: "opt", to: "buf" }, { from: "buf", to: "sum" }],
        pulses: [{ from: "buf", to: "sum", kind: "request" }],
        highlight: ["req", "sum"],
      },
      takeaway: "**checksum**은 값, buffer, 예측 셋을 함께 본다",
      narration: "weight checksum만 같다고 완전 고정이라 부르지 않는다. parameter, buffer, prediction의 checksum을 비교한다.",
      mentions: ["checksum"],
    },
  ],
};

export const TL_LR: ShortExplainerSpec = {
  id: "tl-lr",
  tag: "3절 보폭",
  question: "얼마나 움직이나?",
  scenes: [
    {
      label: "묶음",
      title: "layer를 lower·upper·head로 나눈다",
      subtitle: "param group 셋",
      diagram: {
        nodes: [N("req", "자료 한 행", "gradient 생성", C[0], R[0], "accent"), N("low", "lower block", "작은 후보 LR", C[1], R[0], "accent"), N("head", "새 head", "큰 후보 LR", C[1], R[1], "base")],
        edges: [{ from: "req", to: "low" }, { from: "low", to: "head" }],
        pulses: [{ from: "low", to: "head", kind: "request" }],
        highlight: ["req", "low"],
      },
      takeaway: "**새 head**와 **lower block**의 LR은 같을 이유가 없다",
      narration: "자료 한 행이 만든 gradient는 lower block과 새 head에서 서로 다른 learning rate 후보를 만난다. 층마다 10배는 법칙이 아니다.",
      mentions: ["자료 한 행", "새 head", "lower block"],
    },
    {
      label: "비율",
      title: "이동량을 parameter 크기로 나눈다",
      subtitle: "ρ = ‖Δθ‖ / ‖θ‖",
      diagram: {
        nodes: [N("req", "자료 한 행", "gradient 생성", C[0], R[0], "accent"), N("low", "lower block", "작은 후보 LR", C[1], R[0], "base"), N("head", "새 head", "큰 후보 LR", C[1], R[1], "base"), N("rho", "비율 ρ", "10⁻⁴ 대 .01", C[0], R[1], "accent")],
        edges: [{ from: "req", to: "low" }, { from: "low", to: "head" }, { from: "head", to: "rho" }],
        pulses: [{ from: "head", to: "rho", kind: "request" }],
        highlight: ["req", "rho"],
      },
      takeaway: "**비율 ρ**로 보면 head가 100배 크게 움직인다",
      narration: "lower norm 100에 update .01이면 ρ=10⁻⁴, head norm 2에 update .02면 ρ=.01이다(설명용 가정). 실제 Δθ를 재는 편이 정확하다.",
      mentions: ["비율 ρ"],
    },
    {
      label: "시작",
      title: "초기 충격은 warmup으로 누그러뜨린다",
      subtitle: "update 시계에 맞춤",
      diagram: {
        nodes: [N("req", "자료 한 행", "첫 update들", C[0], R[0], "accent"), N("low", "lower block", "작은 후보 LR", C[1], R[0], "base"), N("head", "새 head", "큰 후보 LR", C[1], R[1], "base"), N("rho", "비율 ρ", "10⁻⁴ 대 .01", C[0], R[1], "base"), N("warm", "warmup", "update 기준", C[0], R[2], "accent")],
        edges: [{ from: "req", to: "low" }, { from: "low", to: "head" }, { from: "head", to: "rho" }, { from: "rho", to: "warm" }],
        pulses: [{ from: "rho", to: "warm", kind: "request" }],
        highlight: ["req", "warm"],
      },
      takeaway: "**warmup**과 decay는 optimizer update를 센다",
      narration: "unfreeze 직후 lower block의 비율이 크면 작은 LR이나 warmup을 검토한다. scheduler는 micro-batch가 아니라 update를 센다.",
      mentions: ["warmup"],
    },
  ],
};

export const TL_COMPARE: ShortExplainerSpec = {
  id: "tl-compare",
  tag: "4절 공정 비교",
  question: "어느 범위를 고르나?",
  scenes: [
    {
      label: "기준선",
      title: "head만 배우는 fixed가 첫 비교점",
      subtitle: "가장 싼 smoke test",
      diagram: {
        nodes: [N("req", "자료 한 행", "같은 split", C[0], R[0], "accent"), N("data", "같은 조건", "split·metric", C[1], R[0], "base"), N("fix", "fixed", "head만", C[1], R[1], "accent")],
        edges: [{ from: "req", to: "data" }, { from: "data", to: "fix" }],
        pulses: [{ from: "data", to: "fix", kind: "request" }],
        highlight: ["req", "fix"],
      },
      takeaway: "**fixed**가 data와 metric의 첫 점검이다",
      narration: "자료 한 행의 split, 전처리, metric을 고정한 같은 조건에서 새 head만 학습하는 fixed가 출발점이다.",
      mentions: ["자료 한 행", "fixed", "같은 조건"],
    },
    {
      label: "넓힘",
      title: "partial과 full은 자유도를 넓힌다",
      subtitle: "비용도 함께 커짐",
      diagram: {
        nodes: [N("req", "자료 한 행", "같은 split", C[0], R[0], "accent"), N("data", "같은 조건", "split·metric", C[1], R[0], "base"), N("fix", "fixed", "head만", C[1], R[1], "base"), N("full", "partial·full", "위층·전체", C[0], R[1], "accent")],
        edges: [{ from: "req", to: "data" }, { from: "data", to: "fix" }, { from: "fix", to: "full" }],
        pulses: [{ from: "fix", to: "full", kind: "request" }],
        highlight: ["req", "full"],
      },
      takeaway: "**partial·full**은 적응 여지와 비용을 함께 늘린다",
      narration: "trainable parameter가 늘수록 memory와 overfitting 위험도 커진다. search trial, wall-clock, seed 수를 맞춘다.",
      mentions: ["partial·full"],
    },
    {
      label: "짝 비교",
      title: "같은 seed의 차이를 평균낸다",
      subtitle: "paired gain과 SE",
      diagram: {
        nodes: [N("req", "자료 한 행", "seed마다", C[0], R[0], "accent"), N("data", "같은 조건", "split·metric", C[1], R[0], "base"), N("fix", "fixed", "head만", C[1], R[1], "base"), N("full", "partial·full", "위층·전체", C[0], R[1], "base"), N("se", "gain ± SE", ".8 ± .3 point", C[0], R[2], "accent")],
        edges: [{ from: "req", to: "data" }, { from: "data", to: "fix" }, { from: "fix", to: "full" }, { from: "full", to: "se" }],
        pulses: [{ from: "full", to: "se", kind: "request" }],
        highlight: ["req", "se"],
      },
      takeaway: "**gain ± SE**로 작은 차이의 흔들림을 본다",
      narration: "seed마다 candidate와 fixed의 차이를 구해 평균과 표준오차를 낸다. 평균 .8 point, SE .3 point는 설명용 가정이다. 비용 축은 따로 남긴다.",
      mentions: ["gain ± SE"],
    },
  ],
};

export const TL_SHIFT: ShortExplainerSpec = {
  id: "tl-shift",
  tag: "5절 분포 변화",
  question: "무엇이 달라졌나?",
  scenes: [
    {
      label: "무엇이",
      title: "input, 비율, 정답 규칙을 가른다",
      subtitle: "세 shift",
      diagram: {
        nodes: [N("req", "자료 한 행", "배포 쪽 행", C[0], R[0], "accent"), N("x", "P(x)", "sensor·style", C[1], R[0], "accent"), N("y", "P(y)", "class 비율", C[1], R[1], "base"), N("yx", "P(y|x)", "정답 규칙", C[0], R[1], "base")],
        edges: [{ from: "req", to: "x" }, { from: "x", to: "y" }, { from: "y", to: "yx" }],
        pulses: [{ from: "y", to: "yx", kind: "request" }],
        highlight: ["req", "x"],
      },
      takeaway: "**P(x)**, **P(y)**, **P(y|x)** 중 무엇이 변했나",
      narration: "자료 한 행의 분포 변화는 input 빈도 P(x), class 비율 P(y), 정답 규칙 P(y|x)로 가른다. 현실에서는 함께 일어날 수 있다.",
      mentions: ["자료 한 행", "P(x)", "P(y)", "P(y|x)"],
    },
    {
      label: "단순 비교",
      title: "실제 배포 축의 holdout부터",
      subtitle: "fixed·partial·full",
      diagram: {
        nodes: [N("req", "자료 한 행", "배포 쪽 행", C[0], R[0], "accent"), N("x", "P(x)", "sensor·style", C[1], R[0], "base"), N("y", "P(y)", "class 비율", C[1], R[1], "base"), N("yx", "P(y|x)", "정답 규칙", C[0], R[1], "base"), N("hold", "holdout", "시간·지역·기기", C[0], R[2], "accent")],
        edges: [{ from: "req", to: "x" }, { from: "x", to: "y" }, { from: "y", to: "yx" }, { from: "yx", to: "hold" }],
        pulses: [{ from: "yx", to: "hold", kind: "request" }],
        highlight: ["req", "hold"],
      },
      takeaway: "**holdout**에서 단순 baseline을 먼저 비교한다",
      narration: "시간, 지역, device 축으로 holdout을 만들어 fixed, partial, full을 비교하고 전처리 불일치부터 고친다.",
      mentions: ["holdout"],
    },
    {
      label: "추가 적응",
      title: "모자랄 때 DAPT나 alignment를 시험한다",
      subtitle: "unlabeled target",
      diagram: {
        nodes: [N("req", "자료 한 행", "라벨 없는 행", C[0], R[0], "accent"), N("x", "P(x)", "sensor·style", C[1], R[0], "base"), N("y", "P(y)", "class 비율", C[1], R[1], "base"), N("yx", "P(y|x)", "정답 규칙", C[0], R[1], "base"), N("hold", "holdout", "시간·지역·기기", C[0], R[2], "base"), N("dapt", "추가 적응", "DAPT·DANN", C[1], R[2], "accent")],
        edges: [{ from: "req", to: "x" }, { from: "x", to: "y" }, { from: "y", to: "yx" }, { from: "yx", to: "hold" }, { from: "hold", to: "dapt" }],
        pulses: [{ from: "hold", to: "dapt", kind: "request" }],
        highlight: ["req", "dapt"],
      },
      takeaway: "**추가 적응**은 label 보존 가정 위에서만 안전하다",
      narration: "unlabeled target이 있으면 continued pretraining이나 alignment를 시험한다. alignment는 정답 규칙이 다른 concept shift를 풀지 못한다.",
      mentions: ["추가 적응"],
    },
    {
      label: "거부",
      title: "source 회귀가 guardrail 아래면 버린다",
      subtitle: "negative transfer",
      diagram: {
        nodes: [N("req", "자료 한 행", "배포 쪽 행", C[0], R[0], "accent"), N("x", "P(x)", "sensor·style", C[1], R[0], "base"), N("y", "P(y)", "class 비율", C[1], R[1], "base"), N("yx", "P(y|x)", "정답 규칙", C[0], R[1], "base"), N("hold", "holdout", "시간·지역·기기", C[0], R[2], "base"), N("dapt", "추가 적응", "DAPT·DANN", C[1], R[2], "base"), N("guard", "guardrail", "0.75 < 0.88", C[1], R[3], "accent")],
        edges: [{ from: "req", to: "x" }, { from: "x", to: "y" }, { from: "y", to: "yx" }, { from: "yx", to: "hold" }, { from: "hold", to: "dapt" }, { from: "dapt", to: "guard" }],
        pulses: [{ from: "dapt", to: "guard", kind: "request" }],
        highlight: ["req", "guard"],
      },
      takeaway: "**guardrail** 아래로 떨어지면 target 이득도 버린다",
      narration: "target이 0.82에서 0.84로 올라도 source regression이 0.90에서 0.75로 떨어지면 0.88 guardrail에 걸려 negative transfer다.",
      mentions: ["guardrail"],
    },
  ],
};
