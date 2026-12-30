import type { CodeRef } from "@/components/code/types";
import windowPostRs from "./codebase/rust-fil-proofs/filecoin-proofs/src/api/window_post.rs?raw";
import vanillaRs from "./codebase/rust-fil-proofs/storage-proofs-post/src/fallback/vanilla.rs?raw";

export const postCodeRefs: Record<string, CodeRef> = {
  "window-post": {
    path: "filecoin-proofs/src/api/window_post.rs",
    code: windowPostRs,
    lang: "rust",
    highlight: [32, 100],
    annotations: [
      {
        lines: [32, 37],
        color: "sky",
        note: "generate_window_post_with_vanilla는 기본 증명을 받아 SNARK를 만든다.",
      },
      {
        lines: [44, 47],
        color: "emerald",
        note: "randomness와 prover_id를 Hasher::Domain으로 변환한다.",
      },
      {
        lines: [60, 62],
        color: "amber",
        note: "FallbackPoStCompound::setup을 호출하고 Groth16 매개변수를 읽는다.",
      },
      {
        lines: [72, 77],
        color: "violet",
        note: "randomness, prover_id, sectors로 PublicInputs를 구성한다.",
      },
    ],
    desc: "WindowPoSt의 SNARK를 만드는 함수다. 기본 증명인 머클 포함 증명을 받아 FallbackPoStCompound를 통해 Groth16 증명으로 변환한다.",
  },

  "fallback-vanilla": {
    path: "storage-proofs-post/src/fallback/vanilla.rs",
    code: vanillaRs,
    lang: "rust",
    highlight: [28, 80],
    annotations: [
      {
        lines: [28, 36],
        color: "sky",
        note: "SetupParams — sector_size, challenge_count, sector_count, api_version",
      },
      {
        lines: [39, 47],
        color: "emerald",
        note: "PublicParams에 PoSt 검증 매개변수를 담는다.",
      },
      {
        lines: [50, 53],
        color: "amber",
        note: "ChallengeRequirements로 파티션 전체에 필요한 최소 검사 수를 정한다.",
      },
      {
        lines: [71, 80],
        color: "violet",
        note: "PublicInputs — randomness, prover_id, sectors, partition k",
      },
    ],
    desc: "PoSt의 기본 증명에 쓰는 자료형이다. SetupParams로 섹터 크기와 검사 수를 정한다. PublicInputs는 체인에서 얻은 난수와 섹터 목록을 전달한다.",
  },
};
