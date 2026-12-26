import { chain } from "../../../../../content/book-toc/flow/ai/articles/branch-chain.ts";

/** 절 머리 그림: collapse, sparsity, evidence. */
export const MOE_COLLAPSE_SHORT = {
  id: "moe-collapse",
  ...chain({
    tag: "붕괴", question: "왜 되돌리기 어렵나?",
    nodes: [["often", "자주 뽑힘", "gradient 많음"], ["rare", "안 뽑힘", "gradient 없음"], ["cap", "상한", "φ로 정함"], ["drop", "버림", "초과 slot"]],
    scenes: [
      { label: "강화", title: "잘하는 expert가 더 자주 뽑힌다", subtitle: "되먹임", show: 3, on: ["often"], takeaway: "**자주 뽑힘**이 더 자주 뽑힘을 부른다", narration: "자주 뽑힘 쪽은 gradient를 더 받아 router가 더 선호한다.", mentions: ["자주 뽑힘"] },
      { label: "정지", title: "안 뽑히는 쪽은 초기 상태에 머문다", subtitle: "고를 이유가 줄어든다", show: 3, on: ["rare"], takeaway: "**안 뽑힘**은 사실상 죽은 expert가 된다", narration: "안 뽑힘 쪽은 gradient가 없어 멈춘다.", mentions: ["안 뽑힘"] },
      { label: "상한", title: "상한을 넘은 token은 버려진다", subtitle: "capacity factor φ", show: 4, on: ["cap", "drop"], takeaway: "**상한**을 넘으면 **버림**이 생긴다", narration: "capacity factor가 정한 상한을 넘은 몫은 버림으로 사라진다.", mentions: ["상한", "버림"] },
    ],
  }),
};

export const MOE_SPARSITY_SHORT = {
  id: "moe-sparsity",
  ...chain({
    tag: "활성 비율", question: "token은 얼마나 쓰나?",
    nodes: [["total", "저장 전체", "expert 8개"], ["active", "활성", "k=2"], ["ratio", "비율", "25%"], ["speed", "속도", "따로 잰다"]],
    scenes: [
      { label: "나눔", title: "active를 total로 나눈다", subtitle: "공유 parameter가 작을 때", show: 3, on: ["ratio"], takeaway: "**비율**은 **활성** 몫이다", narration: "저장 전체 가운데 활성 몫이 비율이다. N=8, k=2면 25%다.", mentions: ["저장 전체", "활성", "비율"] },
      { label: "확장", title: "expert 64개면 3.1%", subtitle: "k=2 유지", show: 3, on: ["total"], set: { total: "expert 64개", ratio: "3.1%" }, takeaway: "**저장 전체**를 늘리면 비율이 낮아진다", narration: "expert 수를 늘리고 k를 유지하면 저장 전체 대비 몫이 3.1%로 내려간다.", mentions: ["저장 전체"] },
      { label: "경계", title: "비율 하나로 속도를 말할 수 없다", subtitle: "GEMM·통신이 다르다", show: 4, on: ["speed"], takeaway: "**속도**는 비율과 별개로 잰다", narration: "expert GEMM 크기와 통신 구조가 다르면 비율이 같아도 속도가 다르다.", mentions: ["속도"] },
    ],
  }),
};

export const MOE_EVIDENCE_SHORT = {
  id: "moe-evidence",
  ...chain({
    tag: "근거", question: "어느 논문이 말했나?",
    nodes: [["form", "손실 형태", "GShard·Switch"], ["topk", "top-k", "Mixtral"], ["unstable", "불안정", "ST-MoE"], ["free", "bias 방식", "DeepSeek-V3"]],
    scenes: [
      { label: "형태", title: "벌점 항의 형태는 두 논문", subtitle: "top-1 단순화 포함", show: 3, on: ["form", "topk"], takeaway: "**손실 형태**에 **top-k** 일반화를 더했다", narration: "GShard와 Switch의 손실 형태를 Mixtral의 top-k 정의로 일반화했다.", mentions: ["손실 형태", "top-k"] },
      { label: "불안정", title: "ST-MoE는 추가 손실을 제안했다", subtitle: "router z-loss", show: 3, on: ["unstable"], takeaway: "**불안정**은 loss 하나로 다 설명되지 않는다", narration: "ST-MoE가 학습 불안정과 z-loss를 보고했다.", mentions: ["불안정"] },
      { label: "bias", title: "DeepSeek-V3의 값은 자기보고다", subtitle: "671B·37B", show: 4, on: ["free"], takeaway: "**bias 방식**의 수치는 저자 보고다", narration: "bias 방식과 sparsity ratio 약 5.5%는 저자가 자기 환경에서 보고한 값이다.", mentions: ["bias 방식"] },
    ],
  }),
};
