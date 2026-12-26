// 장면 1 overview, 장면 2 freezing, 장면 3 lr-strategy, 장면 4 feature-vs-finetune, 장면 5 domain-shift
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/transfer-learning-practice(4권 1부 5장 5.2절). 장 흐름의 '전이 학습' 칸(C1·R1)을 확대한 그림이다.
 * 장면 i ↔ 본문 절: 1 overview, 2 freezing, 3 lr-strategy, 4 feature-vs-finetune, 5 domain-shift (공통 끝 절 제외).
 * 구체물은 자료 한 행이다. 값(α=0.1, 0→1→2.9, ρ=10⁻⁴·.01, .8±.3, .82→.84·.90→.75·.88)은 모두 본문의 설명용 가정이다.
 */
const ZOOM = { path: ["4권 만들기", "학습 돌리기", "전이 학습"], origin: { x: 222, y: 82 } } as const;
const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-tl-article",
  tag: "5.2 전이 학습",
  question: "어디까지 다시 배우나?",
  scenes: [
    {
      label: "출발점",
      title: "pretrained 값에서 출발하고 새 head를 붙인다",
      subtitle: "1절 · 가져오는 것은 시작값",
      diagram: {
        nodes: [N("req", "자료 한 행", "새 task의 행", C[0], R[0], "accent"), N("bb", "backbone", "source의 시작값", C[1], R[0], "accent"), N("head", "새 head", "새 label용", C[1], R[1], "accent"), N("par", "출력 대조", "logit 오차 ≤ ε", C[0], R[1], "base")],
        edges: [{ from: "req", to: "bb" }, { from: "bb", to: "head" }, { from: "head", to: "par" }],
        pulses: [{ from: "head", to: "par", kind: "request" }],
        zoom: ZOOM,
        highlight: ["req", "bb", "head"],
      },
      takeaway: "가져온 **backbone**은 정답 대신 **시작값**을 준다",
      narration: "새 task의 자료 한 행은 source에서 학습한 backbone을 지나 새 head에서 점수가 된다. 넘겨받은 것은 시작값과 preprocessing 계약이라, 출력 대조로 logit 차이가 ε 이하인지 먼저 본다.",
      mentions: ["자료 한 행", "backbone", "새 head", "출력 대조", "시작값"],
      textOnly: [],
    },
    {
      label: "고정",
      title: "고정은 세 가지 state를 따로 확인하는 일",
      subtitle: "2절 · gradient·optimizer·buffer",
      diagram: {
        nodes: [N("req", "자료 한 행", "학습 배치", C[0], R[0], "accent"), N("grad", "gradient", "꺼짐", C[1], R[0], "accent"), N("opt", "optimizer", "head만 등록", C[1], R[1], "accent"), N("buf", "buffer", "0 → 1 → 2.9", C[0], R[1], "base")],
        edges: [{ from: "req", to: "grad" }, { from: "grad", to: "opt" }, { from: "opt", to: "buf" }],
        pulses: [{ from: "opt", to: "buf", kind: "request" }],
        zoom: ZOOM,
        highlight: ["req", "grad", "opt"],
      },
      takeaway: "**buffer**는 **gradient**를 꺼도 batch마다 움직인다",
      narration: "자료 한 행이 지나는 동안 gradient를 끄고 optimizer에서 빼도 BatchNorm의 buffer는 남는다. α=0.1이고 batch 평균이 10, 20이면 running mean은 0에서 1, 2.9로 바뀐다.",
      mentions: ["자료 한 행", "gradient", "optimizer", "buffer"],
    },
    {
      label: "보폭",
      title: "같은 gradient라도 layer마다 이동량이 다르다",
      subtitle: "3절 · 크기에 견준 update",
      diagram: {
        nodes: [N("req", "자료 한 행", "갱신에 쓰임", C[0], R[0], "accent"), N("low", "lower block", "ρ=10⁻⁴", C[1], R[0], "accent"), N("head", "새 head", "ρ=.01", C[1], R[1], "accent"), N("warm", "warmup", "초기 충격 완화", C[0], R[1], "base")],
        edges: [{ from: "req", to: "low" }, { from: "low", to: "head" }, { from: "head", to: "warm" }],
        pulses: [{ from: "head", to: "warm", kind: "request" }],
        zoom: ZOOM,
        highlight: ["req", "low", "head"],
      },
      takeaway: "**새 head**의 상대 이동은 **lower block**의 100배다",
      narration: "자료 한 행에서 나온 기울기가 update가 될 때, lower block은 norm 100에 .01, 새 head는 norm 2에 .02를 움직인다(설명용 가정). 비율 ρ는 10⁻⁴과 .01이다. warmup은 초기 충격을 누그러뜨리는 후보다.",
      mentions: ["자료 한 행", "lower block", "새 head", "warmup"],
    },
    {
      label: "세 후보",
      title: "고정·부분·전체를 같은 조건에서 겨룬다",
      subtitle: "4절 · 다섯 seed의 차이",
      diagram: {
        nodes: [N("req", "자료 한 행", "같은 split", C[0], R[0], "accent"), N("fix", "fixed", "head만", C[1], R[0], "base"), N("par", "partial", "위층과 head", C[1], R[1], "accent"), N("full", "full", "전체", C[0], R[1], "accent")],
        edges: [{ from: "req", to: "fix" }, { from: "fix", to: "par" }, { from: "par", to: "full" }],
        pulses: [{ from: "par", to: "full", kind: "request" }],
        zoom: ZOOM,
        highlight: ["req", "par", "full"],
      },
      takeaway: "**partial**의 이득은 **fixed**와 seed마다 짝지어 잰다",
      narration: "자료 한 행의 split과 budget을 같게 두고 fixed, partial, full을 겨룬다. partial−fixed의 평균 .8 point, SE .3 point 같은 값을 memory·시간과 함께 본다(가정).",
      mentions: ["자료 한 행", "fixed", "partial", "full"],
    },
    {
      label: "분포",
      title: "target이 올라도 source가 무너지면 버린다",
      subtitle: "5절 · shift와 guardrail",
      diagram: {
        nodes: [N("req", "자료 한 행", "배포 쪽 행", C[0], R[0], "accent"), N("tgt", "target", "0.82 → 0.84", C[1], R[0], "accent"), N("src", "source 회귀", "0.90 → 0.75", C[1], R[1], "accent"), N("guard", "guardrail", "0.88 아래 거부", C[0], R[1], "base")],
        edges: [{ from: "req", to: "tgt" }, { from: "tgt", to: "src" }, { from: "src", to: "guard" }],
        pulses: [{ from: "src", to: "guard", kind: "request" }],
        zoom: ZOOM,
        highlight: ["req", "tgt", "src"],
      },
      takeaway: "**source 회귀**가 **guardrail** 아래면 받지 않는다",
      narration: "자료 한 행의 분포가 바뀌면 input, class 비율, 정답 규칙 중 무엇이 달라졌는지 가른다. target이 0.82에서 0.84로 올라도 source 회귀가 0.75로 떨어져 guardrail 0.88 아래면 배포 후보에서 뺀다.",
      mentions: ["자료 한 행", "target", "source 회귀", "guardrail"],
    },
  ],
};
