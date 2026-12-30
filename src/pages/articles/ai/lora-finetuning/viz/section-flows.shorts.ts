import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * ai/lora-finetuning의 절 머리 흐름 그림. overview는 LoraLearningFlowViz가 절 전체를 보여 주므로 lora·qlora 절에만 둔다.
 * 구체물은 글 머리 그림과 같은 학습 입력(학습 step)다. 숫자는 해당 절 본문의 값이다.
 */
const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });
const REQ = (role: string): ShortNode => N("req", "학습 입력", role, C[0], R[0], "accent");

/* 2절 lora */
export const LF_RANK: ShortExplainerSpec = {
  id: "lf-rank",
  tag: "2절 rank",
  question: "rank가 뭘 묶나?",
  scenes: [
    {
      label: "원래 layer",
      title: "4096×4096 가중치는 그대로 둔다",
      subtitle: "full update도 같은 크기",
      diagram: { nodes: [REQ("4096 입력"), N("w", "고정 W", "4096×4096", C[0], R[1], "muted")], edges: [{ from: "req", to: "w" }], pulses: [{ from: "req", to: "w", kind: "request" }] },
      takeaway: "**고정 W**는 1,678만 칸이라 그대로 둔다",
      narration: "학습 입력이 고정 W를 지난다. 이 가중치의 변화량을 직접 배우면 1,678만 개를 모두 학습해야 한다.",
      mentions: ["학습 입력", "고정 W"],
    },
    {
      label: "A와 B",
      title: "폭 8 통로로 줄였다가 다시 펼친다",
      subtitle: "65,536개만 배운다",
      diagram: { nodes: [REQ("4096 입력"), N("w", "고정 W", "4096×4096", C[0], R[1], "muted"), N("a", "A 행렬", "8×4096", C[1], R[0], "accent"), N("b", "B 행렬", "4096×8", C[1], R[1], "accent")], edges: [{ from: "req", to: "w" }, { from: "req", to: "a" }, { from: "a", to: "b" }], pulses: [{ from: "a", to: "b", kind: "payload" }], highlight: ["a", "b"] },
      takeaway: "**A 행렬**과 **B 행렬**만 학습한다",
      narration: "A 행렬이 입력을 8차원으로 줄이고 B 행렬이 4096차원으로 되돌린다. 두 행렬의 값은 65,536개로 full update의 약 0.39%다.",
      mentions: ["A 행렬", "B 행렬"],
    },
    {
      label: "더하기",
      title: "두 출력을 α/r 배율로 합친다",
      subtitle: "y = Wx + (α/r)BAx",
      diagram: { nodes: [REQ("4096 입력"), N("w", "고정 W", "4096×4096", C[0], R[1], "muted"), N("a", "A 행렬", "8×4096", C[1], R[0]), N("b", "B 행렬", "4096×8", C[1], R[1]), N("sum", "합친 출력", "α/r 배율", C[0], R[2], "accent")], edges: [{ from: "req", to: "w" }, { from: "req", to: "a" }, { from: "a", to: "b" }, { from: "w", to: "sum" }, { from: "b", to: "sum" }], pulses: [{ from: "b", to: "sum", kind: "payload" }], highlight: ["sum"] },
      takeaway: "**합친 출력**에 α/r 배율이 걸린다",
      narration: "base 출력에 adapter 출력을 α/r 배율로 더해 합친 출력을 만든다. 이 배율은 rank를 바꿀 때 크기를 맞추는 관례다.",
      mentions: ["합친 출력"],
    },
    {
      label: "붙일 곳",
      title: "rank와 함께 붙일 module도 고른다",
      subtitle: "attention·MLP의 projection",
      diagram: { nodes: [REQ("4096 입력"), N("w", "고정 W", "4096×4096", C[0], R[1], "muted"), N("a", "A 행렬", "8×4096", C[1], R[0]), N("b", "B 행렬", "4096×8", C[1], R[1]), N("sum", "합친 출력", "α/r 배율", C[0], R[2]), N("tm", "붙일 module", "일곱 곳 예시", C[1], R[2], "accent")], edges: [{ from: "req", to: "w" }, { from: "req", to: "a" }, { from: "a", to: "b" }, { from: "w", to: "sum" }, { from: "b", to: "sum" }], highlight: ["tm"] },
      takeaway: "**붙일 module**이 늘면 배우는 값도 는다",
      narration: "함께 둔 Unsloth snapshot은 attention과 MLP의 선형 projection 일곱 곳을 붙일 module로 고른다. 모든 model의 최적값은 아니어서 실제 이름과 수를 확인한다.",
      mentions: ["붙일 module"],
    },
  ],
};

/* 3절 qlora */
export const LF_QLORA: ShortExplainerSpec = {
  id: "lf-qlora",
  tag: "3절 QLoRA",
  question: "4-bit는 어디에 있나?",
  scenes: [
    {
      label: "저장",
      title: "base를 4-bit code와 scale로 저장한다",
      subtitle: "NF4 같은 low-bit 저장",
      diagram: { nodes: [REQ("forward"), N("store", "저장 값", "4-bit code", C[0], R[1], "store")], edges: [{ from: "req", to: "store" }] },
      takeaway: "**저장 값**만 4-bit인 것부터 시작한다",
      narration: "학습 입력이 지나는 기본 모델의 가중치를 보자. 저장 값에는 4비트 코드와 스케일 정보가 들어간다. 4-bit라는 말은 여기까지다.",
      mentions: ["학습 입력", "저장 값"],
    },
    {
      label: "연산",
      title: "곱할 때는 compute dtype으로 복원한다",
      subtitle: "bf16·fp16 등",
      diagram: { nodes: [REQ("forward"), N("store", "저장 값", "4-bit code", C[0], R[1], "store"), N("calc", "연산 값", "bf16 복원", C[0], R[2], "accent")], edges: [{ from: "req", to: "store" }, { from: "store", to: "calc" }], pulses: [{ from: "store", to: "calc", kind: "payload" }], highlight: ["calc"] },
      takeaway: "**연산 값**은 4-bit가 아니다",
      narration: "저장 값을 되살린 연산 값으로 행렬 곱을 한다. 양자화 오차는 남으며 base 값은 학습으로 바뀌지 않는다.",
      mentions: ["저장 값", "연산 값"],
    },
    {
      label: "학습",
      title: "gradient는 adapter까지 흐른다",
      subtitle: "더 높은 training precision",
      diagram: { nodes: [REQ("backward"), N("store", "저장 값", "4-bit code", C[0], R[1], "store"), N("calc", "연산 값", "bf16 복원", C[0], R[2]), N("train", "학습 값", "A·B·상태", C[1], R[2], "accent")], edges: [{ from: "req", to: "store" }, { from: "store", to: "calc" }, { from: "calc", to: "train" }], pulses: [{ from: "calc", to: "train", kind: "request" }], highlight: ["train"] },
      takeaway: "**학습 값**은 base 저장 dtype과 다르다",
      narration: "loss의 gradient는 그 layer를 지나 adapter A와 B에 닿는다. 학습 값에 해당하는 adapter와 optimizer 상태는 더 높은 정밀도를 쓴다.",
      mentions: ["학습 값"],
    },
    {
      label: "peak",
      title: "활성값이 크면 전체는 4배 줄지 않는다",
      subtitle: "50 → 12.5여도 합 62.5",
      diagram: { nodes: [REQ("peak 100"), N("store", "저장 값", "50→12.5", C[0], R[1], "store"), N("calc", "연산 값", "bf16 복원", C[0], R[2]), N("train", "학습 값", "A·B·상태", C[1], R[2]), N("act", "활성값", "50 그대로", C[1], R[1], "warn")], edges: [{ from: "req", to: "store" }, { from: "store", to: "calc" }, { from: "calc", to: "train" }], highlight: ["act"] },
      takeaway: "**활성값**이 남아 peak는 1.6배만 준다",
      narration: "peak를 100으로 두고 활성값이 절반이라 하자. 저장 값 50이 12.5가 되어도 활성값 50은 그대로라 합은 62.5다. 가정한 배분이며 실제는 profile로 확인한다.",
      mentions: ["활성값", "저장 값"],
    },
  ],
};
