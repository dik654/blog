import type { CodeRef } from "@/components/code/types";

import multiexpRs from "./codebase/bellperson/src/gpu/multiexp.rs?raw";
import nativeRs from "./codebase/bellperson/src/groth16/prover/native.rs?raw";
import verifierRs from "./codebase/bellperson/src/groth16/verifier.rs?raw";
import proofRs from "./codebase/bellperson/src/groth16/proof.rs?raw";
import generatorRs from "./codebase/bellperson/src/groth16/generator.rs?raw";

export const codeRefs: Record<string, CodeRef> = {
  "bp-gpu-multiexp": {
    path: "bellperson/src/gpu/multiexp.rs",
    code: multiexpRs,
    lang: "rust",
    highlight: [55, 141],
    desc: "CpuGpuMultiexpKernel은 BELLMAN_CPU_UTILIZATION으로 정한 비율만큼의 MSM 계산을 CPU에 맡긴다. GPU 커널은 나머지를 병렬로 처리한다. 두 결과는 마지막에 더한다.",
    annotations: [
      {
        lines: [55, 58],
        color: "sky",
        note: "CpuGpuMultiexpKernel이 CPU와 GPU를 함께 쓴다.",
      },
      {
        lines: [60, 74],
        color: "emerald",
        note: "create가 GPU별로 커널을 준비한다.",
      },
      {
        lines: [95, 110],
        color: "amber",
        note: "multiexp가 CPU와 GPU에 작업을 나눠 맡긴다.",
      },
      {
        lines: [115, 141],
        color: "violet",
        note: "parallel_multiexp의 결과에 CPU가 구한 값을 더한다.",
      },
    ],
  },

  "bp-groth16-prover": {
    path: "bellperson/src/groth16/prover/native.rs",
    code: nativeRs,
    lang: "rust",
    highlight: [35, 100],
    desc: "create_proof_batch_priority_inner는 그로스16 증명을 일괄 생성한다. 회로를 합성하고 유한체 위의 FFT인 NTT로 다항식을 평가한 뒤 MSM으로 G1과 G2의 점을 계산한다.",
    annotations: [
      {
        lines: [35, 47],
        color: "sky",
        note: "함수 선언에서 증명 묶음과 GPU 우선순위를 확인한다.",
      },
      {
        lines: [50, 67],
        color: "emerald",
        note: "회로를 합성하고 검증 키와 밀도 정보를 꺼낸다.",
      },
      {
        lines: [107, 119],
        color: "amber",
        note: "FFT 커널로 다항식을 평가할 때 GPU를 쓸 수 있다.",
      },
      {
        lines: [121, 143],
        color: "violet",
        note: "MSM 커널로 h 벡터를 계산할 때도 GPU를 쓸 수 있다.",
      },
    ],
  },

  "bp-verifier": {
    path: "bellperson/src/groth16/verifier.rs",
    code: verifierRs,
    lang: "rust",
    highlight: [36, 104],
    desc: "verify_proof는 그로스16 증명 하나에서 e(A,B) = e(α,β)·e(입력,γ)·e(C,δ)가 성립하는지 확인한다. 밀러 루프 세 개의 결과를 모아 마지막 거듭제곱을 한 번 실행한다.",
    annotations: [
      {
        lines: [36, 49],
        color: "sky",
        note: "verify_proof가 공개 입력의 길이를 확인한다.",
      },
      {
        lines: [51, 57],
        color: "emerald",
        note: "검증식을 정리해 마지막 거듭제곱을 한 번만 한다.",
      },
      {
        lines: [67, 93],
        color: "amber",
        note: "레이온으로 (A,B)와 (C,−δ)의 밀러 루프와 입력 합산을 병렬로 처리한다.",
      },
      {
        lines: [96, 103],
        color: "violet",
        note: "final_exponentiation의 결과를 기준값과 비교한다.",
      },
    ],
  },

  "bp-proof": {
    path: "bellperson/src/groth16/proof.rs",
    code: proofRs,
    lang: "rust",
    highlight: [12, 18],
    desc: "Proof<E>는 그로스16 증명의 세 점을 담는다. A와 C는 G1, B는 G2에 속한다. 바이트열로 쓰고 읽을 수 있고 여러 증명을 한 번에 읽을 수도 있다.",
    annotations: [
      {
        lines: [12, 18],
        color: "sky",
        note: "Proof<E>에서 a와 c의 타입은 G1Affine, b의 타입은 G2Affine이다.",
      },
      {
        lines: [60, 67],
        color: "emerald",
        note: "write가 G1, G2, G1 순으로 바이트를 쓴다.",
      },
      {
        lines: [87, 98],
        color: "amber",
        note: "read_many가 여러 증명을 읽고 레이온으로 병렬 복원한다.",
      },
    ],
  },

  "bp-generator": {
    path: "bellperson/src/groth16/generator.rs",
    code: generatorRs,
    lang: "rust",
    highlight: [24, 45],
    desc: "generate_random_parameters는 무작위로 뽑은 τ, α, β, γ, δ를 써서 그로스16의 공통 참조 문자열(CRS)을 만든다. 이 예제 함수만으로 실제 네트워크에서 쓰는 파라미터의 출처를 확인할 수는 없다.",
    annotations: [
      {
        lines: [24, 45],
        color: "sky",
        note: "generate_random_parameters가 τ를 뽑고 공통 참조 문자열을 만든다.",
      },
      {
        lines: [49, 59],
        color: "emerald",
        note: "KeypairAssembly로 회로를 이차 산술 프로그램(QAP)으로 옮긴다.",
      },
      {
        lines: [61, 76],
        color: "amber",
        note: "ConstraintSystem 구현에서 변수를 배정하고 제약식을 모은다.",
      },
    ],
  },
};
