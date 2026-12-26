import type { CodeRef } from "@/components/code/types";
import schedulingDdpmPy from "./codebase/diffusers/schedulers/scheduling_ddpm.py?raw";

export const codeRefs: Record<string, CodeRef> = {
  "add-noise": {
    path: "diffusers/schedulers/scheduling_ddpm.py",
    code: schedulingDdpmPy,
    lang: "python",
    highlight: [9, 27],
    desc: "문제: 정방향 확산을 t번 반복하지 않고 x_t를 한 번에 만들어야 학습이 빠르다.\n\n해결: 미리 계산해 둔 ᾱ_t 조회표(lookup table)에서 √ᾱ_t와 √(1-ᾱ_t)를 읽어 닫힌 형태(closed form)로 바로 계산한다.",
    annotations: [
      { lines: [14, 17], color: "sky", note: "본문의 √ᾱ_t — 누적 곱(cumulative product)을 조회표에서 읽는다" },
      { lines: [20, 23], color: "emerald", note: "본문의 √(1-ᾱ_t)" },
      { lines: [25, 27], color: "amber", note: "x_t = √ᾱ_t·x0 + √(1-ᾱ_t)·ε — 학습 알고리즘 블록의 4번째 줄 그대로이다" },
    ],
  },
  "reverse-step": {
    path: "diffusers/schedulers/scheduling_ddpm.py",
    code: schedulingDdpmPy,
    lang: "python",
    highlight: [29, 64],
    desc: "문제: 학습된 ε_θ로 x_t에서 x_{t-1}을 만들 때 평균과 사후분포 분산을 어떻게 결합할지 정해야 한다.\n\n해결: 잡음 예측(epsilon-prediction)으로 x̂0을 먼저 복원한 뒤 DDPM 논문 식 7의 계수로 평균을 합성하고, t>0일 때만 사후분포 분산만큼 잡음을 더한다.",
    annotations: [
      { lines: [42, 47], color: "sky", note: "본문과 다른 매개변수화(식 15→7)이지만 대수적으로 같은 결과를 낸다 — 코드 주석 참고" },
      { lines: [49, 54], color: "emerald", note: "x̂0과 x_t를 섞어 본문의 μ_θ와 같은 값을 만든다" },
      { lines: [56, 64], color: "amber", note: "본문의 z~N(0,I)(t=1이면 z=0) — t=0(마지막 step)에서만 잡음을 끈다" },
    ],
  },
};
